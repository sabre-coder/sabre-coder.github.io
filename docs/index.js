// SPDX-License-Identifier: MIT
'use strict';
const byId=id=>document.getElementById(id);
const players=document.querySelectorAll('[data-track]');
let current=null;
function clearCurrent(){
  if(!current)return;
  const {audio,button,name}=current;
  current=null;
  audio.pause();
  button.querySelector('.play use').setAttribute('href','#play');
  button.setAttribute('aria-label','Play '+name);
  button.classList.remove('active');
}
for (const button of players) {
  const name=button.querySelector('span').textContent;
  button.disabled=false;
  button.addEventListener('click',async()=>{
    const same=current?.button===button;
    clearCurrent();
    if(same){byId('status').textContent='Stopped.';return;}
    const audio=new Audio('/card-table-sounds/'+button.dataset.track);
    audio.volume=.8;
    current={audio,button,name};
    button.querySelector('.play use').setAttribute('href','#stop');
    button.setAttribute('aria-label','Stop '+name);
    button.classList.add('active');
    byId('status').textContent='Playing '+name+'…';
    audio.addEventListener('ended',()=>{
      if(audio!==current?.audio)return;
      clearCurrent();
      byId('status').textContent=name+' · Take 1 of 5';
    },{once:true});
    try{await audio.play();}
    catch{
      if(audio!==current?.audio)return;
      clearCurrent();
      byId('status').textContent='Audio unavailable. Open the sound library to try again.';
    }
  });
}
window.addEventListener('pagehide',clearCurrent);
const fee=byId('fee');
const discount=byId('discount');
const required=byId('required');
function number(input,dp){
  const raw=input.value.trim();
  const valid=/^(?:\d+(\.\d*)?|\.\d+)$/.test(raw)&&raw.length<=7&&(raw.split('.')[1]?.length||0)<=dp&&Number(raw)<=1000;
  input.setAttribute('aria-invalid',String(!valid));
  return valid?Math.round(Number(raw)*10**dp):null;
}
function calculate(){
  const cost=number(fee,2), saving=number(discount,3);
  let hint='Assumes the same discount at each stop, before billing round-off.';
  if(cost===null||saving===null){
    required.textContent='Check inputs';
    hint='Enter 0 to 1,000 with up to two decimal places for fees and three for discounts.';
  }else if(!cost){
    required.textContent=saving?'0 kWh':'Always tied';
  }else if(!saving){
    required.textContent='Never';
  }else{
    // cost in cents and saving in thousandths of a cent per kWh.
    const exact=(cost*1000*100)%saving===0;
    const hundredths=Math.ceil(cost*1000*100/saving);
    required.textContent=(hundredths/100).toLocaleString('en-AU',{maximumFractionDigits:2})+' kWh';
    if(!exact)hint='Rounded up to 0.01 kWh. Assumes one discount, before billing round-off.';
  }
  byId('help').textContent=hint;
}
for (const input of [fee,discount]){input.disabled=false;input.addEventListener('input',calculate);}
calculate();
