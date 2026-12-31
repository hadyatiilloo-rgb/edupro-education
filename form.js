const form=document.querySelector('#enroll'), ok=document.querySelector('#ok');
form.course.value=new URLSearchParams(location.search).get('course')||'';
const rules={
  name:v=>v.trim().length>=3?'':'Enter your full name (at least 3 letters).',
  phone:v=>/^\+998\d{9}$/.test(v.replace(/[\s()-]/g,''))?'':'Use the format +998 90 123 45 67.',
  course:v=>v?'':'Choose a course.'
};
form.addEventListener('submit',e=>{
  e.preventDefault(); ok.textContent=''; let first;
  for(const [n,check] of Object.entries(rules)){
    const el=form.elements[n], msg=check(el.value);
    el.nextElementSibling.textContent=msg; el.setAttribute('aria-invalid',!!msg);
    if(msg&&!first) first=el;
  }
  if(first) return first.focus();
  // Demo: connect a backend or form service here to really send the data.
  form.reset(); ok.textContent='Your application passed the check. This is a demo, so nothing was sent.';
});