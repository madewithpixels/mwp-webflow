// SmashBurger workbench (/smashburger): the script that runs the controls, the preview and the copy buttons.
// Built from menu.js and wb.js in the Smashburger-Webflow-Navbar repo (Claude outputs/SmashBurger workbench, build.py).
// Change it there, run build.py and copy page.js here; don't edit this file by hand.
(()=>{
/* SmashBurger menu: one definition drives the preview and the Webflow copy. */
const PX={medium:991,small:767,tiny:479,main:99999,large:1279,xl:1439,xxl:1919};
const isUp=o=>/large|xl/.test(o.bp);
const dims=o=>o.layout!=='overlay'&&(o.dim||o.blur);
const dimColour=o=>{const h=o.dimc||'#000000',c=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return o.dim?`rgba(${c.join(',')},${(o.dims||40)/100})`:'transparent'};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const inkOn=h=>contrast(h,'#ffffff')>=contrast(h,'#111111')?'#ffffff':'#111111';
const box=(p,v)=>{const[a,b=a,c=a,d=b]=v.split(' ');return`${p}-top:${a};${p}-right:${b};${p}-bottom:${c};${p}-left:${d};`};
const rad=v=>`border-top-left-radius:${v};border-top-right-radius:${v};border-bottom-left-radius:${v};border-bottom-right-radius:${v};`;
const LINE='rgba(128,128,128,0.28)';
const brd=s=>`border-${s}-style:solid;border-${s}-width:1px;border-${s}-color:${LINE};`;
const nob=['top','right','bottom','left'].map(s=>`border-${s}-style:none;`).join('');
const gap=v=>`grid-column-gap:${v};grid-row-gap:${v};`;
const isCover=o=>/left|right|overlay/.test(o.layout);
const EASE={smooth:'cubic-bezier(0.2,0.8,0.2,1)',soft:'ease-in-out',steady:'linear',bounce:'cubic-bezier(0.34,1.56,0.64,1)'};
/* How the panel arrives: [where from, starting opacity]. Drawers and overlays travel their full size unless a distance is given. */
function motion(o){
  const k=!o.move||o.move==='auto'?{dropdown:'down',full:'down',left:'left',right:'right',overlay:'fade'}[o.layout]:o.move,far=o.dist||o.dist===0?o.dist+'px':'';
  const whole=isCover(o)&&!far&&/down|up|left|right/.test(k),d=far||(whole?'100%':/down|up/.test(k)?'8px':'24px');
  return{kind:k,whole,from:{down:`translate(0px, -${d})`,up:`translate(0px, ${d})`,left:`translate(-${d}, 0px)`,right:`translate(${d}, 0px)`}[k]||''}}
const glide=(p,ms,e)=>`transition-property:${p};transition-duration:${ms}ms;transition-timing-function:${EASE[e]||EASE.smooth};`;
const lines=o=>+(o.lines??3),locks=o=>o.lock==='on'||(o.lock||'auto')==='auto'&&isCover(o);
/* Classes that differ between layouts carry the layout name, so two layouts can share a site. */
function className(c,o){
  if(c==='sb-nav-panel')return c+'-'+o.layout;
  if(c==='sb-nav-close'&&o.layout==='left')return c+'-left';
  if(c==='sb-nav-links'&&isCover(o))return c+'-tall';
  if(c==='sb-nav-link'&&o.layout==='overlay')return c+'-large';
  if(c==='sb-nav-sub-button'&&o.layout==='overlay')return c+'-large';
  return c}
/* class: [normal, collapsed, collapsed states, normal states] */
function classes(o){
  const mo=motion(o),still=/none|custom/.test(mo.kind),leave=`opacity:${still||mo.whole?1:0};${mo.from?`transform:${mo.from};`:''}${glide('all',mo.kind==='none'?0:o.close??220,o.ease)}`;
  const L=o.layout,side=L==='left'||L==='right',cover=isCover(o);
  const place={
    dropdown:'top:0px;right:0px;bottom:auto;left:auto;position-anchor:auto;position-area:bottom span-left;width:320px;max-width:88vw;height:auto;margin-top:18px;'+box('padding','8px 20px 20px')+rad('10px')+'box-shadow:0 12px 32px 0 rgba(0,0,0,0.16);',
    full:'top:0px;right:0px;bottom:auto;left:0px;position-anchor:auto;position-area:bottom span-all;width:100%;max-width:none;height:auto;margin-top:11px;'+box('padding','8px 24px 24px')+brd('bottom'),
    left:'top:0px;right:auto;bottom:0px;left:0px;width:340px;max-width:88vw;height:100dvh;'+box('padding','0px 24px 24px'),
    right:'top:0px;right:0px;bottom:0px;left:auto;width:340px;max-width:88vw;height:100dvh;'+box('padding','0px 24px 24px'),
    overlay:'top:0px;right:0px;bottom:0px;left:0px;width:100%;max-width:none;height:100dvh;'+box('padding','0px 24px 32px')}[L];
  const btn=box('padding','0px')+nob+`background-color:transparent;color:inherit;font-size:16px;line-height:24px;font-weight:500;cursor:pointer;min-width:44px;min-height:44px;justify-content:flex-end;align-items:center;${gap('10px')}`;
  const link='color:inherit;font-size:16px;line-height:24px;font-weight:500;text-decoration:none;';
  const small=box('padding','12px 0px')+'font-size:17px;'+brd('bottom'),large=box('padding','10px 0px')+'font-size:34px;line-height:40px;font-weight:600;letter-spacing:-0.02em;';
  const row=L==='overlay'?large:small,hover={hover:'text-decoration:underline;'};
  return{
    'sb-nav':[`position:relative;z-index:100;background-color:${o.surface};color:${o.text};${brd('bottom')}`,''],
    'sb-nav-inner':[`display:flex;min-height:64px;${box('padding','0px 24px')}justify-content:${o.brand===false?'flex-end':'space-between'};align-items:center;${gap('32px')}background-color:inherit;`,''],
    'sb-nav-brand':['color:inherit;font-size:18px;line-height:24px;font-weight:700;text-decoration:none;',''],
    'sb-nav-button':['display:none;'+btn,'display:flex;'],
    'sb-nav-panel':[`position:static;top:11px;right:24px;bottom:auto;left:auto;display:flex;width:auto;height:auto;${box('margin','0px')}${box('padding','0px')}${nob}justify-content:flex-end;align-items:center;${gap('32px')}overflow-x:visible;overflow-y:visible;background-color:inherit;color:inherit;`,
      `position:fixed;display:none;${place}flex-direction:column;justify-content:flex-start;align-items:stretch;${gap('0px')}overflow-x:hidden;overflow-y:auto;${leave}`,{'popover-open':'display:flex;opacity:1;transform:none;'}],
    'sb-nav-dim':['display:none;',`position:fixed;top:0px;right:0px;bottom:0px;left:0px;display:block;opacity:0;pointer-events:none;background-color:${dimColour(o)};${o.blur?'backdrop-filter:blur(6px);':''}${glide('opacity',mo.kind==='none'?0:o.close??220,'soft')}`],
    'sb-nav-close':['display:none;'+btn,`display:flex;min-height:64px;flex-shrink:0;align-self:${L==='left'?'flex-start':'flex-end'};${L==='left'?'justify-content:flex-start;':''}`],
    'sb-nav-icon':[`display:flex;width:22px;flex-direction:column;${gap('5px')}`,''],
    'sb-nav-bar':['width:100%;height:2px;background-color:currentColor;'+glide('all',o.burger??200,'soft'),''],
    'sb-nav-links':[`display:flex;align-items:center;${gap('28px')}background-color:inherit;`,`flex-direction:column;align-items:stretch;${gap('0px')}${cover?'flex-grow:1;':''}`],
    'sb-nav-link':[link,row,,hover],
    'sb-nav-sub':['position:relative;background-color:inherit;','position:static;'],
    'sb-nav-sub-button':[`display:flex;justify-content:space-between;align-items:center;${gap('8px')}${link}cursor:pointer;`,row,,hover],
    'sb-nav-chevron':['width:8px;height:8px;margin-top:-4px;margin-right:2px;border-right-style:solid;border-right-width:2px;border-right-color:currentColor;border-bottom-style:solid;border-bottom-width:2px;border-bottom-color:currentColor;transform:rotate(45deg);'+glide('transform',o.arrowTime??200,o.arrowEase),''],
    'sb-nav-sub-panel':[`position:absolute;top:100%;left:-16px;z-index:5;display:flex;min-width:200px;margin-top:28px;${box('padding','8px 16px')}flex-direction:column;background-color:inherit;${rad('8px')}box-shadow:0 8px 24px 0 rgba(0,0,0,0.16);`,`position:static;min-width:0px;margin-top:0px;${box('padding','8px 0px 8px 16px')}${rad('0px')}box-shadow:none;`],
    'sb-nav-sub-link':['color:inherit;font-size:16px;line-height:24px;font-weight:500;text-decoration:none;'+box('padding','8px 0px'),'',,hover],
    'sb-nav-action':[`${box('padding','9px 18px')}${rad('6px')}background-color:${o.action};color:${inkOn(o.action)};font-size:16px;line-height:24px;font-weight:600;text-align:center;text-decoration:none;`,
      `width:100%;max-width:360px;margin-top:20px;align-self:flex-start;${box('padding','12px 18px')}`],
    'sb-nav-social':['display:none;','display:flex;flex-wrap:wrap;flex-shrink:0;margin-top:12px;grid-column-gap:20px;grid-row-gap:0px;'],
    'sb-nav-social-link':[`display:flex;min-height:40px;align-items:center;${gap('8px')}color:inherit;font-size:15px;line-height:32px;text-decoration:none;`,'',,hover],
    'sb-nav-social-icon':['width:20px;height:20px;','']}
}
const mq=(o,css)=>o.bp==='main'?css:`@media (max-width:${o.at||PX[o.bp]+'px'}){${css}}`;
/* The settings that Webflow has no style control for. They sit on the header as custom attributes. */
const settings=o=>{const s=o.stag||'off',k=motion(o).kind;return{'data-open-time':(k==='none'?0:o.open??280)+'ms','data-scroll-lock':locks(o)?'on':'off','data-stagger':/none|custom/.test(k)?'off':s,'data-stagger-delay':(o.step??40)+'ms',...(o.nav!==false&&o.sub&&o.arrow!==false?{'data-arrow-turn':(o.arrowTurn??180)+'deg'}:{}),...(k==='custom'?{'data-motion':'custom'}:{})}};
const lift=d=>+(Math.min(180,Math.abs(d))/45).toFixed(2)+'px';
/* Open, in any browser: those without popovers (Safari 16, Chrome 113, Firefox 124 and older) get data-sb-open from the script below. */
const SHOWN=':is(:popover-open,[data-sb-open])';
/* Joins the classes together: open and closed states, the X icon, focus rings, page lock. It reads its values from the classes and attributes, so nothing here needs editing. */
function extra(o){
  const M=`[data-sb-menu=${o.layout}]`,P=`${M} [popover]`,B=`${M} [popovertargetaction=toggle]`,C=`${M} [popovertargetaction=hide]`,cover=isCover(o),S=settings(o);
  const H='html:not(.wf-design-mode) ',Q=H+P,O=Q+SHOWN,X=Q+`:not(${SHOWN})`,opened=`${H}${M}:has([popover]${SHOWN})`;
  const bar=(p,n,of,css)=>`${p}>div>div:nth-child(${n}):nth-last-child(${of+1-n}){${css}}`;
  const cross=p=>bar(p,1,1,'transform:rotate(45deg)')+`${p}>div>div:only-child::after{transform:rotate(90deg)}`+bar(p,1,2,'transform:translateY(3.5px) rotate(45deg)')+bar(p,2,2,'transform:translateY(-3.5px) rotate(-45deg)')+bar(p,1,3,'transform:translateY(7px) rotate(45deg)')+bar(p,2,3,'opacity:0')+bar(p,3,3,'transform:translateY(-7px) rotate(-45deg)');
  const many=[2,3,4,5,6,7,8],tail=['>a','>div:last-child:not(:first-of-type)'],items=p=>['>div:first-of-type>*',...tail].map(s=>p+s).join(),n='var(--sb-last,0)',d='var(--sb-step)',away='opacity:0;transform:translateY(8px)';
  const G=(k,p)=>p.replace(M,`${M}[data-stagger${k}]`);
  return`/* SmashBurger. The menu opens and closes without this. It joins up the motion, X icon and focus rings.
   To change them, use the Style panel on the classes and the custom attributes on the header. */
${M}{--sb-open:${S['data-open-time']};--sb-step:${S['data-stagger-delay']};--sb-turn:${S['data-arrow-turn']||'180deg'};--sb-lift:${lift(o.arrowTurn??180)}}
${M} button{font-family:inherit}${M} summary{list-style:none}${M} summary::-webkit-details-marker{display:none}
${M} a,${M} summary{text-underline-offset:.35em;text-decoration-thickness:1px}${P} .w--current{text-decoration:underline}
${M} :focus-visible{outline:2px solid currentColor;outline-offset:3px}
${M} details[open]>summary>div{transform:translateY(var(--sb-lift)) rotate(calc(45deg + var(--sb-turn)))}
${cover?'':`${B}{anchor-name:--sb-${o.layout}}${P}{position-anchor:--sb-${o.layout}}
`}${B}>div>div:only-child::after,${C}>div>div:only-child::after{content:"";display:block;height:2px;background:currentColor;transition:inherit}
${cover?`${cross(C)}@starting-style{${O} button>div>div,${O} button>div>div::after{opacity:1;transform:none}}`:cross(opened+' [popovertargetaction=toggle]')}
${mq(o,`${Q}{display:flex;transition-behavior:allow-discrete}
${X}{visibility:hidden;pointer-events:none}
${O}{visibility:visible;opacity:1;transform:none;transition-duration:var(--sb-open)}
${opened}>div:first-child:not(:has([popover])){opacity:1;transition-duration:var(--sb-open)}
${Q.replace(M,M+'[data-motion=custom]')}{transition-property:display,visibility,overlay}
${H}${M}[data-stagger] [popover]>div:first-of-type{transition-property:none;transition-duration:inherit;transition-timing-function:inherit}
${items(G('=in',Q))},${items(G('=both',Q))}{transition-property:opacity,transform;transition-duration:inherit;transition-timing-function:inherit}
${many.map(i=>`${Q}:has(>div:first-of-type>:nth-child(${i})){--sb-last:${i-1}}`).join('')}
${many.map(i=>`${G('',O)}>div:first-of-type>:nth-child(${i}){transition-delay:calc(${i-1}*${d})}`).join('')}${tail.map((s,i)=>`${G('',O)}${s}{transition-delay:calc((${n} + ${i+1})*${d})}`).join('')}
${items(G('=in',X))}{${away};transition-timing-function:step-end}
${items(G('=both',X))}{${away}}
${[1,...many].map(i=>`${G('=both',X)}>div:first-of-type>:nth-last-child(${i}){transition-delay:calc(${i}*${d})}`).join('')}
${G('=both',X)}{transition-delay:calc((${n} + 1)*${d})}
html:has(${M}[data-scroll-lock=on] [popover]${SHOWN}){overflow:hidden}
${cover?'':`@supports not (position-area:bottom){${P}{top:${o.layout==='dropdown'?72:65}px;margin-top:0${o.layout==='dropdown'?';right:24px':''}}}`}`)}
@media (prefers-reduced-motion:reduce){html ${M}[data-sb-menu] *,html ${M}[data-sb-menu] ::after{transition:none!important}}
/* Webflow Designer: set data-canvas to open on the header to style the panel, then back to closed. */
.wf-design-mode ${M}>.w-embed{display:none}
.wf-design-mode ${M}[data-canvas=open] details::details-content{content-visibility:visible;display:block}
${mq(o,`.wf-design-mode ${M}[data-canvas=open] [popover]{display:flex;opacity:1;transform:none${cover?'':`;position-area:none;margin-top:0;top:${o.layout==='dropdown'?72:65}px${o.layout==='dropdown'?';right:24px':''}`}}
.wf-design-mode ${M}[data-canvas=open]>div:first-child:not(:has([popover])){opacity:1}`)}`}
/* Extras for links, tabbing and resizing. Safe to include more than once. */
const SCRIPT=`(()=>{document.querySelectorAll('[data-sb-menu]').forEach(h=>{const g=n=>(h.getAttribute('data-'+n)||'').trim(),s=(n,v)=>h.style.setProperty('--sb-'+n,v),t=parseFloat(g('arrow-turn'));for(const[a,n]of[['open-time','open'],['stagger-delay','step']]){const v=g(a);if(v)s(n,/[a-z]$/i.test(v)?v:v+'ms')}if(!isNaN(t)){s('turn',t+'deg');s('lift',Math.min(180,Math.abs(t))/45+'px')}});
if(window.sbMenu)return;window.sbMenu=1;const D=document,N='popover'in HTMLElement.prototype,open=p=>N?p.matches(':popover-open'):p.hasAttribute('data-sb-open'),btn=p=>D.querySelector('[popovertarget="'+p.id+'"]'),hide=p=>N?p.hidePopover():set(p,false),all=s=>D.querySelectorAll('[data-sb-menu] '+s),subs=(keep,t)=>all('details[open]').forEach(d=>{if(!open(d.closest('[popover]'))&&!d.contains(t))d.open=false});
D.addEventListener('click',e=>{const a=e.target.closest('[data-sb-menu] [popover] a');if(a){const p=a.closest('[popover]');if(open(p))hide(p)}subs(0,e.target)});
D.addEventListener('beforetoggle',e=>{const p=e.target,h=p.closest?.('[data-sb-menu]');if(!h||!p.matches('[popover]'))return;const n=e.newState==='open'?'sb-open':'sb-close';h.dispatchEvent(new CustomEvent(n,{bubbles:true,detail:{panel:p}}));try{window.Webflow?.require('ix3')?.emit(n)}catch(x){}},true);
D.addEventListener('focusout',e=>{const t=e.relatedTarget;if(!t)return;subs(0,t);const p=e.target.closest('[data-sb-menu] [popover]');if(p&&open(p)&&!p.contains(t)&&!t.closest('[popovertarget]'))hide(p)});
D.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=D.activeElement.closest('[data-sb-menu] details[open]');if(d&&!open(d.closest('[popover]'))){d.open=false;d.querySelector('summary').focus()}});
addEventListener('resize',()=>all('[popover]').forEach(p=>{const b=btn(p);if(open(p)&&b&&getComputedStyle(b).display==='none')hide(p)}));
/* A tap outside closes the menu. iPhones before iOS 18.3 need this. */
let from;D.addEventListener('pointerdown',e=>from=e.target,true);D.addEventListener('pointerup',e=>{if(!e.target.closest?.('[popovertarget]'))all('[popover]').forEach(p=>{if(open(p)&&!p.contains(e.target)&&!p.contains(from))hide(p)})});
/* Browsers without popovers: the same menu, opened from here. */
function set(p,v){if(open(p)===v)return;const e=new Event('beforetoggle'),b=btn(p),f=!v&&p.contains(D.activeElement);e.newState=v?'open':'closed';p.dispatchEvent(e);p.toggleAttribute('data-sb-open',v);if(f&&b)b.focus()}
if(!N){D.addEventListener('click',e=>{const t=e.target.closest('[data-sb-menu] [popovertarget]');all('[popover]').forEach(p=>{if(t&&t.getAttribute('popovertarget')===p.id)set(p,t.getAttribute('popovertargetaction')!=='hide'&&!open(p))})});
D.addEventListener('keydown',e=>{if(e.key==='Escape')all('[popover]').forEach(p=>set(p,false))})}})()`;
/* Icons from Bootstrap Icons 1.13 (MIT licence). */
const svg=d=>`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style="display:block"><path d="${d}"/></svg>`;
/* name: [address, icon] */
const SOCIAL=Object.fromEntries([...document.querySelectorAll('[data-link]')].map(e=>[e.dataset.link,[e.dataset.url,[...e.querySelectorAll('path')].map(p=>p.getAttribute('d')).join(' ')]]));
const socialIcon=n=>svg(SOCIAL[n][1]);
/* [tag, class, attributes, children or text] */
const CONTENT=(o={})=>({brand:o.brandName||'Your brand',brandLink:o.brandLink||'/',links:[['Work','#'],['Services','#',[['Branding','#'],['Websites','#'],['Print','#']]],['About','#'],['Journal','#']],action:[o.ctaText||'Get in touch',o.ctaLink||'#']});
function tree(o){
  const id='sb-nav-panel-'+o.layout,K=o.content||CONTENT(o),N=lines(o);
  const icon=['div','sb-nav-icon',{'aria-hidden':'true'},Array.from({length:N},()=>['div','sb-nav-bar',{},[]])];
  const btn=(c,label,act)=>['button',c,{type:'button',popovertarget:id,popovertargetaction:act,'aria-label':label},[...((o.word||!N)&&act==='toggle'?[['span','',{},'Menu']]:[]),...(N?[icon]:act==='hide'?[['span','',{},'Close']]:[])]];
  const a=(c,[t,h])=>['a',c,{href:h},t];
  const soc=([n,h])=>!o.soc||o.soc==='labels'?a('sb-nav-social-link',[n,h]):['a','sb-nav-social-link',{href:h,...(o.soc==='icons'?{'aria-label':n}:{})},[['embed','sb-nav-social-icon',{},socialIcon(n)],...(o.soc==='both'?[['span','',{},n]]:[])]];
  const item=l=>l[2]&&o.sub?['details','sb-nav-sub',{},[['summary','sb-nav-sub-button',{},[['span','',{},l[0]],...(o.arrow===false?[]:[['div','sb-nav-chevron',{'aria-hidden':'true'},[]]])]],['div','sb-nav-sub-panel',{},l[2].map(x=>a('sb-nav-sub-link',x))]]]:a('sb-nav-link',l);
  return['header','sb-nav',{'data-sb-menu':o.layout,...settings(o),'data-canvas':'closed'},[...(dims(o)?[['div','sb-nav-dim',{},[]]]:[]),['div','sb-nav-inner',{},[...(o.brand===false?[]:[a('sb-nav-brand',[K.brand,K.brandLink||'/'])]),btn('sb-nav-button','Menu','toggle'),
    ['nav','sb-nav-panel',{id,popover:'auto','aria-label':'Main'},[...(isCover(o)?[btn('sb-nav-close','Close menu','hide')]:[]),
      ...(o.nav===false?[]:[['div','sb-nav-links',{},K.links.map(item)]]),
      ...(o.cta?[a('sb-nav-action',K.action)]:[]),
      ...(o.social?[['div','sb-nav-social',{},(K.social||(o.links||['Instagram','LinkedIn']).map(n=>[n,SOCIAL[n][0]])).map(soc)]]:[])]]]]]]}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const html=(n,o)=>{const[t,c,at,ch]=n;if(t==='embed')return`<div class="${c}">${ch}</div>`;return`<${t}${c?` class="${className(c,o)}"`:''}${Object.entries(at).map(([k,v])=>` ${k}="${esc(v)}"`).join('')}>${Array.isArray(ch)?ch.map(x=>html(x,o)).join(''):esc(ch)}</${t}>`};
const sel=(n,k)=>`.${n}${k==='backdrop'?'::':':'}${k}`;
function css(o){const e=Object.entries(classes(o)).map(([n,v])=>[className(n,o),v]);
  return e.map(([n,[b,,,s={}]])=>`.${n}{${b}}`+Object.entries(s).map(([k,v])=>`${sel(n,k)}{${v}}`).join('')).join('\n')+mq(o,e.map(([n,[,c,s={}]])=>(c?`.${n}{${c}}`:'')+Object.entries(s||{}).map(([k,v])=>`${sel(n,k)}{${v}}`).join('')).join('\n'))+extra(o)}
/* Plain HTML for Astro and other sites: the same menu without the Webflow-only parts. */
/* at: the visitor's own breakpoint such as 62em, or empty to always show the menu button. */
function plain(o,astro,at){
  if(at!==undefined)o={...o,bp:at?'own':'main',at};
  const base=CONTENT(o);if(astro)o={...o,content:{...base,brand:'{brand}',brandLink:'@b',action:['{buttonText}','@@']}};const B=o.brand!==false,js=JSON.stringify;
  const line=(n,d)=>{const[t,c,at,ch]=n,p='  '.repeat(d);if(t==='embed')return`${p}<div class="${c}">${ch}</div>`;
    const open=`${p}<${t}${c?` class="${className(c,o)}"`:''}${Object.entries(at).filter(([k])=>k!=='data-canvas').map(([k,v])=>` ${k}="${esc(v)}"`).join('')}>`;
    return Array.isArray(ch)?ch.length?`${open}\n${ch.map(x=>line(x,d+1)).join('\n')}\n${p}</${t}>`:`${open}</${t}>`:`${open}${esc(ch)}</${t}>`};
  const style=css(o).split('\n').filter(l=>l.trim()&&!/wf-design-mode|Webflow Designer/.test(l)).join('\n').replace(/\}\/\*/g,'}\n/*');
  const front=astro?`---
// SmashBurger menu. Save as src/components/Header.astro.
interface Props {${B?`
  /** Your name or logo text */
  brand?: string;
  /** Where the brand goes */
  brandLink?: string;`:''}${o.cta?`
  /** Words on the button */
  buttonText?: string;
  /** Where the button goes */
  buttonLink?: string;`:''}
}
const { ${[...(B?[`brand = ${js(base.brand)}`,`brandLink = ${js(base.brandLink)}`]:[]),...(o.cta?[`buttonText = ${js(base.action[0])}`,`buttonLink = ${js(base.action[1])}`]:[])].join(', ')} } = Astro.props;
---
`:'<!-- SmashBurger menu. Paste where your header goes. -->\n';
  return`${front}${line(tree(o),0).replace('href="@@"','href={buttonLink}').replace('href="@b"','href={brandLink}')}\n\n<style>\n[data-sb-menu],[data-sb-menu] *{box-sizing:border-box}\n${style}\n</style>\n\n<script>\n${SCRIPT}\n<\/script>\n`}
/* Webflow clipboard data. Styles must be in Webflow's own order: pasting a class that exists in a different order makes Webflow number it. */
const ORDER='position left top z-index right bottom display min-height overflow-x min-width overflow-y width height max-width margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left flex-direction flex-wrap justify-content align-items align-self flex-shrink flex-grow grid-column-gap grid-row-gap border-top-style border-right-style border-right-width border-right-color border-bottom-style border-bottom-width border-bottom-color border-left-style border-top-left-radius border-top-right-radius border-bottom-left-radius border-bottom-right-radius background-color box-shadow opacity transform backdrop-filter pointer-events transition-property transition-duration transition-timing-function color position-anchor font-size position-area line-height font-weight letter-spacing text-align text-decoration cursor'.split(' ');
const uid=()=>crypto.randomUUID();
function payload(o){
  const C=classes(o),ids={},nodes=[],T={a:'Link',button:'DOM',nav:'DOM',details:'DOM',summary:'DOM',span:'Span'};
  const walk=([t,c,at,ch])=>{const id=uid(),kids=[],n={_id:id};nodes.push(n);if(c)ids[c]??=uid();
    if(t==='embed'){Object.assign(n,{type:'HtmlEmbed',tag:'div',classes:[ids[c]],children:[],v:ch,data:{search:{exclude:true},embed:{type:'custom',meta:{html:ch,div:false,iframe:false,script:false,compilable:false}},insideRTE:false}});return id}
    if(Array.isArray(ch))ch.forEach(x=>kids.push(walk(x)));else{const k=uid();nodes.push({_id:k,text:true,v:ch});kids.push(k)}
    const{href,...rest}=at,x=Object.entries(rest).map(([name,value])=>({name,value})),type=T[t]||'Block';
    const data=type==='DOM'?{tag:t,attributes:x,slot:''}:{tag:t,displayName:'',attr:{id:''},xattr:x,search:{exclude:false},visibility:{conditions:[],keepInHtml:{tag:'False',val:{}}}};
    if(type==='Link')Object.assign(data,{button:false,block:Array.isArray(ch)?'inline':'',link:{mode:'external',url:href}});
    if(type==='Block')data.text=false;
    Object.assign(n,{type,tag:t,classes:c?[ids[c]]:[],children:kids,data});return id};
  const rid=walk(tree(o)),root=nodes.find(n=>n._id===rid);
  const embed=(h,script)=>{const id=uid();nodes.push({_id:id,type:'HtmlEmbed',tag:'div',classes:[],children:[],v:h,data:{search:{exclude:true},embed:{type:'custom',meta:{html:h,div:false,iframe:false,script,compilable:false}},insideRTE:false}});root.children.push(id)};
  embed(`<style>\n${extra(o)}\n</style>`,false);embed(`<script>${SCRIPT}<\/script>`,true);
  const at=d=>{const i=ORDER.indexOf(d.split(':')[0].trim());return i<0?999:i},less=s=>{const p={};s.split(';').filter(Boolean).forEach(d=>{const i=d.indexOf(':');p[d.slice(0,i).trim()]=d.slice(i+1).trim()});return Object.entries(p).map(([k,v])=>k+': '+v).sort((a,b)=>at(a)-at(b)).join('; ')+';'},flat=o.bp==='main',up=isUp(o),sb=up?'main':o.bp;
  /* Collapsing above 991px: the collapsed look is the base, and the wider breakpoint puts the normal look back. */
  const map=s=>Object.fromEntries(s.split(';').filter(Boolean).map(d=>{const i=d.indexOf(':');return[d.slice(0,i).trim(),d.slice(i+1).trim()]}));
  const RESET={opacity:'1',transform:'none','transition-duration':'0ms','letter-spacing':'normal','max-width':'none','flex-direction':'row','align-self':'auto','flex-grow':'0','flex-shrink':'1','flex-wrap':'nowrap','margin-top':'0px','box-shadow':'none','border-bottom-style':'none',width:'auto',height:'auto'};['top-left','top-right','bottom-left','bottom-right'].forEach(k=>RESET[`border-${k}-radius`]='0px');['top','right','bottom','left'].forEach(k=>RESET['padding-'+k]='0px');
  const back=(b,k)=>{const B=map(b),K=map(k);return Object.keys(K).filter(p=>(B[p]??RESET[p])!==undefined&&(B[p]??RESET[p])!==K[p]).map(p=>p+':'+(B[p]??RESET[p])+';').join('')};
  const styles=Object.keys(ids).map(c=>{const[b,k,st,bs]=C[c],v={};if(up){const w=back(b,k);if(w)v[o.bp]={styleLess:less(w)}}else if(!flat&&k)v[o.bp]={styleLess:less(k)};
    for(const s in st||{})v[sb+'_'+s]={styleLess:less(st[s])};for(const s in bs||{})v['main_'+s]={styleLess:less(bs[s])};
    return{_id:ids[c],fake:false,type:'class',name:className(c,o),namespace:'',comb:'',styleLess:less(flat||up?b+(k||''):b),variants:v,children:[],selector:null}});
  return{type:'@webflow/XscpData',payload:{nodes,styles,assets:[],ix1:[],ix2:{interactions:[],events:[],actionLists:[]}},meta:{unlinkedSymbolCount:0,droppedLinks:0,dynBindRemovedCount:0,dynListBindRemovedCount:0,paginationRemovedCount:0}}}
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],view=$('#wb-view');if(!view)return;
/* Webflow saves these buttons as links, so make them real buttons again. */
$$('.wb-page a[type=button]').forEach(a=>{const b=document.createElement('button');for(const{name,value}of[...a.attributes])if(name!=='href')b.setAttribute(name,value);b.classList.remove('w-button','w-inline-block');b.append(...a.childNodes);a.replaceWith(b)});
/* Webflow only allows inputs inside forms, so the colour pickers are made here. */
$$('[data-colour]').forEach(r=>{const l=document.createElement('label'),i=document.createElement('input');l.className=r.className;if(r.dataset.show)l.dataset.show=r.dataset.show;l.innerHTML=r.innerHTML;i.type='color';i.className='wb-colour';i.dataset.set=r.dataset.colour;l.querySelector('.wb-colour').replaceWith(i);r.replaceWith(l)});
$$('[data-field]').forEach(d=>{const l=document.createElement('label'),i=document.createElement('input'),s=d.dataset;l.className=d.className;if(s.show)l.dataset.show=s.show;l.innerHTML=d.innerHTML;const slot=l.querySelector('.wb-field,.wb-field-wide');i.className=slot.className;i.dataset.field=s.field;if(s.step){i.type='number';i.min=s.min;i.max=s.max;i.step=s.step;i.placeholder='Auto'}else{i.type='text';i.placeholder=s.hint}slot.replaceWith(i);d.replaceWith(l)});
$$('[data-number]').forEach(d=>{const i=document.createElement('input');i.type='number';i.min=0;i.step='any';i.className=d.className;i.id='wb-size';i.setAttribute('aria-label',d.dataset.number);d.replaceWith(i)});
const START={layout:'dropdown',surface:'#ffffff',text:'#1a1a1a',action:'#1a1a1a',bp:'medium',sub:true,cta:true,social:true,word:false,dim:true,soc:'labels',dimc:'#000000',dims:'40',blur:false,links:['Instagram','LinkedIn'],brand:true,nav:true,arrow:true,lines:'3',lock:'auto',brandName:'',brandLink:'',ctaText:'',ctaLink:'',
  move:'auto',dist:'',ease:'smooth',open:280,close:220,stag:'off',step:40,burger:200,arrowTime:200,arrowTurn:180,arrowEase:'smooth'};
/* Desktop is a normal desktop. Wide appears when the menu collapses above that, and is just wide enough to show the full menu. */
const wid=()=>({Wide:isUp(o)?PX[o.bp]+1:1200,Desktop:1200,Tablet:820,Phone:390})[dev],SHOW={wide:()=>isUp(o),social:()=>o.social,dim:()=>o.dim,behind:()=>o.layout!=='overlay',nav:()=>o.nav,sub:()=>o.nav&&o.sub,arrow:()=>o.nav&&o.sub&&o.arrow,brand:()=>o.brand,cta:()=>o.cta,lines:()=>o.lines!=='0',
  custom:()=>o.move==='custom',moves:()=>!/none|custom/.test(o.move),stagger:()=>!/none|custom/.test(o.move)&&o.stag!=='off',closes:()=>o.move!=='none',travels:()=>!/none|custom|fade/.test(motion(o).kind),bounce:()=>!motion(o).whole};
/* The same sizes as the Webflow Designer. Desktop is the widest until a larger breakpoint is added.
   Each entry: [breakpoint, name, tooltip, sentence]. */
let added=[];const every='Every size, so the menu button always shows',UP={1280:'large',1440:'xl',1920:'xxl'};
/* Desktop and larger run up to just below the next breakpoint that is switched on. */
const top=(n,name)=>{const next=added.find(a=>a>n);return next?[UP[next],name,next-1+'px and smaller',`The full menu shows from ${next}px. Webflow adds its ${next} breakpoint when you paste, if your site needs it.`]:['main',name,every,every+'.']};
const sizes=()=>({desktop:top(992,'Desktop'),...Object.fromEntries(added.map(a=>['b'+a,top(a,String(a))])),
  tablet:['medium','Tablet','991px and smaller','Tablet and smaller. Wider screens show the full menu.'],landscape:['small','Landscape','767px and smaller','Landscape phones and smaller. Wider screens show the full menu.'],portrait:['tiny','Portrait','479px and smaller','Portrait phones only. Wider screens show the full menu.']});
let copies=0;const HELP=$('#wb-message').textContent;
let o={...START},dev='Phone',want=true,busy=false,sig='';
const fr=document.createElement('iframe');fr.title='Menu preview';view.append(fr);
const D=()=>fr.contentDocument,panel=()=>D().querySelector('[popover]'),collapsed=()=>wid()<=PX[o.bp];
const PAGE='<main style="max-width:760px;margin:0 auto;padding:56px 24px 400px"><h1 style="font-size:44px;line-height:1.05;letter-spacing:-.03em;margin:0 0 20px">Your page goes here</h1><p style="font-size:18px;line-height:1.55;margin:0;max-width:34em">Open the menu and try it. This is the same menu you will paste.</p></main>';
const near=()=>dev==='Wide'&&PX[o.bp]>=1200?'Desktop':PX[o.bp]>=820?'Tablet':'Phone';
function sync(){
  if(dev==='Wide'&&!isUp(o))dev='Desktop';
  $$('[data-set]').forEach(e=>{const k=e.dataset.set;if(e.type==='color')e.value=o[k];else e.setAttribute('aria-checked',e.dataset.value?o[k]===e.dataset.value:o[k])});
  $$('[data-device]').forEach(e=>e.setAttribute('aria-checked',e.dataset.device===dev));
  $$('[role=radio]').forEach(e=>e.tabIndex=e.getAttribute('aria-checked')==='true'?0:-1);
  const S=sizes();$$('[data-size]').forEach(e=>{const s=S[e.dataset.size];e.hidden=!s;if(!s)return;const on=o.bp===s[0];e.setAttribute('aria-checked',on);e.setAttribute('aria-label',s[1]+', '+s[2]);e.querySelector('[data-tip]').textContent=s[2];if(on)$('#wb-hint').textContent=s[3]});
  const vis=$$('[data-size]').filter(e=>!e.hidden);vis.forEach((e,i)=>{const c=e.querySelector('.wb-tip').classList;c.toggle('to-right',i<vis.length/2);c.toggle('to-left',i>=vis.length/2)});
  $$('[data-add]').forEach(e=>e.setAttribute('aria-checked',added.includes(+e.dataset.add)));
  $$('[data-link]').forEach(e=>e.setAttribute('aria-pressed',o.links.includes(e.dataset.link)));
  $$('[data-show]').forEach(e=>e.hidden=!SHOW[e.dataset.show]());
  $$('input[data-field]').forEach(e=>{if(e!==document.activeElement)e.value=o[e.dataset.field]});
  $('#wb-empty').textContent=o.nav||o.cta||o.social&&o.links.length?'':'The menu is empty. Switch on links, the button or social links.';
  const r=contrast(o.text,o.surface);$('#wb-note').textContent=r<4.5?`This text is hard to read on this background (contrast ${r.toFixed(1)}, aim for 4.5 or more).`:''}
function label(){const b=$('#wb-toggle');b.hidden=!collapsed();b.textContent=want?'Close menu':'Open menu'}
function show(){const p=panel();if(!p)return;const is=p.matches(':popover-open'),w=want&&collapsed();if(w&&!is){try{p.showPopover({source:D().querySelector('[popovertargetaction=toggle]')})}catch(e){}}if(!w&&is)p.hidePopover();label()}
function size(){const c=getComputedStyle(view),w=view.clientWidth-parseFloat(c.paddingLeft)*2,h=view.clientHeight-parseFloat(c.paddingBottom),W=wid(),k=Math.min(1,w/W,dev==='Phone'?h/600:1),H=Math.min(h/k,dev==='Phone'?760:1e4);Object.assign(fr.style,{width:W+'px',height:H+'px',transform:k<1?`scale(${k})`:'none',margin:k<1?`0 ${(W*k-W)/2}px`:'0'})}
function render(){
  let d=D();const s=[o.layout,o.word,o.cta,o.social,o.sub,o.soc,o.links,o.dim,o.blur,o.lock,o.stag,o.step,o.open,o.arrowTurn,o.move,o.brand,o.nav,o.arrow,o.lines,o.brandName,o.brandLink,o.ctaText,o.ctaLink].join('|');if(motion(o).whole&&o.ease==='bounce')o.ease='smooth';
  if(!d.getElementById('css')){d.open();d.write('<!doctype html><html lang="en"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;color:#1a1a1a}[data-still] [popover],[data-still] [popover] *{transition:none!important;animation:none!important}</style><style id="css"></style><div id="nav" style="display:contents"></div>'+PAGE);d.close();
    const sc=d.createElement('script');sc.textContent=SCRIPT;d.body.append(sc);
    d.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
    d.addEventListener('toggle',e=>{if(e.target.matches?.('[popover]')&&!busy){want=e.newState==='open';label()}},true)}
  d.getElementById('css').textContent=css(clean());
  if(s!==sig){if(sig.split('|')[0]===o.layout){const h=d.documentElement;h.setAttribute('data-still','');clearTimeout(render.t);render.t=setTimeout(()=>h.removeAttribute('data-still'),200)}sig=s;busy=true;d.getElementById('nav').innerHTML=html(tree(clean()),clean());setTimeout(()=>busy=false,60)}
  sync();size();setTimeout(show,20)}
/* These only show in the collapsed menu, so bring it into view. */
const HIDDEN=['layout','social','word','dim','soc','dimc','dims','blur','links','lines','lock'];
/* After a change to the motion, play it: close the menu, then open it again. */
const MOTION=['move','dist','ease','open','close','stag','step','burger'],ARROW=['arrowTime','arrowTurn','arrowEase'];
function play(){if(!collapsed()){dev=near();sync();size()}want=true;clearTimeout(play.t);busy=true;const p=panel();if(p.matches(':popover-open'))p.hidePopover();play.t=setTimeout(()=>{show();setTimeout(()=>busy=false,60)},+o.close+150+(o.stag==='both'?o.step*9:0))}
function swing(){if(!collapsed()){dev=near();sync();size()}want=true;setTimeout(()=>{show();const d=D().querySelector('details');if(d)d.open=!d.open},60)}
function change(k,v){o[k]=v;if(HIDDEN.includes(k)&&!collapsed()){dev=near();want=true}$('#wb-message').textContent=HELP;render();if(MOTION.includes(k))play();if(ARROW.includes(k))swing()}
$$('[data-set]').forEach(e=>{const k=e.dataset.set;
  if(e.type==='color')e.addEventListener('input',()=>change(k,e.value));
  else e.addEventListener('click',()=>change(k,e.dataset.value||!o[k]))});
$$('input[data-field]').forEach(e=>{let t;e.addEventListener('input',()=>{const k=e.dataset.field;if(e.type==='text')return change(k,e.value.trim());clearTimeout(t);t=setTimeout(()=>{const n=parseFloat(e.value);change(k,isNaN(n)?START[k]:Math.min(+e.max,Math.max(+e.min,n)))},350)});e.addEventListener('blur',()=>setTimeout(sync,400))});
$('#wb-play').addEventListener('click',play);
$$('[data-device]').forEach(e=>e.addEventListener('click',()=>{dev=e.dataset.device;busy=true;sync();size();setTimeout(()=>{busy=false;show()},80)}));
$$('[role=radiogroup]').forEach(g=>g.addEventListener('keydown',e=>{const i={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!i)return;e.preventDefault();const r=[...g.querySelectorAll('[role=radio]')].filter(x=>!x.hidden),n=r[(r.indexOf(document.activeElement)+i+r.length)%r.length];n.click();n.focus()}));
$('#wb-toggle').addEventListener('click',()=>{want=!want;show()});
$('#wb-reset').addEventListener('click',()=>{o={...START};added=[];want=true;$('#wb-message').textContent=HELP;render()});
/* No links chosen is the same as switching them off. */
const clean=()=>o.links.length?o:{...o,social:false};
const put=(text,json)=>{let ok=false;const h=e=>{e.preventDefault();e.stopImmediatePropagation();if(json)e.clipboardData.setData('application/json',text);e.clipboardData.setData('text/plain',text);ok=true};
  document.addEventListener('copy',h,true);document.execCommand('copy');document.removeEventListener('copy',h,true);return ok},said=(ok,m)=>$('#wb-message').textContent=ok?m:'Your browser blocked the copy. Try again in Chrome on a computer.';
$('#wb-copy').addEventListener('click',()=>said(put(JSON.stringify(payload(clean())),true),copies++?'Copied. Replacing an earlier paste? Delete it and clean up unused classes first.':'Copied. In Webflow, select Body in the Navigator and paste.'));
/* Copy as code: the visitor's own breakpoint, in their own unit. */
let form='html',unit='px';const num=$('#wb-size'),trim=n=>String(+n.toFixed(4)),NAME={html:'HTML',astro:'Astro',stacki:'Stacki'};
function code(){$$('[data-format]').forEach(e=>{e.setAttribute('aria-checked',e.dataset.format===form);e.tabIndex=e.dataset.format===form?0:-1});$$('[data-unit]').forEach(e=>{e.setAttribute('aria-checked',e.dataset.unit===unit);e.tabIndex=e.dataset.unit===unit?0:-1});$('#wb-code-copy').textContent='Copy '+(form==='html'?'HTML':'for '+NAME[form]);$('#wb-code-message').textContent={html:'Paste it where your header goes.',astro:'Save it as Header.astro in src/components.',stacki:'Save it as Header.astro in src/components, and Stacki lists it for you.'}[form]}
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{form=b.dataset.open;const px=o.bp==='main'?0:PX[o.bp];num.value=px?trim(unit==='px'?px:px/16):'';code()}));
$$('[data-format]').forEach(b=>b.addEventListener('click',()=>{form=b.dataset.format;code()}));
$$('[data-unit]').forEach(b=>b.addEventListener('click',()=>{const n=parseFloat(num.value),u=b.dataset.unit;if(n&&(unit==='px')!==(u==='px'))num.value=trim(u==='px'?n*16:n/16);unit=u;code()}));
$('#wb-code-copy').addEventListener('click',()=>{const n=parseFloat(num.value);$('#wb-code-message').textContent=put(plain(clean(),form!=='html',n>0?trim(n)+unit:''))?'Copied. '+{html:'Paste it where your header goes.',astro:'Save it as Header.astro in src/components.',stacki:'Save it as Header.astro in src/components, and Stacki lists it for you.'}[form]:'Your browser blocked the copy. Try again in Chrome on a computer.'});
$$('[data-size]').forEach(e=>e.addEventListener('click',()=>{if(dev==='Wide')dev='Desktop';change('bp',sizes()[e.dataset.size][0])}));
$$('[data-add]').forEach(e=>e.addEventListener('click',()=>{const n=+e.dataset.add;added=added.includes(n)?added.filter(x=>x!==n):[...added,n].sort((a,b)=>a-b);if(!Object.values(sizes()).some(s=>s[0]===o.bp))o.bp=sizes().desktop[0];render()}));
$$('[data-link]').forEach(e=>e.addEventListener('click',()=>{const n=e.dataset.link;change('links',o.links.includes(n)?o.links.filter(x=>x!==n):[...o.links,n])}));
addEventListener('resize',()=>$$('.wb-panel:popover-open').forEach(p=>p.hidePopover()));
/* Open the small panels beside the controls, so the preview stays in view. */
$$('[data-beside]').forEach(b=>{const p=document.getElementById(b.getAttribute('popovertarget'));p.addEventListener('toggle',e=>{p.style.left=p.style.top='';if(e.newState!=='open'||innerWidth<768)return;const s=$('.wb-side').getBoundingClientRect(),h=p.offsetHeight,y=b.getBoundingClientRect().top;p.style.left=s.right+8+'px';p.style.top=Math.max(8,Math.min(y-20,innerHeight-h-8))+'px'})});
addEventListener('resize',size);render();
})();

})();