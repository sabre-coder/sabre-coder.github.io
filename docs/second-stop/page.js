// SPDX-License-Identifier: MIT
import {example, evaluate, duration, money, hourlyText, verdict, timeNote, summary} from "./compare.js";

const el=id=>document.getElementById(id);
const names=Object.keys(example);
const touched=new Set();
const closes=Date.parse("2027-01-13T00:00:00+11:00");
function availability(){el("pair").hidden=Date.now()>=closes;}
availability();
window.addEventListener("pageshow",availability);
document.addEventListener("visibilitychange",availability);
el("pair").querySelector("a").addEventListener("click",event=>{
  if(Date.now()>=closes){event.preventDefault();availability();}
});

function heading(r) {
  if(r.net<=0)return r.net===0?"No cash difference":"One stop costs less";
  if(!r.minutes)return "No extra minutes";
  if(!r.target)return r.target===0?"Your target is met":"What is your time worth?";
  if(!r.limit)return "Less than a minute";
  if(r.limit>=1440)return "At least 24 hours at your target";
  return r.limit<60?"Up to "+r.limit+(r.limit===1?" extra minute":" extra minutes"):"Time limit of "+duration(r.limit);
}

let result=null, generation=0;
function recalculate(){
  generation++;
  const input=Object.fromEntries(names.map(key=>[key,el(key).value]));
  const r=evaluate(input);
  const pristine=names.every(key=>input[key]===example[key]);
  el("mode").textContent=pristine?"Example prices · Change any number to try your own.":"Use the same quantities in both totals. Enter 0 if there’s no extra cost or time.";
  result=r.errors?null:r;
  el("notice").textContent="";
  el("manual").hidden=true;
  el("manual").value="";
  for(const key of names){
    const error=r.errors?.[key];
    const show=error&&(touched.has(key)||input[key].trim()!=="");
    el(key+"-error").textContent=show?error:"";
    el(key).setAttribute("aria-invalid",String(Boolean(show)));
  }
  el("missing").hidden=!!result;
  el("result").hidden=!result;
  el("copy").disabled=!result;
  if(!result){
    el("jump").textContent="See result ↓";
    el("missing").textContent="Check "+Object.keys(r.errors).map(key=>el(key).labels[0].textContent.toLowerCase()).join(", ")+" to compare.";
    return;
  }
  const amount=money(Math.abs(r.net));
  el("winner").textContent=verdict(r);
  el("saving").textContent=amount;
  el("saving").classList.toggle("long",amount.length>7);
  el("jump").textContent=verdict(r)+(r.net?" "+amount:"")+" ↓";
  el("single").textContent=money(r.one);
  el("billed").textContent=money(r.billed);
  el("time").textContent=duration(r.minutes);
  el("rate").hidden=r.hourly===null;
  el("hourly").textContent=r.hourly===null?"":hourlyText(r);
  el("decision").textContent=heading(r);
  el("reason").textContent=timeNote(r);
}

for(const key of names){
  const field=el(key);
  field.disabled=false;
  field.addEventListener("input",()=>{touched.add(key);recalculate();});
  field.addEventListener("blur",()=>{
    if(!field.value.trim()&&field.required&&!touched.has(key)){
      touched.add(key);recalculate();
    }
  });
}
for(const button of ["clear","example"]){
  el(button).disabled=false;
  el(button).addEventListener("click",()=>{
    touched.clear();
    for(const key of names)el(key).value=button==="clear"?"":example[key];
    recalculate();
    if(button==="clear")el("one").focus();
  });
}
el("copy").addEventListener("click",async()=>{
  if(!result)return;
  const action=generation;
  const content=summary(result);
  try {
    await navigator.clipboard.writeText(content);
    if(action===generation)el("notice").textContent="Summary copied.";
  } catch {
    if(action!==generation)return;
    el("notice").textContent="Select and copy the text below.";
    const fallback=el("manual");
    fallback.hidden=false;
    fallback.value=content;
    fallback.focus();
    fallback.select();
  }
});
recalculate();
