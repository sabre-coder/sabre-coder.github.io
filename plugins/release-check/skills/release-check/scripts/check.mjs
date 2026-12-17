#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Only the explicit --repo option makes a request. No dependencies or authentication.
import {open, constants} from 'node:fs/promises';
import {createInterface} from 'node:readline/promises';
import {pathToFileURL} from 'node:url';
import {current,earlier} from './example.mjs';
import {target,endpoint,source,fromAPI,validate,difference,analyse,save} from './release.mjs';

export const usage = [
  'GitHub release check · Node 22+',
  '  node check.mjs --demo',
  '  node check.mjs --repo owner/name [--out first.json]',
  '  node check.mjs --repo https://github.com/owner/name/releases/tag/v1 [--since first.json]',
  '  node check.mjs --file new.json [--since old.json]',
  '',
  'Options',
  '  --own ID=TOTAL   Cumulative checks you made for this file, including earlier checks.',
  '                   Repeat with different asset IDs. Earlier totals carry forward.',
  '  --json           Print structured results instead of the terminal summary.',
  '  --out PATH       Save a new cumulative snapshot. Never overwrite an existing file.',
  '  --pane           Interactive prompt for a single lookup or offline demo.',
  '',
  'Only --repo and an explicit public lookup in the pane contact api.github.com.',
  'No credentials, release asset downloads or telemetry. Counters cannot identify users.'
].join('\n');

const fail = message => {throw new Error(message);};
const controls = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u;
export function parse(args) {
  if(args.length===1 && ['--help','-h'].includes(args[0])) return {help:true};
  if(args.length===1 && args[0]==='--pane') return {pane:true};
  const opts={own:new Map()};
  const modes=['demo','repo','file'];
  for(let i=0;i<args.length;i++) {
    const key=args[i];
    if(key==='--own'){
      const entry=args[++i];
      const match=/^([1-9]\d{0,15})=(0|[1-9]\d{0,15})$/.exec(entry);
      if(!match || !Number.isSafeInteger(+match[1]) || !Number.isSafeInteger(+match[2]))
        fail('Use --own ID=TOTAL with a numeric asset ID and whole number of requests.');
      const id=Number(match[1]);
      if(opts.own.has(id))fail('Duplicate asset ID in --own.');
      opts.own.set(id,Number(match[2]));continue;
    }
    if(!['--demo','--json','--repo','--file','--since','--out'].includes(key))
      fail('Unknown argument. Use --help for the available options.');
    const name=key.slice(2);
    if(Object.hasOwn(opts,name))fail('Only use '+key+' once.');
    if(name==='demo'||name==='json')opts[name]=true;
    else {
      const value=args[++i];
      if(typeof value!=='string'||!value.trim()||value.startsWith('-')||controls.test(value))
        fail('Expected a value for '+key+'.');
      opts[name]=value;
    }
  }
  if(modes.filter(mode=>opts[mode]).length!==1)fail('Choose exactly one of --repo, --file or --demo.');
  if(opts.demo&&(opts.own.size||opts.since))fail('The demo already includes prior counts and checks.');
  if(opts.out&&!/\.json$/i.test(opts.out))fail('Use an output filename ending in .json.');
  if(opts.repo)opts.ref=target(opts.repo);
  return opts;
}

function decode(bytes) {
  try { return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)); }
  catch {fail('Expected valid UTF-8 JSON.');}
}
export async function readSnapshot(file){
  const max=512*1024;
  let handle;
  try {
    handle=await open(file,constants.O_RDONLY|(constants.O_NOFOLLOW??0)|(constants.O_NONBLOCK??0));
  } catch {fail('Could not open the selected snapshot. Use a regular file.');}
  try {
    const meta=await handle.stat();
    if(!meta.isFile()||meta.size>max)fail('Choose a regular snapshot up to 512 KiB.');
    const buffer=Buffer.alloc(meta.size+1);
    let done=0;
    while(done<buffer.length){
      const {bytesRead}=await handle.read(buffer,done,buffer.length-done,done);
      if(!bytesRead)break;
      done+=bytesRead;
    }
    if(done!==meta.size)fail('Snapshot size changed during reading.');
    return validate(decode(buffer.subarray(0,done)));
  } finally {await handle.close();}
}
export async function writeSnapshot(file,data){
  const payload=JSON.stringify(validate(data),null,2)+'\n';
  let handle;
  try {handle=await open(file,'wx',0o600);}
  catch {fail('Could not create a new snapshot. Choose an unused name in an existing folder.');}
  try {await handle.writeFile(payload,'utf8');}
  catch {fail('Snapshot write failed. Check for an incomplete output file.');}
  finally {await handle.close();}
}

export async function lookup(ref,request=fetch){
  const url=endpoint(ref), max=3*1024*1024;
  let response;
  try {
    response=await request(url,{
      method:'GET', redirect:'error', credentials:'omit', signal:AbortSignal.timeout(18000),
      headers:{Accept:'application/vnd.github+json','User-Agent':'buck-release-check/1'}
    });
  } catch {fail('Could not read GitHub metadata. Check network access and the original owner or tag.');}
  if(response.status!==200){
    await response.body?.cancel();
    if([403,429].includes(response.status))fail('GitHub declined the lookup. Check the public rate limit and try later.');
    if(response.status===404)fail('No public release found. Check the owner, repository and tag.');
    fail('Unexpected GitHub HTTP status.');
  }
  if(!response.body||!/^application\/(?:[\w.+-]+\+)?json(?:\s*;|$)/i.test(response.headers.get('content-type')??'')){
    await response.body?.cancel(); fail('Expected GitHub JSON metadata.');
  }
  if(Number(response.headers.get('content-length'))>max){await response.body.cancel();fail('GitHub response exceeds 3 MiB.');}
  const parts=[];
  let n=0;
  try{
    for await(const piece of response.body){
      n+=piece.byteLength;if(n>max)break;
      parts.push(piece);
    }
  }catch{fail('GitHub response was interrupted. Try again later.');}
  if(n>max)fail('GitHub response exceeds 3 MiB.');
  return fromAPI(ref,decode(Buffer.concat(parts)),new Date().toISOString());
}

export function report(now,base=null,own=new Map()){
  const latest=validate(now), prior=base===null?null:validate(base);
  const rows=difference(latest,prior);
  const counts=rows.map((a,i)=>{
    const total=own.get(a.id)??latest.assets[i].tests;
    const previous=a.earlierTests??0;
    if(total<previous)fail('Cumulative own requests cannot drop below the earlier snapshot.');
    return total-previous;
  });
  for(const id of own.keys())if(!rows.some(a=>a.id===id))fail('An --own ID does not match this release.');
  const snapshot=save(latest,prior,counts);
  const metric=analyse(rows,counts);
  const fullSets=rows.length===1?null:metric.limit;
  const result={
    release:source(latest),
    start:prior?.checked_at??latest.published_at,
    end:latest.checked_at,
    requests:metric.requests,own:metric.tests,unexplained:metric.unknown,
    max_complete_sets:fullSets,
    outside_complete_sets:fullSets===null?null:metric.unknown-fullSets*rows.length,
    assets:rows.map((a,i)=>({
      id:a.id,name:a.name,requests:a.requests,own:counts[i],unexplained:metric.left[i],
      cumulative_requests:snapshot.assets[i].requests,cumulative_own:snapshot.assets[i].tests
    })),
    caution:'Counts can include link checks, repeats and automation. They do not establish completed transfers, people, installations or sales.'
  };
  return {snapshot,result};
}

// Escape all non-ASCII in terminal filenames, including unusual separators and direction controls.
function display(value){
  return JSON.stringify(value).replace(/[^\x20-\x7e]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
}
export function formatReport(r,columns=process.stdout.columns??100){
  const narrow=columns<82;
  const lines=['GitHub release check',r.release,r.start+' to '+r.end,'',
    narrow?'Requests / Own / Other':'Asset ID     Requests   Own   Other   File'];
  const n=(v,k)=>String(v).padStart(k);
  for(const a of r.assets){
    if(narrow){
      lines.push('#'+a.id+' '+display(a.name),'  '+[a.requests,a.own,a.unexplained].join(' / '));
      continue;
    }
    lines.push(String(a.id).padEnd(12)+' '+n(a.requests,8)+' '+n(a.own,5)+' '+n(a.unexplained,7)+'   '+display(a.name));
  }
  lines.push('',r.requests+' requests, '+r.own+' own checks, '+r.unexplained+' unexplained.');
  if(r.max_complete_sets===null)lines.push('One file. There is no cross-file pattern to compare.');
  else {
    lines.push('At most '+r.max_complete_sets+' complete set(s) of one request per file.',
      r.outside_complete_sets+' unexplained request(s) would remain after that many full sets.',
      'A full set is one possible pattern. It does not identify a scanner.');
  }
  lines.push(r.caution,'','Source and optional support · https://github.com/sabre-coder/buck#support');
  return lines.join('\n');
}

export async function run(opts,request=fetch){
  if(opts.demo)return report(current,earlier);
  const before=opts.since?await readSnapshot(opts.since):null;
  if(opts.ref&&before&&(opts.ref.repo.toLowerCase()!==before.repo.toLowerCase()||
     (opts.ref.tag!==null&&opts.ref.tag!==before.tag)))
    fail('The snapshot and requested release do not match.');
  const latest=opts.ref?await lookup(opts.ref,request):await readSnapshot(opts.file);
  // A fresh response never knows the caller's prior checks. Preserve them by asset ID.
  if(opts.ref&&before){
    const saved=new Map(before.assets.map(a=>[a.id,a.tests]));
    for(const a of latest.assets)a.tests=saved.get(a.id)??0;
  }
  return report(latest,before,opts.own);
}

export async function interactive(ask,say,request=fetch){
  say('Enter a public GitHub owner/name or release link for one metadata request.');
  say('Enter demo to explore saved counts offline, or leave blank to cancel.');
  const selected=(await ask('Release > ')).trim();
  if(!selected)return;
  if(selected==='demo'){say(formatReport(report(current,earlier).result));return;}
  const snapshot=await lookup(target(selected),request);
  say(formatReport(report(snapshot).result));
  const values=(await ask('Optional own checks as ID=count separated by spaces, or Enter > ')).trim();
  if(!values)return;
  const flags=values.split(/\s+/).flatMap(entry=>['--own',entry]);
  const opts=parse(['--repo',selected,...flags]);
  say(formatReport(report(snapshot,null,opts.own).result));
}

async function pane(){
  if(!process.stdin.isTTY||!process.stdout.isTTY)fail('The pane needs an interactive terminal. Use --demo, --file or --repo.');
  const ui=createInterface({input:process.stdin,output:process.stdout});
  try{
    try{await interactive(prompt=>ui.question(prompt),s=>console.log(s));}
    catch(e){console.error('Release check · '+e.message);process.exitCode=1;}
    await ui.question('Press Enter to close. ');
  } finally {ui.close();}
}

export async function main(args){
  const options=parse(args);
  if(options.help){console.log(usage);return;}
  if(options.pane)return pane();
  const {snapshot,result}=await run(options);
  if(options.out)await writeSnapshot(options.out,snapshot);
  console.log(options.json?JSON.stringify(result,null,2):formatReport(result));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  main(process.argv.slice(2)).catch(e=>{console.error('Release check · '+e.message);process.exitCode=1;});
}
