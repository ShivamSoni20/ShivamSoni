/**
 * Symbiote V4 — reusable, dependency-free DOM theme-transition module.
 * Geometry and SVG material filters preserved from symbiote-v4-slow.html.
 * Import in client-side code only. Existing theme provider is authoritative.
 *
 * Usage:
 * const fx = createSymbioteTransition({
 *   root: () => document.querySelector('#app'),
 *   getTheme: () => document.documentElement.dataset.theme,
 *   setTheme: (theme) => { document.documentElement.dataset.theme = theme; },
 *   duration: 1450
 * });
 * button.addEventListener('click', e => fx.toggle(e.currentTarget));
 * fx.destroy(); // when unmounting
 *
 * Dark styles must work inside a scoped .dark / [data-theme="dark"] wrapper.
 * If the app uses html-only selectors, theme-dependent React markup, portals,
 * canvas or custom rendering, supply an appropriate createDarkLayer adapter.
 */
let instanceId = 0;
export function createSymbioteTransition(options = {}) {
  if (typeof document === 'undefined') throw new Error('Initialize Symbiote on the client, after mount.');
  const doc = options.document || document;
  const win = doc.defaultView;
  const themeRoot = doc.documentElement;
  const root = () => typeof options.root === 'function' ? options.root() : options.root || doc.querySelector('[data-symbiote-root]');
  const DURATION = Number.isFinite(options.duration) ? Math.max(100, options.duration) : 1450;
  const zIndex = Number.isFinite(options.zIndex) ? options.zIndex : 2147483000;
  const uid = 'symbiote-v4-' + (++instanceId);
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  const TAU=Math.PI*2, COUNT=144;
  let busy=false, frame=0, activeTarget=null, seed=0, disposed=false;
  let activeTrigger=null, completion=null, previousDisabled=null, runId=0;
  let finishing=false;
  const host=doc.createElement('div');
  host.setAttribute('aria-hidden','true');
  host.setAttribute('inert','');
  host.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:'+zIndex+';visibility:hidden;';
  host.innerHTML=`<svg id="${uid}-geometry" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${uid}-fluidClip" clipPathUnits="userSpaceOnUse"><path id="${uid}-maskCore"/><path id="${uid}-maskBranches"/></clipPath></defs></svg>
<div id="${uid}-reveal" aria-hidden="true" inert></div>
<svg id="${uid}-ink-edge" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
  <!-- Physically-inspired material shading on the COMBINED silhouette.
       No decorative strokes are drawn through the centre of the black mass. -->
  <mask id="${uid}-outsideCore" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
    <rect x="0" y="0" width="100%" height="100%" fill="white"/>
    <path id="${uid}-occlusionCore" fill="black"/>
  </mask>
  <filter id="${uid}-organicBevel" x="-9%" y="-9%" width="118%" height="118%" color-interpolation-filters="sRGB">
    <feMorphology in="SourceAlpha" operator="erode" radius="12" result="inner"/>
    <feComposite in="SourceAlpha" in2="inner" operator="out" result="rimBand"/>
    <feFlood flood-color="#020306" flood-opacity=".98" result="ink"/>
    <feComposite in="ink" in2="rimBand" operator="in" result="blackRim"/>
    <!-- A smoothed alpha height field gives a curved specular reflection. -->
    <feGaussianBlur in="SourceAlpha" stdDeviation="4.8" result="heightMap"/>
    <feSpecularLighting in="heightMap" surfaceScale="13" specularConstant=".91" specularExponent="18" lighting-color="#7d96b7" result="specular">
      <feDistantLight azimuth="225" elevation="37"/>
    </feSpecularLighting>
    <feComposite in="specular" in2="rimBand" operator="in" result="rimSpecular"/>
    <feMorphology in="SourceAlpha" operator="erode" radius=".75" result="innerFine"/>
    <feComposite in="SourceAlpha" in2="innerFine" operator="out" result="hairline"/>
    <feFlood flood-color="#73839b" flood-opacity=".27" result="rimColor"/>
    <feComposite in="rimColor" in2="hairline" operator="in" result="edgeDetail"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.1" result="shadowBlur"/>
    <feComposite in="shadowBlur" in2="SourceAlpha" operator="out" result="shadowEdge"/>
    <feFlood flood-color="#05060a" flood-opacity=".38" result="shadowColor"/>
    <feComposite in="shadowColor" in2="shadowEdge" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="blackRim"/><feMergeNode in="rimSpecular"/><feMergeNode in="edgeDetail"/></feMerge>
  </filter>

</defs>
<!-- The free roots are opaque material, rather than translucent pieces of the page. -->
<g mask="url(#${uid}-outsideCore)"><path id="${uid}-solidArms" fill="#020306"/></g>
<!-- Union shading eliminates overlapping internal outlines. -->
<g fill="#000" filter="url(#${uid}-organicBevel)"><path id="${uid}-rimCore"/><path id="${uid}-rimArms"/></g>
</svg>
`;
  doc.body.append(host);
  const byId=name=>host.querySelector('#'+uid+'-'+name);
  const definitions=byId('geometry'),reveal=byId('reveal'),edge=byId('ink-edge');
  definitions.style.cssText='position:absolute;width:0;height:0;overflow:hidden;';
  reveal.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;clip-path:url(#'+uid+'-fluidClip);';
  edge.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;';
  const core=byId('maskCore'),branches=byId('maskBranches');
  const rimCore=byId('rimCore'),rimArms=byId('rimArms');
  const solidArms=byId('solidArms'),occlusionCore=byId('occlusionCore');
  const fmt=n=>n.toFixed(1);
  const pt=(x,y)=>fmt(x)+' '+fmt(y);
  const rnd=n=>{const v=Math.sin((n+seed*73.3)*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const smooth=(a,b,t)=>{let x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
  const readTheme=options.getTheme || (()=>themeRoot.dataset.theme==='dark'||themeRoot.classList.contains('dark')?'dark':'light');
  // The default setter supports class and data-attribute themes.
  // Override it when using a framework theme provider.
  const applyTheme=options.setTheme || (theme=>{
    themeRoot.dataset.theme=theme;
    themeRoot.classList.toggle('dark',theme==='dark');
    themeRoot.classList.toggle('light',theme==='light');
    themeRoot.style.colorScheme=theme;
    if(options.storageKey)try{win.localStorage.setItem(options.storageKey,theme)}catch{}
  });
  // The theme layer must have a fully rendered dark appearance on a light page.
  // The default adapter is suitable for scoped CSS variables/class-based themes.
  function defaultDarkLayer(source) {
    const copy=source.cloneNode(true);
    const original=[source,...source.querySelectorAll('*')], cloned=[copy,...copy.querySelectorAll('*')];
    const ids=new Map();
    for(const el of cloned)if(el.id){const old=el.id;const replacement=uid+'-clone-'+old;ids.set(old,replacement);el.id=replacement}
    for(const el of cloned) {
      for(const attr of Array.from(el.attributes)) {
        if(attr.name==='id')continue;
        let v=attr.value;
        if(['href','xlink:href'].includes(attr.name)&&v.startsWith('#')&&ids.has(v.slice(1)))v='#'+ids.get(v.slice(1));
        if(['for','aria-labelledby','aria-describedby','aria-controls','headers'].includes(attr.name))v=v.split(/\s+/).map(x=>ids.get(x)||x).join(' ');
        v=v.replace(/url\(\s*['"]?#([^)'"]+)['"]?\s*\)/g,(m,id)=>ids.has(id)?'url(#'+ids.get(id)+')':m);
        if(v!==attr.value)el.setAttribute(attr.name,v);
      }
    }
    // Preserve visible form contents, nested scroll positions and canvas pixels where safe.
    for(let i=0;i<cloned.length;i++){
      const a=original[i],b=cloned[i];
      if(['INPUT','TEXTAREA','SELECT'].includes(a.tagName)){b.value=a.value;if('checked'in a)b.checked=a.checked}
      if(a.tagName==='CANVAS')try{b.getContext('2d')?.drawImage(a,0,0)}catch{}
    }
    copy.classList.remove('light');copy.classList.add('dark');copy.dataset.theme='dark';
    const scope=doc.createElement('div');
    scope.classList.add('dark');scope.dataset.theme='dark';
    scope.style.cssText='position:absolute;inset:0;overflow:hidden;color-scheme:dark;background:#08090c;';
    const rect=source.getBoundingClientRect();
    copy.style.position='absolute';copy.style.left=rect.left+'px';copy.style.top=rect.top+'px';
    copy.style.width=rect.width+'px';copy.style.margin='0';
    scope.append(copy);
    return {element:scope,afterMount:()=>{for(let i=0;i<cloned.length;i++){cloned[i].scrollTop=original[i].scrollTop;cloned[i].scrollLeft=original[i].scrollLeft}}};
  }
  function closedSpline(points){
    if(points.length<3)return '';
    let area=0;
    for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];area+=a[0]*b[1]-b[0]*a[1]}
    if(area<0)points=points.slice().reverse();
    let d='M'+pt(...points[0]);
    for(let i=0;i<points.length;i++){
      const p0=points[(i-1+points.length)%points.length],p1=points[i],p2=points[(i+1)%points.length],p3=points[(i+2)%points.length];
      d+=' C'+pt(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6)+' '+pt(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)+' '+pt(...p2);
    }
    return d+' Z';
  }
  // Tapered solid roots. Their width changes along the bend, making
  // the wet black ribbons look like muscle and hair rather than strokes.
  function ribbon(path,width,k,t,power=.83){
    const left=[],right=[];
    for(let i=0;i<path.length;i++){
      const p=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,u=i/(path.length-1);
      const bulge=1+.26*Math.sin(u*8.5+k*.9-t*3.6)+.21*Math.exp(-Math.pow((u-.33)/.22,2));
      const r=Math.max(.08,width*Math.pow(1-u,power)*bulge);
      left.push([p[0]-dy/len*r,p[1]+dx/len*r]);
      right.push([p[0]+dy/len*r,p[1]-dx/len*r]);
    }
    return closedSpline(left.concat(right.reverse()));
  }
  function draw(t,ox,oy,w,h){
    const far=Math.max(Math.hypot(ox,oy),Math.hypot(w-ox,oy),Math.hypot(ox,h-oy),Math.hypot(w-ox,h-oy));
    const scale=clamp(Math.min(w,h)/780,.57,1.42);
    // Deliberately asymmetric front: a growing membrane, not a smooth circle.
    const p=.25*t+.75*smooth(0,1,t), rad=3+far*1.56*p, phase=seed*.71;
    const swell=smooth(0,.15,t)*(1-.46*smooth(.77,1,t));
    const surface=a=>rad*(1+swell*(.15*Math.sin(a*3+phase+t*1.9)+.09*Math.sin(a*5-phase-t*1.7)+.037*Math.sin(a*12+.9+t*2.9)+.013*Math.sin(a*20-t*2.8)));
    const pts=[];
    for(let i=0;i<COUNT;i++){const a=i/COUNT*TAU,r=surface(a);pts.push([ox+Math.cos(a)*r,oy+Math.sin(a)*r])}
    const contour=closedSpline(pts);
    let arms='';
    const life=smooth(.015,.19,t)*(1-smooth(.79,1,t));
    if(life>.01){
      // Major roots sprout at independent positions on the advancing membrane.
      // Long, curved tips and smaller hairs branch off of each root.
      for(let i=0;i<42;i++){
        const a=i/42*TAU+(rnd(i+8)-.5)*.075;
        const r=surface(a), sign=rnd(i+46)>.5?1:-1;
        const length=(86+145*rnd(i+16)+(rnd(i+55)>.75?72:0))*scale*life;
        const bx=ox+Math.cos(a)*r,by=oy+Math.sin(a)*r,pad=length*1.6+40;
        if(bx<-pad||bx>w+pad||by<-pad||by>h+pad)continue;
        const width=(5+16*Math.pow(rnd(i+11),.75))*scale*life;
        const phase2=rnd(i+44)*TAU;
        const curvature=sign*(.25+.8*rnd(i+71));
        const path=[];
        for(let j=0;j<=16;j++){
          const u=j/16,rr=r-13+length*u;
          // Roots curl laterally, then snap into a pointed tail. Two simple
          // wave modes are enough to produce a living, irregular motion.
          const side=length*(curvature*.58*Math.sin(u*3.5)*u
             + .22*Math.sin(u*7.1+phase2-t*3.4)*u
             + sign*.36*Math.pow(u,3));
          path.push([ox+Math.cos(a)*rr-Math.sin(a)*side,oy+Math.sin(a)*rr+Math.cos(a)*side]);
        }
        arms+=ribbon(path,width,i,t,.77);
        for(let forkIndex=0;forkIndex<2;forkIndex++){
          const j=4+Math.floor(rnd(i*9+forkIndex+91)*4)+forkIndex*3;
          const start=path[j],prev=path[j-1],next=path[j+1];
          const angle=Math.atan2(next[1]-prev[1],next[0]-prev[0])+(forkIndex===0?-sign:sign)*(.43+.66*rnd(i+forkIndex*33+19));
          const forkLength=length*(.32+.45*rnd(i+forkIndex+80)),fork=[];
          const bend=(forkIndex===0?-sign:sign)*(.25+.3*rnd(i+60));
          for(let k=0;k<=9;k++){
            const u=k/9,l=forkLength*u,side=forkLength*(bend*Math.sin(u*3.9)*u+.085*Math.sin(u*8.0+phase2)*u);
            fork.push([start[0]+Math.cos(angle)*l-Math.sin(angle)*side,start[1]+Math.sin(angle)*l+Math.cos(angle)*side]);
          }
          arms+=ribbon(fork,width*(forkIndex===0?.29:.13),i+forkIndex,t,1.12);
        }
      }
      // Separate fine fibres rooted directly on the boundary give the
      // silhouette the thin hairs seen between the heavier curled roots.
      for(let i=0;i<52;i++){
        const a=i/52*TAU+(rnd(i+105)-.5)*.12,r=surface(a);
        const length=(22+65*rnd(i+131))*life*scale,lean=(rnd(i+160)-.5)*1.65,trail=[];
        const bx=ox+Math.cos(a)*r,by=oy+Math.sin(a)*r,pad=length*1.8+25;
        if(bx<-pad||bx>w+pad||by<-pad||by>h+pad)continue;
        for(let j=0;j<=7;j++){
          let u=j/7,rr=r-5+length*u,side=length*(lean*u*u+.17*Math.sin(u*6.8+t*2.3+i)*u);
          trail.push([ox+Math.cos(a)*rr-Math.sin(a)*side,oy+Math.sin(a)*rr+Math.cos(a)*side]);
        }
        arms+=ribbon(trail,(.7+1.35*rnd(i+180))*scale*life,i,t,1.4);
      }
    }
    core.setAttribute('d',contour);rimCore.setAttribute('d',contour);occlusionCore.setAttribute('d',contour);
    branches.setAttribute('d',arms);rimArms.setAttribute('d',arms);solidArms.setAttribute('d',arms);
    edge.style.opacity=String(smooth(0,.02,t)*(1-smooth(.94,1,t)));
  }

  function releaseTrigger(){
    if(activeTrigger) {
      if(previousDisabled===null)activeTrigger.removeAttribute('aria-disabled');else activeTrigger.setAttribute('aria-disabled',previousDisabled);
      activeTrigger=null;
    }
  }
  function cleanup(){
    if(frame)win.cancelAnimationFrame(frame);
    frame=0;host.style.visibility='hidden';reveal.replaceChildren();
    releaseTrigger();busy=false;finishing=false;activeTarget=null;
  }
  const nextPaint=()=>new Promise(resolve=>win.requestAnimationFrame(()=>win.requestAnimationFrame(resolve)));
  async function finish(theme, id=runId){
    if(!busy||finishing||id!==runId)return;
    finishing=true;
    if(frame)win.cancelAnimationFrame(frame);frame=0;
    const resolve=completion;completion=null;
    try { await applyTheme(theme);await nextPaint();if(!disposed&&id===runId)cleanup();resolve?.({theme,animated:true}); }
    catch(error){if(id===runId)cleanup();resolve?.({theme:readTheme(),animated:false,error});}
  }
  async function transitionTo(target,origin){
    if(disposed||busy)return {theme:readTheme(),animated:false};
    if(target!=='light'&&target!=='dark')throw new Error('Theme must be light or dark.');
    if(readTheme()===target)return {theme:target,animated:false};
    const source=root();
    if(!source||motion.matches||!win.CSS?.supports('clip-path','url(#'+uid+'-fluidClip)')){
      await applyTheme(target);return {theme:target,animated:false};
    }
    busy=true;finishing=false;activeTarget=target;const id=++runId;
    activeTrigger=origin?.currentTarget||((origin?.getBoundingClientRect)?origin:null);
    if(activeTrigger){previousDisabled=activeTrigger.getAttribute('aria-disabled');activeTrigger.setAttribute('aria-disabled','true');}
    const w=doc.documentElement.clientWidth,h=win.innerHeight;
    const rect=activeTrigger?.getBoundingClientRect();
    const ox=rect?rect.left+rect.width/2:Number.isFinite(origin?.x)?origin.x:w*.85;
    const oy=rect?rect.top+rect.height/2:Number.isFinite(origin?.y)?origin.y:40;
    const forward=target==='dark';
    if(forward)seed++;
    // The adapter can return a detached element or {element,afterMount}.
    // It must not mutate the real app, and its appearance must remain dark
    // regardless of the live theme.
    try{
      const rendered=await (options.createDarkLayer||defaultDarkLayer)(source,{width:w,height:h,theme:'dark'});
      if(disposed||id!==runId)return {theme:readTheme(),animated:false};
      const element=rendered?.element||rendered;
      if(!element || element.nodeType!==1)throw new Error('createDarkLayer must return a detached HTMLElement.');
      reveal.replaceChildren(element);rendered.afterMount?.();
      edge.setAttribute('viewBox','0 0 '+w+' '+h);
      draw(forward?0:1,ox,oy,w,h);host.style.visibility='visible';
      if(!forward){await applyTheme('light');await nextPaint();}
      if(disposed||id!==runId)return {theme:readTheme(),animated:false};
    }catch(error){
      cleanup();await applyTheme(target);return {theme:target,animated:false,error};
    }
    return new Promise(resolve=>{
      completion=resolve;let start=null;
      function animate(now){
        if(disposed||id!==runId||!busy)return;
        if(start===null)start=now;
        const elapsed=(now-start)/DURATION;
        if(elapsed>=1){void finish(target,id);return;}
        draw(forward?elapsed:1-elapsed,ox,oy,w,h);
        frame=win.requestAnimationFrame(animate);
      }
      frame=win.requestAnimationFrame(animate);
    });
  }
  const onInterrupt=()=>{if(busy&&completion)void finish(activeTarget,runId)};
  const onMotion=()=>{if(busy&&motion.matches)onInterrupt()};
  win.addEventListener('resize',onInterrupt,{passive:true});
  win.addEventListener('scroll',onInterrupt,{passive:true});
  motion.addEventListener?.('change',onMotion);
  return {
    toggle(origin){return transitionTo(readTheme()==='dark'?'light':'dark',origin)},
    transitionTo,
    get isAnimating(){return busy},
    destroy(){
      if(disposed)return;disposed=true;++runId;
      const resolve=completion;completion=null;
      cleanup();host.remove();win.removeEventListener('resize',onInterrupt);
      win.removeEventListener('scroll',onInterrupt);motion.removeEventListener?.('change',onMotion);
      resolve?.({theme:readTheme(),animated:false,cancelled:true});
    }
  };
}
