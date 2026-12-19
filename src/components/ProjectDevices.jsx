import { useState } from 'react'

const mobileProjects = new Set(["alisson-souza","procopio-team","beatriz-reis","imperio-optico","joao-veloso","albuquerque","sinesios","life","muvfitness","fernando","eduardo","rogerio","danilo","arsenal","guedes","personal-douglas","acteam","personal-maurolian","erika-larissa"])

function mobileUrl(project) {
  return mobileProjects.has(project.id) ? '/projects/mobile/' + project.id + '.webp' : null
}

export function DeviceComposition({ project, className = '', loading = 'lazy' }) {
  const mobile = mobileUrl(project)
  const desktopAlt = project.imageAlt || 'Captura real do site de ' + project.title + ' no computador'
  return <div className={'device-composition '+className+(mobile ? '' : ' device-desktop-only')}>
    <div className="device-desktop"><img src={project.image} alt={desktopAlt} loading={loading} decoding="async" width="1400" height="960"/></div>
    {mobile && <div className="device-mobile"><img src={mobile} alt={'Captura real do site de '+project.title+' no celular'} loading={loading} decoding="async" width="390" height="844"/></div>}
  </div>
}

export function ProjectDeviceGallery({ project }) {
  const mobile = mobileUrl(project)
  const [view, setView] = useState('ambos')
  return <section className="device-gallery" aria-label={'Visualizações do site de '+project.title}>
    {mobile && <div className="device-gallery-controls" role="group" aria-label="Escolher tela do projeto">
      {[[ 'ambos','Ambas as telas'],['desktop','Computador'],['mobile','Celular']].map(([id,label]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>)}
    </div>}
    {mobile && view === 'ambos' ? <DeviceComposition project={project} className="device-gallery-composition" loading="eager"/> :
      <div className={'device-gallery-single '+(view === 'mobile' ? 'view-phone' : 'view-desktop')}>
        <img src={view === 'mobile' && mobile ? mobile : project.image} alt={'Captura real do site de '+project.title+(view === 'mobile' ? ' no celular' : ' no computador')} decoding="async" width={view === 'mobile' ? 390 : 1400} height={view === 'mobile' ? 844 : 960}/>
      </div>}
    <p className="device-gallery-caption">Capturas reais do site publicado. Abra o site para navegar e conhecer todas as páginas.</p>
  </section>
}
