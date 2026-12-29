// Timetable-based animation only. Never uses or publishes vehicle GPS data.
const BLSimulation=(()=>{
 function coordinate(service,elapsed){
  const {l,startK,endK,forward}=service,acc=l.acc;
  const total=service.stops.at(-1).offset||1;
  const progress=Math.max(0,Math.min(1,elapsed/total));
  const target=acc[startK]+(acc[endK]-acc[startK])*progress;
  let low=Math.min(startK,endK),high=Math.max(startK,endK);
  while(high-low>1){const m=(low+high)>>1;if(acc[m]<=target)low=m;else high=m}
  const k=low,j=high,a=l.path[k],b=l.path[j],f=Math.max(0,Math.min(1,(target-acc[k])/(acc[j]-acc[k]||1)));
  return {pt:[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],progress,k,j};
 }
 function fullPath(service){
  const {l,startK,endK}=service;
  const path=l.path.slice(Math.min(startK,endK),Math.max(startK,endK)+1);
  return startK<=endK?path:path.reverse();
 }
 // Use the interpolated bus position as the shared end of the travelled
 // polyline and beginning of the remaining polyline, in either direction.
 function splitPath(service,elapsed){
  const {l,startK,endK}=service,{pt,progress,k,j}=coordinate(service,elapsed);
  const path=fullPath(service);
  if(progress<=0)return {travelled:[path[0]],remaining:path,pt,progress};
  if(progress>=1)return {travelled:path,remaining:[path.at(-1)],pt,progress};
  if(startK<=endK)return {travelled:[...l.path.slice(startK,k+1),pt],remaining:[pt,...l.path.slice(j,endK+1)],pt,progress};
  return {travelled:[...l.path.slice(j,startK+1).reverse(),pt],remaining:[pt,...l.path.slice(endK,k+1).reverse()],pt,progress};
 }
 function active(services,day,time,delay=0){
  const result=[];
  for(let service of services){
   if(!service.confirmed||service.stops.length<2)continue;
   const duration=Math.max(1,service.stops.at(-1).offset);
   for(let [planned,flag] of service.dir.days[day]||[]){
    if(flag)continue;
    const depart=planned+delay,elapsed=time-depart;
    if(elapsed<0||elapsed>duration)continue;
    const position=coordinate(service,elapsed);
    const next=service.stops.find(p=>p.offset>elapsed+0.01)||service.stops.at(-1);
    result.push({id:service.id+'-'+planned,service,planned,depart,arrival:depart+duration,elapsed,delay,next,nextTime:depart+next.offset,...position});
   }
  }
  return result;
 }
 return {coordinate,active,fullPath,splitPath}
})();
if(typeof module!=='undefined')module.exports=BLSimulation;
