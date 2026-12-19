'use strict';
// Bookplate · sabre-coder · personal use only. See TERMS.md
// Every illustration uses the same small set of engraved strokes.
function illustration(g, design, ink, paper) {
  function trace(d, w=4, fill=null) {
    const p=new Path2D(d);
    if (fill) {g.fillStyle=fill;g.fill(p);}
    if (w) {g.lineWidth=w;g.strokeStyle=ink;g.stroke(p);}
  }
  const black=d=>trace(d,0,ink);
  function oval(x,y,rx,ry,w=3,fill) {
    g.beginPath();g.ellipse(x,y,rx,ry,0,0,2*Math.PI);
    if(fill){g.fillStyle=fill;g.fill();}
    if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke();}
  }
  function gleam(x,y,r) {
    g.save();g.translate(x,y);g.scale(r/10,r/10);
    black('M0 -14 Q1 -1 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -1 0 -14Z');g.restore();
  }
  function leaf(x,y,angle,s=1) {
    g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
    trace('M0 0C-32 -18 -22 -51 3 -83Q5 -68 13 -49C23 -23 16 -8 0 0Z',3.5,paper);
    black('M1 0Q-6 -35 3 -77Q4 -56 13 -42Q22 -14 1 0Z');
    trace('M0 1Q-6 -36 3 -77M-3 -15L-16 -32M-3 -29L-15 -45M-2 -44L-9 -56',2.5);
    g.restore();
  }
  function sprig(x,y,angle,s=1,mirror=1) {
    g.save();g.translate(x,y);g.rotate(angle);g.scale(s*mirror,s);
    trace('M0 0Q-13 -97 36 -204',5);
    for(const [a,b,rot,z] of [[-1,-18,-1.18,.94],[0,-39,.93,.86],[1,-75,-.86,1],[5,-99,1.04,.97],[12,-134,-.59,.85],[19,-155,1,.71],[31,-194,.32,.78]])leaf(a,b,rot,z);
    g.restore();
  }
  function tome(x,y,w,h,flip=false){
    g.save();g.translate(x,y);if(flip){g.translate(w,0);g.scale(-1,1);}
    trace('M'+w+' 0H20Q0 0 0 20V'+(h-18)+'Q0 '+h+' 20 '+h+'H'+w+'L'+(w-9)+' '+(h/2)+'Z',5,ink);
    trace('M'+(w-8)+' 8H26Q10 8 10 26V'+(h-20)+'Q10 '+(h-8)+' 28 '+(h-8)+'H'+(w-8)+'Q'+(w-26)+' '+(h/2)+' '+(w-8)+' 8Z',3,paper);
    for(let j=16;j<h-10;j+=7) {
      const start=22+(j*17)%36, end=w-35-(j*113)%82;
      trace('M'+start+' '+j+'H'+end+'M'+(end+12)+' '+j+'H'+(w-24),j%3?1.5:2);
    }
    trace('M28 13Q17 21 21 '+(h-14)+'M36 13Q28 19 30 '+(h-13),2.2);
    g.restore();
  }
  function lamp(){
    trace('M54 564H744M86 578H365M400 578H689M168 591H266M469 591H553',3);
    for(let j=0;j<3;j++)trace('M'+(121+13*j)+' '+(550-8*j)+'H'+(681-19*j),2.2);
    sprig(545,425,.16,.97);sprig(595,395,.69,.73);sprig(532,411,-.26,.60,-1);
    tome(175,487,432,70,true);tome(208,426,427,61);tome(161,371,398,55,true);
    trace('M430 446H470V537L450 518L430 537Z',4,ink);
    g.strokeStyle=paper;g.lineWidth=2.5;g.stroke(new Path2D('M437 456V521L450 508L463 521V456'));
    trace('M306 205H332V311L348 345H294L306 311Z',5,paper);
    trace('M314 206V307M323 225V307',2);
    for(let y of [238,244,302,308,314])trace('M299 '+y+'H339',4);
    trace('M230 366Q234 343 267 343H370Q399 343 405 366ZM245 355H393',5,paper);
    trace('M172 216A145 145 0 0 1 462 216Z',6,paper);
    trace('M201 216Q205 101 317 72M431 216Q423 99 317 72M267 216Q257 134 317 72M368 216Q374 136 317 72',3);
    black('M172 216Q176 109 284 77Q207 123 201 216ZM431 216Q426 129 361 79Q454 105 462 216Z');
    for(let t=0;t<7;t++)trace('M'+(215+t*6)+' 207Q'+(219+t*7)+' '+(165+t*6)+' '+(236+t*3)+' '+(146+6*t),2.1);
    black('M158 211H476L467 229H167Z');
    oval(317,66,18,8,3,ink);oval(317,50,8,12,3,ink);
    trace('M417 225V306',3);oval(417,312,6,10,3,ink);
    for(let j=0;j<7;j++){
      const x=212+12*j; trace('M'+x+' 246L'+(x-35+4*j)+' '+(288+(j%3)*10),2.5);
    }
    gleam(551,87,17);gleam(99,309,16);gleam(116,153,9);gleam(480,62,7);gleam(637,146,10);
  }
  function folio(){
    for(let [x,y,r] of [[160,100,9],[204,162,15],[400,60,8],[563,160,10],[631,67,14],[66,322,13],[718,290,10]])gleam(x,y,r);
    trace('M399 430Q362 302 442 127M399 429Q353 344 309 248M382 294Q415 224 511 223',5);
    sprig(343,394,-.84,.84,-1);sprig(460,412,.59,.82);
    for(const [x,y,r,s] of [[398,229,-.54,1.1],[429,158,.86,1.02],[437,135,.24,.98],[410,195,-.73,.65],[481,225,.80,.87],[499,225,1.83,.67],[390,297,-.83,.99],[389,335,.94,1.08],[334,287,-.48,.84],[374,357,-.81,.78],[397,392,.36,.72]])leaf(x,y,r,s);
    for(let m of [1,-1]){
      g.save();g.translate(400,0);g.scale(m,1);
      trace('M0 539C100 467 165 505 336 444L299 389L0 448Z',7,ink);
      trace('M0 532Q103 469 305 440L263 356Q79 375 0 437Z',5,paper);
      for(let j=0;j<7;j++)trace('M3 '+(528-8*j)+'Q66 '+(471-7*j)+' 297 '+(437-8*j),2.2);
      trace('M0 517Q87 426 270 419L226 325Q95 325 0 436Z',4,paper);
      trace('M0 512Q61 408 227 401L180 304Q90 317 0 434Z',4,paper);
      for(let j=0;j<6;j++)trace('M26 '+(423+9*j)+'Q78 '+(354+9*j)+' '+(171+4*j)+' '+(329+9*j),2.4);
      g.restore();
    }
    black('M409 504L438 486L518 557L477 547L473 579Z');
    oval(400,534,26,11,2,ink);
    trace('M87 546H309M560 546H714M138 560H273M585 560H676',3);
  }
  function ridge(){
    g.save();
    const rim=new Path2D();rim.arc(400,310,245,0,Math.PI*2);g.clip(rim);
    trace('M125 337L256 208L321 263L447 136L625 308L670 384H125Z',5,paper);
    black('M447 136L625 308L657 360L504 277L475 222L457 217ZM254 209L319 264L284 299L272 260Z');
    trace('M379 206L397 206L400 224L414 207L432 248L448 196M210 258L230 249L241 263L255 234',3);
    for(let i=0;i<11;i++)trace('M'+(393+i*6)+' '+(239+i*4)+'l-49 55',2.6);
    for(let i=0;i<8;i++)trace('M'+(251+i*4)+' '+(266+i*6)+'l-31 46',2.1);
    trace('M138 327L237 291L301 310L350 279L451 315L504 268L705 346V359H138Z',4,paper);
    black('M126 309L230 333L300 319L442 347L493 323L536 332L644 258L685 356H127Z');
    for(let y=368;y<563;y+=12){
      const x=167+(y*37%115),w=66+(y*31%145);
      trace('M'+x+' '+y+'h'+w+'M'+(x+w+39)+' '+y+'H647',y%5?3:5);
    }
    black('M163 359L352 385L139 423ZM650 371L436 419L665 422ZM163 447L357 483L227 555Z');
    trace('M328 94A48 48 0 1 0 366 158A50 50 0 0 1 328 94Z',4,ink);
    for(const [x,y,s] of [[217,181,8],[372,111,7],[241,142,12],[539,192,9],[497,123,10],[389,163,12],[573,214,7]])gleam(x,y,s);
    g.restore();
    oval(400,310,246,246,5);oval(400,310,258,258,2.3);
    for(const [x,y,h] of [[170,479,238],[108,484,161],[230,518,154],[618,480,281],[680,466,164],[567,510,148]]){
      g.save();g.translate(x,y);g.scale(h/250,h/250);
      black('M-6 0L-5 -215H5L6 0Z');
      for(let j=0;j<6;j++){
        const w=21+6*j,t=-257+j*29;
        trace('M0 '+t+'Q'+(w*.48)+' '+(t+36)+' '+w+' '+(t+62)+'L0 '+(t+50)+'L-'+w+' '+(t+62)+'Q-'+(w*.48)+' '+(t+36)+' 0 '+t+'Z',2,ink);
        g.strokeStyle=paper;g.lineWidth=2.5;
        g.stroke(new Path2D('M-'+(w-6)+' '+(t+53)+'L-5 '+(t+43)+'M6 '+(t+43)+'L'+(w-6)+' '+(t+53)));
      }
      g.restore();
    }
    trace('M75 487H217M98 501H181M173 520H239M566 512H630M635 488H727M644 499H690',3);
    gleam(165,103,14);gleam(113,190,9);gleam(634,124,18);gleam(707,211,9);
  }
  g.lineJoin='round';g.lineCap='round';
  ({lamp,folio,ridge})[design]();
}

// Lamp & Leaf · Bookplate. Calendars are static, with the selected month printed.
const months='January February March April May June July August September October November December'.split(' ');
const dayNames=['Su','Mo','Tu','We','Th','Fr','Sa'];
function monthGrid(year,month,first){
  if(![year,month,first].every(Number.isInteger)||year<2000||year>2099||month<1||month>12||![0,1].includes(first))
    throw RangeError('Choose a month between January 2000 and December 2099.');
  const start=(new Date(Date.UTC(year,month-1,1)).getUTCDay()+7-first)%7;
  const n=new Date(Date.UTC(year,month,0)).getUTCDate();
  return {title:months[month-1]+' '+year,
    days:Array.from({length:7},(_,i)=>dayNames[(first+i)%7]),
    entries:Array.from({length:42},(_,i)=>(i>=start&&i<start+n)?String(i-start+1):'')};
}
function calendarArt(g,ink,paper,design,grid,ry,face,rule,typeset,owner,motto){
  g.fillStyle=ink;
  typeset(grid.title,-ry*.825,73,710,35);
  rule(-ry*.73,125);
  const scale=Math.min(.92,ry*.00091);
  g.save();g.translate(0,-ry*.411);g.scale(scale,scale);g.translate(-400,-310);
  illustration(g,design,ink,paper);
  g.restore();
  g.fillStyle=ink;
  const dy=ry*.101;
  const gridTop=ry*.056;
  g.font='bold '+face(36);
  grid.days.forEach((day,i)=>g.fillText(day,(i-3)*104,gridTop-dy*1.15));
  g.fillRect(-354,gridTop-dy*.56,708,2.3);
  g.font=face(43);
  grid.entries.forEach((entry,i)=>{
    if(entry)g.fillText(entry,(i%7-3)*104,gridTop+Math.floor(i/7)*dy);
  });
  const hasLastRow=grid.entries[35]!=='';
  const offset=hasLastRow ? .04 : 0;
  rule(ry*(.61+offset),151);
  const heading=owner||(motto?'':'Just one more page');
  const fitName=!heading||typeset(heading,ry*((motto ? .694:.759)+offset),owner?56:40,695,26,!owner);
  const fitLine=!motto||typeset(motto,ry*((owner ? .782:.759)+offset),36,695,22,true);
  return [fitName,fitLine];
}
// Windows BITMAPINFOHEADER, uncompressed BGR rows, four-byte scanline alignment.
function bitmap24(width,height,rgba){
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||
     width>3000||height>3000||rgba.length!==width*height*4)throw RangeError('Invalid bitmap dimensions');
  const rowBytes=Math.ceil(3*width/4)*4;
  const buffer=new ArrayBuffer(54+rowBytes*height);
  const header=new DataView(buffer);
  header.setUint8(0,66);header.setUint8(1,77);
  const u32=(offset,value)=>header.setUint32(offset,value,true);
  u32(2,buffer.byteLength);u32(10,54);u32(14,40);u32(18,width);u32(22,height);
  header.setUint16(26,1,true);header.setUint16(28,24,true);
  u32(34,rowBytes*height);u32(38,3780);u32(42,3780);
  const bgr=new Uint8Array(buffer,54);
  for(let y=0;y<height;y++){
    let dest=(height-1-y)*rowBytes;
    for(let i=y*width*4,stop=i+width*4;i<stop;i+=4){
      bgr[dest++]=rgba[i+2];bgr[dest++]=rgba[i+1];bgr[dest++]=rgba[i];
    }
  }
  return buffer;
}
function setupMonth(){
  const now=new Date();
  const month=document.getElementById('month');
  months.forEach((name,i)=>month.add(new Option(name,String(i+1))));
  document.getElementById('year').value=Math.min(2099,Math.max(2000,now.getFullYear()));
  month.value=String(now.getMonth()+1);
}

const by=id=>document.getElementById(id);
const canvas=by('print');
const texts={lamp:['The night desk','A reading lamp, books and leaves'],folio:['Herbarium','An open book with branches growing from its pages'],ridge:['Moon lake','Moonlit mountains above a lake framed by pines']};
const tidy=id=>by(id).value.trim().replace(/\s+/gu,' ').normalize('NFC');
let valid=false;
let personalised=false;
let slug='', bmp=false;
setupMonth();
function draw(showText=true){
  valid=false;
  by('save').disabled=true;
  canvas.hidden=true;
  canvas.removeAttribute('aria-label');
  if(canvas.width && !tidy('owner') && !tidy('line'))canvas.getContext('2d',{alpha:false}).clearRect(0,0,canvas.width,canvas.height);
  by('printTitle').textContent='Check settings';
  by('result').textContent='';
  by('issue').textContent='';

  const preview=showText && by('lettering').open;
  const personalName=preview?tidy('owner'):'', motto=preview?tidy('line'):'';
  for(const id of ['owner','line'])by(id).removeAttribute('aria-invalid');
  by('example').disabled=Boolean(by('owner').value||by('line').value);
  personalised=Boolean(personalName||motto);
  bmp=['480,800','528,792'].includes(by('size').value);
  const fmt=bmp?'BMP':'PNG';
  by('kind').textContent=bmp?'Uncompressed BMP for manual use with CrossPoint.':'PNG for software that accepts custom sleep images.';
  by('monthPanel').hidden=!by('calendar').checked;
  by('save').textContent='Save free '+fmt+(personalised?' without inscription':'');
  by('cost').textContent=personalised?
      'Preview only. The free file leaves out your name and inscription.':
      'Free for personal use. Your image is made in this browser.';
  const custom=by('size').value==='custom';
  by('custom').hidden=!custom;
  by('year').removeAttribute('aria-invalid');
  let grid;
  if(by('calendar').checked){
    try{grid=monthGrid(by('year').valueAsNumber,Number(by('month').value),Number(by('week').value));}
    catch(e){
      by('year').setAttribute('aria-invalid','true');
      by('issue').textContent=e.message;by('dimensions').textContent='Check year';return;
    }
  }
  const [width,height]=custom ? [by('width').valueAsNumber,by('height').valueAsNumber] : by('size').value.split(',').map(Number);
  for (const id of ['width','height']) by(id).removeAttribute('aria-invalid');
  if (![width,height].every(n=>Number.isInteger(n)&&n>=480&&n<=3000)||height<width||height>2*width){
    by('issue').textContent='Use whole pixels from 480 to 3000. Height must be between one and two times the width.';
    by('dimensions').textContent='Check size';
    by('width').setAttribute('aria-invalid','true');by('height').setAttribute('aria-invalid','true');
    return;
  }
  const design=document.querySelector('input[name="design"]:checked').value;
  slug=design+'-'+width+'x'+height+(by('night').checked?'-night':'');
  if(grid)slug+='-'+by('year').valueAsNumber+'-'+String(by('month').value).padStart(2,'0')+(by('week').value==='1'?'-mon':'-sun');
  by('printTitle').textContent=(personalised?'Preview · ':'')+(grid?grid.title:texts[design][0]);
  by('dimensions').textContent=width+' × '+height+' px';
  const dark=by('night').checked;
  const ink=dark?'#fff':'#000',paper=dark?'#000':'#fff';
  canvas.width=width;canvas.height=height;
  const g=canvas.getContext('2d',{alpha:false});
  g.fillStyle=paper;g.fillRect(0,0,width,height);
  const unit=Math.min(width/1000,height/1270);
  g.translate(width/2,height/2);g.scale(unit,unit);
  g.fillStyle=ink;g.strokeStyle=ink;
  const rx=width/2/unit-54,ry=height/2/unit-54;
  g.lineWidth=4;g.strokeRect(-rx,-ry,rx*2,ry*2);
  g.lineWidth=2;g.strokeRect(-rx+13,-ry+13,rx*2-26,ry*2-26);
  function diamond(x,y,d){
    g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillRect(-d/2,-d/2,d,d);g.restore();
  }
  for (const x of [-1,1])for(const y of [-1,1]){
    g.save();g.scale(x,y);g.translate(rx,ry);
    g.lineWidth=4;g.stroke(new Path2D('M-124 -13H-50Q-50 -50 -13 -50V-124'));
    diamond(-28,-28,10);diamond(-13,-120,8);diamond(-120,-13,8);g.restore();
  }
  function rule(y,w){
    g.fillStyle=ink;g.fillRect(-w,y-1,w-32,2);g.fillRect(32,y-1,w-32,2);
    diamond(0,y,13);diamond(-20,y,5);diamond(20,y,5);
  }
  g.textAlign='center';g.textBaseline='middle';
  const face=size=>size+'px Georgia, "Times New Roman", serif';
  function header(label,y){
    const letters=Array.from(label);g.font=face(31);
    const widths=letters.map(c=>g.measureText(c).width);const space=11;
    let pos=-(widths.reduce((a,b)=>a+b,0)+space*(letters.length-1))/2;
    for(let j=0;j<letters.length;j++){
      g.fillText(letters[j],pos+widths[j]/2,y);pos+=widths[j]+space;
    }
  }
  function typeset(str,y,ideal,max,min,italic=false){
    const font=size=>(italic?'italic ':'')+face(size);
    g.fillStyle=ink;g.font=font(ideal);
    const size=Math.min(ideal,Math.floor(ideal*max/Math.max(1,g.measureText(str).width)));
    if(size<min)return false;
    g.font=font(size);
    const box=g.measureText(str);
    if(box.actualBoundingBoxRight+box.actualBoundingBoxLeft>max+16)return false;
    g.fillText(str,0,y,max);
    return true;
  }
  const upper=-ry*.76, lower=ry*.76;
  let fitName,fitLine;
  const head=personalName||(grid?grid.title:texts[design][0]);
  const tail=motto||'Just one more page';
  if(grid){
    [fitName,fitLine]=calendarArt(g,ink,paper,design,grid,ry,face,rule,typeset,personalName,motto);
  }else{
  header(personalName?'EX LIBRIS':'INTERLUDE',upper);
  rule(upper+49,157);
  g.save();g.translate(-400,-405);illustration(g,design,ink,paper);g.restore();
  fitName=typeset(head,ry*.46,83,710,27);
  fitLine=typeset(tail,ry*.635,37,710,22,true);
  rule(lower+22,118);
  }
  // Emoji fonts and subpixel text can contain colour. Preserve only luminance.
  const pixels=g.getImageData(0,0,width,height);
  const rgba=pixels.data;
  for(let i=0;i<rgba.length;i+=4){
    if(rgba[i]!==rgba[i+1]||rgba[i]!==rgba[i+2]){
      const grey=(rgba[i]*54+rgba[i+1]*183+rgba[i+2]*19)>>8;
      rgba[i]=rgba[i+1]=rgba[i+2]=grey;
    }
  }
  g.putImageData(pixels,0,0);
  canvas.setAttribute('aria-label', [texts[design][1],fitName?head:'',fitLine&&(!grid||motto||!personalName)?tail:'',grid&&personalName?grid.title:'',dark?'White on black':'Black on white'].filter(Boolean).join('. '));
  canvas.hidden=false;
  if(!fitName||!fitLine) {
    if(!fitName)by('owner').setAttribute('aria-invalid','true');
    if(!fitLine)by('line').setAttribute('aria-invalid','true');
    by('issue').textContent='Please shorten the '+(!fitName?'name':'inscription')+' so the letters fit at a readable size.';
    return;
  }
  valid=true;by('save').disabled=false;
}
function download(){
  if(!valid || personalised)return;
  const fmt=bmp?'BMP':'PNG';
  const name='bookplate-'+slug+'.'+fmt.toLowerCase();
  by('result').textContent='Preparing '+fmt+'…';
  function saveFile(blob){
    if(!blob){by('result').textContent='Could not save the image. Try a smaller size.';return;}
    const href=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=href;link.download=name;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
    by('result').textContent=fmt+' ready. Check Downloads for '+name+'.';
  }
  if(bmp){
    const rgba=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    saveFile(new Blob([bitmap24(canvas.width,canvas.height,rgba)],{type:'image/bmp'}));
  }else canvas.toBlob(saveFile,'image/png');
}
for (const field of document.querySelectorAll('main input, main select')){
  field.addEventListener('input',draw);
}
by('clear').onclick=()=>{by('owner').value='';by('line').value='';draw();by('owner').focus();};
by('jump').onclick=()=>{by('paper').focus();by('paper').scrollIntoView({block:'center'});};
by('guide').onclick=()=>{by('instructions').open=true;};
by('lettering').ontoggle=()=>draw();
by('example').onclick=()=>{
  if(by('owner').value||by('line').value)return;
  by('owner').value='Mira';
  by('line').value='A chapter before dawn';
  draw();by('owner').focus();by('owner').select();
};
by('save').onclick=()=>{
  // Encode only the uninscribed version. Both toBlob and bitmap24 take
  // their snapshot before the customised preview is restored.
  draw();
  if(!valid)return;
  if(!personalised){download();return;}
  try{draw(false);download();}
  finally{
    const message=by('result').textContent;
    draw();
    by('result').textContent=message;
  }
};
window.addEventListener('pagehide',()=>{
  by('owner').value='';by('line').value='';draw();
});
if(location.hash==='#lettering')by('lettering').open=true;
draw();
