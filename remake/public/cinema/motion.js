(()=>{
 const home=!document.querySelector('.scene')
 const el=s=>document.querySelector(s)
 if(!home){
 if(window.self!==window.top)el('footer a[target]').removeAttribute('href')
 const update=()=>el('output strong').textContent=Array.from(document.querySelectorAll('input:checked'),e=>e.value).join(' · ')
 document.addEventListener('change',update);update()
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){el('video')?.pause();return}
 gsap.registerPlugin(ScrollTrigger)
 ScrollTrigger.config({ignoreMobileResize:true})
 const lenis=new Lenis({autoRaf:false,syncTouch:false,anchors:true,prevent:n=>n.tagName==='DIALOG'||n.closest?.('dialog')})
 lenis.on('scroll',ScrollTrigger.update)
 gsap.ticker.add(t=>lenis.raf(t*1000))
 gsap.ticker.lagSmoothing(0)
 if(home){
 gsap.to('.seal svg',{rotation:360,duration:32,repeat:-1,ease:'power3.inOut',transformOrigin:'center'})
 gsap.from('.screen',{opacity:0,y:32,duration:1,stagger:.2,ease:'power3.out',delay:.5,clearProps:'opacity,transform'})
 const modal=el('dialog')
 new MutationObserver(()=>modal.open?lenis.stop():lenis.start()).observe(modal,{attributes:true,attributeFilter:['open']})
 gsap.from('.intro h1,.intro p,.intro .actions',{y:28,opacity:0,duration:1.1,stagger:.2,ease:'power3.out'})
 gsap.from('#portfolio h2,.filters',{scrollTrigger:{trigger:'#portfolio',start:'top 95%'},y:32,opacity:0,duration:1,stagger:.2,ease:'power3.out'})
 return
 }
 gsap.timeline({defaults:{ease:'expo.out'}}).from('.copy small',{opacity:0,x:-25,duration:.8}).from('h1 i',{yPercent:125,duration:1.35,stagger:.2},.38).from('.go',{opacity:0,y:24,duration:.9},.85)
 gsap.to('.down',{opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{start:25,toggleActions:'play none none reverse'}})
 gsap.matchMedia().add({large:'(min-width:900px) and (min-height:760px) and (pointer:fine)',any:'(min-width:0px)'},ctx=>{
 const pin=ctx.conditions.large && el('.stage').offsetHeight<=innerHeight+1
 gsap.from('.step',{y:42,duration:1,opacity:0,stagger:.2,ease:'power3.out',scrollTrigger:{trigger:'.stage',start:'top 85%',once:true}})
 if(pin)gsap.to('.stage h2',{scale:1.06,transformOrigin:'left',ease:'power3.out',duration:1,scrollTrigger:{trigger:'.stage',start:'top top',end:'+=350',pin:true,scrub:.8}})
 })
})()
