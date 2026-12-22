function highlight(){
 const hash=location.hash || '#'
 document.querySelectorAll('nav a').forEach(link=>link.classList.toggle('active',document.querySelector('article') ? link.textContent==='Projects' : link.getAttribute('href')===hash))
}
highlight()
window.addEventListener('hashchange',highlight)
for(const row of document.querySelectorAll('.track')){
 const audio=row.querySelector('audio'),btn=row.querySelector('button'),slider=row.querySelector('input')
 const bars=row.querySelectorAll('i'),title=row.querySelector('strong').textContent
 function update(){
  const pct=100*audio.currentTime/audio.duration||0
  slider.value=pct
  bars.forEach((bar,i)=>bar.classList.toggle('played',i<bars.length*pct/100))
  row.querySelector('time').textContent='0:'+String(Math.floor(audio.currentTime||audio.duration||Number(audio.dataset.duration))).padStart(2,'0')
  btn.textContent=audio.paused?'▶':'Ⅱ'
  btn.setAttribute('aria-label',(audio.paused?'Play ':'Pause ')+title)
 }
 for(const event of ['timeupdate','loadedmetadata','pause','play','ended'])audio.addEventListener(event,update)
 slider.oninput=()=>{const fraction=slider.value/100; if(!audio.duration)audio.preload="auto"; audio.currentTime=(audio.duration||Number(audio.dataset.duration))*fraction}
 btn.onclick=async()=>{
  if(!audio.paused)return audio.pause()
  document.querySelectorAll('audio').forEach(other=>other.pause())
  try{await audio.play()}catch(e){if(e.name!=='AbortError')row.querySelector('time').textContent='Error'}
 }
 update()
}
