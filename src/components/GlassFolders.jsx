import { useEffect, useId, useRef, useState } from 'react'
import { whatsappLink } from '../config/site'
import './glass-folders.css'

// Formato e textura procedural do componente de pastas da apresentação Vieira.
const backPath = 'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z'
const frontPath = 'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z'
const arts = [
  {style:'marble',colors:['#140d25','#35165e','#7643c8','#ddd0ff','#faf6ff','#39275c'],scale:.7,warp:3,angle:.6,gloss:.55,veins:.4},
  {style:'marble',colors:['#10111d','#463568','#9282c7','#f3eeff','#a28cde','#28213d'],scale:.75,warp:3.2,angle:2,gloss:.45,veins:.4},
  {style:'streak',colors:['#160d29','#362252','#8658db','#c4aaff','#e7defb','#42296d'],scale:.72,warp:1.5,angle:-.6,gloss:.4}
]

// Gerador determinístico de mármore líquido com ruído e luz especular.
// Nada é baixado de serviços de terceiros.
function hexRgb(t){let l=t.trim().replace(/^#/,"");l.length===3&&(l=l[0]+l[0]+l[1]+l[1]+l[2]+l[2]);let a=/^[0-9a-f]{6}$/i.test(l)?parseInt(l,16):8421504;return[a>>16&255,a>>8&255,a&255]}function seededRandom(t){let l=t>>>0;return()=>{l=l+1831565813>>>0;let a=l;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function noiseField(t){let l=seededRandom(t),a=new Uint8Array(512),e=new Float32Array(512),u=[];for(let i=0;i<256;i++)u.push(i);for(let i=255;i>0;i--){let f=Math.floor(l()*(i+1)),c=u[i];u[i]=u[f],u[f]=c}for(let i=0;i<512;i++)a[i]=u[i&255];for(let i=0;i<256;i++){let f=l()*Math.PI*2;e[i*2]=Math.cos(f),e[i*2+1]=Math.sin(f)}let n=(i,f)=>{let c=Math.floor(i),s=Math.floor(f),v=i-c,y=f-s,r=c&255,g=s&255,S=a[r+a[g]]*2,E=a[r+1+a[g]]*2,O=a[r+a[g+1]]*2,d=a[r+1+a[g+1]]*2,o=e[S]*v+e[S+1]*y,m=e[E]*(v-1)+e[E+1]*y,h=e[O]*v+e[O+1]*(y-1),T=e[d]*(v-1)+e[d+1]*(y-1),_=v*v*v*(v*(v*6-15)+10),z=y*y*y*(y*(y*6-15)+10);return o+_*(m-o)+z*(h-o+_*(T-h-m+o))};return(i,f,c)=>{let s=0,v=.5;for(let y=0;y<c;y++){s+=v*n(i,f);let r=1.6*i+1.2*f+7.1;f=-1.2*i+1.6*f+3.3,i=r,v*=.5}return s}}function makeMarble(t,l,a,e){let u=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(l)),i=a.colors.length>=2?a.colors:["#111111","#eeeeee"],f=i.map((ot,gt)=>({t:gt/(i.length-1),c:hexRgb(ot)})),c=a.scale??.7,s=a.warp??3,v=a.gloss??.4,y=a.veins??0,r=a.style==="streak",g=noiseField(e*977+13),S=seededRandom(e+1),E=S()*50,O=S()*50,d=(a.angle??0)+(S()-.5)*.5,o=Math.cos(d),m=Math.sin(d),h=Math.min(u,n),T=Math.ceil(u/2)+3,_=Math.ceil(n/2)+3,z=new Float32Array(T*_),A=new Float32Array(T*_),q=new Float32Array(u*n),D=new Float32Array(u*n),ct=new Uint8ClampedArray(u*n*4),Zl=0,mu=ot=>{for(let gt=0;gt<T;gt++){let nt=((gt-1)*2-u/2)/h,tt=((ot-1)*2-n/2)/h,U=(nt*o-tt*m)*c,V=(nt*m+tt*o)*c;r&&(U*=.14,V*=2.2),U+=E,V+=O;let st=g(U,V,3),Rt=g(U+5.2,V+1.3,3),fa=g(U+s*st+1.7,V+s*Rt+9.2,3),Ct=g(U+s*st+8.3,V+s*Rt+2.8,3);z[ot*T+gt]=g(U+s*fa,V+s*Ct,4),A[ot*T+gt]=Math.sqrt(st*st+Rt*Rt)}},gf=()=>{let ot=(nt,tt,U,V)=>(-nt+9*tt+9*U-V)/16,gt=new Float32Array(u*_);for(let nt=0;nt<_;nt++){let tt=nt*T;for(let U=0;U<u;U++){let V=(U>>1)+1;gt[nt*u+U]=U&1?ot(z[tt+V-1],z[tt+V],z[tt+V+1],z[tt+V+2]):z[tt+V]}}for(let nt=0;nt<n;nt++){let tt=(nt>>1)+1;for(let U=0;U<u;U++){q[nt*u+U]=nt&1?ot(gt[(tt-1)*u+U],gt[tt*u+U],gt[(tt+1)*u+U],gt[(tt+2)*u+U]):gt[tt*u+U];let V=(U>>1)+1,st=A[tt*T+V],Rt=U&1?(st+A[tt*T+V+1])/2:st,fa=nt&1?U&1?(A[(tt+1)*T+V]+A[(tt+1)*T+V+1])/2:A[(tt+1)*T+V]:Rt;D[nt*u+U]=(Rt+fa)/2}}},An=()=>{let ot=[],gt=Math.max(1,Math.floor(q.length/4096));for(let Ct=0;Ct<q.length;Ct+=gt)ot.push(q[Ct]);ot.sort((Ct,cl)=>Ct-cl);let nt=ot[Math.floor(ot.length*.02)],U=1/(ot[Math.floor(ot.length*.98)]-nt||1),V=-.55,st=-.65,Rt=.52,fa=U*h*.012;for(let Ct=0;Ct<n;Ct++)for(let cl=0;cl<u;cl++){let Tt=Ct*u+cl,Vl=(q[Tt]-nt)*U;Vl=Vl<0?0:Vl>1?1:Vl;let ja=1;for(;ja<f.length-1&&f[ja].t<Vl;)ja++;let Ol=f[ja-1],Ll=f[ja],qt=(Vl-Ol.t)/(Ll.t-Ol.t||1);qt=qt<0?0:qt>1?1:qt,qt=qt*qt*(3-2*qt);let ca=(q[cl<u-1?Tt+1:Tt]-q[cl>0?Tt-1:Tt])*fa,me=(q[Ct<n-1?Tt+u:Tt]-q[Ct>0?Tt-u:Tt])*fa,N=(-ca*V-me*st+Rt)/Math.sqrt(ca*ca+me*me+1),G=Math.pow(N>0?N:0,24)*v*255,lt=1+.035*Math.sin(Vl*150+D[Tt]*24),rt=y*Math.max(0,1-Math.abs(D[Tt]-.42)*14)*.6,Gt=(.82+.28*N)*lt*(1-rt);ct[Tt*4]=(Ol.c[0]+(Ll.c[0]-Ol.c[0])*qt)*Gt+G,ct[Tt*4+1]=(Ol.c[1]+(Ll.c[1]-Ol.c[1])*qt)*Gt+G,ct[Tt*4+2]=(Ol.c[2]+(Ll.c[2]-Ol.c[2])*qt)*Gt+G,ct[Tt*4+3]=255}};return{width:u,height:n,pixels:ct,step:ot=>{if(Zl>=_)return!0;let gt=Math.min(_,Zl+Math.max(1,ot));for(;Zl<gt;)mu(Zl++);return Zl<_?!1:(gf(),An(),!0)}}}

function Marble({ art, seed, entered }) {
  const ref = useRef(null)
  const [ready,setReady] = useState(false)
  useEffect(() => {
    if (!entered) return
    const canvas = ref.current
    if (!canvas || !canvas.getContext('2d')) return
    const job = makeMarble(456, 365, art, seed)
    let frame
    const draw = () => {
      if (!job.step(8)) { frame=requestAnimationFrame(draw); return }
      canvas.width=job.width
      canvas.height=job.height
      canvas.getContext('2d').putImageData(new ImageData(job.pixels,job.width,job.height),0,0)
      setReady(true)
    }
    frame=requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [art,seed,entered])
  return <canvas ref={ref} className="of-art" data-ready={ready || undefined} aria-hidden="true"/>
}

function Folder({folder,index,open,onToggle,onSelect}) {
  const root=useRef(null)
  const toggle=useRef(null)
  const uid=useId().replace(/[^a-zA-Z0-9_-]/g,'')
  const [width,setWidth]=useState(340)
  const [entered,setEntered]=useState(false)
  const scale=width/340
  useEffect(() => {
    const element=root.current
    if(!element) return
    const measure=()=>setWidth(element.clientWidth||340)
    measure()
    if(window.ResizeObserver){const observer=new ResizeObserver(measure);observer.observe(element);return ()=>observer.disconnect()}
    window.addEventListener('resize',measure)
    return ()=>window.removeEventListener('resize',measure)
  },[])
  useEffect(() => {
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    if(motion.matches||!window.IntersectionObserver){setEntered(true);return}
    let timer
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){observer.disconnect();timer=setTimeout(()=>setEntered(true),index*120)}
    },{threshold:.15})
    observer.observe(root.current)
    return ()=>{observer.disconnect();clearTimeout(timer)}
  },[index])
  useEffect(()=>{
    if(!open) return
    const key=e=>{if(e.key==='Escape'&&!document.querySelector('.of-dialog[open]')){onToggle();toggle.current?.focus()}}
    const outside=e=>{
      if(!root.current?.contains(e.target)&&!e.target.closest('.of-dialog')) onToggle()
    }
    document.addEventListener('keydown',key)
    document.addEventListener('pointerdown',outside)
    return ()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)}
  },[open,onToggle])
  return <div ref={root} className="orbit-folder" data-open={open||undefined} data-entered={entered||undefined} data-position={index} style={{height:376*scale}}>
    <div className="of-stage" style={{transform:'translateY('+104*scale+'px) scale('+scale+')'}}>
      <div className="of-shadow" aria-hidden="true"/>
      <div className="of-back" style={{clipPath:"path('"+backPath+"')"}} aria-hidden="true">
        <Marble art={arts[index]} seed={3+index*4} entered={entered}/>
        <div className="of-sheen"/>
      </div>
      <svg className="of-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d={backPath}/></svg>
      <div className="of-files" id={'of-files-'+uid} aria-hidden={!open}>
        {folder.items.map((item,i)=><button key={item.name} type="button" className="of-sheet" tabIndex={open ? 0 : -1} style={{'--depth':folder.items.length-1-i,'--slot':i-(folder.items.length-1)/2,zIndex:i+1}} onClick={()=>onSelect(item)}>
          <span className="of-sheet-head"><strong>{item.name}</strong><span>↗</span></span>
          <span className="of-lines" aria-hidden="true"><i/><i/><i/><i/></span>
        </button>)}
      </div>
      <div className="of-front" style={{clipPath:"path('"+frontPath+"')"}}>
        <div className="of-tint"/>
        <div className="of-glint"/>
        <svg className="of-front-rim" viewBox="0 0 340 198" aria-hidden="true">
          <defs><linearGradient id={'of-rim-'+uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85"/><stop offset=".35" stopColor="#fff" stopOpacity=".4"/><stop offset="1" stopColor="#fff" stopOpacity=".13"/></linearGradient></defs>
          <path d={frontPath} stroke={'url(#of-rim-'+uid+')'}/>
        </svg>
        <button ref={toggle} type="button" className="of-hit" aria-label={(open?'Fechar ':'Abrir ')+folder.label+', '+folder.items.length+' itens'} aria-expanded={open} aria-controls={'of-files-'+uid} onClick={onToggle}>
          <span className="of-label">
            <strong>{folder.label}</strong>
            <span className="of-count">{folder.items.length} itens</span>
            <span className="of-summary">{folder.summary}</span>
          </span>
          <span className="of-cta" aria-hidden="true">{open?'Fechar pasta':'Explorar serviços'}</span>
          <span className="of-action" aria-hidden="true">{open?'−':'+'}</span>
        </button>
      </div>
    </div>
  </div>
}

export default function GlassFolders({services}){
  const [active,setActive]=useState(null)
  const [selected,setSelected]=useState(null)
  const dialog=useRef(null)
  const folders=[
    {
      label:'Sites e sistemas',
      summary:'Sites próprios, lojas virtuais e soluções sob medida.',
      items:[
        {...services[0],name:'Sites profissionais',title:'Sites profissionais',detail:'Um site próprio para divulgar sua empresa, apresentar seus serviços e facilitar o contato de novos clientes.',service:services[0].title,includes:['Layout personalizado e responsivo para celular e computador.','Botões de WhatsApp, formulários e informações de contato.','Configuração básica de SEO para facilitar a indexação no Google.','Possibilidade de domínio próprio conforme a disponibilidade.']},
        {...services[1],name:'Lojas e catálogos',title:'Lojas e catálogos digitais',detail:'Apresente seus produtos em um catálogo ou loja com a identidade da sua marca e uma jornada de pedido adequada ao negócio.',service:services[1].title,includes:['Produtos organizados por categorias, com fotos, descrições e valores.','Opções de consulta e pedido conforme o projeto, inclusive pelo WhatsApp.','Integrações, pagamentos e demais recursos definidos na proposta.']},
        {...services[2],name:'Sistemas sob medida',title:'Sistemas sob medida',detail:'Uma solução para organizar a operação do seu negócio, reduzir tarefas manuais e centralizar informações.',service:services[2].title,includes:['Mapeamento da rotina e das necessidades do negócio.','Painéis, controle de pedidos, agendamentos ou gestão, conforme o escopo.','Acesso, dados e funcionalidades combinados antes do desenvolvimento.']},
        {name:'Prazos e pagamento',title:'Investimento, pagamento e entrega',detail:'Você recebe uma proposta personalizada antes de contratar, com tudo o que será desenvolvido e as condições do projeto.',service:'Desenvolvimento web',includes:['O valor e o prazo dependem da complexidade e das funcionalidades.','Normalmente, o pagamento é dividido em entrada e saldo na entrega.','Sites institucionais podem ter valor único de desenvolvimento, sem mensalidade obrigatória da Orbit.','Domínio, hospedagem, serviços de terceiros, suporte e manutenções são informados na proposta.']}
      ]
    },
    {
      label:'Social media',
      summary:'Planejamento, conteúdo profissional e acompanhamento do Instagram.',
      items:[
        {name:'Planejamento editorial',title:'Planejamento editorial',detail:'O conteúdo nasce de uma análise da marca, do público e dos objetivos comerciais, evitando publicações sem estratégia.',service:'Gestão de redes sociais',includes:['Calendário com temas, formatos e frequência acordada.','Pautas e legendas alinhadas à identidade da empresa.','Conteúdo informativo, institucional, promocional e de relacionamento, conforme a estratégia.']},
        {name:'Criação de conteúdo',title:'Artes, stories e edição de Reels',detail:'Produção de conteúdo visual com a identidade da marca, pensado para apresentar serviços e produtos com clareza.',service:'Gestão de redes sociais',includes:['Artes para feed, carrosséis e stories.','Edição de Reels a partir de materiais combinados com o cliente.','Legendas, chamadas para ação e formatos definidos no pacote.']},
        {name:'Métricas e ajustes',title:'Acompanhamento de desempenho',detail:'A análise das métricas ajuda a orientar o conteúdo seguinte e entender quais formatos geram mais interesse.',service:'Gestão de redes sociais',includes:['Acompanhamento de alcance, interações e crescimento do perfil, quando os dados estiverem disponíveis.','Identificação dos conteúdos com melhor desempenho.','Ajustes de temas e formatos a partir dos indicadores.']},
        {name:'Pacotes e rotina',title:'Como funciona o acompanhamento',detail:'A gestão pode ser contratada de forma independente do desenvolvimento de um site. O pacote é definido conforme as necessidades da empresa.',service:'Gestão de redes sociais',includes:['Quantidade de publicações, vídeos e stories definida na proposta.','Alinhamento da identidade, materiais, calendário e aprovações.','Entregas e acompanhamento conforme o período contratado.','Investimento informado antes da contratação, de acordo com o volume de conteúdo.']}
      ]
    },
    {
      label:'Marketing digital',
      summary:'Posicionamento, campanhas e estratégias de divulgação.',
      items:[
        {name:'Diagnóstico e público',title:'Diagnóstico da presença digital',detail:'Entendemos como a marca se apresenta hoje, quem deseja alcançar e quais oportunidades podem ser trabalhadas.',service:'Marketing digital',includes:['Análise do perfil, público e concorrência.','Identificação de pontos fortes e oportunidades de melhoria.','Definição de prioridades e objetivos para orientar as ações.']},
        {name:'Posicionamento',title:'Estratégia e posicionamento',detail:'Organizamos a comunicação para fortalecer a marca e apresentar seus diferenciais de maneira clara e consistente.',service:'Marketing digital',includes:['Direção de comunicação e proposta de valor.','Planejamento de temas e mensagens direcionadas ao público.','Estratégias para tornar o perfil, o site e os canais de contato mais coerentes.']},
        {name:'Campanhas e conversão',title:'Campanhas e oportunidades comerciais',detail:'Planejamento de iniciativas de divulgação voltadas aos objetivos do negócio, como atrair interessados e facilitar a conversão.',service:'Marketing digital',includes:['Planejamento de campanhas, ofertas e ações sazonais.','Chamadas para ação e estratégias de comunicação direcionadas.','Acompanhamento dos indicadores e ajustes conforme os dados disponíveis.']},
        {name:'Escopo e investimento',title:'Contratação e investimento',detail:'A estratégia é personalizada para o momento da empresa. Os canais, entregas, prazos e investimento são definidos antes de iniciar.',service:'Marketing digital',includes:['Você pode contratar o marketing separadamente ou combinar com social media e desenvolvimento web.','O orçamento considera as ações, os canais e o acompanhamento desejado.','Eventuais custos externos, como verba de anúncios, são especificados quando fizerem parte da proposta.','Os objetivos orientam o trabalho; resultados dependem do mercado, do público e da execução.']}
      ]
    }
  ]
  useEffect(()=>{if(selected&&dialog.current&&!dialog.current.open)dialog.current.showModal()},[selected])
  return <div className="orbit-folders">
    <p className="of-instruction">Abra uma pasta para consultar os serviços, as entregas e as condições de contratação.</p>
    <div className="of-grid">
      {folders.map((f,i)=><Folder key={f.label} folder={f} index={i} open={active===i} onToggle={()=>setActive(a=>a===i?null:i)} onSelect={setSelected}/>)}
    </div>
    <dialog ref={dialog} className="of-dialog" aria-labelledby="of-dialog-title" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      {selected&&<div className="of-dialog-body">
        <button type="button" className="of-close" aria-label="Fechar detalhes" onClick={()=>dialog.current.close()}>×</button>
        <p className="section-label">Orbit Web · {selected.service}</p>
        <h3 id="of-dialog-title">{selected.title}</h3>
        <p>{selected.detail}</p>
        {selected.includes&&<ul>{selected.includes.map(item=><li key={item}>{item}</li>)}</ul>}
        <a className="button-primary" href={whatsappLink('Olá! Vim pelo site da Orbit Web e gostaria de receber mais informações sobre '+selected.service.toLowerCase()+' ('+selected.name+').')} target="_blank" rel="noopener noreferrer">Solicitar informações ↗</a>
      </div>}
    </dialog>
  </div>
}
