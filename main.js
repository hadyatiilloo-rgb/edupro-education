const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const burger=$('.burger'), menu=$('nav');
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));
$$('[data-f]').forEach(b=>b.onclick=()=>{
  $$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('[data-cat]').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f);
});
$$('.faq').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq').forEach(o=>{if(o!==d)o.open=false})}));
const up=$('#up'); up.hidden=true;
addEventListener('scroll',()=>up.hidden=scrollY<400);
up.onclick=()=>scrollTo({top:0});
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}));
  $$('.reveal').forEach(el=>{el.classList.add('wait');io.observe(el)});
}