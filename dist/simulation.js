(()=>{
 const root=document.querySelector('#simulacija');if(!root)return;
 const el=s=>document.querySelector(s),engine=BLSimulation;
 const simMap=L.map('simMap',{scrollWheelZoom:false,zoomControl:true,maxZoom:19,minZoom:9});tiles(simMap);
 const routeLayer=L.featureGroup().addTo(simMap),busLayer=L.featureGroup().addTo(simMap);
 const selectable=network.lines.filter(l=>network.services.some(s=>s.l.id===l.id&&s.confirmed&&s.stops.length>=2));
 el('#simLine').innerHTML=selectable.map(l=>'<option value="'+l.id+'">'+esc(l.n?'Linija '+l.n+' · '+l.name:l.name)+'</option>').join('');
 el('#simLine').value=String(selectable.find(l=>l.n==='13')?.id??selectable[0]?.id??'');
 el('#simTransport').value='bus';el('#simSpeed').value='60';el('#simDelay').value='0';el('#simRegime').value='0';el('#simDate').value=localNow()[0];
 let simMinute=480,baseMinute=480,playing=false,timer=null,lastTick=0,lastListMinute=-1,service=null,trip=null,tracks=null,busMarker=null,dayOverride=null;
 const simClock=Clock24.attach(el('#simHour'),el('#simMinute'),el('#simTime'),'08:00',v=>changeTime(R.toMinute(v)));
 function day(){return (dayOverride??R.dayType(el('#simDate').value||localNow()[0]))+Number(el('#simRegime').value)}
 function services(){return network.services.filter(s=>s.confirmed&&s.stops.length>=2&&s.l.id===+el('#simLine').value)}
 function vehicleIcon(s){return L.divIcon({className:'demo-bus-wrap',html:'<div class="demo-bus">'+busGlyph+'<strong>' +esc(s.l.n||'P')+'</strong><small>DEMO</small></div>',iconSize:[72,32],iconAnchor:[36,16]})}
 function terminalMarker(pt,letter,name,end){return L.marker(pt,{icon:L.divIcon({className:'sim-terminal-icon'+(end?' end':''),html:letter,iconSize:[25,25],iconAnchor:[12,12]}),zIndexOffset:-200,title:name}).addTo(routeLayer).bindPopup(esc(name))}
 function clearMap(){routeLayer.clearLayers();busLayer.clearLayers();tracks=null;busMarker=null}
 function center(){simMap.setView([44.7726,17.193],14)}
 function chooseDirection(preferred){
  let choices=services();
  el('#simDirection').innerHTML=choices.map(s=>'<option value="'+s.index+'">'+esc(s.stops[0].name+' → '+s.stops.at(-1).name)+'</option>').join('');
  el('#simDirection').value=String(choices.find(s=>s.index===preferred)?.index??choices[0]?.index??'');
  chooseDeparture();
 }
 function chooseDeparture(preferred){
  service=services().find(s=>s.index===+el('#simDirection').value)||null;
  let times=service?(service.dir.days[day()]||[]).filter(([_,flag])=>!flag).map(([t])=>t):[];
  times=[...new Set(times)].sort((a,b)=>a-b);
  el('#simDeparture').innerHTML=times.length?times.map(t=>'<option value="'+t+'">'+fmt(t)+'</option>').join(''):'<option value="">Nema potvrđenih polazaka</option>';
  if(!times.length){trip=null;drawRoute();return}
  const delay=+el('#simDelay').value,duration=Math.max(1,service.stops.at(-1).offset);
  let active=times.filter(t=>t+delay<=simMinute&&simMinute<=t+delay+duration).at(-1);
  let best=times.includes(preferred)?preferred:active??times.find(t=>t+delay>=simMinute)??times.at(-1);
  el('#simDeparture').value=String(best);
  selectTrip(best,active!==best&&preferred===undefined);
 }
 function selectTrip(planned,moveToStart=true){
  if(!service||!Number.isFinite(planned)){trip=null;drawRoute();return}
  trip={service,planned};baseMinute=planned;
  if(moveToStart)simMinute=Math.min(1439,planned);
  drawRoute();
 }
 function drawRoute(){
  clearMap();lastListMinute=-1;
  if(!service){center();draw(true);return}
  const path=engine.fullPath(service);
  if(path.length<2){center();draw(true);return}
  // Use the standard Leaflet overlay pane. A broad white outline keeps the path readable over roads.
  L.polyline(path,{color:'#fff',weight:13,opacity:1,interactive:false,lineCap:'round',lineJoin:'round',smoothFactor:0}).addTo(routeLayer);
  const remaining=L.polyline(path,{color:'#176be8',weight:8,opacity:1,interactive:false,lineCap:'round',lineJoin:'round',smoothFactor:0}).addTo(routeLayer);
  const travelled=L.polyline([path[0]],{color:'#8793a4',weight:8,opacity:1,interactive:false,lineCap:'round',lineJoin:'round',smoothFactor:0}).addTo(routeLayer);
  tracks={remaining,travelled};
  terminalMarker(path[0],'A','Polazište · '+service.stops[0].name,false);
  terminalMarker(path.at(-1),'B','Odredište · '+service.stops.at(-1).name,true);
  if(trip){busMarker=L.marker(path[0],{icon:vehicleIcon(service),zIndexOffset:1000,title:'DEMO – '+service.l.name}).addTo(busLayer);busMarker.bindPopup('DEMO',{autoPan:false})}
  fit(simMap,routeLayer,[45,45]);draw(true)
 }
 function updateClock(minute){
  el('#simClock').textContent=Clock24.value(minute);el('#simDateLabel').textContent=datestr(el('#simDate').value||localNow()[0])+' · '+dayLabels[day()];el('#simSpeedBadge').textContent=el('#simSpeed').value+'×';simClock.set(Clock24.value(minute));el('#simSlider').value=minute;
 }
 function draw(force=false){
  if(el('#simTransport').value==='tram')return;
  const minute=Math.floor(simMinute),changed=force||minute!==lastListMinute;
  if(changed){updateClock(minute);lastListMinute=minute}
  el('#simCount').textContent=trip?'1':'0';el('#simPlay').disabled=!trip;el('#simDeparture').disabled=!trip;el('#simFitAll').hidden=!tracks;
  if(!trip||!tracks){el('#simFocusTitle').textContent='Odabrana trasa';el('#simFocusStatus').textContent='Nema potvrđenih polazaka';el('#simStatus').textContent='Izaberi drugi dan ili smjer.';el('#simVehicles').innerHTML='';return}
  const s=trip.service,delay=+el('#simDelay').value,depart=trip.planned+delay,duration=Math.max(1,s.stops.at(-1).offset),elapsed=simMinute-depart;
  const parts=engine.splitPath(s,elapsed),next=s.stops.find(p=>p.offset>elapsed+0.01)||s.stops.at(-1);
  // The two colored paths meet exactly at the single vehicle position.
  tracks.travelled.setLatLngs(parts.travelled.length>1?parts.travelled:[]);
  tracks.remaining.setLatLngs(parts.remaining.length>1?parts.remaining:[]);
  busMarker.setLatLng(parts.pt);
  let status=elapsed<0?'Čeka polazak':elapsed>=duration?'Vozilo stiglo':'Napredak: '+Math.round(parts.progress*100)+'%';
  if(changed){
   const title=(s.l.n?'Linija '+s.l.n+' · ':'')+s.stops[0].name+' → '+s.stops.at(-1).name;
   el('#simFocusTitle').textContent=title;
   el('#simFocusStatus').textContent=status+(s.partial?' · Prikazan je dostupni dio trase.':'');
   el('#simStatus').textContent='Pratiš jedan odabrani polazak.';
   el('#simVehicles').innerHTML='<div class="sim-vehicle-row"><span class="bus-badge" style="--bus:#176be8">'+esc(s.l.n||'P')+'</span><span class="sim-vehicle-info"><b>'+esc(s.l.n?'Linija '+s.l.n:s.l.name)+'</b><small>'+esc(s.stops[0].name)+' → '+esc(s.stops.at(-1).name)+' · '+fmt(depart)+'</small><span>'+esc(elapsed>=duration?'Vozilo stiglo':'Sljedeće stajalište: '+next.name)+'</span></span><span class="sim-vehicle-time"><strong>'+fmt(depart+next.offset)+'</strong><small>'+(delay?'+'+delay+' min':'Demo vrijeme')+'</small></span></div>';
   busMarker.setPopupContent('<strong>DEMO · '+esc(title)+'</strong><br>'+esc(status)+'<br>'+esc('Sljedeće stajalište: '+next.name)+' · '+fmt(depart+next.offset));
  }
 }
 function setPlaying(on){
  playing=on&&!!trip;clearInterval(timer);timer=null;el('#simPlay').innerHTML=ic(playing?'pause':'play')+'<span>'+(playing?'Pauziraj':'Pokreni')+'</span>';icons();
  if(playing){let arrival=Math.min(1439,trip.planned+Number(el('#simDelay').value)+Math.max(1,service.stops.at(-1).offset));if(simMinute>=arrival)simMinute=trip.planned;lastTick=Date.now();timer=setInterval(()=>{let t=Date.now();simMinute=Math.min(arrival,simMinute+(t-lastTick)/60000*Number(el('#simSpeed').value));lastTick=t;draw();if(simMinute>=arrival)setPlaying(false)},150)}
 }
 function changeTime(t){setPlaying(false);simMinute=Math.max(0,Math.min(1439,t));draw(true)}
 function setMode(mode){
  el('#simTransport').value=mode;el('#simBusOption').setAttribute('aria-pressed',String(mode==='bus'));el('#simTramOption').setAttribute('aria-pressed',String(mode==='tram'));setPlaying(false);
  const tram=mode==='tram';
  el('#simBusControls').hidden=tram;el('#simRoutePanel').hidden=tram;el('#simDemoLabel').hidden=tram;el('#simFleet').hidden=tram;el('#simTram').hidden=!tram;el('#simTramMap').hidden=!tram;
  if(tram){clearMap();center();el('#simCount').textContent='0'}else chooseDirection();
  requestAnimationFrame(()=>simMap.invalidateSize());
 }
 el('#simTransport').onchange=()=>setMode(el('#simTransport').value);
 el('#simBusOption').onclick=()=>setMode('bus');el('#simTramOption').onclick=()=>setMode('tram');
 el('#simFitAll').onclick=()=>{if(tracks)fit(simMap,routeLayer,[45,45])};
 el('#simPlay').onclick=()=>setPlaying(!playing);
 el('#simReset').onclick=()=>{setPlaying(false);simMinute=baseMinute;draw(true)};
 el('#simSlider').oninput=()=>changeTime(+el('#simSlider').value);
 el('#simLine').onchange=()=>{setPlaying(false);chooseDirection()};
 el('#simDirection').onchange=()=>{setPlaying(false);chooseDeparture()};
 el('#simDeparture').onchange=()=>{setPlaying(false);selectTrip(+el('#simDeparture').value)};
 el('#simDate').onchange=()=>{dayOverride=null;setPlaying(false);chooseDeparture()};
 el('#simRegime').onchange=()=>{setPlaying(false);chooseDeparture()};
 el('#simDelay').onchange=()=>{setPlaying(false);draw(true)};
 el('#simSpeed').onchange=()=>{lastTick=Date.now();el('#simSpeedBadge').textContent=el('#simSpeed').value+'×'};
 window.BLDemo={open({line,direction,date,day:requestedDay,time}){
  setMode('bus');if(selectable.some(l=>l.id===line))el('#simLine').value=String(line);
  el('#simDate').value=date||localNow()[0];dayOverride=Number.isInteger(requestedDay)?requestedDay-requestedDay%2:null;el('#simRegime').value=String(requestedDay%2||0);el('#simDelay').value='0';simMinute=Math.max(0,Math.min(1439,time));
  chooseDirection(direction);chooseDeparture(time);simMinute=Math.max(0,Math.min(1439,time));draw(true);
  root.scrollIntoView({behavior:'smooth',block:'start'});requestAnimationFrame(()=>simMap.invalidateSize());
 }};
 chooseDirection();if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>simMap.invalidateSize()).observe(el('#simMap'));
})();
