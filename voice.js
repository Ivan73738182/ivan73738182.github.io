(function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
document.addEventListener('DOMContentLoaded',function(){
if(!SR)return;
Array.prototype.forEach.call(document.querySelectorAll('[data-voice]'),function(t){
var w=document.createElement('div');w.className='vwrap';
t.parentNode.insertBefore(w,t);w.appendChild(t);
var b=document.createElement('button');
b.type='button';b.className='mic';b.textContent='🎤';b.setAttribute('aria-label','Голосовой ввод');
w.appendChild(b);
var rec=null,on=false;
function stop(){on=false;b.classList.remove('on');b.textContent='🎤';try{if(rec)rec.stop()}catch(e){}}
b.onclick=function(){
if(on){stop();return}
rec=new SR();rec.lang='ru-RU';rec.interimResults=false;rec.continuous=false;
rec.onresult=function(e){
var s='';
for(var i=e.resultIndex;i<e.results.length;i++){s+=e.results[i][0].transcript}
t.value+=(t.value&&!/\s$/.test(t.value)?' ':'')+s.trim();
t.dispatchEvent(new Event('input',{bubbles:true}))};
rec.onend=stop;rec.onerror=stop;
try{rec.start();on=true;b.classList.add('on');b.textContent='⏹'}catch(e){stop()}}})})
})();
