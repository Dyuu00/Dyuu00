(()=>{
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q))
const home=!$('.scene'),s=home?'home':$('main').className
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap
const ease='power3.out'
function fade(nodes,y=12){
 if(!reduced)gsap.fromTo(nodes,{opacity:.14,y},{opacity:1,y:0,duration:.74,stagger:.06,ease,overwrite:'auto',clearProps:'opacity,transform'})
}
function turn(){document.dispatchEvent(new Event('turn'))}
if($('.model')&&window.gsap){
 const js=document.createElement('script')
 js.src=new URL('object.js',document.currentScript.src)
 js.onerror=()=>{$('.model').parentElement.classList.add('fallback');$('#rotate').hidden=true}
 const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){observer.disconnect();document.head.append(js)}},{rootMargin:'400px'})
 observer.observe($('.model'))
}
if(!home){
 const products={
 pianta:[['Coado',10,'Café','Suave · filtro de papel'],['Espresso',9,'Café','Curto · intenso'],['Café duplo',14,'Café','Duas doses'],['Pão de queijo',8,'Salgados','Queijo meia cura'],['Tostada',18,'Salgados','Tomate e manjericão'],['Bolo de limão',12,'Doces','Fatia · calda cítrica'],['Brownie',13,'Doces','Chocolate e castanhas']],
 bonnapan:[['Croissant',12,'Folhados','Manteiga'],['Pain au chocolat',15,'Folhados','Chocolate meio amargo'],['Pão de leite',4,'Pães','Unidade'],['Campanha',24,'Pães','Fermentação natural'],['Baguete',9,'Pães','Tradicional'],['Brioche',16,'Pães','Forma pequena'],['Cinnamon roll',14,'Doces','Canela e glacê'],['Cookie',9,'Doces','Gotas de chocolate']],
 stop:[['Freios',55,'Segurança','Regulagem e inspeção'],['Rodas',65,'Segurança','Alinhamento'],['Câmbio',48,'Transmissão','Ajuste das marchas'],['Corrente',35,'Transmissão','Limpeza e lubrificação'],['Movimento central',70,'Transmissão','Inspeção e ajuste'],['Posição',80,'Conforto','Selim e guidão']],
 santanna:[['Corte clássico',55,'Cabelo',40],['Degradê',60,'Cabelo',50],['Máquina',35,'Cabelo',20],['Barba completa',40,'Barba',30],['Contorno',20,'Barba',15],['Sobrancelha',15,'Detalhes',10]]
 }[s]
 const shop=['pianta','bonnapan'].includes(s),count=products.map(()=>0),price=n=>'R$ '+n.toFixed(2).replace('.',','),filters=['Todos',...new Set(products.map(p=>p[2]))]
 let filter='Todos'
 function total(){
 let n=0,min=0,sum=0,lines=[]
 products.forEach(([name,v,,time],i)=>{let q=count[i];if(!q)return;n+=q;sum+=q*v;if(s==='santanna')min+=time;lines.push(q+' × '+name+'　'+price(q*v))})
 $('nav sup').textContent=n
 all('fieldset').forEach((f,i)=>{f.hidden=s==='pianta'&&!count.slice(0,3).some(Boolean)})
 const choices=all('fieldset:not([hidden]) :checked').map(a=>a.name+' · '+a.value)
 if(s==='pianta'&&count.slice(0,3).some(Boolean))choices.unshift('Para todos os cafés')
 const note=$('.notes input').value.trim()
 $('output').textContent=n?[...lines,'',...choices,note,min?'Duração · '+min+' min':'','Total estimado　'+price(sum)].filter(Boolean).join('\n'):'Escolha um item para começar.'
 $('#review').disabled=!n
 $('#review').style.opacity=n?1:.42
 }
 function draw(){
 const buttons=filters.map(f=>{const b=document.createElement('button');b.textContent=f;b.setAttribute('aria-pressed',filter===f);b.onclick=()=>{filter=f;draw();if(!reduced)ScrollTrigger.refresh();fade('#items article');turn();$('#filters button[aria-pressed=true]').focus({preventScroll:true})};return b})
 $('#filters').replaceChildren(...buttons)
 $('#items').replaceChildren()
 products.forEach(([name,v,category,detail],i)=>{
 if(filter!=='Todos'&&filter!==category)return
 let row=document.createElement('article')
 row.innerHTML='<div><b>'+name+'</b><p>'+detail+(s==='santanna'?' min':'')+'　·　'+price(v)+'</p></div><div></div>'
 const parent=row.lastChild
 const change=delta=>{
 if(s==='santanna'&&delta>0)products.forEach((p,j)=>{if(p[2]===category)count[j]=0})
 count[i]=Math.min(99,Math.max(0,count[i]+delta));draw();turn()
 let target=$('#item'+i);fade(target.lastChild,5);target.querySelector('button:last-child').focus({preventScroll:true})
 }
 row.id='item'+i
 const add=(label,delta)=>{let b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',(delta>0?'Adicionar ':'Remover ')+name);b.disabled=delta<0&&!count[i]||delta>0&&count[i]>=99;b.onclick=()=>change(delta);parent.append(b);return b}
 if(shop){add('−',-1);let q=document.createElement('strong');q.textContent=count[i];parent.append(q);add('+',1)}
 else add(count[i]?'✓':'+',count[i]?-1:1).setAttribute('aria-pressed',!!count[i])
 $('#items').append(row)
 })
 total()
 }
 draw()
 document.addEventListener('change',()=>{total();fade('output',6)})
 $('.notes input').oninput=total
 $('#review').onclick=()=>{$('#summary').textContent=$('output').textContent;$('dialog').showModal();fade('dialog')}
 $('#back').onclick=()=>$('dialog').close()
 $('#clear').onclick=()=>{count.fill(0);filter='Todos';$('.notes input').value='';all('fieldset').forEach(f=>f.querySelector('input').checked=true);draw();if(!reduced)ScrollTrigger.refresh();fade('output')}
 if(self!==top)$('footer a[target]').remove()
}else{
 let active=0
 const cases=[['Pianta Café','Escolha uma bebida e personalize o café.','Catálogo interativo'],['Stop 4 Bikes','Simule o custo de uma revisão.','Landing page'],['Bonnapan','Monte uma cesta para retirada.','Catálogo interativo'],['Barbearia Sant’Anna','Combine serviços e confira o tempo de cadeira.','Landing page']]
 const fill=i=>{
 const title=projects[i][0]
 if(!$('#ideia').value||$('#ideia').dataset.auto===$('#ideia').value){
 $('#ideia').value='Gostei do projeto '+title+'. Quero algo parecido para o meu negócio.'
 $('#ideia').dataset.auto=$('#ideia').value
 if(cases[i])$('#tipo').value=cases[i][2]
 }
 $('dialog').close();requestAnimationFrame(()=>{location.hash='contato';$('#contato').scrollIntoView()})
 }
 $('#similar').onclick=()=>fill(index)
 all('.pick').forEach((b,i)=>b.onclick=()=>{
 active=i;all('.pick').forEach((x,j)=>x.setAttribute('aria-pressed',j===i))
 $('#caseimage').src='cinema/'+projects[i][2]+'.jpg'
 $('#casecopy').textContent=cases[i][1];fade('#caseimage');fade('#casecopy');turn()
 })
 $('#trial').onclick=()=>show(active)
 $('#tour').onclick=()=>show(active)
 $('#brief').onclick=()=>fill(active)
}
if(reduced){$('video')?.pause();return}
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ignoreMobileResize:true})
const lenis=new Lenis({autoRaf:false,syncTouch:false,anchors:true,prevent:n=>!!n.closest?.('dialog,#mv-chat')})
lenis.on('scroll',ScrollTrigger.update)
gsap.ticker.add(t=>lenis.raf(t*1000))
gsap.ticker.lagSmoothing(0)
const modal=$('dialog')
new MutationObserver(()=>modal.open?lenis.stop():lenis.start()).observe(modal,{attributes:true,attributeFilter:['open']})
document.addEventListener('click',e=>{
 const node=e.target.closest('button,a,label span,summary')
 if(node&&node.isConnected&&!node.closest('#mv-chat'))gsap.fromTo(node,{opacity:.46},{opacity:1,duration:.65,ease,overwrite:'auto',clearProps:'opacity'})
})
all('details').forEach(d=>d.ontoggle=()=>{if(d.open)fade(d.querySelector('p'));ScrollTrigger.refresh()})
const tl=gsap.timeline({defaults:{duration:1.15,ease:'expo.out'}})
tl.from('header',{opacity:0,y:-14},0)
if(home){
 tl.from('.intro h1,.intro p,.intro .actions',{y:28,opacity:0,stagger:.2},.23)
 tl.from('#studio',{rotationX:6,y:60,opacity:0},.45)
 const pane=$('#trial')
 pane.onpointermove=e=>{if(e.pointerType!=='mouse')return;const b=pane.getBoundingClientRect();gsap.to(pane,{rotationY:8*((e.clientX-b.left)/b.width-.5),rotationX:8*(.5-(e.clientY-b.top)/b.height),duration:.8,ease,overwrite:true})}
 pane.onpointerleave=()=>gsap.to(pane,{rotationX:0,rotationY:0,ease,duration:.9,overwrite:true})
}else{
 tl.from('figure',{clipPath:({pianta:'inset(100% 0 0 0)',bonnapan:'inset(0 50%)',stop:'inset(0 100% 0 0)',santanna:'inset(0 0 100% 0)'})[s],duration:1.55},0)
 tl.from('h1',{opacity:0,y:s==='stop'?0:44,x:s==='stop'?-100:0,rotationX:s==='bonnapan'?36:0,clearProps:'transform'},.32)
 tl.from('.scene article small,.scene .go,.foot',{opacity:0,y:12,stagger:.2},.58)
 gsap.to('.down',{opacity:0,duration:.7,ease,scrollTrigger:{start:24,toggleActions:'play none none reverse'}})
 gsap.to('figure img',{scale:1.1,ease,duration:1,scrollTrigger:{trigger:'.scene',start:'top top',end:'bottom top',scrub:.9}})
 gsap.matchMedia().add('(min-width: 960px) and (min-height: 710px) and (pointer:fine)',()=>{
 const gap=$('.catalog').offsetHeight-$('.art').offsetHeight
 if(gap>80)ScrollTrigger.create({trigger:'.art',start:'top 14%',pin:true,pinSpacing:false,end:()=>'+='+Math.max(1,$('.catalog').offsetHeight-$('.art').offsetHeight)})
 })
}
for(const target of all(home?'#portfolio,#servicos,#processo,#duvidas,#contato':'.catalog,#resumo,#info')){
 gsap.from(Array.from(target.children).slice(0,3),{opacity:0,y:28,stagger:.2,ease,duration:1,scrollTrigger:{trigger:target,start:'top 94%',once:true}})
}
})()
