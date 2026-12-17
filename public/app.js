const main=document.querySelector('main'), viewer=document.querySelector('dialog')
let list,index,eng
const imagePath=file=>'images/'+(file.endsWith('.jpg')?file:file+'.webp')
const frame=([file,title])=>'<span class="frame"><img src="'+imagePath(file)+'" alt="'+title+'"></span>'
const printSizes=new ResizeObserver(entries=>{
 for(const {target} of entries){
   const gap=Math.min(34,Math.max(20,innerWidth*.02))
   target.style.gridRowEnd='span '+Math.ceil((target.offsetHeight+gap)/4)
 }
})
const priority=['BMSAFE','HORNDRIVER','BOOST']
const orderedProjects=[...priority.map(id=>projects.find(([file])=>file===id)),...projects.filter(([file])=>!priority.includes(file))]
// Keep each gallery's order when navigating away and back.
const galleryOrders=new Map()
function scatter(){
 for(let i=list.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[list[i],list[j]]=[list[j],list[i]]
 }
 galleryOrders.set(location.hash,list.slice())
 drawPrints()
}
function drawPrints(){
 const gallery=main.querySelector('.grid')
 gallery.innerHTML=list.map(([file,title,place,details,w,h],i)=>{
   const variation=[.28,.83,.42,.08,.75,.16,.51,.93,.35,.62][i%10]
   const angle=eng?[-1.4,1.1,-.8,1.2,-1.5,.9][i%6]:(i%2?1:-1)*(1+variation*2.2)
   const width=eng?100:90+variation*8
   const size=w&&h?' width="'+w+'" height="'+h+'" style="aspect-ratio:'+w+'/'+h+'" loading="lazy" decoding="async"':''
   const caption=!eng&&place?'<span>'+place.split(', ').slice(-2).join(', ')+'</span>':''
   return '<button class="snapshot" style="--tilt:'+angle+'deg;width:'+width+'%" onclick="show('+i+')"><img src="'+imagePath(file)+'"'+size+' alt=""><small>'+title+caption+'</small></button>'
 }).join('')
}
function render(){
const page=location.hash.slice(1)
if(page==='contact'){if(!main.innerHTML)home();document.querySelector('footer').scrollIntoView();return}
printSizes.disconnect()
if(viewer.open)viewer.close()
eng=page==='engineering'
const photo=['photography','birds','flowers','review'].includes(page)
document.querySelectorAll('header nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+(photo?'photography':page)))
if(page==='experience'){
main.innerHTML='<h2>Experience</h2><div class="resumeTools"><a href="Zack_Chen_Resume.pdf" target="_blank" rel="noopener">Open PDF</a><a href="Zack_Chen_Resume.pdf" download>Download résumé</a></div><a class="resume" href="Zack_Chen_Resume.pdf" target="_blank" rel="noopener"><img src="images/resume.webp" alt="Zack Chen’s résumé — open the full PDF in a new tab"></a>'
}
else if(!eng&&!photo)home()
else{
list=page==='review'?birdPhotos.filter(row=>row[1]==='Unidentified'):eng?orderedProjects:page==='birds'?birdPhotos.slice():page==='flowers'?flowerPhotos.slice():[...birdPhotos,...flowerPhotos]
main.innerHTML='<h2>'+(eng?'Engineering':'Photography')+'</h2><div class="filters">'+(eng?'<a href="https://docs.google.com/document/d/1cjarATqfdeBMlyrC_wjG3ItjF4LHCx7yvUqeIvClDrw/edit?usp=sharing">Full engineering portfolio</a>':(page==='review'?['All','Birds','Flowers','Review']:['All','Birds','Flowers']).map((t,i)=>{let id=i?t.toLowerCase():'photography';return '<a href="#'+id+'" aria-current="'+(page===id)+'">'+t+'</a>'}).join(''))+'</div><div class="grid '+page+'"></div>'
if(eng){
 drawPrints()
 main.querySelectorAll('.snapshot').forEach(card=>printSizes.observe(card))
}
else if(page==='review')drawPrints()
else{
 main.querySelector('.filters').insertAdjacentHTML('beforeend','<button class="shuffle" onclick="scatter()">Shuffle</button>')
 if(!galleryOrders.has(location.hash)){
   // Mix birds and flowers once in a repeatable order.
   let seed=471
   const mix=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
   list=list.map(item=>({item,key:mix()})).sort((a,b)=>a.key-b.key).map(entry=>entry.item)
   galleryOrders.set(location.hash,list)
 }
 list=galleryOrders.get(location.hash)
 drawPrints()
}
}
window.scrollTo(0,0)
}
function home(){
main.innerHTML='<div class="intro"><h1>Zack Chen</h1><p>Avid birder,<br>electrical&nbsp;engineering student on the side</p></div><div class="pair">'+['Engineering','Photography'].map((title,i)=>'<a href="#'+title.toLowerCase()+'"><div class="row">'+title+'</div>'+frame(i?photos[0]:projects[0])+'<small>'+(i?'Red-tailed Hawk<span>Waterloo, ON</span>':'BMS analog front end<span>PCB design</span>')+'</small></a>').join('')+'</div>'
}
function show(i){
index=i;const [file,title,info,details]=list[i],img=viewer.querySelector('img')
img.src=imagePath(file);img.alt=title
viewer.querySelector('span').textContent=(i+1)+' / '+list.length
const article=viewer.querySelector('article')
article.innerHTML='<p>'+title+'</p>'+(eng?info+'<ul>'+details.map(d=>'<li>'+d+'</li>').join('')+'</ul>':[info,details,title==='Unidentified'?file:''].filter(Boolean).join(' · '))
article.scrollTop=0
if(!viewer.open)viewer.showModal()
}
function move(n){show((index+n+list.length)%list.length)}
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}
let x
viewer.querySelector('img').ontouchstart=e=>x=e.touches[0].clientX
viewer.querySelector('img').ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>60)move(Math.sign(dx))}
window.onhashchange=render;render()

const menu=document.querySelector('#menu')
function closeMenu(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',event=>{if(!menu.contains(event.target))closeMenu()})
document.addEventListener('focusin',event=>{if(!event.target.closest('header'))closeMenu()})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
window.addEventListener('hashchange',closeMenu)
window.matchMedia('(max-width:480px)').addEventListener('change',closeMenu)
