const projects={
 pianta:['Pianta Café','Vicente Pires','Cafeteria','Café entre','folhas.','Monte sua pausa','Que tal uma pausa?','Escolha a bebida e o acompanhamento.','Bebida','Coado|Latte|Espresso','Para acompanhar','Só o café|Bolo de limão|Pão de queijo','Sua combinação','✳'],
 bonnapan:['Bonnapan','Samambaia Norte','Padaria','Saiu do','forno!','Montar cesta','Café da manhã','Monte uma cesta para retirar na padaria.','Da fornada','Croissant|Pão francês|Pão de leite','Quantidade','2 unidades|4 unidades|6 unidades','Sua cesta','❋'],
 stop:['Stop 4 Bikes','Taguatinga','Ciclismo','Além do','asfalto.','Planejar revisão','Próximo pedal','Indique seu terreno e o que precisa de atenção na bike.','Terreno','Asfalto|Trilha|Cidade','Prioridade','Freios|Transmissão|Pneus','Checklist da oficina','///'],
 santanna:['Sant’Anna','Sobradinho','Barbearia','Corte de','precisão.','Simular horário','Sua cadeira','Escolha o serviço e um horário de exemplo.','Serviço','Corte|Barba|Corte e barba','Horário','10h30|14h00|17h30','Prévia do atendimento','✦']
}
export const generateStaticParams=()=>Object.keys(projects).map(slug=>({slug}))
export async function generateMetadata({params}){return {title:projects[(await params).slug][0]+' • Conceito de Matheus Vieira'}}
export default async function Site({params}){
 const {slug}=await params
 const [brand,city,kind,line,accent,cta,title,desc,l1,v1,l2,v2,result,sign]=projects[slug]
 return <main className={slug} id="topo">
 <section className="scene relative flex flex-col justify-between overflow-hidden" style={{backgroundImage:'url(/cinema/'+slug+'.webp)'}}>
 <video aria-hidden="true" muted loop playsInline autoPlay src="/cinema/luz.mp4"/>
 <header className="flex items-center justify-between"><b>{sign} {brand}</b><a href="#escolha">{kind}　↘</a></header>
 <div className="copy"><small>{city}　/　DF</small><h1><span><i>{line}</i></span><span><i>{accent}</i></span></h1><a className="go inline-flex items-center gap-8" href="#escolha">{cta} <span>↗</span></a></div>
 <div className="bottom flex justify-between items-center"><a className="down" href="#escolha">↓　Explorar</a><span>Conceito independente</span></div>
 </section>
 <section id="escolha" className="stage flex flex-col justify-center">
 <div className="step"><small>{brand}　/　{kind}</small><h2>{title}</h2><p>{desc}</p></div>
 {[[l1,v1],[l2,v2]].map(([label,values])=><fieldset className="step" key={label}><legend>{label}</legend>{values.split('|').map((v,i)=><label key={v}><input type="radio" name={label} defaultChecked={!i} value={v}/><span>{v}</span></label>)}</fieldset>)}
 <div className="step"><output aria-live="polite">{result} — <strong>{v1.split('|')[0]} · {v2.split('|')[0]}</strong></output><p className="mt-4 text-sm">Demonstração independente de Matheus Vieira. Opções ilustrativas, sem envio ou reserva.</p></div>
 </section>
 <footer className="flex justify-between"><a href="#topo">↑ Voltar ao início</a><a target="_top" href="/">Matheus Vieira ↗</a></footer>
 </main>
}
