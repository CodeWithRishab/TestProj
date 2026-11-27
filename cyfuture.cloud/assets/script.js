(()=>{'use strict';const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')];let current=0,timer;function go(n){current=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle('active',i===current);s.setAttribute('aria-hidden',String(i!==current))});dots.forEach((d,i)=>{d.classList.toggle('active',i===current);d.setAttribute('aria-current',String(i===current))});document.getElementById('currentSlide').textContent=String(current+1).padStart(2,'0')}function autoplay(){clearInterval(timer);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>go(current+1),6500)}document.getElementById('prevSlide').addEventListener('click',()=>{go(current-1);autoplay()});document.getElementById('nextSlide').addEventListener('click',()=>{go(current+1);autoplay()});dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);autoplay()}));const hero=document.querySelector('.hero');hero.addEventListener('mouseenter',()=>clearInterval(timer));hero.addEventListener('mouseleave',autoplay);autoplay();const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');toggle.addEventListener('click',()=>{let show=nav.classList.toggle('mobile-open');toggle.setAttribute('aria-expanded',String(show))});document.querySelectorAll('.nav-trigger').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();let item=btn.parentElement,open=!item.classList.contains('open');document.querySelectorAll('.nav-item.open').forEach(x=>{x.classList.remove('open');x.querySelector('button')?.setAttribute('aria-expanded','false')});item.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open))}));document.addEventListener('click',e=>{if(!e.target.closest('.nav-item'))document.querySelectorAll('.nav-item.open').forEach(x=>{x.classList.remove('open');x.querySelector('button')?.setAttribute('aria-expanded','false')})});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('mobile-open');toggle.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('mobile-open');toggle.setAttribute('aria-expanded','false');document.querySelectorAll('.nav-item.open').forEach(x=>x.classList.remove('open'))}})})();

// Product-category subnavigation follows live Cyfuture Cloud taxonomy.
document.querySelectorAll('.cloud-category-btn').forEach(function(button){
  function activate(){var wrap=button.closest('.cloud-mega');wrap.querySelectorAll('.cloud-category-btn').forEach(function(b){b.classList.toggle('active',b===button);b.setAttribute('aria-selected',String(b===button))});wrap.querySelectorAll('.cloud-category-panel').forEach(function(panel){panel.classList.toggle('active',panel.id===button.dataset.category)})}
  button.addEventListener('mouseenter',activate);button.addEventListener('focus',activate);button.addEventListener('click',activate)
});

// V10 announcement ticker controls.
(function(){const bar=document.querySelector('.news-ticker');if(!bar)return;const pause=bar.querySelector('.ticker-pause'),close=bar.querySelector('.ticker-close');pause.addEventListener('click',()=>{const stopped=bar.classList.toggle('ticker-stopped');pause.textContent=stopped?'▶':'Ⅱ';pause.setAttribute('aria-label',stopped?'Resume announcements':'Pause announcements')});close.addEventListener('click',()=>{bar.hidden=true;bar.style.display='none'})})();

// Uploaded design-1.html announcement carousel behavior, reimplemented without Tailwind dependencies.
(()=>{const el=document.querySelector('.cf-announcements');if(!el)return;const slides=[...el.querySelectorAll('.cf-ann-slide')],dots=[...el.querySelectorAll('[data-ann-dot]')];let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((slide,i)=>{slide.classList.toggle('is-current',i===index);slide.setAttribute('aria-hidden',String(i!==index));slide.querySelector('a')?.setAttribute('tabindex',i===index?'0':'-1')});dots.forEach((d,i)=>{d.classList.toggle('is-current',i===index);if(i===index)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})};const stop=()=>clearInterval(timer);const start=()=>{stop();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(index+1),4500)};el.querySelector('[data-ann-prev]').addEventListener('click',()=>{show(index-1);start()});el.querySelector('[data-ann-next]').addEventListener('click',()=>{show(index+1);start()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start()}));el.addEventListener('mouseenter',stop);el.addEventListener('mouseleave',start);el.addEventListener('focusin',stop);el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))start()});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());show(0);start()})();

// V18: Interactive V7 workload tabs, scoped to the newly added section.
(()=>{const root=document.getElementById('v7-workloads');if(!root)return;
const data={ai:{number:'01 / COMPUTE-INTENSIVE',title:'Power the intelligence behind tomorrow.',description:'Experiment with new models, run training pipelines and scale inference on GPU-ready infrastructure.',art:'AI<span>✦</span>'},apps:{number:'02 / BUSINESS APPLICATIONS',title:'Keep business-critical applications moving.',description:'Build flexible infrastructure foundations for everyday enterprise applications and growing digital platforms.',art:'APP<span>↗</span>'},data:{number:'03 / DATA PLATFORMS',title:'Make more of every data point.',description:'Support data pipelines, analytics environments and insights with adaptable cloud compute and storage.',art:'DATA<span>✳</span>'},recovery:{number:'04 / RESILIENCE',title:'Be ready for what comes next.',description:'Support backup, recovery planning and business continuity with cloud-based infrastructure options.',art:'DR<span>✓</span>'}};
const tabs=[...root.querySelectorAll('.workload-tab')];function activate(btn){const item=data[btn.dataset.workload];if(!item)return;tabs.forEach(t=>{t.classList.toggle('active',t===btn);t.setAttribute('aria-selected',String(t===btn))});root.querySelector('#v7-workload-number').textContent=item.number;root.querySelector('#v7-workload-title').textContent=item.title;root.querySelector('#v7-workload-description').textContent=item.description;root.querySelector('#v7-workload-art').innerHTML=item.art;}
tabs.forEach((btn,i)=>{btn.addEventListener('click',()=>activate(btn));btn.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];activate(next);next.focus()}})})})();


// V21: Accessible carousel controls for both content strips. Desktop stays four-up.
(()=>{
  const total=document.getElementById('totalSlides');
  if(total) total.textContent=String(document.querySelectorAll('.hero-slide').length).padStart(2,'0');
  document.querySelectorAll('.solutions-slider-shell, .events-slider-shell').forEach(root=>{
    const track=root.querySelector('.slider-track');
    const dotsHost=root.querySelector('.card-slider-dots');
    if(!track||!dotsHost)return;
    const originals=Array.from(track.children), count=originals.length;
    if(count<2)return;
    originals.forEach(item=>{
      const clone=item.cloneNode(true);
      clone.setAttribute('aria-hidden','true');
      clone.querySelectorAll('a,button').forEach(el=>el.setAttribute('tabindex','-1'));
      track.appendChild(clone);
    });
    let index=0, timer=null, resetPending=false;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const gap=()=>Number.parseFloat(getComputedStyle(track).columnGap)||0;
    const step=()=>track.children[0].getBoundingClientRect().width+gap();
    const paint=(animated=true)=>{
      track.style.transition=animated?'transform 650ms ease':'none';
      track.style.transform=`translate3d(${-index*step()}px,0,0)`;
      Array.from(dotsHost.children).forEach((dot,i)=>{
        const active=i===(index%count);
        dot.classList.toggle('active',active);
        dot.setAttribute('aria-current',active?'true':'false');
      });
    };
    const stop=()=>{if(timer!==null){clearInterval(timer);timer=null;}};
    const start=()=>{
      stop();
      if(reduced.matches || document.hidden)return;
      timer=setInterval(()=>move((index+1)%count),3600);
    };
    const move=(next)=>{
      if(resetPending)return;
      // Advance into the duplicated first card, then reset invisibly for a seamless loop.
      if(index===count-1 && next===0){index=count;resetPending=true;}
      else index=next;
      paint(true);
    };
    const restart=()=>{stop();start();};
    for(let i=0;i<count;i++){
      const btn=document.createElement('button');
      btn.type='button';btn.setAttribute('aria-label',`Go to ${root.dataset.slider||'carousel'} slide ${i+1}`);
      btn.addEventListener('click',()=>{if(resetPending)return;move(i);restart();});
      dotsHost.append(btn);
    }
    track.addEventListener('transitionend',e=>{
      if(e.target!==track||e.propertyName!=='transform'||!resetPending)return;
      resetPending=false;index=0;paint(false);
    });
    root.addEventListener('mouseenter',stop);
    root.addEventListener('mouseleave',start);
    root.addEventListener('focusin',stop);
    root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))start();});
    window.addEventListener('resize',()=>paint(false));
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
    paint(false);start();
  });
})();

// Global Infrastructure 3D Globe
(()=>{
  if(!document.getElementById('global-infrastructure')) return;
  const sites=[
    {name:'Noida',city:'Noida',lat:28.5355,lng:77.391,desc:'Existing data center location in the Delhi NCR region.'},
    {name:'Jaipur',city:'Jaipur',lat:26.9124,lng:75.7873,desc:'Existing data center location in Rajasthan.'},
    {name:'Mumbai',city:'Mumbai',lat:19.076,lng:72.8777,desc:'Existing data center location in Maharashtra.'},
    {name:'Bangalore',city:'Bangalore',lat:12.9716,lng:77.5946,desc:'Existing data center location in Karnataka.'},
    {name:'Noida NSEZ 2',city:'Noida',lat:28.5355,lng:77.391,future:true,desc:'Planned expansion in the Noida Special Economic Zone, targeted for 2027.'},
    {name:'Noida NSEZ 3',city:'Noida',lat:28.5355,lng:77.391,future:true,desc:'Additional planned data center in the Noida Special Economic Zone, targeted for 2027.'},
    {name:'Jaipur SEZ 2',city:'Jaipur',lat:26.9124,lng:75.7873,future:true,desc:'Planned expansion in Jaipur SEZ, targeted for 2027.'}
  ];
  const siteSpecs=[
    {"specs":[["Region","Delhi NCR"],["Facility","NSEZ"],["Rack spaces","2,000+"],["Accreditation","MeitY empanelled"]],"source":"https://cyfuture.ai/data-centers"},
    {"specs":[["Region","Rajasthan"],["Facility","Sitapura IT Park"],["Certification","TIA 942 Tier III"],["Focus","Disaster recovery / BCP"]],"source":"https://cyfuture.ai/data-centers"},
    {"specs":[["Region","Maharashtra"],["Facility","Mahape, Navi Mumbai"],["Certification","TIA 942 Tier III"],["Power redundancy","N+1"]],"source":"https://cyfuture.com/data-center-mumbai.html"},
    {"specs":[["Region","Karnataka"],["Rack spaces","500"],["Focus","Enterprise compute"]],"source":"https://cyfuture.com/data-center-india.html"},
    {"specs":[["Project","NSEZ expansion"],["Planned capacity","20 MW"],["Cooling","Liquid & air"],["Design","High-density racks"]],"source":"https://cyfuture.ai/data-center-upcoming"},
    {"specs":[["Project","NSEZ expansion"],["Power capacity","To be announced"],["Rack capacity","To be announced"],["Cooling","To be announced"]]},
    {"specs":[["Region","Rajasthan"],["Project","SEZ expansion"],["Power capacity","To be announced"],["Rack capacity","To be announced"]]}
  ];
  sites.forEach((s,i)=>Object.assign(s,siteSpecs[i]));
  const $=id=>document.getElementById('geo-'+id);
  let globe,selected=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buttons=[];
  let manualMinAltitude=.015, manualMaxAltitude=99;
  let autoFrame=true;

  function setPlay(v){
    playing=v;
    if(globe) globe.controls().autoRotate=v;
    $('play').textContent=v?'Ⅱ':'▶';
    $('play').setAttribute('aria-label',v?'Pause rotation':'Play rotation');
  }

  function select(s){
    autoFrame=true;
    selected=s;
    setPlay(false);
    $('popup').hidden=false;
    $('name').textContent=s.name;
    $('status').textContent=s.future?'Upcoming • 2027':'Existing data center';
    $('status').style.color=s.future?'#955000':'#006a70';
    $('desc').textContent=s.desc;
    $('city').textContent=s.city;
    $('year').textContent=s.future?'Planned 2027':'Existing';
    $('specs').replaceChildren();
    s.specs.forEach(([key,value])=>{
      const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=key;dd.textContent=value;row.append(dt,dd);$('specs').append(row);
    });
    $('source').hidden=!s.source;
    if(s.source) $('source').href=s.source;
    $('popup').scrollTop=0;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(s===sites[i])));
    if(globe) globe.pointOfView({lat:s.lat,lng:s.lng,altitude:1.25},900);
  }

  function close(){
    selected=null;
    $('popup').hidden=true;
    buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
  }

  function reset(){
    autoFrame=true;
    close();
    if(globe) globe.pointOfView({lat:22,lng:78,altitude:1.65},850);
    setPlay(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  sites.forEach((s,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='geo-site';
    b.setAttribute('aria-pressed','false');
    b.innerHTML='<small><i class="geo-dot '+(s.future?'future':'')+'"></i>'+(s.future?'Upcoming 2027':'Existing')+'</small><span>'+s.name+'</span><span class="geo-arrow">↗</span>';
    b.onclick=()=>{
      select(s);
      if(innerWidth<1000) $('popup').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    };
    buttons.push(b);
    $('list').append(b);
  });

  document.querySelectorAll('.geo-tabs button').forEach(tab=>tab.onclick=()=>{
    document.querySelectorAll('.geo-tabs button').forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
    buttons.forEach((b,i)=>b.hidden=tab.dataset.filter!=='all' && (tab.dataset.filter==='future')!==Boolean(sites[i].future));
  });

  $('close').onclick=close;
  $('play').onclick=()=>setPlay(!playing);
  $('reset').onclick=reset;
  $('zoom-in').onclick=()=>{
    if(globe){
      autoFrame=false;
      const p=globe.pointOfView();
      globe.pointOfView({...p,altitude:Math.max(manualMinAltitude,(p.altitude+1)*.80-1)},350);
    }
  };
  $('zoom-out').onclick=()=>{
    if(globe){
      autoFrame=false;
      const p=globe.pointOfView();
      globe.pointOfView({...p,altitude:Math.min(manualMaxAltitude,(p.altitude+1)/.80-1)},350);
    }
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

  function fail(){$('error').hidden=false}

  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/globe.gl/dist/globe.gl.min.js';
  script.onerror=fail;
  script.onload=()=>{
    try{
      const el=$('canvas');
      globe=Globe()(el)
        .globeImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png')
        .backgroundColor('rgba(0,0,0,0)')
        .showAtmosphere(true)
        .atmosphereColor('#74baff')
        .atmosphereAltitude(.14)
        .htmlElementsData(sites.filter(s=>!s.future))
        .htmlLat(s=>s.lat)
        .htmlLng(s=>s.lng)
        .htmlAltitude(.025)
        .htmlElement(s=>{
          const b=document.createElement('button');
          b.type='button';
          b.className='geo-pin';
          b.innerHTML='<i></i><span>'+s.name+'</span>';
          b.setAttribute('aria-label','View '+s.name+' data centers');
          b.style.pointerEvents='auto';
          b.onclick=e=>{e.stopPropagation();select(s)};
          if(s.city==='Noida'||s.city==='Jaipur'){
            const f=document.createElement('span');
            f.style.color='#ffb35f';
            f.textContent=s.city==='Noida'?'+2 upcoming':'+1 upcoming';
            b.append(f);
          }
          return b;
        })
        .ringsData(sites.filter(s=>s.future&&s.name!=='Noida NSEZ 3'))
        .ringLat(s=>s.lat)
        .ringLng(s=>s.lng)
        .ringColor(()=>t=>`rgba(255,169,76,${1-t})`)
        .ringMaxRadius(2.2)
        .ringPropagationSpeed(1.3)
        .ringRepeatPeriod(1400);

      const camera=globe.camera(), controls=globe.controls();
      const radius=typeof globe.getGlobeRadius==='function'?globe.getGlobeRadius():100;
      const baseFov=camera.fov;

      function fitAutomaticView(){
        if(!autoFrame) return;
        const w=el.clientWidth,h=el.clientHeight;
        if(!w||!h) return;
        const d=camera.position.distanceTo(controls.target);
        const r=radius*1.005;
        const shortAxis=Math.min(1,w/h);
        const fill=selected ? 0.96 : 0.90;
        const tangent=r/Math.sqrt(Math.max(radius*radius*.0001,d*d-r*r));
        const required=2*Math.atan(tangent/(fill*shortAxis))*180/Math.PI;
        const fov=Math.min(150,Math.max(baseFov,required));
        if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix();}
      }

      const resize=()=>{
        const w=el.clientWidth,h=el.clientHeight;
        if(!w||!h) return;
        globe.width(w).height(h);
        fitAutomaticView();
      };

      controls.enablePan=false;
      controls.enableZoom=true;
      controls.zoomSpeed=1.0;
      controls.autoRotateSpeed=.45;
      controls.minDistance=radius*(1+manualMinAltitude);
      controls.maxDistance=radius*(1+manualMaxAltitude);
      camera.near=Math.min(camera.near,radius*.001);
      camera.far=Math.max(camera.far,controls.maxDistance+radius*3);
      camera.updateProjectionMatrix();

      el.addEventListener('wheel',()=>{autoFrame=false},{capture:true,passive:true});
      el.addEventListener('touchstart',e=>{if(e.touches.length>1)autoFrame=false},{capture:true,passive:true});

      function updateFrame(){fitAutomaticView();requestAnimationFrame(updateFrame);}
      resize();
      new ResizeObserver(resize).observe(el);
      requestAnimationFrame(updateFrame);
      const initial=selected;
      reset();
      if(initial) select(initial);
    }catch(e){
      fail();
      console.error(e);
    }
  };
  document.head.append(script);
  setPlay(playing);
})();