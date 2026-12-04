// Geometry is drawn from Utah UGRC's existing trail segments. Distances are horizontal map estimates.
const runs = [
  {id:'southfield', name:'Southfield to Midway Lane', color:'#845122', miles:'2.85 mi', surface:'Paved', shape:'Out and back',
   place:'Southfield Park, 895 W 100 S, Heber City', purpose:'Easy weekday miles',
   text:'Start on the paved path along the north side of the Southfield Park area and run west toward Midway. This is the most convenient of these three starts from southwest Heber. Follow the shared path alongside SR-113 and watch for vehicle crossings.',
   turn:'The highlighted segment ends 1.42 miles from the start. Retrace it for about 2.85 miles total, or turn at 1.00 mile for a two-mile run. Park access and warm-up distances are extra.',
   refs:[['Southfield Park access','https://www.wasatchparksandrec.com/p/parks/southfield-park'],['UDOT description of the existing Midway Lane path','https://hebervalleyeis.udot.utah.gov/wp-content/uploads/2025/12/HVC_DEIS_01_Purpose_Need.pdf#page=21']]},
  {id:'deer',name:'Deer Creek shoreline',color:'#235d7a',miles:'5.00 mi',surface:'Unpaved',shape:'Out and back',place:'Deer Creek North Trailhead, Soldier Hollow',purpose:'A longer gravel run',
   text:'Start at the north trailhead near Soldier Hollow and follow Deer Creek Parkway south along the reservoir’s west side. This is an adjustable long run: the full trail continues well beyond the highlighted section. The return follows the same rolling terrain.',
   turn:'Turn at the marked 2.50-mile point for five miles total. For an easier first visit, turn when your watch reads 1.50 miles for a three-mile run. The turnaround is a measured point on the track, not a signed landmark.',
   refs:[['Heber Valley adventure guide · Deer Creek Trail','https://www.gohebervalley.com/files/HeberValley_AdventureGuide_2025_09.pdf#page=21'],['Deer Creek State Park · fees and conditions','https://stateparks.utah.gov/parks/deer-creek/']]},
  {id:'dutch',name:'Dutch Hollow overlook loop',color:'#713e69',miles:'1.61 mi',surface:'Dirt',shape:'Loop with shared approach',place:'Dutch Hollow Trailhead, Dutch Canyon Road, Midway',purpose:'Short trail run with a climb',
   text:'Leave the Dutch Hollow lot on Cottontail. At the junction with Heber Overlook, follow the overlook circuit, then retrace Cottontail to the lot. This choice trades distance for turns and climbing. Expect other trail users, including bikes and horses.',
   turn:'The mapped Cottontail approach is about 0.39 mile each way and the overlook circuit is about 0.84 mile. The local trail directory also describes a 2.3-mile outing. The distance here applies to the highlighted combination. Skip soft, muddy singletrack during a thaw.',
   refs:[['Dutch Hollow access and seasonal guidance','https://www.gohebervalley.com/dutch-hollow-trail/'],['Wasatch Mountain State Park · trail map','https://stateparks.utah.gov/parks/wasatch-mountain/things-to-do/']]}
];
window.GUIDES.unshift({id:'running',title:'Run Heber Valley',category:'Explore',description:'Compare nearby running trails on a topographic map, from paved miles to a shoreline long run.',steps:[],sources:[]});
let activeRun = null;
let runningMap = null;
function closeRunningMap(){
  if(runningMap){runningMap.remove();runningMap=null;}
}
function showRunningGuide(g){
  const options=runs.map(r=>'<button type="button" class="run-choice" data-run="'+r.id+'"><span style="background:'+r.color+'"></span>'+esc(r.name)+'</button>').join('');
  main.innerHTML='<article class="report run-report"><a class="back" href="#">Collection / Explore</a><div class="report-heading"><div>'+chip(g)+'<h1>Running trails near Heber</h1><p>For an easy run from southwest Heber, start at Southfield Park. Choose Deer Creek for distance or Dutch Hollow for dirt and climbing.</p><button class="saveguide" data-save="running">'+icon('save')+' '+(saved.has('running')?'Saved':'Save guide')+'</button></div></div><section class="run-explorer"><h2>Find your run</h2><div class="run-controls"><button type="button" data-run="all">All routes</button>'+options+'</div><div id="run-map" aria-label="Interactive topographic map of three Heber Valley running trails"></div><div class="run-key">Circles mark starts. Diamonds mark out-and-back turnarounds. Select a line or a route above for details.</div><div id="run-info" aria-live="polite"></div></section><section class="chapter"><h2>Reading the map</h2><p>Distances follow the highlighted state GIS trail lines. Out-and-back totals count both directions. Parking approaches and travel from home are extra. In December, check surface conditions before choosing dirt or gravel. A mapped trail can still be icy, muddy, or snow-covered.</p><div class="chapter-sources"><a href="https://gis.utah.gov/products/sgid/recreation/trails-pathways/" target="_blank" rel="noopener">Utah UGRC trail geometry</a><a href="https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer" target="_blank" rel="noopener">USGS topographic basemap</a></div></section></article>';
  const overview=activeRun===null;
  const canvas=document.querySelector('#run-map');
  const map=L.map(canvas,{preferCanvas:true,minZoom:11,maxZoom:16,zoomSnap:0.25,scrollWheelZoom:false,maxBounds:[[40.41,-111.57],[40.60,-111.36]],maxBoundsViscosity:1});
  runningMap=map;
  L.imageOverlay('maps/heber-topo.jpg',[[40.43,-111.541278],[40.575,-111.388722]],{attribution:'USGS The National Map'}).addTo(map);
  L.control.scale({imperial:true,metric:false}).addTo(map);
  const bounds=L.latLngBounds([]), lineLayers={}, detailImages={};
  function choose(id){
    activeRun=id;
    const route=runs.find(r=>r.id===id);
    document.querySelectorAll('[data-run]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.run===(id||'all')));
    for(const r of runs){
      lineLayers[r.id].setStyle({opacity:!id||id===r.id?1:.36});
      if(id===r.id)detailImages[r.id].addTo(map);else detailImages[r.id].remove();
    }
    if(route){
      const point=window.RUN_PATHS[id][0];
      map.fitBounds(lineLayers[id].getBounds(),{padding:[38,38],maxZoom:15,animate:false});
      const directions=new URL('https://www.google.com/maps/dir/');
      directions.search=new URLSearchParams({api:'1',destination:route.id==='southfield'?route.place:point.join(',')});
      document.querySelector('#run-info').innerHTML='<h3>'+esc(route.name)+'</h3><strong>'+esc([route.miles,route.surface,route.shape].join(' · '))+'</strong><p>'+esc(route.text)+'</p><p>'+esc(route.turn)+'</p><p><b>Start</b> · '+esc(route.place)+'</p><a href="'+esc(directions.href)+'" target="_blank" rel="noopener">Directions to the start</a><div class="chapter-sources">'+route.refs.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a>').join('')+'</div>';
    }else{
      map.fitBounds(bounds,{padding:[28,28],animate:false});
      document.querySelector('#run-info').innerHTML='<div class="run-cards">'+runs.map(r=>'<button type="button" data-run="'+r.id+'"><strong>'+esc(r.purpose)+'</strong><span>'+esc(r.name)+'</span><small>'+esc(r.miles+' · '+r.surface)+'</small></button>').join('')+'</div>';
    }
  }
  for(const r of runs){
    const track=window.RUN_PATHS[r.id];
    detailImages[r.id]=L.imageOverlay('maps/'+r.id+'.jpg',window.RUN_IMAGE_BOUNDS[r.id],{zIndex:2});
    L.polyline(track,{color:'#fffdf2',weight:8,opacity:.95,interactive:false}).addTo(map);
    const line=L.polyline(track,{color:r.color,weight:4}).addTo(map).on('click',()=>choose(r.id));
    lineLayers[r.id]=line;bounds.extend(line.getBounds());
    L.circleMarker(track[0],{radius:7,color:'white',weight:2,fillColor:r.color,fillOpacity:1}).addTo(map).bindTooltip(r.name+' · start').on('click',()=>choose(r.id));
    if(r.shape==='Out and back'){
      L.marker(track.at(-1),{title:r.name+' turnaround',icon:L.divIcon({className:'turn-marker',html:'<span style="background:'+r.color+'"></span>',iconSize:[14,14],iconAnchor:[7,7]})}).addTo(map).bindTooltip(r.miles+' total · turn here').on('click',()=>choose(r.id));
    }
  }
  document.querySelector('.run-explorer').onclick=e=>{const b=e.target.closest('[data-run]');if(b)choose(b.dataset.run==='all'?null:b.dataset.run)};
  choose(overview?null:activeRun);
}
