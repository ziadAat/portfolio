const d=document.documentElement,b=document.getElementById('lang');
function set(l){d.lang=l;d.dir=l=='ar'?'rtl':'ltr';document.title=l=='ar'?'زياد آت | فني أنظمة أمنية وبرمجة':'Ziad Aat | Security Systems & Programming Technician';b.textContent=l=='ar'?'English':'العربية';try{localStorage.setItem('lang',l)}catch(e){}}
let l='en';try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||'en'}catch(e){}
set(l=='ar'?'ar':'en');b.onclick=()=>set(d.lang=='ar'?'en':'ar');
const n=new Date(),k=Math.min(5,Math.max(1,n.getFullYear()-(n.getMonth()<8?1:0)-2023)),E=['1st','2nd','3rd','4th','5th'],A=['الأولى','الثانية','الثالثة','الرابعة','الخامسة'];
document.querySelectorAll('[data-yr]').forEach(e=>e.textContent=(e.dataset.yr=='ar'?A:E)[k-1]);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
