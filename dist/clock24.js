const Clock24=(()=>{
 const pad=v=>String(v).padStart(2,'0');
 function value(n){const t=Math.max(0,Math.min(1439,Math.floor(Number(n)||0)));return pad(Math.floor(t/60))+':'+pad(t%60)}
 function attach(h,m,hidden,start='08:00',onChange=()=>{}){
  h.innerHTML=Array.from({length:24},(_,i)=>'<option value="'+pad(i)+'">'+pad(i)+'</option>').join('');
  m.innerHTML=Array.from({length:60},(_,i)=>'<option value="'+pad(i)+'">'+pad(i)+'</option>').join('');
  function set(v){let parts=String(v).split(':'),hh=Number(parts[0]),mm=Number(parts[1]);if(parts.length!==2||!Number.isInteger(hh)||!Number.isInteger(mm)||hh<0||hh>23||mm<0||mm>59){hh=8;mm=0}h.value=pad(hh);m.value=pad(mm);hidden.value=h.value+':'+m.value;return hidden.value}
  function change(){set(h.value+':'+m.value);onChange(hidden.value)}
  h.onchange=change;m.onchange=change;set(start);return {set,value:()=>hidden.value}
 }
 return {attach,value}
})();
if(typeof module!=='undefined')module.exports=Clock24;
