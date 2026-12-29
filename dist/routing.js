// BL Go — local routing over the stored bus network. Timetables are terminal
// departures, not GPS observations. Walking geometry is a straight-line estimate.
const BLRouter=(()=>{
 const cy={а:'a',б:'b',в:'v',г:'g',д:'d',ђ:'dj',е:'e',ж:'ž',з:'z',и:'i',ј:'j',к:'k',л:'l',љ:'lj',м:'m',н:'n',њ:'nj',о:'o',п:'p',р:'r',с:'s',т:'t',ћ:'ć',у:'u',ф:'f',х:'h',ц:'c',ч:'č',џ:'dž',ш:'š'};
 const norm=s=>String(s??'').toLowerCase().replace(/[а-яђјљњћџ]/g,c=>cy[c]||c).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'dj').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()
 const distance=(a,b)=>{let rad=Math.PI/180,dlat=(b[0]-a[0])*rad,dlon=(b[1]-a[1])*rad,x=Math.sin(dlat/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin(dlon/2)**2;return 6371000*2*Math.atan2(Math.sqrt(x),Math.sqrt(Math.max(0,1-x)))}
 const walking=(a,b)=>{let straight=distance(a,b);let meters=straight<25?0:Math.round(straight*1.25);return {a,b,meters,mins:meters?Math.max(1,Math.ceil(meters/75)):0}}
 const clock=n=>{if(n===null||n===undefined||!Number.isFinite(n))return '—';let v=((Math.round(n)%1440)+1440)%1440;return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')+(n>=1440?' (+1 dan)':'')}
 const toMinute=x=>{let [h,m]=String(x||'').split(':').map(Number);return h*60+m}
 const dayType=date=>{let d=new Date(date+'T12:00:00').getDay();return d===0?4:d===6?2:0}
 const routeName=l=>l.n?'Linija '+l.n:l.name;
 function nearestIndex(path,p){let k=0,b=Infinity;for(let i=0;i<path.length;i++){let d=distance(p,path[i]);if(d<b){k=i;b=d}}return {k,d:b}}
 function prepare(lines,schedules){
  const catalogue=[],services=[];
  lines.forEach((l,id)=>{
   l.id=id;const path=l.path,acc=[0];for(let i=1;i<path.length;i++)acc.push(acc[i-1]+distance(path[i-1],path[i]));l.acc=acc;
   let entries=Object.entries(l.stops).map(([name,pt])=>({name,pt,approx:false})),names=l.name.split(' – '),ends=[names[0],names.at(-1)];
   // Terminal aliases are based on the available line geometry, rather than
   // inventing intermediate stop coordinates.
   ends.forEach((name,i)=>{let pt=i?path.at(-1):path[0];if(!entries.some(e=>norm(e.name)===norm(name)&&distance(e.pt,pt)<150))entries.push({name,pt,approx:true})});
   let points=entries.map(e=>{let n=nearestIndex(path,e.pt);return {...e,k:n.k,d:acc[n.k],off:n.d,lid:id}}).filter(e=>e.off<400).sort((a,b)=>a.k-b.k||Number(a.approx)-Number(b.approx));
   // Collapse aliases at identical map positions, while keeping a searchable alias.
   const groups=[];
   for(let p of points){let last=groups.at(-1);if(last&&Math.abs(p.d-last.d)<23&&distance(p.pt,last.pt)<45){if(!last.aliases.includes(p.name))last.aliases.push(p.name);if(last.approx&&!p.approx){last.name=p.name;last.pt=p.pt;last.approx=false}}else groups.push({...p,aliases:[p.name]})}
   l.points=groups;
   for(let p of groups)for(let name of p.aliases){
    let old=catalogue.find(x=>norm(x.name)===norm(name)&&distance(x.pt,p.pt)<140);
    if(old){if(!old.lines.includes(id))old.lines.push(id);if(old.approx&&!p.approx){old.approx=false;old.pt=p.pt}}
    else catalogue.push({name,pt:p.pt.slice(),approx:p.approx,lines:[id]});
   }
   let dirs=schedules[id];if(!dirs||dirs.length!==2)return;
   // Explicitly known unresolved discrepancies in the source data, including a
   // circular route whose reverse alignment cannot be inferred from a polyline.
   const unresolved=[10,13,16,23,38];
   const reverseFirst=[1,2,11,17,25].includes(id);
   function nearestPoint(k){return groups.reduce((a,p)=>Math.abs(p.k-k)<Math.abs(a.k-k)?p:a,groups[0])}
   dirs.forEach((dir,index)=>{
    let forward=index===0?!reverseFirst:reverseFirst,startK=forward?0:path.length-1,endK=forward?path.length-1:0,confirmed=!unresolved.includes(id),partial=false;
    if(id===0){let ort=groups.find(p=>p.aliases.some(n=>norm(n).includes('ortopedija')));if(ort){if(index===0){forward=true;startK=ort.k;endK=path.length-1}else{forward=false;startK=path.length-1;endK=ort.k}}else confirmed=false}
    if(id===10&&index===0){forward=false;startK=path.length-1;endK=0;confirmed=true;partial=true}
    if(id===31&&index===1){let b=groups.find(p=>p.aliases.some(n=>norm(n)==='bistrica'));if(b){forward=false;startK=b.k;endK=0}else confirmed=false}
    if(id===38&&index===0){confirmed=true;partial=true}
    let ordered=groups.filter(p=>forward?p.k>=startK&&p.k<=endK:p.k<=startK&&p.k>=endK);
    if(!forward)ordered.reverse();
    if(ordered.length<2){ordered=[nearestPoint(startK),nearestPoint(endK)];confirmed=false}
    const speed=l.n?20:27,originDistance=acc[startK];
    let stops=ordered.map((p,i)=>({...p,seq:i,offset:Math.max(0,Math.round(Math.abs(p.d-originDistance)/(speed*1000/60)))}));
    const service={id:id+'-'+index,l,dir,index,forward,startK,endK,confirmed,partial,stops};
    services.push(service);
   })
  });
  catalogue.sort((a,b)=>a.name.localeCompare(b.name,'sr-Latn'));return {lines,schedules,catalogue,services}
 }
 function suggestions(network,q){let n=norm(q);let list=network.catalogue.filter(p=>!n||norm(p.name).includes(n));list.sort((a,b)=>Number(norm(b.name)===n)-Number(norm(a.name)===n)||Number(norm(b.name).startsWith(n))-Number(norm(a.name).startsWith(n))||b.lines.length-a.lines.length);return list}
 function near(service,pt,max=1200,count=4){return service.stops.map(p=>({p,w:walking(pt,p.pt),raw:distance(pt,p.pt)})).filter(x=>x.raw<=max).sort((a,b)=>a.raw-b.raw||Number(a.p.approx)-Number(b.p.approx)).slice(0,count)}
 function nextLeg(service,board,alight,ready,day,terminalOverride){
  if(!service.confirmed||board.seq>=alight.seq)return null;
  let times=service.dir.days[day]||[];
  let t=terminalOverride===undefined?times.find(([v,flag])=>!flag&&v+board.offset>=ready)?.[0]:terminalOverride;
  if(t===undefined)return null;
  const start=t+board.offset,end=t+alight.offset;
  return {service,board,alight,start,end,terminalTime:t,ride:end-start,wait:Math.max(0,start-ready),ready}
 }
 function path(leg){let {board,alight,service}=leg,p=service.l.path.slice(Math.min(board.k,alight.k),Math.max(board.k,alight.k)+1);return service.forward?p:p.reverse()}
 function plan(network,origin,destination,t,day,directOnly=false){
  const usable=network.services.filter(s=>s.confirmed),starts=usable.map(s=>({s,list:near(s,origin.pt)})).filter(x=>x.list.length),ends=usable.map(s=>({s,list:near(s,destination.pt)})).filter(x=>x.list.length),results=[];
  const add=(legs,w1,w2,transfers)=>{let finish=legs.at(-1).end+w2.mins,walk=w1.mins+w2.mins+transfers.reduce((a,x)=>a+x.mins,0);return {legs,walkIn:w1,walkOut:w2,transfers,end:finish,start:t,duration:finish-t,walk,ride:legs.reduce((a,l)=>a+l.ride,0),wait:legs.reduce((a,l)=>a+l.wait,0),key:legs.map(l=>l.service.id).join('|')}};
  for(const x of starts)for(const y of ends){
   if(x.s===y.s){
    let candidates=[];
    for(let a of x.list)for(let b of y.list){let leg=nextLeg(x.s,a.p,b.p,t+a.w.mins,day);if(leg)candidates.push(add([leg],a.w,b.w,[]))}
    candidates.sort(compare);if(candidates.length)results.push(candidates[0])
   }else if(!directOnly&&x.s.l.id!==y.s.l.id){
    // Only consider geographically plausible transfer stops; actual connecting
    // pedestrian route must be verified in the field.
    let best=null;
    for(let a of x.list)for(let b of y.list){
     for(let p of x.s.stops){if(p.seq<=a.p.seq)continue;let g=nextLeg(x.s,a.p,p,t+a.w.mins,day);if(!g)continue;if(best&&g.end>best.end)continue;
      for(let q of y.s.stops){if(q.seq>=b.p.seq||distance(p.pt,q.pt)>250)continue;let tr=walking(p.pt,q.pt);let ready=g.end+tr.mins+2,h=nextLeg(y.s,q,b.p,ready,day);if(!h)continue;let j=add([g,h],a.w,b.w,[{...tr,buffer:2}]);j.wait+=2;if(!best||compare(j,best)<0)best=j}
     }
    }
    if(best)results.push(best)
   }
  }
  const distinct=results.sort(compare);
  // Do not hide a direct result behind many nearly-identical transfers.
  let top=distinct.slice(0,6),direct=distinct.find(j=>j.legs.length===1);
  if(direct&&!top.includes(direct)){top[top.length-1]=direct;top.sort(compare)}
  return {journeys:top,nearOrigin:network.catalogue.map(p=>({...p,distance:distance(origin.pt,p.pt)})).sort((a,b)=>a.distance-b.distance).slice(0,3),nearDestination:network.catalogue.map(p=>({...p,distance:distance(destination.pt,p.pt)})).sort((a,b)=>a.distance-b.distance).slice(0,3)}
 }
 function compare(a,b){return a.end-b.end||a.legs.length-b.legs.length||a.walk-b.walk||a.ride-b.ride}
 return {norm,distance,walking,clock,toMinute,dayType,routeName,prepare,suggestions,near,nextLeg,path,plan}
})();
if(typeof module!=='undefined')module.exports=BLRouter;
