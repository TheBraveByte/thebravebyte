import { ASK, designs, MANY } from '@/data/designs'

// Which mode to show: the one in the address (?design=), then the one from the last visit. Only written
// into the page while there is more than one mode to choose from (data/designs.ts).
const choose = `function set(k,v){try{localStorage.setItem(k,v);return 1}catch(e){}}
var ids=${JSON.stringify(designs.map(d => d.id))},u=new URL(location.href),p=u.searchParams,q=p.get('design'),ask=p.has('choose');
if(q!==null||ask){p.delete('design');p.delete('choose');history.replaceState(history.state,'',u)}
if(ids.indexOf(q)>=0)set('design',q);else q=get('design');
if(ids.indexOf(q)>=0)d.dataset.design=q;else q=0;
`
// Whether to ask first, with the opening screen (components/intro). It shows on the home page to someone who
// has no mode yet, and ?choose asks for it by name. It stays away from links to a place on the page, from
// crawlers, and from browsers that would forget the answer and be asked every time.
const first = `if(ask)d.dataset.intro='asked';
else if(!q&&u.pathname==='/'&&!u.hash&&set('design','')&&!/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent))d.dataset.intro='first';
if(d.dataset.intro)setTimeout(function(){if(!window.__intro)delete d.dataset.intro},9000);
`

// Runs in <head>, before the first paint. The theme follows the system, live, until the visitor picks
// one, here or in another tab, and paper is always light. Links inside a page glide to their place; Back and Forward are there at
// once. Editorial's film needs some room: in a small window, or with text set very large, its chapters stay plain
// sections, as they are without JavaScript. Scroll reveals are opted in to unless the visitor asked for less motion. If the app has not
// started in time, everything shows.
export const boot = `(function(d,m){
function get(k){try{return localStorage.getItem(k)}catch(e){}}
${MANY ? choose + (ASK ? first : '') : ''}function theme(){var t=get('theme');d.classList.toggle('dark',t?t==='dark':m.matches)}
if(matchMedia('(min-width:19em) and (min-height:22em)').matches)d.classList.add('film-fits');theme();m.addEventListener('change',theme);addEventListener('storage',theme);
var was;addEventListener('beforeprint',function(){was=d.classList.contains('dark');d.classList.remove('dark')});
addEventListener('afterprint',function(){d.classList.toggle('dark',was)});
addEventListener('popstate',function(e){if(!e.state)return;d.style.scrollBehavior='auto';setTimeout(function(){d.style.scrollBehavior=''},200)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
d.classList.add('js-reveal');setTimeout(function(){if(!window.__reveal)d.classList.remove('js-reveal')},1500)
})(document.documentElement,matchMedia('(prefers-color-scheme: dark)'))`
