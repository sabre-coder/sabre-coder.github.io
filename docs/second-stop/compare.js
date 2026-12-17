// SPDX-License-Identifier: MIT
// Compare cash first. Time is a separate, optional hurdle.
// Dollar amounts are parsed as cents and decisions use exact integer products.
export const example = Object.freeze({one:"49.00", two:"42.10", travel:"1.50", minutes:"20", target:"15.00"});

function cents(value) {
  const s=String(value??"").trim();
  if(s.length>12||!/^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(s))return null;
  const [whole,part=""]=s.split(".");
  const n=Number(whole+part.padEnd(2,"0"));
  return n<=9999999?n:null;
}
export function evaluate(input) {
  const one=cents(input.one), two=cents(input.two), travel=cents(input.travel);
  const raw=String(input.minutes??"").trim(), minutes=/^\d{1,4}$/.test(raw)?Number(raw):NaN;
  const target=String(input.target??"").trim()===""?null:cents(input.target);
  const errors={};
  const amount="Enter $0 to $99,999.99 with up to two decimal places. Omit the $ and comma.";
  if(one===null)errors.one=amount;
  if(two===null)errors.two=amount;
  if(travel===null)errors.travel=amount;
  if(!Number.isInteger(minutes)||minutes>1440)errors.minutes="Enter whole minutes from 0 to 1,440.";
  if(String(input.target??"").trim()!==""&&target===null)errors.target=amount;
  if(Object.keys(errors).length)return {errors};
  const billed=two+travel, net=one-billed;
  const hourly=net>0&&minutes>0?Math.round(net*60/minutes):null;
  // The smallest cent and largest whole minute that can meet the target.
  const needed=target===null?null:Math.ceil(target*minutes/60);
  const limit=net>=0&&target>0?Math.floor(net*60/target):null;
  const meets=target===null?null:net*60>=target*minutes;
  return {one,two,travel,minutes,target,billed,net,hourly,needed,limit,meets};
}

const fmt=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"});
export const money=n=>fmt.format(n/100);
export const duration=m=>{
  if(m<60)return m+(m===1?" minute":" minutes");
  const h=Math.floor(m/60),rem=m%60;
  return h+(h===1?" hour":" hours")+(rem?" "+rem+(rem===1?" minute":" minutes"):"");
};
export function verdict(r) {
  if(r.net<0)return "One stop saves";
  if(!r.net)return "Same cash cost";
  return "Two stops save";
}
export function timeNote(r) {
  if(r.net<=0)return r.net===0?
    (r.minutes?"One stop costs the same and avoids "+duration(r.minutes)+".":"Both options cost the same in cash and time."):
    (r.minutes?"One stop is also "+duration(r.minutes)+" quicker.":"Both options take the same time.");
  if(!r.minutes)return "No extra time. You keep the full "+money(r.net)+" after travel.";
  if(r.target===null)return "Enter your own hourly target to compare the saving with the extra time.";
  if(!r.target)return "Your target is zero. Any cash saving meets it.";
  const extra=r.net-r.needed;
  const result=extra<0?"You’re "+money(-extra)+" short.":extra?"You’re "+money(extra)+" over.":"You meet the target.";
  return "Your target for "+duration(r.minutes)+" is "+money(r.needed)+". "+result;
}
export const hourlyText=r=>r.hourly===0?"under $0.01":money(r.hourly);
export function summary(r) {
  return [
    "One supermarket or two? (AUD)",
    "Best single shop "+money(r.one),
    "Two shops "+money(r.two)+" + "+money(r.travel)+" extra travel = "+money(r.billed),
    r.net?verdict(r)+" "+money(Math.abs(r.net))+" after travel.":"The cash totals tie.",
    "Extra time "+duration(r.minutes)+(r.hourly!==null?" · "+(r.hourly?"about ":"")+hourlyText(r)+" saved per extra hour":""),
    ...(r.target!==null&&r.minutes&&r.net>0?["Target "+money(r.target)+" per hour. "+timeNote(r)]:[])
  ].join("\n");
}
