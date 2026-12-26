
if(document.querySelector('dialog')){
const box=document.querySelector('dialog'), controls=box.querySelectorAll('button')
let group,pos
function showPhoto(n){
 pos=(n+group.length)%group.length
 const pic=group[pos].querySelector('img')
 box.querySelector('img').src=pic.src
 box.querySelector('img').alt=pic.alt
 box.querySelector('p').textContent=pic.alt
 box.querySelector('span').textContent=(pos+1)+' / '+group.length
}
document.querySelectorAll('.grid').forEach(grid=>{
 const list=grid.querySelectorAll('button')
 list.forEach((b,i)=>b.onclick=()=>{group=list;showPhoto(i);box.showModal()})
})
controls[0].onclick=()=>box.close()
controls[1].onclick=()=>showPhoto(pos-1)
controls[2].onclick=()=>showPhoto(pos+1)
box.onkeydown=e=>{if(e.key==='ArrowRight')showPhoto(pos+1);if(e.key==='ArrowLeft')showPhoto(pos-1)}

}
const menu=document.querySelector('nav'),btn=document.querySelector('button'),links=[...menu.querySelectorAll('a[href^="#"]')];
function toggle(v){menu.classList.toggle('open',v);btn.setAttribute('aria-expanded',v);btn.textContent=v?'×':'☰'}
btn.onclick=()=>toggle(!menu.classList.contains('open'));document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
function update(){let current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<140).pop()||links[0];if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)current=links.at(-1);document.querySelector(".lang").hash=current.hash;links.forEach(a=>a.classList.toggle('active',a===current))}
if(document.querySelector('#home')){
 const redirect=()=>{if(location.hash==='#papers')location.replace(menu.querySelector('[data-papers]').href)}
 redirect()
 addEventListener('hashchange',redirect)
 onscroll=update;onload=update
}

const query=document.querySelector('input[type=search]')
if(query){
const papers=[...document.querySelectorAll('#papers details')]
query.oninput=()=>{
 const words=query.value.trim().toLowerCase().split(/\s+/)
 let count=0
 for(const paper of papers){
  paper.hidden=!words.every(word=>paper.textContent.toLowerCase().includes(word))
  if(!paper.hidden) count++
 }
 document.querySelector('output').textContent=count+' / '+papers.length
}
query.oninput()

}
