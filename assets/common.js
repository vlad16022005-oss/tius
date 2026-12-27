// общее для всех вариантов: звук, переключатель, подсказка про разделы
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TG='https://t.me/Valentin_Yurev?text='+encodeURIComponent('Здравствуйте! Хочу рассчитать стоимость мебели.');
const Snd=(()=>{let c;const ctx=()=>{c=c||new(window.AudioContext||webkitAudioContext)();if(c.state==='suspended')c.resume();return c};
 const noise=(d,f,q,v,t=0,type='bandpass',f2)=>{const a=ctx(),n=a.createBuffer(1,a.sampleRate*d,a.sampleRate),b=n.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*Math.pow(1-i/b.length,2);const s=a.createBufferSource();s.buffer=n;const F=a.createBiquadFilter();F.type=type;F.Q.value=q;const T=a.currentTime+t;F.frequency.setValueAtTime(f,T);if(f2)F.frequency.exponentialRampToValueAtTime(f2,T+d);const g=a.createGain();g.gain.value=v;s.connect(F).connect(g).connect(a.destination);s.start(T)};
 const tone=(f,d,v,t=0,f2)=>{const a=ctx(),o=a.createOscillator(),g=a.createGain(),T=a.currentTime+t;o.type='sine';o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(a.destination);o.start(T);o.stop(T+d)};
 const w=f=>(...a)=>{try{f(...a)}catch(e){}};
 return{click:w(()=>{noise(.03,2600,1,.5);tone(190,.07,.25,0,90)}),
  hum:w(()=>{tone(110,1.1,.035);tone(220,.9,.018)}),
  open:w(()=>{noise(.55,420,.8,.16,0,'bandpass',1100);tone(120,.12,.12)}),
  close:w(()=>{noise(.3,700,.8,.1,0,'bandpass',260);tone(95,.2,.35,.42,48);noise(.05,500,1,.25,.42)}),
  slide:w(()=>{for(let i=0;i<6;i++)noise(.09,900+i*130,1.5,.12,i*.055)}),
  pencil:w(()=>noise(.12,3400,.7,.05))}})();
(()=>{
 if(self!==top)document.body.classList.add('in-frame');
 const n=document.body.dataset.v,names=['variant-1.html','variant-2.html','variant-3.html','variant-4.html'];
 document.body.insertAdjacentHTML('beforeend',(n?'<div class="pick" role="navigation" aria-label="Варианты">'+names.map((f,i)=>`<a href="${f}" aria-label="Вариант ${i+1}"${n==i+1?' aria-current="page"':''}>${i+1}</a>`).join('')+'<a href="index.html">Все</a></div>':'')+'<div class="toast" role="status"></div>');
 const t=$('.toast');let h;
 $$('[data-soon]').forEach(b=>b.onclick=()=>{t.textContent='Раздел «'+b.textContent.trim()+'» появится, когда выберем стиль';t.classList.add('on');clearTimeout(h);h=setTimeout(()=>t.classList.remove('on'),2200)});
 $$('[data-tg]').forEach(a=>{a.href=TG;a.target='_blank';a.rel='noopener'});
})();
