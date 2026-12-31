'use strict';
(function(){const messages=JSON.parse(document.body.dataset.miloMessages || '{}');const root=document.documentElement,system=matchMedia('(prefers-color-scheme:dark)');let mode='system';try{mode=localStorage.getItem('milo-appearance')||localStorage.getItem('blog-appearance')||'system'}catch(e){}if(!['system','dark','light'].includes(mode))mode='system';const toggle=document.querySelector('.appearance-button'),menu=document.querySelector('.appearance-menu');function apply(){const resolved=mode==='system'?(system.matches?'dark':'light'):mode;root.dataset.mode=resolved;toggle?.setAttribute('aria-label',messages['appearance'+(mode==='system'?'System':'')+(resolved==='dark'?'Dark':'Light')]);menu?.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))}function close(restore=false){const open=menu && !menu.hidden;if(menu)menu.hidden=true;toggle?.setAttribute('aria-expanded','false');if(open && restore)toggle?.focus()}apply();if(system.addEventListener)system.addEventListener('change',apply);else system.addListener?.(apply);toggle?.addEventListener('click',()=>{closeSearch(false);menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))});menu?.addEventListener('click',e=>{const choice=e.target.closest('[data-mode]');if(!choice)return;mode=choice.dataset.mode;try{localStorage.setItem('milo-appearance',mode)}catch(e){}apply();close();toggle.focus()});document.addEventListener('click',e=>{if(!e.target.closest('.appearance'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape' && !e.isComposing){close(menu?.contains(document.activeElement));if(navSearch?.classList.contains('open')){e.preventDefault();closeSearch(true)}}});document.querySelector('.appearance')?.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();closeSearch(false);const choices=[...menu.querySelectorAll('button')],i=choices.indexOf(document.activeElement);menu.hidden=false;toggle.setAttribute('aria-expanded','true');choices[i<0?(e.key==='ArrowDown'?0:choices.length-1):(i+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length]?.focus()});document.querySelector('.appearance')?.addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))close()});const searchButton=document.querySelector('.search-toggle'),navSearch=document.querySelector('.nav-search'),navInput=navSearch?.querySelector('input'),searchControl=document.querySelector('.search-control');if(navInput && document.querySelector('.search-form'))navInput.value=new URLSearchParams(location.search).get('q') || '';
function closeSearch(restore=false){if(!navSearch?.classList.contains('open'))return;const focused=navSearch.contains(document.activeElement);if(restore || focused)searchButton?.focus({preventScroll:true});navSearch.classList.remove('open');navSearch.setAttribute('aria-hidden','true');navSearch.setAttribute('inert','');navInput.disabled=true;searchButton?.setAttribute('aria-expanded','false');searchButton?.setAttribute('aria-label',messages.searchOpen)}
searchButton?.addEventListener('click',()=>{if(navSearch.classList.contains('open'))return closeSearch(true);close();navSearch.removeAttribute('inert');navInput.disabled=false;navSearch.setAttribute('aria-hidden','false');navSearch.classList.add('open');searchButton.setAttribute('aria-expanded','true');searchButton.setAttribute('aria-label',messages.searchClose);navInput.focus({preventScroll:true})});
document.addEventListener('click',e=>{if(!e.target.closest('.search-control'))closeSearch(false)});searchControl?.addEventListener('focusout',e=>{if(e.relatedTarget && !searchControl.contains(e.relatedTarget))closeSearch(false)});

const stickyNav=document.querySelector('.topbar');
const tooltipTargets=document.querySelectorAll('[data-tooltip]');
if(tooltipTargets.length){
  const tip=document.createElement('div');
  tip.className='milo-tooltip';
  tip.id='milo-tooltip';
  tip.setAttribute('role','tooltip');
  document.body.append(tip);
  let active,timer;
  function hideTip(){
    clearTimeout(timer);
    active?.removeAttribute('aria-describedby');
    active=null;
    tip.classList.remove('is-visible');
  }
  function positionTip(){
    if(!active || !tip.classList.contains('is-visible'))return;
    const anchor=(active.querySelector('svg') || active).getBoundingClientRect();
    const {width,height}=tip.getBoundingClientRect();
    const gap=8,topLimit=(stickyNav?.getBoundingClientRect().bottom || 0)+gap;
    const left=anchor.left+(anchor.width-width)/2;
    const above=anchor.top-height-gap;
    const below=above<topLimit;
    if(anchor.bottom<=topLimit-gap || anchor.top>=innerHeight || (below && anchor.bottom+gap+height>innerHeight)){
      hideTip();
      return;
    }
    tip.classList.toggle('is-below',below);
    tip.style.left=Math.max(gap,Math.min(left,document.documentElement.clientWidth-width-gap))+'px';
    tip.style.top=(below?anchor.bottom+gap:above)+'px';
  }
  function showTip(target,delay){
    if(active===target && tip.classList.contains('is-visible'))return;
    hideTip();
    active=target;
    const reveal=()=>{
      tip.textContent=target.dataset.tooltip;
      if(tip.textContent!==target.getAttribute('aria-label'))target.setAttribute('aria-describedby',tip.id);
      tip.classList.add('is-visible');
      positionTip();
    };
    if(delay)timer=setTimeout(reveal,delay);
    else reveal();
  }
  for(const target of tooltipTargets){
    target.addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse')showTip(target,300);
    });
    target.addEventListener('pointerleave',event=>{
      if(active===target && !tip.contains(event.relatedTarget) && !target.matches(':focus-visible'))hideTip();
    });
    target.addEventListener('focus',()=>{if(target.matches(':focus-visible'))showTip(target,0)});
    target.addEventListener('blur',()=>{if(active===target)hideTip()});
  }
  tip.addEventListener('pointerleave',event=>{
    if(active && !active.contains(event.relatedTarget) && !active.matches(':focus-visible'))hideTip();
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape')hideTip()});
  document.addEventListener('pointerdown',hideTip);
  addEventListener('blur',hideTip);
  addEventListener('resize',positionTip);
  addEventListener('scroll',()=>{if(active?.matches(':focus-visible'))positionTip();else hideTip()},{passive:true});
}

// Keep the header in normal flow so hiding the second row never moves the article.
if(stickyNav){
  const mobile=matchMedia('(max-width:800px)');
  let lastY=0,travel=0;
  function showNav(){
    stickyNav.classList.remove('is-collapsed');
    lastY=Math.max(0,scrollY);
    travel=0;
  }
  function updateNav(){
    // Ignore elastic overscroll and changes in the visual viewport.
    const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
    // A tap can leave focus on a first-row button after its panel closes.
    // Keep keyboard focus and the second-row links visible when scrolling.
    const keepFocus=stickyNav.querySelector(':focus-visible, .navlinks:focus-within');
    if(y<=0 || keepFocus || navSearch?.classList.contains('open') || (menu && !menu.hidden)){
      showNav();
      return;
    }
    const delta=y-lastY;
    lastY=y;
    if(!delta)return;
    if(Math.sign(delta)!==Math.sign(travel))travel=0;
    travel+=delta;
    if(travel<=-18)showNav();
    else if(y>stickyNav.offsetHeight && travel>=32)stickyNav.classList.add('is-collapsed');
  }
  function syncMobileNav(){
    showNav();
    if(mobile.matches)addEventListener('scroll',updateNav,{passive:true});
    else removeEventListener('scroll',updateNav);
  }
  syncMobileNav();
  if(mobile.addEventListener)mobile.addEventListener('change',syncMobileNav);
  else mobile.addListener?.(syncMobileNav);
  addEventListener('pageshow',showNav);
  function syncStickyOffset(){
    const height=stickyNav.offsetHeight+'px';
    if(root.style.getPropertyValue('--milo-nav-height')===height)return;
    root.style.setProperty('--milo-nav-height',height);
    showNav();
  }
  syncStickyOffset();
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(syncStickyOffset).observe(stickyNav,{box:'border-box'});
  else if(mobile.matches || document.querySelector('.sidebar-sticky.is-sticky,.toc-sidebar'))addEventListener('resize',syncStickyOffset);
  stickyNav.addEventListener('focusin',showNav);
  // Reveal the links before Tab moves focus into the second row.
  document.addEventListener('keydown',event=>{if(event.key==='Tab')showNav()});
  stickyNav.addEventListener('click',showNav);

}
const sections=new Map();document.querySelectorAll('.toc a').forEach(a=>{let h;try{h=document.getElementById(decodeURIComponent(a.hash.slice(1)))}catch(e){}if(h){if(!sections.has(h))sections.set(h,[]);sections.get(h).push(a)}});const entries=[...sections].map(([h,links])=>({h,links})),article=document.getElementById('post-content'),progress=document.querySelector('.reading-progress'),bar=progress?.querySelector('progress'),percent=progress?.querySelector('span'),topbar=document.querySelector('.topbar');let pending=false;

function track(){
  pending=false;
  const offset=(topbar?.getBoundingClientRect().bottom || 0)+16;
  let active=entries[0];
  for(const entry of entries){
    const top=entry.h.getBoundingClientRect().top;
    // Mobile TOC jumps reserve the full header height before the navigation collapses.
    const jumped=entry.h===document.activeElement && topbar?.classList.contains('is-collapsed') &&
      entry.links.some(link=>link.hash===location.hash);
    if(top<=(jumped ? topbar.offsetHeight+16 : offset)+1)active=entry;
  }
  if(entries.length && scrollY>0){
    const maxScroll=root.scrollHeight-innerHeight;
    if(maxScroll>0 && maxScroll-scrollY<=1){
      // scrollHeight rounds to CSS pixels. Use the fractional edge to distinguish the last device pixel.
      const rect=root.getBoundingClientRect();
      const bottom=root.scrollHeight-rect.height>0.5 ? root.scrollHeight-scrollY : rect.bottom;
      if(bottom-innerHeight<=0.5/devicePixelRatio+0.01)active=entries[entries.length-1];
    }
  }
  let value;if(article && bar){const rect=article.getBoundingClientRect(),distance=rect.height-Math.max(0,innerHeight-offset);value=distance>0?Math.max(0,Math.min(100,Math.round((offset-rect.top)/distance*100))):(rect.bottom<=innerHeight?100:0)}if(article && root.style.getPropertyValue('--reading-offset')!==offset+'px')root.style.setProperty('--reading-offset',offset+'px');for(const entry of entries)for(const link of entry.links){if(entry===active){if(link.getAttribute('aria-current')!=='location')link.setAttribute('aria-current','location')}else if(link.hasAttribute('aria-current'))link.removeAttribute('aria-current')}if(value!==undefined){if(bar.value!==value)bar.value=value;const text=value+'%';if(percent.textContent!==text)percent.textContent=text;if(progress.hidden)progress.hidden=false}}function scheduleTrack(){if(!pending){pending=true;requestAnimationFrame(track)}}if(entries.length || bar){topbar?.addEventListener('transitionend',event=>{if(event.target===topbar)scheduleTrack()});track();addEventListener('scroll',scheduleTrack,{passive:true});addEventListener('resize',scheduleTrack);addEventListener('load',scheduleTrack);if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(scheduleTrack);if(article){observer.observe(article);observer.observe(article.parentElement)}if(topbar)observer.observe(topbar,{box:'border-box'})}}
document.querySelectorAll('.about-content h4').forEach(heading=>{const detail=heading.nextElementSibling;if(detail?.tagName==='P' && detail.querySelector('a')){const row=document.createElement('div');row.className='contact-line';heading.before(row);row.append(heading,detail)}});
const form=document.querySelector('.search-form');if(form){
  const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter():null;
  function snippet(text,match){
    let start=Math.max(0,(match?.index || 0)-40);
    let end=Math.min(text.length,Math.max(start+170,match?match.index+match[0].length:0));
    if(!start && end===text.length)return text;
    if(segmenter){
      const parts=segmenter.segment(text);
      start=parts.containing(start).index;
      const last=parts.containing(end-1);
      end=last.index+last.segment.length;
    }else{
      if(/[\uDC00-\uDFFF]/.test(text.charAt(start)))start--;
      if(/[\uDC00-\uDFFF]/.test(text.charAt(end)))end++;
    }
    return (start?'…':'')+text.slice(start,end)+(end<text.length?'…':'');
  }
  function highlight(target,text,pattern){if(!pattern){target.textContent=text;return}const fragment=document.createDocumentFragment();let start=0;for(const match of text.matchAll(pattern)){fragment.append(document.createTextNode(text.slice(start,match.index)));const mark=document.createElement('mark');mark.className='search-highlight';mark.textContent=match[0];fragment.append(mark);start=match.index+match[0].length}fragment.append(document.createTextNode(text.slice(start)));target.replaceChildren(fragment)}
  const input=form.querySelector('input'),status=document.querySelector('.search-status'),results=document.querySelector('.search-results');let data,seq=0,timer;
  async function search(){const token=++seq,q=input.value.trim().replace(/\s+/g,' ');results.replaceChildren();if(!q){status.textContent=messages.searchEmpty;return}status.textContent=messages.searchLoading;try{if(!data)data=fetch(form.dataset.index).then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{data=null;throw e});const posts=await data;if(token!==seq)return;
    const terms=[...new Set(q.split(/\s+/))].sort((a,b)=>b.length-a.length),escape=term=>term.replace(/[.*+?^${}()|[\]\\]/g,char=>'\\'+char);
    const pattern=new RegExp(terms.map(escape).join('|'),'giu'),phrase=new RegExp(escape(q),'iu');
    const hits=posts.filter(p=>[p.title,p.content,...p.tags].some(field=>phrase.test(field)));
    status.textContent=hits.length?messages.searchCount.replace('%s',hits.length):messages.searchNone;for(const post of hits){const url=new URL(post.url,location.origin);if(url.origin!==location.origin)continue;const article=document.createElement('article'),heading=document.createElement('h2'),link=document.createElement('a'),excerpt=document.createElement('p');article.className='search-result';link.href=url.pathname;highlight(link,post.title,pattern);heading.append(link);
      highlight(excerpt,snippet(post.content,phrase.exec(post.content)),pattern);
      article.append(heading,excerpt);results.append(article)}}catch(e){if(token===seq)status.textContent=messages.searchError}}
  form.addEventListener('submit',e=>{e.preventDefault();clearTimeout(timer);search()});input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(search,180)});const initial=new URLSearchParams(location.search).get('q');if(initial){input.value=initial;search()}}
const comments=document.querySelector('.load-comments');comments?.addEventListener('click',()=>{if(!/^[a-zA-Z0-9-]+$/.test(comments.dataset.shortname))return;comments.disabled=true;comments.textContent=messages.commentsLoading;const canonical=comments.dataset.url;window.disqus_config=function(){this.page.url=canonical;this.page.identifier=comments.dataset.identifier || canonical};const script=document.createElement('script');script.src='https://'+comments.dataset.shortname+'.disqus.com/embed.js';script.async=true;script.onerror=()=>{comments.disabled=false;comments.textContent=messages.commentsError};script.onload=()=>comments.remove();document.head.append(script)});})();
