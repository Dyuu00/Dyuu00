const data={
 pianta:['Pianta Café','Vicente Pires','Cardápio','Minha mesa','Qual é o seu café?','Café fresco, do seu jeito.'],
 bonnapan:['Bonnapan','Samambaia Norte','Fornada','Minha cesta','Da nossa fornada','Escolha os itens para retirada.'],
 stop:['Stop 4 Bikes','Taguatinga','Oficina','Minha bike','Monte sua revisão','Marque os pontos que precisam de atenção.'],
 santanna:['Sant’Anna','Sobradinho','Serviços','Agenda','Na cadeira','Escolha os serviços para ver a duração.']
}
export const generateStaticParams=()=>Object.keys(data).map(slug=>({slug}))
export async function generateMetadata({params}){return {title:data[(await params).slug][0]+' • Estudo de Matheus Vieira'}}
const options={
 pianta:[['Temperatura','Quente','Gelado'],['Leite','Sem leite','Integral','Aveia'],['Tamanho','Pequeno','Grande']],
 bonnapan:[['Retirada','Hoje','Amanhã'],['Período','Manhã','Tarde']],
 stop:[['Tipo de bike','MTB','Estrada','Urbana','Gravel'],['Uso','Diário','Fim de semana','Competição'],['Sintoma','Ruído','Folga','Desgaste','Rotina']],
 santanna:[['Profissional','Qualquer','Cadeira 01','Cadeira 02'],['Dia','Terça','Quarta','Quinta','Sexta','Sábado'],['Horário','09h','11h','14h','16h','18h']]
}
const qa={
 pianta:[['Como escolher o método?','O coado é mais leve. Para uma bebida curta e intensa, experimente o espresso.'],['Posso mudar o leite?','Na sua mesa, escolha leite integral, bebida de aveia ou a opção sem leite para o café base.']],
 bonnapan:[['Posso montar uma cesta mista?','Sim. Combine doces e salgados e ajuste a quantidade pelos botões de cada item.'],['Como simular a retirada?','Escolha o dia e o período na cesta. A simulação não reserva produtos.']],
 stop:[['Quando revisar?','Se houver ruído, folga ou desgaste, peça uma avaliação na oficina antes de pedalar.'],['Como funciona o orçamento?','A simulação soma a mão de obra selecionada. Peças e diagnóstico presencial ficam de fora.']],
 santanna:[['Dá para combinar serviços?','Sim. Marque mais de um serviço para conferir o tempo total de cadeira.'],['Como trocar o horário?','Selecione outro dia ou horário antes de revisar. A agenda é ilustrativa.']]
}
export default async function Site({params}){
 const {slug:s}=await params
 const [brand,city,menu,cart,title,desc]=data[s]
 const photo=<figure><img src={'/cinema/'+s+'2.webp'} alt=""/><video aria-hidden="true" muted loop playsInline autoPlay src="/cinema/luz.mp4"/></figure>
 const cta=<a className="go" href="#menu">{({pianta:'Ver cardápio',stop:'Configurar revisão',bonnapan:'Escolher pães',santanna:'Escolher serviço'})[s]}　↘</a>
 return <main className={s} id="topo">
 <section className="scene">
 <header className="flex items-center justify-between"><a href="#topo" className="brand">{({pianta:'✳ ',stop:'/// ',bonnapan:'',santanna:'✦ '})[s]}{brand}</a><nav><a href="#menu">{menu}</a><a href="#info">Dúvidas</a><a href="#resumo">{cart} <sup>0</sup></a></nav></header>
 {s==='pianta'&&<div className="garden"><article><small>Vicente Pires　·　DF</small><h1>Pianta<br/><em>Café</em></h1><p>Um café no jardim.</p>{cta}</article>{photo}<aside>CAFÉ　✳　BOTÂNICA　✳　BRASÍLIA</aside></div>}
 {s==='bonnapan'&&<div className="bakery"><h1>Bonnapan</h1>{photo}<article><small>Padaria artesanal　/　DF</small><h2>Pão de cada dia.</h2>{cta}</article></div>}
 {s==='stop'&&<div className="ride">{photo}<article><small>Oficina　 /　 Taguatinga</small><h1>Stop 4<br/>Bikes</h1>{cta}</article><div className="spec">01　/　03　　<span>Oficina</span><br/>02　/　03　　Ajustes<br/>03　/　03　　Revisão</div></div>}
 {s==='santanna'&&<div className="studio">{photo}<article><small>Barbearia　·　Sobradinho</small><h1>Sant’<br/>Anna</h1>{cta}</article></div>}
 <div className="foot"><a className="down" href="#menu">↓　{menu}</a><span>Conceito independente</span></div>
 </section>
 <section id="menu">
 <div className="catalog"><small>{city}　/　{menu}</small><h2>{title}</h2><p>{desc}</p>
 <div id="filters"></div><div id="items"></div><a href="#resumo" className="go">{cart}　↓</a></div>
 <aside className="art"><div className="model" role="img" aria-label={'Modelo 3D interativo de '+({pianta:'xícara',bonnapan:'pão',stop:'roda',santanna:'poste de barbearia'})[s]}></div><button id="rotate">Girar 3D　⟳</button></aside>
 </section>
 <section id="resumo"><article><small>02　/　{brand}</small><h2>{cart}</h2>
 {options[s].map(([label,...values])=><fieldset key={label}><legend>{label}</legend>{values.map((v,i)=><label key={v}><input type="radio" name={label} defaultChecked={!i} value={v}/><span>{v}</span></label>)}</fieldset>)}
 <label className="notes">Observação<input type="text" maxLength="140" placeholder={s==='stop'?'Ex. Ruído ao trocar de marcha':'Opcional'}/></label>
 </article>
 <article className="receipt"><h3>Resumo</h3><output aria-live="polite"/><button className="go" id="review">Revisar seleção　↗</button><button id="clear">Limpar</button><a href="#menu">Alterar itens ↑</a><p>Valores ilustrativos. Sem envio, cobrança ou reserva.</p></article></section>
 <section id="info"><img src={'/cinema/'+s+'.webp'} alt="" loading="lazy"/><article><small>03　/　Dúvidas</small>{qa[s].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</article></section>
 <footer className="flex justify-between"><a href="#topo">↑　Início</a><a target="_top" href="/">Matheus Vieira ↗</a></footer>
 <dialog><small>Simulação　/　{brand}</small><h3>Confira sua seleção</h3><div id="summary"/><p>Esta demonstração não envia dados ao estabelecimento.</p><button className="go" id="back">Voltar</button></dialog>
 </main>
}
