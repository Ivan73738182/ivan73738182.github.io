var $=function(id){return document.getElementById(id)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function toast(m){var t=$('toast');if(!t){t=el('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(window._tt);window._tt=setTimeout(function(){t.className=''},1500)}
function fbCopy(text,msg){var a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();toast(msg||'Скопировано ✅')}
function copyText(text,msg){
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(msg||'Скопировано ✅')}).catch(function(){fbCopy(text,msg)})}
else{fbCopy(text,msg)}}
function lines(t){return t.split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function tokens(t){return Math.ceil(t.length/3)}
function addProject(p){var a=ld('pv_projects',[]);if(!Array.isArray(a))a=[];p.id=Date.now();a.unshift(p);sv('pv_projects',a)}
function addToLibrary(title,tags,text){var a=ld('pv_custom',[]);if(!Array.isArray(a))a=[];a.push({id:Date.now(),title:title,tags:tags,text:text});sv('pv_custom',a)}
