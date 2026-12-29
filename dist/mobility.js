/* BL Go web v15. Reuses v11 routing, maps, dialog & timetable data intact. */
(()=>{
 const M=BLMobility,stops=M.catalogue(network,R),byId=new Map(stops.map(p=>[p.id,p]));
 const get=id=>document.getElementById(id),read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}},write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
 let stopFavorites=read('blgoFavoriteStops',[]);if(!Array.isArray(stopFavorites))stopFavorites=[];stopFavorites=stopFavorites.filter(id=>byId.has(id));
 let stopMode='all',nearPosition=null,limit=9,activeStopId=null,alertFeed={connected:false,alerts:[]};
 async function shareUrl(url,status){try{if(navigator.share){await navigator.share({title:'BL Go',url});status.textContent='Link je podijeljen.'}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);status.textContent='Link je kopiran.'}else throw Error()}catch(e){if(e.name!=='AbortError'){status.textContent='Kopiraj ovaj link:';let a=document.createElement('a');a.href=url;a.textContent=url;a.target='_blank';a.rel='noopener';status.append(' ',a)}}}
 function badgeList(p){let city=p.lines.filter(id=>lines[id].n),suburb=p.lines.length-city.length;return city.slice(0,6).map(id=>lineBadge(lines[id])).join('')+(city.length>6?'<small>+'+(city.length-6)+'</small>':'')+(suburb?'<span class="suburb-count">P × '+suburb+'</span>':'')}
 function favoriteButton(p){return '<button type="button" class="stop-heart heart" data-favorite-stop="'+p.id+'" aria-pressed="'+stopFavorites.includes(p.id)+'" aria-label="Omiljeno stajalište">'+ic('heart')+'</button>'}
 function renderStops(){
  let input=get('stopSearch').value,q=norm(input),list=stopMode==='favorites'?stops.filter(p=>stopFavorites.includes(p.id)):stops;
  if(stopMode==='nearby')list=nearPosition?M.nearStops(list,nearPosition.pt,R):[];
  if(q)list=list.filter(p=>norm(p.name).includes(q));
  if(q&&stopMode!=='nearby')list.sort((a,b)=>Number(norm(b.name)===q)-Number(norm(a.name)===q)||Number(norm(b.name).startsWith(q))-Number(norm(a.name).startsWith(q))||b.lines.length-a.lines.length);
  if(!q&&stopMode==='all')list=[...list].sort((a,b)=>b.lines.length-a.lines.length||a.name.localeCompare(b.name,'sr-Latn'));
  for(let [mode,id] of [['all','stopAll'],['nearby','stopNearby'],['favorites','stopFavorites']])get(id).setAttribute('aria-pressed',mode===stopMode);
  let status=stopMode==='nearby'&&!nearPosition?'Dozvoli lokaciju da pronađeš najbliža stajališta.':stopMode==='favorites'&&!list.length?'Sačuvaj stajalište dodirom na srce.':list.length+' · Stajališta'+(stopMode==='nearby'?' · udaljenost vazdušnom linijom':' · lokacije mogu biti orijentacione');
  get('stopStatus').textContent=status;
  get('stopResults').innerHTML=list.slice(0,limit).map(p=>'<div class="stop-card"><button type="button" class="stop-open" data-open-stop="'+p.id+'">'+ic('map-pin')+'<div><strong>'+esc(p.name)+'</strong><small>'+p.lines.length+' '+(p.lines.length===1?'linija':p.lines.length>=2&&p.lines.length<=4?'linije':'linija')+(p.approx?' · orijentaciona tačka':'')+(Number.isFinite(p.distance)?' · '+meters(p.distance):'')+'</small><div class="stop-badges">'+badgeList(p)+'</div></div></button>'+favoriteButton(p)+'</div>').join('')||'<p class="fine">Nema stajališta za odabrani filter.</p>';
  get('stopMore').hidden=list.length<=limit;icons();
 }
 function chooseMode(mode){stopMode=mode;limit=9;renderStops()}
 get('stopAll').onclick=()=>chooseMode('all');get('stopFavorites').onclick=()=>chooseMode('favorites');
 function locateNearby(){chooseMode('nearby');get('stopStatus').textContent='Tražim tvoju lokaciju…';getPosition(p=>{nearPosition=p;stopMode='nearby';get('stopSearch').value='';limit=9;renderStops();get('stajalista').scrollIntoView({behavior:'smooth',block:'start'})},msg=>{get('stopStatus').textContent=msg})}
 get('stopNearby').onclick=()=>nearPosition?chooseMode('nearby'):locateNearby();get('nearbyLocate').onclick=locateNearby;
 get('stopSearch').oninput=()=>{limit=9;renderStops()};get('stopMore').onclick=()=>{limit+=12;renderStops()};
 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-open-stop],[data-favorite-stop]');
  if(!b)return;
  if(b.dataset.openStop){openStop(b.dataset.openStop);return}
  let id=b.dataset.favoriteStop;if(!byId.has(id))return;stopFavorites=stopFavorites.includes(id)?stopFavorites.filter(v=>v!==id):[id,...stopFavorites];write('blgoFavoriteStops',stopFavorites);
  renderStops();$$('[data-favorite-stop="'+id+'"]').forEach(el=>el.setAttribute('aria-pressed',stopFavorites.includes(id)));renderAlerts()
 });
 function openStop(id,state={}){
  let p=byId.get(id);if(!p)return;activeStopId=id;
  let [dateNow]=localNow(),choice=state.date||dateNow;
  openBox(p.name,'<div class="stop-detail-head">'+favoriteButton(p)+'<button id="stopOrigin" class="outline">'+ic('route')+' Odavde putujem</button><button id="stopDestination" class="outline">'+ic('map-pin')+' Putujem ovdje</button><button id="stopShare" class="outline">'+ic('share-2')+' Podijeli stajalište</button></div><p id="stopShareStatus" class="fine" role="status"></p><div class="stop-layout"><div><div id="detail" aria-label="Mapa stajališta"></div><p class="fine">'+(p.approx?'Orijentaciona tačka; lokacija nije terenski potvrđena. ':'')+'Prikazane trase i stajališta mogu odstupati. '+p.lines.length+' '+(p.lines.length===1?'linija':p.lines.length>=2&&p.lines.length<=4?'linije':'linija')+'</p><div class="stop-share-box"><img src="qr/'+id+'.png" alt="QR kod stajališta" width="170" height="170"><p>Skeniraj za direktan pristup ovom stajalištu. Pristup sajtu i dalje može zahtijevati dozvolu.</p><a class="btn outline" href="qr/'+id+'.png" download="BL-Go-'+id+'.png">'+ic('download')+' Preuzmi QR kod</a></div></div><div><h3>Naredni polasci</h3><div class="stop-date-controls"><label>Datum<input type="date" id="stopDate" value="'+esc(choice)+'"></label><label>Prikaz<select id="stopWhen"><option value="upcoming">Naredni polasci</option><option value="all">Cijeli dan</option></select></label><div class="stop-day-flags"><label><input id="stopReduced" type="checkbox"> Redukovani raspored</label><label><input id="stopHoliday" type="checkbox"> Praznični raspored</label></div></div><p class="notice">Vrijeme na međustajalištu je procjena iz terminalnog reda vožnje, ne GPS podatak uživo. Posebni ili nesigurno očitani polasci nisu uključeni.</p><label class="stop-line-filter">Linija<select id="stopLineFilter"><option value="">Sve linije</option>'+p.lines.map(i=>'<option value="'+i+'">'+esc(lines[i].n?lines[i].n+' · '+lines[i].name:lines[i].name)+'</option>').join('')+'</select></label><div id="stopDepartureList"></div></div></div>','Stajalište',true);
  let m=mapDetail();pin(m,detailLayers,p.pt,'board',p.name);p.lines.forEach(i=>L.polyline(lines[i].path,{color:color(i),weight:3,opacity:.6,interactive:false}).addTo(detailLayers));m.setView(p.pt,15);requestAnimationFrame(()=>m.invalidateSize());
  function setPlanner(key){dialog.close();saved(false);setExplore(false);get('plannerTransport').value='bus';get('plannerTransport').onchange();selectPoint(key,{...p,kind:'stop'});get('mapa').scrollIntoView({behavior:'smooth',block:'start'});get(key==='origin'?'dest':'origin').focus({preventScroll:true})}
  get('stopOrigin').onclick=()=>setPlanner('origin');get('stopDestination').onclick=()=>setPlanner('dest');get('stopShare').onclick=()=>shareUrl(M.stopUrl(id),get('stopShareStatus'));
  get('stopReduced').checked=!!state.reduced;get('stopHoliday').checked=!!state.holiday;get('stopWhen').value=state.when||'upcoming';
  function options(){let [d,t]=localNow(),date=get('stopDate').value||d,day=(get('stopHoliday').checked?4:R.dayType(date))+Number(get('stopReduced').checked),minute=(date===d&&get('stopWhen').value==='upcoming')?R.toMinute(t):0;return {date,day,minute}}
  function drawDepartures(){
   let opt=options(),groups=M.departures(network,p,opt.day,opt.minute,R),lineFilter=get('stopLineFilter').value;if(lineFilter!=='')groups=groups.filter(g=>g.service.l.id===+lineFilter);
   function timeButton(g,d){return '<button type="button" class="stop-departure" data-stop-service="'+g.service.id+'" data-stop-minute="'+d.terminalTime+'"><strong>'+fmt(d.time)+'</strong><small>'+(d.estimated?'Procjena':'Terminal')+'</small></button>'}
   get('stopDepartureList').innerHTML=groups.length?groups.map(g=>{
    let s=g.service,heading='<div class="stop-service"><h3>'+lineBadge(s.l)+esc(s.l.name)+'</h3><p class="stop-direction">'+(g.canBoard?'Iz terminala: '+esc(s.dir.from)+(s.confirmed?' · prema '+esc(s.stops.at(-1).name):''):'Krajnje stajalište · '+esc(s.dir.from))+'</p>';
    if(!s.confirmed||!g.canBoard)return heading+'<p class="fine">'+(!s.confirmed?'Smjer nije dovoljno potvrđen za procjenu vremena.':'Autobus završava vožnju na ovom stajalištu.')+'</p><button class="outline compact" data-line="'+s.l.id+'">Otvori liniju</button></div>';
    let list=g.upcoming.slice(0,3),body=list.length?'<div class="stop-times">'+list.map(d=>timeButton(g,d)).join('')+'</div>':'<p class="fine">Nema narednih pouzdano očitanih polazaka u ovom režimu.</p>';
    if(g.all.length)body+='<p class="fine">Prvi: '+fmt(g.all[0].time)+' · Posljednji: '+fmt(g.all.at(-1).time)+'</p><details><summary>Svi polasci ('+g.all.length+')</summary><div class="stop-times">'+g.all.map(d=>timeButton(g,d)).join('')+'</div></details>';
    if(s.partial||g.excluded||g.uncertain)body+='<p class="fine">'+(s.partial?'Djelimična geometrija. ':'')+(g.excluded||g.uncertain?'Neki posebni ili nesigurni zapisi su izostavljeni.':'')+'</p>';
    return heading+body+'</div>'
   }).join(''):'<p class="fine">Za ovu tačku nema usklađenih podataka o smjerovima. Pogledaj dostupne linije u redu vožnje.</p>'+p.lines.map(i=>'<button class="outline compact" data-line="'+i+'">'+esc(lines[i].n||lines[i].name)+'</button>').join(' ');
   $$('[data-stop-service]').forEach(b=>b.onclick=()=>{let g=groups.find(g=>g.service.id===b.dataset.stopService);if(!g)return;showDeparture(g.service.l.id,g.service.index,opt.day,+b.dataset.stopMinute,false,{date:opt.date,board:g.stop.seq,origin:{...p,kind:'stop'}});let back=get('backDeparture');if(back){back.innerHTML=ic('chevron-left')+' Nazad na stajalište';icons();back.onclick=()=>openStop(id,{date:opt.date,reduced:opt.day%2,holiday:opt.day>=4&&R.dayType(opt.date)!==4,when:'upcoming'})}});icons()
  }
  for(let id of ['stopWhen','stopReduced','stopHoliday','stopLineFilter'])get(id).onchange=drawDepartures;get('stopDate').onchange=()=>{if(get('stopDate').value!==localNow()[0])get('stopWhen').value='all';drawDepartures()};
  drawDepartures()
 }
 get('shareBLGo').onclick=()=>shareUrl(M.BASE,get('appShareStatus'));
 // Network browsing: the existing planning map remains the single map source.
 const featured=[17,18,9,16,3],stopLayer=L.featureGroup().addTo(map);
 let exploring=false;
 function scopeLines(){let scope=get('networkScope').value;return lines.filter(l=>scope==='featured'?featured.includes(l.id):scope==='city'?!!l.n:scope==='suburb'?!l.n:true)}
 function populateLines(){let selection=get('networkLine').value,group=scopeLines();get('networkLine').innerHTML='<option value="">Sve iz grupe</option>'+group.map(l=>'<option value="'+l.id+'">'+esc(l.n?l.n+' · '+l.name:l.name)+'</option>').join('');get('networkLine').value=group.some(l=>String(l.id)===selection)?selection:''}
 function setExplore(on){exploring=on;get('networkPlan').setAttribute('aria-pressed',!on);get('networkExplore').setAttribute('aria-pressed',on);if(on){mapModeSet(null);get('mapInstruction').querySelector('span').textContent='Izaberi liniju ili stajalište za detalje.'}else mapModeSet(!selected.origin?'origin':!selected.dest?'dest':null)}
 function renderNetwork(refit=false){let group=scopeLines(),id=get('networkLine').value;if(id!=='')group=group.filter(l=>l.id===+id);
  mainNetwork.clearLayers();stopLayer.clearLayers();
  for(let l of group){let c=color(l.id),weight=group.length>20?3:5;
   L.polyline(l.path,{color:'#fff',weight:weight+3,opacity:.8,interactive:false}).addTo(mainNetwork);
   L.polyline(l.path,{color:c,weight,opacity:.85,bubblingMouseEvents:false,dashArray:l.approx?'7 5':null}).addTo(mainNetwork).on('click',e=>{if(!exploring&&mapMode)clickMap([e.latlng.lat,e.latlng.lng]);else showLine(l.id,true)});
   if(group.length<=6){let mid=l.path[Math.floor(l.path.length*.46)];L.marker(mid,{icon:L.divIcon({className:'line-label',html:'<span style="background:'+c+'">'+esc(l.n?'Linija '+l.n:'P')+'</span>',iconSize:[68,24],iconAnchor:[34,12]}),title:l.name}).addTo(mainNetwork).on('click',()=>{if(!exploring&&mapMode)clickMap(mid);else showLine(l.id,true)})}
  }
  if(get('networkStops').checked){let ids=new Set(group.map(l=>l.id));stops.filter(p=>p.lines.some(i=>ids.has(i))).forEach(p=>{L.circleMarker(p.pt,{radius:5,color:'#0b3759',fillColor:'#5eead4',weight:2,fillOpacity:.95,bubblingMouseEvents:false}).addTo(stopLayer).bindTooltip(esc(p.name)).on('click',()=>{if(!exploring&&mapMode)selectPoint(mapMode,{...p,kind:'stop'},false);else openStop(p.id)})})}
  get('networkStatus').textContent=group.length+' '+(group.length>=2&&group.length<=4?'linije':'linija')+' · isprekidane trase su orijentacione.';
  if(refit&&group.length)fit(map,mainNetwork,[30,30]);icons()
 }
 get('networkScope').onchange=()=>{populateLines();setExplore(true);renderNetwork(true)};
 get('networkLine').onchange=()=>{setExplore(true);renderNetwork(true)};
 get('networkStops').onchange=()=>{setExplore(true);renderNetwork()};
 get('networkPlan').onclick=()=>setExplore(false);
 get('networkExplore').onclick=()=>{setExplore(true);if(get('networkScope').value==='featured'){get('networkScope').value='all';populateLines();renderNetwork(true)}};
 get('mapShortcut').onclick=()=>{setExplore(true);get('networkScope').value='all';populateLines();renderNetwork(true)};
 for(let id of ['pickOrigin','pickDest','locate'])get(id).addEventListener('click',()=>{exploring=false;get('networkPlan').setAttribute('aria-pressed','true');get('networkExplore').setAttribute('aria-pressed','false')});
 for(let id of ['origin','dest'])get(id).addEventListener('input',()=>{exploring=false;get('networkPlan').setAttribute('aria-pressed','true');get('networkExplore').setAttribute('aria-pressed','false')});
 // Verified service notices only. No generated delays or false "all clear".
 function renderAlerts(){let f=alertFeed,filter=get('favoriteAlerts').checked,list=f.alerts;
  if(filter)list=list.filter(a=>a.lineIds.some(i=>favorites.includes(i))||a.stopIds.some(id=>stopFavorites.includes(id))||(!a.lineIds.length&&!a.stopIds.length));
  get('alertFeedStatus').textContent=f.connected?'Potvrđeni aktivni podaci · '+f.source:'BL Go trenutno nema potvrđene podatke o kašnjenjima i obustavama u realnom vremenu.';
  get('alertList').innerHTML=f.connected?(list.length?list.map(a=>'<div class="alert-item"><strong>'+esc(a.title)+'</strong><p>'+esc(a.message)+'</p><small>'+esc(new Date(a.validUntil).toLocaleString('sr-Latn-BA',{timeZone:'Europe/Sarajevo'}))+'</small></div>').join(''):'<p class="fine">Nema potvrđenih aktivnih obavještenja za odabrani filter.</p>'):'<p class="fine">Izvor obavještenja još nije povezan. Ovo nije potvrda da saobraćaj teče bez poteškoća.</p>';
 }
 get('favoriteAlerts').checked=!!read('blgoAlertFavorites',false);
 get('favoriteAlerts').onchange=()=>{write('blgoAlertFavorites',get('favoriteAlerts').checked);renderAlerts()};
 async function refreshAlerts(){try{let r=await fetch('api/v1/alerts.json',{cache:'no-store'});if(!r.ok)throw Error();alertFeed=M.validAlerts(await r.json())}catch{alertFeed={connected:false,alerts:[]}}renderAlerts()}
 document.addEventListener('click',e=>{if(e.target.closest('[data-heart]'))renderAlerts()});
 function deepLink(){let h=location.hash,match=h.match(/^#stajaliste=(s-[a-f0-9]{8})$/);if(match){if(byId.has(match[1]))openStop(match[1]);else openBox('Stajalište nije pronađeno','<p>Link više ne odgovara ovom snimku podataka. Pretraži aktuelna stajališta.</p><a href="#stajalista" class="btn" onclick="document.querySelector(\'dialog\').close()">Pretraži stajališta</a>');return}match=h.match(/^#linija=(\d+)$/);if(match&&lines[+match[1]])showLine(+match[1])}
 document.addEventListener('click',e=>{let b=e.target.closest('[data-share-line]');if(b&&lines[+b.dataset.shareLine])shareUrl(M.lineUrl(+b.dataset.shareLine),get('lineShareStatus'))});window.addEventListener('hashchange',deepLink);populateLines();renderNetwork();renderStops();renderAlerts();refreshAlerts();setInterval(refreshAlerts,60000);deepLink();
})();
