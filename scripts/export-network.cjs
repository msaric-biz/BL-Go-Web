const fs=require('node:fs'),vm=require('node:vm'),R=require('../dist/routing.js'),M=require('../dist/mobility-core.js');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync('dist/lines.js','utf8')+';this.l=lines',context);
vm.runInContext(fs.readFileSync('dist/schedule.js','utf8')+';this.s=schedules',context);
const network=R.prepare(context.l,context.s),stops=M.catalogue(network,R);
const sources=JSON.parse(fs.readFileSync('source-data/route-sources.json','utf8'));
fs.mkdirSync('dist/api/v1',{recursive:true});
fs.writeFileSync('dist/api/v1/network.json',JSON.stringify({schemaVersion:1,webVersion:M.VERSION,snapshotDate:M.SNAPSHOT,timezone:'Europe/Sarajevo',coordinateOrder:'lat,lng',disclaimer:'Digitized terminal timetable snapshot, not verified real-time data. Nonterminal times are estimates. Flags must be retained.',scheduleRegimes:['workday regular','workday reduced','Saturday regular','Saturday reduced','Sunday/holiday regular','Sunday/holiday reduced'],lines:network.lines.map(l=>({id:l.id,number:l.n||null,name:l.name,approx:!!l.approx,path:l.path})),stops:stops.map(p=>({id:p.id,name:p.name,pt:p.pt,approx:p.approx,lineIds:p.lines,url:M.stopUrl(p.id)})),services:network.services.map(s=>({id:s.id,lineId:s.l.id,directionIndex:s.index,terminal:s.dir.from,confirmed:s.confirmed,partial:s.partial,forward:s.forward,startK:s.startK,endK:s.endK,stops:s.stops.map(p=>({name:p.name,aliases:p.aliases,pt:p.pt,seq:p.seq,k:p.k,offsetMinutes:p.offset,estimated:true,approx:p.approx,stopIds:stops.filter(q=>q.lines.includes(s.l.id)&&p.aliases.some(n=>R.norm(n)===R.norm(q.name))&&R.distance(q.pt,p.pt)<140).map(q=>q.id)})),days:s.dir.days,uncertain:s.dir.uncertain})),sources}));
console.log('Exported network: '+stops.length+' points, '+network.services.length+' services');
