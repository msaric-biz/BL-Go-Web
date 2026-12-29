/* Shared deterministic stop IDs and timetable-only departures. No network calls. */
const BLMobility=(()=>{
 const VERSION='15',SNAPSHOT='2026-12-24',BASE='https://bl-go-banjaluka.poisedgiant32.chatgpt.site';
 function stopId(p,R){let s=R.norm(p.name)+'|'+p.pt.map(x=>Number(x).toFixed(5)).join(','),h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return 's-'+(h>>>0).toString(16).padStart(8,'0')}
 function catalogue(network,R){let result=network.catalogue.map(p=>({...p,id:stopId(p,R)}));if(new Set(result.map(p=>p.id)).size!==result.length)throw Error('Duplicate stop ID');return result}
 function nearStops(stops,pt,R){return stops.map(p=>({...p,distance:R.distance(pt,p.pt)})).sort((a,b)=>a.distance-b.distance||Number(a.approx)-Number(b.approx))}
 function servicesAt(network,stop,R){
  return network.services.filter(s=>stop.lines.includes(s.l.id)).map(service=>{
   let match=service.stops.filter(p=>p.aliases.some(n=>R.norm(n)===R.norm(stop.name))&&R.distance(p.pt,stop.pt)<140).sort((a,b)=>R.distance(a.pt,stop.pt)-R.distance(b.pt,stop.pt))[0];
   if(!match)return null;
   let terminal=match.seq===0&&match.k===service.startK&&match.aliases.some(n=>R.norm(n)===R.norm(service.dir.from));
   return {service,stop:match,terminal,canBoard:match.seq<service.stops.length-1};
  }).filter(Boolean)
 }
 function departures(network,stop,day,minute,R){
  let groups=servicesAt(network,stop,R).map(g=>{
   let {service,stop:p,terminal,canBoard}=g,all=[];
   if(service.confirmed&&canBoard)all=(service.dir.days[day]||[]).filter(([t,flag])=>!flag&&Number.isFinite(t)).map(([t])=>({terminalTime:t,time:t+p.offset,estimated:!terminal})).sort((a,b)=>a.time-b.time);
   return {...g,all,upcoming:all.filter(d=>d.time>=minute),excluded:(service.dir.days[day]||[]).filter(([_,f])=>f).length,uncertain:service.dir.uncertain?.[day]||0};
  });
  return groups.sort((a,b)=>(a.upcoming[0]?.time??Infinity)-(b.upcoming[0]?.time??Infinity)||a.service.l.id-b.service.l.id||a.service.index-b.service.index)
 }
 function stopUrl(id){return BASE+'/#stajaliste='+encodeURIComponent(id)}
 function lineUrl(id){return BASE+'/#linija='+encodeURIComponent(id)}
 const regimeLabels=['Radni dan - redovni','Radni dan - redukovani','Subota - redovni','Subota - redukovani','Nedjelja/praznik - redovni','Nedjelja/praznik - redukovani'];
 function csv(rows){return '\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n')}
 function exportTimetables(network,R){
  let rows=[['Linija','Naziv','Terminal','Režim','Planirani terminalni polazak','Poseban ili nesiguran','Snimak podataka']];
  for(let s of network.services)s.dir.days.forEach((list,i)=>list.forEach(([t,f])=>rows.push([s.l.n||'Prigradska',s.l.name,s.dir.from,regimeLabels[i],R.clock(t),f?'DA':'NE',SNAPSHOT])));
  return csv(rows)
 }
 function exportStop(network,stop,day,R){let rows=[['Stajalište','Linija','Smjer od terminala','Odabrani režim','Vrijeme','Tip','Snimak podataka']];
  for(let g of departures(network,stop,day,0,R))for(let d of g.all)rows.push([stop.name,g.service.l.n||g.service.l.name,g.service.dir.from,regimeLabels[day],R.clock(d.time),d.estimated?'PROCJENA':'TERMINALNI RED VOŽNJE',SNAPSHOT]);return csv(rows)}
 function validAlerts(data,now=Date.now()){
  if(!data||data.connected!==true||!Array.isArray(data.alerts)||typeof data.source!=='string')return {connected:false,alerts:[]};
  let t=Date.parse(data.generatedAt);if(!Number.isFinite(t)||t>now+30000||now-t>3600000)return {connected:false,alerts:[]};
  return {connected:true,source:data.source,generatedAt:data.generatedAt,alerts:data.alerts.filter(a=>a&&a.confirmed===true&&typeof a.title==='string'&&typeof a.message==='string'&&Number.isFinite(Date.parse(a.validFrom))&&Date.parse(a.validFrom)<=now&&Number.isFinite(Date.parse(a.validUntil))&&Date.parse(a.validUntil)>now&&Array.isArray(a.lineIds)&&Array.isArray(a.stopIds))};
 }
 return {VERSION,SNAPSHOT,BASE,stopId,catalogue,nearStops,servicesAt,departures,stopUrl,lineUrl,exportTimetables,exportStop,validAlerts}
})();
if(typeof module!=='undefined')module.exports=BLMobility;
