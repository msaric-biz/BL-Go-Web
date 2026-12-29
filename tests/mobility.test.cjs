const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),R=require('../dist/routing.js'),M=require('../dist/mobility-core.js');
const c=vm.createContext({});
vm.runInContext(fs.readFileSync('dist/lines.js','utf8')+';this.l=lines',c);vm.runInContext(fs.readFileSync('dist/schedule.js','utf8')+';this.s=schedules',c);
const network=R.prepare(c.l,c.s),stops=M.catalogue(network,R),data=JSON.parse(fs.readFileSync('dist/api/v1/network.json'));
assert.equal(stops.length,405);assert.equal(new Set(stops.map(p=>p.id)).size,405);assert.equal(data.lines.length,56);assert.equal(data.services.length,112);
assert.deepEqual(data.stops.map(p=>p.id),stops.map(p=>p.id));
for(const p of stops){
 assert.equal(M.stopId(p,R),p.id);assert(fs.existsSync('dist/qr/'+p.id+'.png'));assert(M.stopUrl(p.id).endsWith('#stajaliste='+p.id));
 for(let day=0;day<6;day++) {
  let groups=M.departures(network,p,day,600,R);
  for(let g of groups){let s=g.service;assert(p.lines.includes(s.l.id));if(!s.confirmed||!g.canBoard)assert.equal(g.all.length,0);
   for(let d of g.all){assert(s.dir.days[day].some(([t,f])=>t===d.terminalTime&&!f));assert.equal(d.time,d.terminalTime+g.stop.offset);if(!d.estimated)assert.equal(g.stop.k,s.startK)}
   assert(g.upcoming.every(x=>x.time>=600));assert(g.all.every((x,i)=>i===0||x.time>=g.all[i-1].time))
  }
 }
}
const p=stops.find(p=>p.name==='Centar - Pošta');assert(p);
assert.equal(M.nearStops(stops,p.pt,R)[0].distance,0);assert(M.departures(network,p,0,480,R).some(g=>g.upcoming.length));
const csv=M.exportTimetables(network,R);assert(csv.startsWith('\ufeff'));assert.equal(csv.split('\r\n').length,9076);assert(csv.includes('Radni dan - redovni'));
assert(M.exportStop(network,p,0,R).includes('PROCJENA'));
let t=Date.now(),a={title:'Test',message:'Test',confirmed:true,validFrom:new Date(t-60000).toISOString(),validUntil:new Date(t+60000).toISOString(),lineIds:[9],stopIds:[p.id]},payload={connected:true,source:'test',generatedAt:new Date(t).toISOString(),alerts:[a,{...a,confirmed:false},{...a,validUntil:new Date(t-1000).toISOString()}]};
assert.equal(M.validAlerts(payload,t).alerts.length,1);assert.equal(M.validAlerts({...payload,generatedAt:new Date(t-7200000).toISOString()},t).connected,false);
assert.equal(M.validAlerts(JSON.parse(fs.readFileSync('dist/api/v1/alerts.json')),t).connected,false);
console.log('Mobility v12: 405 deterministic stop IDs and QR assets, 56 routes, 112 services, valid estimated timetable departures across all six regimes, CSV exports, offline alert feed and freshness validation passed.');
