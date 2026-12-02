(function(){
var d=document.documentElement;
function get(){try{return localStorage.getItem('pv_theme')}catch(e){return null}}
function apply(t){
d.setAttribute('data-theme',t);
var m=document.querySelector('meta[name=theme-color]');
if(m)m.setAttribute('content',t==='light'?'#f6f8fa':'#0d1117')}
apply(get()||'dark');
document.addEventListener('DOMContentLoaded',function(){
var b=document.createElement('button');
b.id='themebtn';b.setAttribute('aria-label','Тема');
function icon(){b.textContent=d.getAttribute('data-theme')==='light'?'🌙':'☀️'}
b.onclick=function(){
var t=d.getAttribute('data-theme')==='light'?'dark':'light';
apply(t);
try{localStorage.setItem('pv_theme',t)}catch(e){}
icon()};
icon();
document.body.appendChild(b)})
})();
