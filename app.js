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
const images=[...document.querySelectorAll('figure a')]
if(images.length){
 const gallery=document.createElement('dialog')
 gallery.setAttribute('aria-label','Project screenshots')
 gallery.innerHTML='<img alt=""><p aria-live="polite"></p><div><button>Previous</button><button>Next</button><button autofocus>Close</button></div>'
 document.body.append(gallery)
 const [prev,next,close]=gallery.querySelectorAll('button')
 const picture=gallery.querySelector('img')
 let current
 function show(index){
  current=(index+images.length)%images.length
  picture.src=images[current].href
  picture.alt=images[current].querySelector('img').alt
  gallery.querySelector('p').textContent=(current+1)+' / '+images.length+' — '+picture.alt
 }
 images.forEach((link,i)=>link.onclick=event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey)return
  event.preventDefault()
  show(i)
  gallery.showModal()
 })
 prev.onclick=()=>show(current-1)
 next.onclick=()=>show(current+1)
 close.onclick=()=>gallery.close()
 gallery.onkeydown=event=>{
  if(event.key==='ArrowRight')next.click()
  if(event.key==='ArrowLeft')prev.click()
 }
 gallery.onclick=event=>{if(event.target===gallery)gallery.close()}
}
