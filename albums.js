const albums = [
  ['Mountain Landscapes','Forested slopes and grasslands beneath a mountain ridge','50% 50%'],
  ['Microfossils','A collection of microscopic fossil specimens','50% 50%'],
  ['Rock Outcrops','A researcher examining a weathered outcrop','left center'],
  ['Field Surveys','A field team studying rocks on a steep slope','50% 70%'],
  ['Fossil Specimens','An articulated fossil skeleton in golden rock','50% 50%'],
  ['Life at Camp','A researcher resting among sample bags at camp','50% 50%']
]
const gallery=document.querySelector('#gallery')
const viewer=document.querySelector('dialog')
const covers=document.createElement('div')
covers.className='albums'
async function loadCover(i){
 const image=new Image()
 image.src='Cover'+(i+1)+'.jpg'
 try {await image.decode()} catch {image.src='Cover'+(i+1)+'.png';await image.decode()}
 return image
}
async function mount(){
 const images=await Promise.all(albums.map((_,i)=>loadCover(i)))
 const [close,prev,next]=viewer.querySelectorAll('button')
 const picture=viewer.querySelector('img')
 let current,position
 function view(n){
  position=(n+current.length)%current.length
  const [src,alt]=current[position]
  picture.src=src
  picture.alt=alt
  viewer.querySelector('p').textContent=current.length>1?(position+1)+' / '+current.length:''
  prev.hidden=next.hidden=current.length===1
 }
 albums.forEach(([title,alt,focus,...extras],i)=>{
  const cover=images[i]
  cover.alt=alt
  cover.style.objectPosition=focus
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-haspopup','dialog')
  const label=document.createElement('span')
  label.textContent='Album 0'+(i+1)
  button.append(cover,label,title)
  button.onclick=()=>{
   current=[[cover.src,alt],...extras]
   viewer.querySelector('span').textContent=title
   viewer.setAttribute('aria-label',title)
   view(0)
   viewer.showModal()
  }
  covers.append(button)
 })
 close.onclick=()=>viewer.close()
 prev.onclick=()=>view(position-1)
 next.onclick=()=>view(position+1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')view(position+1)
  if(e.key==='ArrowLeft')view(position-1)
 }
 gallery.replaceChildren(gallery.querySelector('h2'),covers)
}
new IntersectionObserver(([entry],observer)=>{
 if(entry.isIntersecting){
  observer.disconnect()
  mount().catch(error=>console.info(error.message))
 }
},{rootMargin:'900px'}).observe(gallery)
