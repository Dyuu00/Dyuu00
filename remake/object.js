import * as T from 'three'
const box=document.querySelector('.model'),s=document.querySelector('main').className
const render=()=>{
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50),g=new T.Group(),r=new T.WebGLRenderer({alpha:true,antialias:true})
 r.setPixelRatio(Math.min(1.65,devicePixelRatio));box.append(r.domElement)
 scene.add(g,new T.HemisphereLight(0xffffff,0x97897a,1.8))
 for(let [x,y,z,v] of [[3,5,4,2.5],[-4,3,-3,4]]){let l=new T.DirectionalLight(0xfff8ed,v);l.position.set(x,y,z);scene.add(l)}
 function add(geom,color,x=0,y=0,z=0){
 const m=new T.Mesh(geom,new T.MeshStandardMaterial({color,roughness:.3,metalness:.16,side:T.DoubleSide}))
 m.position.set(x,y,z);g.add(m);return m
 }
 const ring=(radius,t,color,y=0)=>{let m=add(new T.TorusGeometry(radius,t,14,80),color,0,y);m.rotation.x=Math.PI/2;return m}
 const cyl=(a,b,h,c,y=0)=>add(new T.CylinderGeometry(a,b,h,64),c,0,y)
 const silver=0xadb5ae,dark=0x242722,cream=0xf8ecd4
 if(s==='stop'){
 ring(1.36,.11,dark);ring(1.23,.048,silver);cyl(.16,.16,.45,dark)
 for(let j=0;j<28;j++){let a=j*Math.PI/14
 let points=[new T.Vector3(.12*Math.cos(a-.44),j%2?.16:-.16,.12*Math.sin(a-.44)),new T.Vector3(1.23*Math.cos(a),0,1.23*Math.sin(a))]
 add(new T.TubeGeometry(new T.LineCurve3(...points),2,.012,6),0x454d49)}
 g.rotation.x=1.26
 }else if(s==='pianta'){
 const green=0x46604c
 cyl(.94,.66,1.2,green);ring(.93,.052,cream,.6);cyl(.91,.91,.015,0x351c0e,.607);ring(.85,.034,0xb1794b,.624)
 add(new T.TorusGeometry(.4,.099,20,54),green,1,.06)
 cyl(1.5,1.3,.098,cream,-.65);ring(1.46,.05,cream,-.6);g.rotation.x=.56
 }else if(s==='santanna'){
 cyl(.58,.58,1.96,cream)
 for(let j=0;j<4;j++){
 let points=[]
 for(let i=0;i<=120;i++){let a=j*Math.PI/2+i/13;points.push(new T.Vector3(.565*Math.cos(a),i/60-1,.565*Math.sin(a)))}
 add(new T.TubeGeometry(new T.CatmullRomCurve3(points),120,.106,14),j%2?0x63382a:0x28322f)}
 for(let j of [-1,1]){cyl(.74,.74,.2,silver,j*1.08);ring(.71,.05,dark,j*1.17);add(new T.SphereGeometry(.6,32,24),silver,0,j*1.2).scale.y=.54}
 g.rotation.z=-.2
 }else if(s==='bonnapan'){
 for(let i=-5;i<=5;i++){const a=i*.41,k=.58-.077*Math.abs(i)
 const m=add(new T.SphereGeometry(k,42,28),i%2?0xc67934:0xde9242,1.16*Math.sin(a),.17*Math.cos(a),-Math.cos(a))
 m.scale.x=.78;m.rotation.y=-a
 for(let j=-1;j<=1;j++){let rim=add(new T.TorusGeometry(k*.97,.026,8,40),0xe5a253,m.position.x+j*.08*Math.cos(a),m.position.y,m.position.z+j*.08*Math.sin(a));rim.rotation.y=Math.PI/2-a}}
 g.rotation.x=.87;g.position.y=-.28
 }else{
 const mesh=add(new T.TorusKnotGeometry(1,.33,200,32,2,3),0x98a59e)
 mesh.material.metalness=.38;mesh.rotation.z=.5
 }
 const draw=()=>r.render(scene,cam)
 new ResizeObserver(()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;cam.aspect=w/h;cam.position.z=(s?6.45:7.6)/Math.min(1,w/h);cam.updateProjectionMatrix();r.setSize(w,h,false);draw()}).observe(box)
 const spin=document.querySelector('#rotate'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let anim
 const rotate=(delta,duration=1.4)=>{anim?.kill();if(reduced){g.rotation.y+=delta;draw();return}anim=gsap.to(g.rotation,{y:g.rotation.y+delta,duration,ease:'power3.out',onUpdate:draw})}
 spin.onclick=()=>rotate(Math.PI*1.52)
 let last
 box.onpointerdown=e=>{last=e.clientX;box.setPointerCapture(e.pointerId)}
 box.onpointermove=e=>{if(last==null)return;anim?.kill();g.rotation.y+=(e.clientX-last)*.015;last=e.clientX;draw()}
 box.onlostpointercapture=()=>last=null
 if(!reduced){
 gsap.fromTo(g.rotation,{y:-.65},{y:.55,duration:1,ease:'power3.out',scrollTrigger:{trigger:box,start:'top bottom',end:'bottom top',scrub:.8},onUpdate:draw})
 document.addEventListener('turn',()=>rotate(.8,.85))
 }
}
try{render()}catch{box.parentElement.classList.add('fallback');document.querySelector('#rotate').hidden=true}
