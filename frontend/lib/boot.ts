import { DEFAULT_DESIGN, designs } from '@/data/designs'

// Runs in <head>, before the first paint. The design comes from ?design= in the address, then from the
// last visit. With neither, on the home page, the opening screen shows first (components/intro);
// ?choose asks for it by name. It stays away from links to a place on the page, from crawlers, and
// from browsers that would forget the answer and be asked every time.
// The theme follows the system, live, until the visitor picks one. Paper is always light, and always
// Mono, which fits About on one page. Links inside a page glide to their place; Back and Forward are
// there at once. Scroll reveals are opted in to unless the visitor asked for less motion. If the app has
// not started in time, everything shows.
export const boot = `(function(d,m){
function get(k){try{return localStorage.getItem(k)}catch(e){}}
function set(k,v){try{localStorage.setItem(k,v);return 1}catch(e){}}
var ids=${JSON.stringify(designs.map(d => d.id))},u=new URL(location.href),p=u.searchParams,q=p.get('design'),ask=p.has('choose');
if(q!==null||ask){p.delete('design');p.delete('choose');history.replaceState(history.state,'',u)}
if(ids.indexOf(q)>=0)set('design',q);else q=get('design');
if(ids.indexOf(q)>=0)d.dataset.design=q;else q=0;
if(ask)d.dataset.intro='asked';
else if(!q&&u.pathname==='/'&&!u.hash&&set('design','')&&!/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent))d.dataset.intro='first';
if(d.dataset.intro)setTimeout(function(){if(!window.__intro)delete d.dataset.intro},9000);
function theme(){var t=get('theme');d.classList.toggle('dark',t?t==='dark':m.matches)}
theme();m.addEventListener('change',theme);
var was;addEventListener('beforeprint',function(){was=d.dataset.design;d.dataset.design='mono';d.classList.remove('dark')});
addEventListener('afterprint',function(){d.dataset.design=was;theme()});
addEventListener('popstate',function(){d.style.scrollBehavior='auto';setTimeout(function(){d.style.scrollBehavior=''},200)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
d.classList.add('js-reveal');setTimeout(function(){if(!window.__reveal)d.classList.remove('js-reveal')},1500)
})(document.documentElement,matchMedia('(prefers-color-scheme: dark)'))`
