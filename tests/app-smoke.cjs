const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('dist/index.html','utf8'),registry=new Map(),dataNodes=[];
class E{
 constructor(tag='div'){this.tag=tag;this._html='';this.textContent='';this.value='';this.dataset={};this.style={};this.hidden=false;this.open=false;this.classList={toggle:()=>false,contains:()=>false};this.offsetHeight=50;this.checked=false}
 set innerHTML(v){this._html=v;parse(v)}
 get innerHTML(){return this._html}
 setAttribute(k,v){this[k]=v}
 append(b){}
 click(){if(this.onclick)this.onclick({preventDefault(){}})}
 showModal(){this.open=true}
 close(){this.open=false}
 scrollIntoView(){}
 focus(){}
 contains(){return false}
}
function parse(h){for(let mt of h.matchAll(/<(\w+)([^<>]*)>/g)){let [,tag,attrs]=mt,node=new E(tag);let id=attrs.match(/\bid="([^"]+)"/)?.[1];for(let m of attrs.matchAll(/data-([\w-]+)="([^"]*)"/g))node.dataset[m[1].replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=m[2];if(Object.keys(node.dataset).length)dataNodes.push(node);if(id)registry.set('#'+id,node)}}
parse(html);for(let k of ['dialog','nav','.fields','.data-state','#mapInstruction span','#city b','#suburb b'])registry.set(k,new E());
const doc={querySelector:s=>registry.get(s)||null,querySelectorAll:s=>{let m=s.match(/^\[data-([\w-]+)(?:="([^"]+)")?\]$/);return m?dataNodes.filter(n=>m[1].replace(/-([a-z])/g,(_,x)=>x.toUpperCase()) in n.dataset&&(m[2]===undefined||Object.values(n.dataset).includes(m[2]))):[]},addEventListener(){},createElement:t=>new E(t)};
const leaf=()=>({layers:[],addTo(g){g.layers?.push(this);return this},on(){return this},bindPopup(){return this},setContent(){return this},setLatLng(){return this},setLatLngs(p){this.points=p;return this},setPopupContent(){return this},removeLayer(l){this.layers=this.layers.filter(m=>m!==l)},getLatLng(){return [44.77,17.19]},openPopup(){return this},openOn(){return this},closePopup(){},getLayers(){return this.layers},clearLayers(){this.layers=[]},getBounds(){return {isValid:()=>true}},createPane(){},getPane(){return {style:{}}},setView(){return this},fitBounds(){return this},invalidateSize(){},zoomIn(){},zoomOut(){},remove(){}});
let ctx={console,document:doc,navigator:{},window:{},location:{hash:''},localStorage:{},onhashchange:null,innerWidth:1200,Intl,Date,AbortController,requestAnimationFrame:f=>f(),setTimeout:()=>{},setInterval:()=>{},clearInterval:()=>{},fetch:async()=>({ok:true,json:async()=>({source:'BL Go GPS',connected:false,vehicles:[],generatedAt:null})}),lucide:{createIcons(){}},L:{map:leaf,imageOverlay:leaf,tileLayer:leaf,featureGroup:leaf,polyline:leaf,circleMarker:leaf,marker:leaf,divIcon:x=>x,popup:leaf,DomEvent:{stopPropagation(){}}}};
vm.createContext(ctx);
for(let f of ['lines','schedule','routing','i18n','clock24','app','simulation-engine','simulation'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),ctx,{filename:f+'.js'});
vm.runInContext("selectPoint('origin',{...R.suggestions(network,'Autobuska stanica')[0],kind:'stop'},false);selectPoint('dest',{...R.suggestions(network,'Obilićevo')[0],kind:'stop'},false);$('#date').value='2026-12-23';$('#time').value='08:00';$('#planner').onsubmit({preventDefault(){}})",ctx);
assert(registry.get('#content').innerHTML.includes('trip-summary'),'plan results render');
assert(registry.get('#content').innerHTML.includes('Mapa odabranog putovanja'));
vm.runInContext("showLine(9,false,{date:'2026-12-23',dir:0,day:0})",ctx);
assert(registry.get('#scheduleView').innerHTML.includes('data-time='));
vm.runInContext("showDeparture(9,0,0,schedules[9][0].days[0][0][0],false,{date:'2026-12-23',origin:selected.origin})",ctx);
assert(registry.get('#departureStats').innerHTML.includes('Hod do stajališta'));
assert(registry.get('#departureStopList').innerHTML.includes('data-dep-stop'));
console.log('App logic smoke test passed: map selection, planner results, timetable, selected departure and walking details. DOM/Leaflet simulated, not browser visual QA.');

assert(registry.get('#timeHour').innerHTML.includes('23</option>'));
assert(registry.get('#timeMinute').innerHTML.includes('59</option>'));
vm.runInContext("window.BLDemo.open({line:9,date:'2026-12-23',day:0,time:480})",ctx);
assert.equal(registry.get('#simClock').textContent,'08:00');
assert.equal(registry.get('#simLine').value,'9');
registry.get('#simSlider').value='510';registry.get('#simSlider').oninput();
assert.equal(registry.get('#simClock').textContent,'08:30');
assert.equal(registry.get('#simTime').value,'08:30');
assert(registry.get('#simVehicles').innerHTML.includes('sim-vehicle-row'));
console.log('Simulation and 24-hour time smoke test passed.');

vm.runInContext("window.BLDemo.open({line:9,direction:0,date:'2026-12-23',day:0,time:schedules[9][0].days[0][0][0]})",ctx);
assert.equal(registry.get('#simFitAll').hidden,false);
assert(registry.get('#simFocusTitle').textContent.includes('Linija'));
const oldStatus=registry.get('#simFocusStatus').textContent;
registry.get('#simSlider').value=String(Number(registry.get('#simSlider').value)+5);
registry.get('#simSlider').oninput();
assert.notEqual(registry.get('#simFocusStatus').textContent,oldStatus);
registry.get('#simFitAll').onclick();
assert.equal(registry.get('#simFitAll').hidden,false);
assert.equal(registry.get('#simCount').textContent,'1');
assert.equal((registry.get('#simVehicles').innerHTML.match(/sim-vehicle-row/g)||[]).length,1);
registry.get('#simTransport').value='tram';registry.get('#simTransport').onchange();
assert.equal(registry.get('#simTram').hidden,false);
assert.equal(registry.get('#simBusControls').hidden,true);
assert.equal(registry.get('#simCount').textContent,'0');
registry.get('#simTransport').value='bus';registry.get('#simTransport').onchange();
assert.equal(registry.get('#simTram').hidden,true);
assert.equal(registry.get('#simBusControls').hidden,false);
assert.equal(registry.get('#simCount').textContent,'1');
registry.get('#plannerTransport').value='tram';registry.get('#plannerTransport').onchange();
assert.equal(registry.get('#plannerTram').hidden,false);
assert.equal(registry.get('#plannerBus').hidden,true);
registry.get('#plannerTransport').value='bus';registry.get('#plannerTransport').onchange();
assert.equal(registry.get('#plannerBus').hidden,false);
assert.equal(registry.get('#plannerTram').hidden,true);
console.log('Single bus focused tracking and transport mode smoke tests passed.');
