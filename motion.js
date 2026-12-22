export function startMotion(){
 const splash=document.querySelector('#intro')
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const timer=setTimeout(()=>splash?.remove(),reduce?0:1100)
 const chapters=[...document.querySelectorAll('main>section')]
 const links=[...document.querySelectorAll('header nav a, header a.logo')]
 const progress=document.querySelector('.reading')
 const back=document.querySelector('.toTop')
 const tracks=[...document.querySelectorAll('.timeline,.degrees')]
 let frame=0,previous=''
 function update(){
  frame=0
  const height=window.innerHeight
  const total=document.documentElement.scrollHeight-height
  const ratio=total>0?Math.max(0,Math.min(1,window.scrollY/total)):0
  let current='top'
  for(const el of chapters) if(el.getBoundingClientRect().top<=Math.max(104,height*.32)) current=el.id
  if(ratio>=.999) current='contact'
  const fills=tracks.map(t=>{
   const rect=t.getBoundingClientRect()
   return Math.min(1,Math.max(0,(height*.76-rect.top)/Math.max(1,rect.height)))
  })
  tracks.forEach((t,i)=>t.style.setProperty('--fill',fills[i]))
  progress.style.transform='scaleX('+ratio+')'
  back.hidden=window.scrollY<420
  if(previous!==current){
   for(const a of links){
    if(a.hash==='#'+current)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
   }
   previous=current
  }
 }
 function request(){if(!frame)frame=requestAnimationFrame(update)}
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
   e.target.classList.add('visible')
   observer.unobserve(e.target)
  }
 }),{rootMargin:'0px 0px -4% 0px'})
 if(!reduce)document.querySelectorAll('section>h2,section>label,.grid>*,.tools>*,.timeline>div,.degrees>div,#contact>div').forEach(el=>{
  el.classList.add('reveal')
  observer.observe(el)
 })
 window.addEventListener('scroll',request,{passive:true})
 window.addEventListener('resize',request)
 const size=window.ResizeObserver?new ResizeObserver(request):null
 size?.observe(document.body)
 update()
 return ()=>{observer.disconnect();size?.disconnect();clearTimeout(timer);cancelAnimationFrame(frame);window.removeEventListener('scroll',request);window.removeEventListener('resize',request)}
}
