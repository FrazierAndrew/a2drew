'use strict';
const $ = id => document.getElementById(id);
const number = value => Math.round(value).toLocaleString();
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => '<a href="'+escapeText(url)+'">'+escapeText(label)+'</a>';
const colors = {Easy:'#287453', Moderate:'#ad671d', Hard:'#8e354b'};
const land = {
 park:'https://mountaintrails.org/', round:'https://mountaintrails.org/trail/round-valley/',
 rail:'https://stateparks.utah.gov/parks/historic-union-pacific-rail-trail/',
 deer:'https://stateparks.utah.gov/parks/deer-creek/', jord:'https://stateparks.utah.gov/parks/jordanelle/things-to-do/',
 midway:'https://stateparks.utah.gov/parks/wasatch-mountain/things-to-do/',
 forest:'https://www.fs.usda.gov/r04/uinta-wasatch-cache', heber:'https://www.gohebervalley.com/'
};
const manager = r => land[({'Reservoir':r.name.startsWith('Deer')?'deer':'jord','Park City paths':r.name.startsWith('Farm')?'park':'rail','Heber foothills':'heber','Round Valley':'round','Midway':'midway','Alpine Loop':'forest','Western Uintas':'forest'})[r.region] || 'park'];
const photosByRegion = {'Midway':'midway','Heber foothills':'midway','Reservoir':'lake','Park City paths':'park','Round Valley':'park','Alpine Loop':'alpine','Western Uintas':'uintas','Park City mountains':'ridge'};
const defaults = {target:10,climb:1200,pace:12,favorites:{},completed:{},notes:{}};
let prefs = {...defaults}, routes=[], photos={}, selected, visible=[], map, group, mark, selectedLine;
try { Object.assign(prefs,JSON.parse(localStorage.getItem('heber-trails-v1'))); } catch {}
function save(){try {localStorage.setItem('heber-trails-v1',JSON.stringify(prefs));}catch{$('status').textContent='Browser storage is unavailable. Changes will last for this visit.';}}
function fit(r){return Math.max(0,Math.min(100,Math.round(100-3*Math.abs(r.miles-prefs.target)-18*Math.abs(r.gain-prefs.climb)/Math.max(700,prefs.climb)+(r.scenic==='Panoramic'?3:0))));}
const winterMonth = () => [11,12,1,2,3,4].includes(Number(new Intl.DateTimeFormat('en-US',{month:'numeric',timeZone:'America/Denver'}).format(new Date())));
const collections = {
 'All routes':()=>true,'Best overall':r=>fit(r)>=75,'Under 5 miles':r=>r.miles<5,'5–10 miles':r=>r.miles>=5&&r.miles<10,'10–15 miles':r=>r.miles>=10&&r.miles<15,'15–20+ miles':r=>r.miles>=15,'Winter options':r=>r.winter==='Winter candidate','Mountain runs':r=>r.mountain,'Flat endurance':r=>r.gain/r.miles<65&&r.miles>=5,'Most scenic':r=>r.scenic==='Panoramic','Hidden gems':r=>['Rivendell to Riverview','Horse Flat','Spring Creek to Stealth','Willow Hollow'].includes(r.name),'Build mileage':r=>r.miles>prefs.target&&r.miles<=Math.max(prefs.target+4,prefs.target*1.2),'Favorites':r=>prefs.favorites[r.name],'Completed':r=>prefs.completed[r.name]
};
const sorts={'Personal fit':(a,b)=>fit(b)-fit(a),'Distance':(a,b)=>a.miles-b.miles,'Elevation gain':(a,b)=>a.gain-b.gain,'Drive time':(a,b)=>a.drive-b.drive,'Scenery':(a,b)=>b.scenic.localeCompare(a.scenic),'Technical difficulty':(a,b)=>a.steep-b.steep};
function options(node,values){node.replaceChildren(...values.map(v=>new Option(v,v)));}
const filterValues={'Difficulty':['Easy','Moderate','Hard'],'Surface':['Paved','Unpaved','Mixed'],'Route type':['Loop','Out and back'],'Winter':['Winter candidate','Check local access','Snow-season backcountry'],'Technical':['Smooth','Rolling','Steep / uneven'],'Scenery':['Panoramic','Local landscape'],'Max miles':[5,10,13,15,20],'Max climb (ft)':[500,1000,1500,2000,3000],'Max drive (min)':[15,30,45,60]};
const filters={};
function matches(r){
 const v=k=>filters[k].value;
 return collections[$('collection').value](r) && (r.name+' '+r.region+' '+r.head).toLowerCase().includes($('search').value.trim().toLowerCase()) &&
 [['Difficulty',r.difficulty],['Surface',r.surface],['Route type',r.shape],['Winter',r.winter],['Technical',r.tech],['Scenery',r.scenic]].every(([k,x])=>v(k)==='Any'||v(k)===x) &&
 [['Max miles',r.miles],['Max climb (ft)',r.gain],['Max drive (min)',r.drive]].every(([k,x])=>v(k)==='Any'||x<=Number(v(k)));
}
function stats(r){
 let up=0,down=0,level=0,steep=0,at=0;
 for(let i=1;i<r.profile.length;i++){
  const [mile,z]=r.profile[i], [prev,low]=r.profile[i-1],dist=mile-prev;
  if(dist<=0)continue;
  const grade=(z-low)/(5280*dist);
  if(grade>.03)up+=dist;else if(grade<-.03)down+=dist;else level+=dist;
  let j=i-1;while(j>0&&mile-r.profile[j][0]<.25)j--;
  const span=mile-r.profile[j][0],slope=(z-r.profile[j][1])/(5280*span);
  if(span>=.23&&slope>steep){steep=slope;at=r.profile[j][0];}
 }
 r.up=up;r.down=down;r.level=level;r.steep=steep;r.at=at;
 r.mountain=['Western Uintas','Alpine Loop','Park City mountains'].includes(r.region);
 r.winter=['Round Valley','Park City paths'].includes(r.region)?'Winter candidate':r.mountain?'Snow-season backcountry':'Check local access';
 r.scenic=r.mountain||r.region==='Reservoir'||r.name.includes('overlook')?'Panoramic':'Local landscape';
 r.tech=r.surface==='Paved'||r.gain/r.miles<55?'Smooth':steep>.13?'Steep / uneven':'Rolling';
 r.difficulty=r.gain>1800||r.miles>=15||steep>.19?'Hard':r.miles>=5||r.gain>400?'Moderate':'Easy';
}
function initMap(){
 map=L.map('map',{scrollWheelZoom:false,preferCanvas:true}).setView([40.54,-111.45],11);
 const esri=(type,attr)=>L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/'+type+'/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,attribution:attr});
 const terrain=esri('World_Topo_Map','Esri, USGS, NOAA and contributors').addTo(map);
 L.control.layers({'Terrain':terrain,'Satellite':esri('World_Imagery','Imagery © Esri and imagery providers'),'Standard':L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})},null,{collapsed:false}).addTo(map);
 L.control.scale({imperial:true,metric:false}).addTo(map);group=L.layerGroup().addTo(map);
}
function frame(points){if(points.length)map.fitBounds(L.latLngBounds(points),{padding:[24,24],maxZoom:15,animate:false});}
function lines(){
 group.clearLayers();
 visible.forEach(r=>L.polyline(r.path,{color:colors[r.difficulty],weight:4,opacity:.75}).bindTooltip(r.name).addTo(group).on('click',()=>choose(r)));
}
function list(){
 $('list').replaceChildren(...visible.map(r=>{
  const b=document.createElement('button');b.className='route';b.setAttribute('aria-pressed',String(r===selected));
  b.innerHTML='<strong>'+escapeText(r.name)+'</strong><small>'+r.miles+' mi · '+number(r.gain)+' ft ↑ · '+r.drive+' min drive</small>';
  b.onclick=()=>choose(r);return b;
 }));
 $('count').textContent=visible.length?visible.length+' matching run'+(visible.length===1?'':'s'):'No matches. Try widening your filters.';
}
function refresh(){
 visible=routes.filter(matches).sort(sorts[$('sort').value]);lines();
 choose(visible.includes(selected)?selected:visible[0],false);
 if(visible.length)frame(visible.flatMap(r=>r.path));
}
function profile(r){
 const w=600,h=158,bottom=127,left=45,right=590,top=14,z=r.profile.map(p=>p[1]);
 const lo=Math.floor(Math.min(...z)/100)*100,hi=Math.max(lo+100,Math.ceil(Math.max(...z)/100)*100);
 const last=r.profile.at(-1)[0],x=m=>left+(right-left)*m/last,y=v=>bottom-(bottom-top)*(v-lo)/(hi-lo);
 const points=r.profile.map(([m,v])=>x(m).toFixed(1)+','+y(v).toFixed(1)).join(' ');
 const ticks=[0,.25,.5,.75,1].map(f=>'<text x="'+x(last*f)+'" y="148" text-anchor="'+(f===1?'end':'middle')+'">'+(last*f).toFixed(1)+' mi</text>').join('');
 return '<svg class="chart" role="img" aria-label="Elevation in feet over the full route in miles" viewBox="0 0 '+w+' '+h+'"><polygon points="'+left+','+bottom+' '+points+' '+right+','+bottom+'" fill="#b7c9ae"/><polyline points="'+points+'" fill="none" stroke="#41664f" stroke-width="2"/><text x="2" y="19">'+number(hi)+'</text><text x="2" y="127">'+number(lo)+'</text>'+ticks+'</svg>';
}
function choose(r,zoom=true){
 selected=r;list();
 $('detail-link').hidden=!r; if(r)$('detail-link').textContent=r.name+' details';
 if(selectedLine)selectedLine.remove();if(mark)mark.remove();
 if(!r){$('detail').replaceChildren();return;}
 selectedLine=L.polyline(r.path,{weight:6,color:colors[r.difficulty],opacity:1}).addTo(map).bindTooltip(r.name);
 mark=L.circleMarker(r.parking,{radius:6,fillColor:'#fff',fillOpacity:1,color:'#283d30',weight:3}).addTo(map).bindTooltip(r.head);
 if(zoom)frame([...r.path,r.parking]);
 detail(r);
}
function detail(r){
 const photo=photos[photosByRegion[r.region]], winter=r.winter==='Snow-season backcountry'?'Summer to early fall. Snow and seasonal road closures can prevent trailhead access.':r.winter==='Winter candidate'?'Year-round candidate when the surface is firm. Check grooming and permitted winter uses.':'Spring to fall. Check for snow, ice and muddy tread before driving.';
 const restroom=r.head.includes('Longview')?'Ross Creek has vault toilets.':r.head.includes('Rock Cliff')?'Restrooms in the recreation area are seasonal.':'Restroom availability unverified.';
 const parkingNote=r.region==='Round Valley'&&r.head!=='Quinns'?'Neighborhood parking is limited. Use a signed public space.':r.region==='Reservoir'?'Use designated state park parking; day-use fees may apply.':r.region==='Alpine Loop'||r.region==='Western Uintas'?'Check seasonal road access, posted fees and parking at the forest trailhead.':'Check posted parking rules and availability.';
 const water=r.head==='Timpanooke'?'Forest Service lists no drinking water.':'Drinking water at this start is unverified.';
 const direction='https://www.google.com/maps/dir/?api=1&destination='+r.parking.join(',');
 const middle=r.shape==='Loop'?'Follow the mapped loop back to the shared approach.':'Turn at approximately '+(r.miles/2).toFixed(1)+' mi, then retrace the displayed path.';
 const source='https://services1.arcgis.com/99lidPhWCzftIe9K/ArcGIS/rest/services/TrailsAndPathways/FeatureServer/0/query?f=html&outFields=PrimaryName,SurfaceType,DesignatedUses&objectIds='+r.segments.join(',');
 const metrics=[[r.miles+' mi','Distance'],[number(r.gain)+' ft','Total gain'],[r.drive+' min','From Heber'],[Math.round(r.miles*prefs.pace)+' min','At '+prefs.pace+' min/mi'],[fit(r)+'/100','Personal fit']];
 $('detail').innerHTML='<div class="detail-grid"><div><p class="region">'+escapeText(r.region)+' · '+r.shape+' · '+r.difficulty+'</p><h2>'+escapeText(r.name)+'</h2><p>'+escapeText(r.note)+'</p><div class="stats">'+metrics.map(([v,k])=>'<span><b>'+v+'</b><small>'+k+'</small></span>').join('')+'</div><h3>Elevation profile</h3>'+profile(r)+'<p class="hint">Start '+number(r.profile[0][1])+' ft · High point '+number(Math.max(...r.profile.map(p=>p[1])))+' ft · Terrain estimates</p><p>Follow '+escapeText(r.shape==='Loop'?'Cottontail and Heber Overlook':r.via.join(' / '))+'. '+middle+'</p><p>Estimated grade over the full route: '+r.up.toFixed(1)+' mi uphill, '+r.level.toFixed(1)+' mi within ±3%, '+r.down.toFixed(1)+' mi downhill. The steepest measured quarter-mile starts around mile '+r.at.toFixed(1)+' and averages '+Math.round(100*r.steep)+'% uphill.</p><dl class="facts"><dt>Footing</dt><dd>'+r.surface+' · '+r.tech+' (estimate)</dd><dt>Season</dt><dd>'+winter+'</dd><dt>Parking</dt><dd>'+escapeText(r.head)+' trailhead · '+r.parking.map(v=>v.toFixed(5)).join(', ')+'. '+parkingNote+'</dd><dt>Facilities</dt><dd>'+restroom+' '+water+'</dd></dl><div class="actions">'+link(direction,'Trailhead directions')+'<button id="gpx">Download GPX</button></div><p class="hint">'+link(manager(r),'Local access & conditions')+' · '+link(source,'Mapped segments')+'</p></div><div><figure class="photo"><img src="'+photo.file+'" alt="'+escapeText(photo.label)+'" loading="lazy"><figcaption>Regional view · '+escapeText(photo.label)+' · '+link(photo.source,photo.by)+' · '+link(photo.licenseUrl,photo.license)+'</figcaption></figure><h3>Your trail log</h3><div class="actions"><button id="favorite" aria-pressed="'+!!prefs.favorites[r.name]+'">'+(prefs.favorites[r.name]?'Favorited':'Favorite')+'</button><button id="completed" aria-pressed="'+!!prefs.completed[r.name]+'">'+(prefs.completed[r.name]?'Completed':'Mark completed')+'</button></div><label>Personal notes<textarea id="notes" placeholder="Pace, footing, where to turn…"></textarea></label></div></div>';
 for(const [id,key] of [['favorite','favorites'],['completed','completed']]) $(id).onclick=()=>{
  prefs[key][r.name]=!prefs[key][r.name];save();if(matches(r))detail(r);else refresh();
 };
 $('notes').value=prefs.notes[r.name]||'';$('notes').oninput=e=>{prefs.notes[r.name]=e.target.value;save();};
 $('gpx').onclick=()=>{
  const xml='<?xml version="1.0"?><gpx version="1.1" creator="A2Drew Heber Trail Atlas" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>'+escapeText(r.name)+'</name><trkseg>'+r.path.map(([lat,lon])=>'<trkpt lat="'+lat+'" lon="'+lon+'"/>').join('')+'</trkseg></trk></gpx>';
  const url=URL.createObjectURL(new Blob([xml],{type:'application/gpx+xml'})),a=document.createElement('a');a.href=url;a.download=r.name+'.gpx';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 };
}
async function today(){
 const candidates=visible.filter(r=>!winterMonth()||r.winter!=='Snow-season backcountry').sort((a,b)=>fit(b)-fit(a)).slice(0,5);
 if(!candidates.length){$('status').textContent='No seasonal matches. Widen the filters or choose a winter option.';return;}
 $('today').disabled=true;$('status').textContent='Checking weather at the best-matching trailheads…';
 const ranked=await Promise.all(candidates.map(async r=>{
  let score=fit(r)+(r.winter==='Winter candidate'&&winterMonth()?12:0),message='Weather unavailable; ranked by preferences and typical seasonal access.';
  try{
   const url=new URL('https://api.open-meteo.com/v1/forecast');url.search=new URLSearchParams({latitude:r.parking[0],longitude:r.parking[1],current:'temperature_2m,precipitation,wind_speed_10m,snowfall',timezone:'America/Denver',temperature_unit:'fahrenheit',wind_speed_unit:'mph'});
   const response=await fetch(url,{signal:AbortSignal.timeout(6500)});if(!response.ok)throw Error();
   const w=(await response.json()).current;if(!w||!Number.isFinite(w.temperature_2m))throw Error();
   score-=Math.min(30,(w.precipitation||0)*4+(w.snowfall||0)*5+Math.max(0,w.wind_speed_10m-12)*.5);
   message='Open-Meteo model · '+w.time.replace('T',' ')+' Mountain · '+Math.round(w.temperature_2m)+'°F, wind '+Math.round(w.wind_speed_10m)+' mph. Trail surface unverified.';
  }catch{}
  return {r,score,message};
 }));
 const pick=ranked.sort((a,b)=>b.score-a.score)[0];choose(pick.r);
 $('status').textContent='Today’s pick: '+pick.r.name+' · '+pick.message;$('today').disabled=false;
}
async function init(){
 [routes,photos]=await Promise.all(['routes.json','photos.json'].map(async file=>{const res=await fetch(file);if(!res.ok)throw Error();return res.json();}));
 $('prefs-link').onclick=()=>{$('settings').open=true;};
 routes.forEach(stats);initMap();options($('collection'),Object.keys(collections));options($('sort'),Object.keys(sorts));
 for(const [key,values] of Object.entries(filterValues)){
  const label=document.createElement('label'),select=document.createElement('select');label.textContent=key;select.setAttribute('aria-label',key);options(select,['Any',...values]);label.append(select);$('filters').append(label);filters[key]=select;select.onchange=refresh;
 }
 for(const key of ['target','climb','pace']){
  const input=$(key);input.value=prefs[key];input.onchange=()=>{if(!input.value||!input.checkValidity()){input.value=prefs[key];return;}prefs[key]=Number(input.value);save();refresh();};
 }
 $('collection').onchange=$('sort').onchange=$('search').oninput=refresh;
 $('reset').onclick=()=>{Object.values(filters).forEach(el=>el.selectedIndex=0);$('collection').selectedIndex=0;$('search').value='';refresh();};
 $('overview').onclick=()=>frame(visible.flatMap(r=>r.path));$('today').onclick=today;$('today').disabled=false;$('status').textContent='';refresh();
}
init().catch(()=>{$('status').textContent='The trail atlas could not load. Reload to try again.';});
