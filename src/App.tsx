import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Menu, X } from 'lucide-react'
import { siteConfig, type Project, type Service } from './config'
import ArchitecturalScene from './components/ArchitecturalScene'
import AmbientBackground from './components/AmbientBackground'

const navItems = [
  ['Início', '#inicio'], ['Obras', '#obras'], ['Projetos', '#projetos'], ['Serviços', '#servicos'], ['Como funciona', '#como-funciona'], ['Contato', '#contato'],
]

function whatsappUrl(message = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

function Logo() {
  return <a className="brand" href="#inicio" aria-label={`${siteConfig.brand}, início`}>
    <span className="brand-symbol" style={{ maskImage: `url(${siteConfig.brandVisual.symbol})`, WebkitMaskImage: `url(${siteConfig.brandVisual.symbol})` }} aria-hidden="true" />
    <span className="brand-type"><strong>{siteConfig.brandVisual.wordmark}</strong><small>{siteConfig.brandVisual.descriptor}</small></span>
  </a>
}

function WhatsAppLink({ children, className = '', ...props }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return <a className={className} href={whatsappUrl()} target="_blank" rel="noreferrer" {...props}>{children}</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="header-inner wrap">
      <Logo />
      <nav className={`main-nav ${open ? 'is-open' : ''}`} id="main-navigation" aria-label="Navegação principal">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <WhatsAppLink className="button button-small nav-cta">Pedir orçamento <ArrowUpRight size={15} /></WhatsAppLink>
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function Hero() {
  return <section className="hero section-anchor" id="inicio">
    <div className="hero-shade" />
    <div className="hero-content wrap">
      <div className="hero-text">
        <p className="eyebrow hero-eyebrow"><span /> CONSTRUÇÃO CIVIL</p>
        <h1><span>{siteConfig.slogan.split(' à ')[0]}</span><br /><em>à {siteConfig.slogan.split(' à ').slice(1).join(' à ')}</em></h1>
        <p className="hero-copy">Um bom projeto começa com uma conversa. Conte o que você precisa e fale com a Alves Construção Civil.</p>
        <div className="hero-actions">
          <a className="button button-yellow" href="#obras">Ver obras <ArrowDown size={16} /></a>
          <WhatsAppLink className="button button-outline">Pedir orçamento <ArrowUpRight size={16} /></WhatsAppLink>
        </div>
      </div>
      <ArchitecturalScene />
    </div>
    <div className="hero-index" aria-hidden="true"><span>01</span><i /> 06</div>
  </section>
}

function SectionHeading({ index, kicker, title, description }: { index: string; kicker: string; title: React.ReactNode; description?: string }) {
  return <div className="section-heading">
    <div className="heading-index"><span>{index}</span><i /></div>
    <div><p className="eyebrow">{kicker}</p><h2>{title}</h2>{description && <p className="section-intro">{description}</p>}</div>
  </div>
}

function Portfolio({ id, index, title, description, items, className = '' }: {
  id: string
  index: string
  title: React.ReactNode
  description: string
  items: Project[]
  className?: string
}) {
  const [active, setActive] = useState('Todos')
  const [selected, setSelected] = useState<Project | null>(null)
  const categories = useMemo(() => ['Todos', ...new Set(items.map(p => p.category))], [items])
  const projects = items.filter(p => active === 'Todos' || p.category === active)
  return <section className={`portfolio section-pad section-anchor ${className}`} id={id}>
    <div className="wrap">
      <SectionHeading index={index} kicker={id === 'obras' ? 'OBRAS' : 'PROJETOS'} title={title} description={description} />
      {items.length > 0 ? <>
        <div className="filter-row" role="group" aria-label={`Filtrar ${id} por categoria`}>
          {categories.map(category => <button key={category} className={`filter-chip ${active === category ? 'active' : ''}`} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <button className={`project-card project-card-${index % 4} ${project.imageFit === 'contain' ? 'project-card-contain' : ''}`} key={project.id} onClick={() => setSelected(project)}>
            {project.images[0] && <img src={project.images[0].previewSrc ?? project.images[0].src} alt={project.images[0].alt} loading="lazy" />}
            <span className="project-card-meta"><small>{project.category}</small><strong>{project.name}</strong><span className="card-open" aria-hidden="true"><ArrowUpRight size={17} /></span></span>
          </button>)}
        </div>
      </> : <div className="portfolio-empty">
        <div className="empty-visual" aria-hidden="true"><span className="empty-frame"><i /><i /><i /><i /></span><span className="empty-sun" /></div>
        <div className="empty-copy"><span className="eyebrow">PORTFÓLIO</span><h3>Conte-nos sobre <em>seu projeto.</em></h3><p>Entre em contato com a Alves Construção Civil para conversar sobre o que você precisa.</p><WhatsAppLink className="text-link">Conversar pelo WhatsApp <ArrowUpRight size={16} /></WhatsAppLink></div>
      </div>}
      {id === 'obras' && siteConfig.beforeAfter && <BeforeAfter />}
    </div>
    {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
  </section>
}

function BeforeAfter() {
  const pair = siteConfig.beforeAfter!
  const [position, setPosition] = useState(50)
  return <div className="comparison">
    <div className="comparison-heading"><div><p className="eyebrow">TRANSFORMAÇÃO</p><h3>{pair.title}</h3></div><span>ANTES <i /> DEPOIS</span></div>
    <div className="comparison-image" style={{ backgroundImage: `url("${pair.after.src}")` }}>
      <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)`, backgroundImage: `url("${pair.before.src}")` }} />
      <input aria-label="Comparar antes e depois" type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} />
      <span className="compare-label before-label">ANTES</span><span className="compare-label after-label">DEPOIS</span>
    </div>
  </div>
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return <dialog ref={dialog} className="gallery-dialog" aria-labelledby="project-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <section className="project-dialog">
      <button className="dialog-close" onClick={onClose} aria-label="Fechar detalhes" autoFocus><X /></button>
      <div className="dialog-images">{project.images.map(img => <img key={img.src} src={img.src} alt={img.alt} />)}</div>
      <div className="dialog-content"><p className="eyebrow">{project.category}</p><h2 id="project-title">{project.name}</h2>{project.description && <p>{project.description}</p>}{project.solution && <p>{project.solution}</p>}<WhatsAppLink className="button button-yellow">Tenho um projeto parecido <ArrowUpRight size={16} /></WhatsAppLink></div>
    </section>
  </dialog>
}

function Services() {
  return <section className="services section-pad section-anchor" id="servicos">
    <div className="wrap">
      <SectionHeading index="03" kicker="SERVIÇOS" title={<>Seu projeto começa<br />com <em>uma conversa.</em></>} description="Conheça algumas áreas de construção civil e converse com a Alves sobre o escopo do seu projeto." />
      {siteConfig.services.length > 0 ? <div className="service-grid">{siteConfig.services.map((service, i) => <ServiceCard key={service.id} service={service} index={i} />)}</div> : <div className="services-empty"><span className="service-symbol" aria-hidden="true">＋</span><div><h3>Vamos entender o que você precisa.</h3><p>Entre em contato para conversar sobre o seu projeto e consultar os serviços disponíveis.</p></div><WhatsAppLink className="button button-dark">Falar sobre meu projeto <ArrowUpRight size={16} /></WhatsAppLink></div>}
    </div>
  </section>
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return <article className="service-card">
    {service.image && <img src={service.image} alt={service.imageAlt ?? ''} loading="lazy" />}
    <div className="service-card-body"><span className="service-number">0{index + 1}</span><h3>{service.name}</h3><p>{service.description}</p><WhatsAppLink className="text-link">Pedir orçamento <ArrowUpRight size={16} /></WhatsAppLink></div>
  </article>
}

const steps = [
  { number: '01', title: 'Primeiro contato', text: 'Conte um pouco sobre a sua ideia e o que você precisa.' },
  { number: '02', title: 'Entendimento', text: 'A equipe conversa com você para conhecer melhor o projeto.' },
  { number: '03', title: 'Próximos passos', text: 'Com as informações iniciais, vocês alinham como seguir.' },
]

function Process() {
  return <section className="process section-pad section-anchor" id="como-funciona">
    <div className="wrap process-layout"><div><SectionHeading index="04" kicker="COMO FUNCIONA" title={<>Um passo de<br />cada <em>vez.</em></>} description="Cada projeto começa com uma conversa para entender o que você procura." /></div>
      <div className="steps">{steps.map(step => <article className="step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><Check className="step-check" size={17} /></article>)}</div>
    </div>
  </section>
}

function Contact() {
  const [service, setService] = useState('')
  const [city, setCity] = useState('')
  const [description, setDescription] = useState('')
  const [ready, setReady] = useState(false)
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fields = [service && `Serviço: ${service}`, city && `Cidade: ${city}`, description && `Sobre o projeto: ${description}`].filter(Boolean)
    const message = [siteConfig.whatsappMessage, ...fields].join('\n')
    setReady(true)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }
  return <section className="contact section-pad section-anchor" id="contato">
    <div className="wrap">
      <div className="contact-layout">
      <div className="contact-copy"><p className="eyebrow">VAMOS CONVERSAR?</p><h2>O próximo passo<br />é <em>seu.</em></h2><p>Fale com a Alves Construção Civil pelo WhatsApp. Conte sobre o que você precisa e tire suas dúvidas.</p><WhatsAppLink className="button button-yellow">Chamar no WhatsApp <ArrowUpRight size={17} /></WhatsAppLink><div className="contact-phone"><span className="phone-dot" /> WhatsApp <strong>{siteConfig.whatsappDisplay}</strong></div></div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><span>01 / CONTATO</span><h3>Conte um pouco<br />sobre o projeto.</h3></div>
        <label htmlFor="service">Que tipo de serviço procura?</label>
        <input id="service" value={service} onChange={e => setService(e.target.value)} placeholder="Ex.: conte o que você precisa" />
        <label htmlFor="city">Em qual cidade?</label>
        <input id="city" value={city} onChange={e => setCity(e.target.value)} placeholder="Sua cidade" />
        <label htmlFor="project-description">Descreva sua ideia</label>
        <textarea id="project-description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Compartilhe os detalhes que já tiver" rows={3} />
        <button className="button button-yellow form-submit" type="submit">{ready ? 'Abrir WhatsApp novamente' : 'Preparar mensagem'} <ArrowUpRight size={16} /></button>
        <p className="form-note">A mensagem será aberta no WhatsApp para você revisar e enviar.</p>
      </form>
      </div>
      <EmailContactForm />
    </div>
  </section>
}

function EmailContactForm() {
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [ready, setReady] = useState(false)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = encodeURIComponent('Contato pelo site - Alves Construção Civil')
    const body = encodeURIComponent(`Nome: ${name}\nE-mail para retorno: ${senderEmail}\n\nMensagem:\n${message}`)
    window.location.href = `mailto:${siteConfig.business.email}?subject=${subject}&body=${body}`
    setReady(true)
  }

  return <div className="contact-email" aria-labelledby="contact-email-title">
    <div className="contact-email-copy">
      <span className="eyebrow">PREFERE ESCREVER?</span>
      <h2 id="contact-email-title">Fale com a gente<br />por <em>e-mail.</em></h2>
      <p>Preencha os campos e seu aplicativo de e-mail será aberto com a mensagem pronta para revisar e enviar.</p>
    </div>
    <form className="contact-email-form" onSubmit={submit}>
      <label>Seu nome<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" required /></label>
      <label>Seu e-mail<input type="email" value={senderEmail} onChange={e => setSenderEmail(e.target.value)} autoComplete="email" required /></label>
      <label className="contact-email-message">Mensagem<textarea value={message} onChange={e => setMessage(e.target.value)} rows={4} required /></label>
      <button className="button button-yellow contact-email-submit" type="submit">{ready ? 'Preparar outro e-mail' : 'Enviar por e-mail'} <ArrowUpRight size={16} /></button>
    </form>
  </div>
}

function Footer() {
  const info = siteConfig.business
  return <footer className="footer">
    <div className="wrap footer-main"><div><Logo /><p className="footer-tagline">{siteConfig.slogan}</p></div><div className="footer-nav"><span className="eyebrow">NAVEGUE</span>{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div><div className="footer-contact"><span className="eyebrow">CONTATO</span><WhatsAppLink>{siteConfig.whatsappDisplay} <ArrowUpRight size={14} /></WhatsAppLink>{info.email && <a href={`mailto:${info.email}`}>{info.email} <ArrowUpRight size={14} /></a>}{info.address && <span>{info.address}</span>}{info.hours && <span>{info.hours}</span>}{info.serviceArea && <span>{info.serviceArea}</span>}{info.instagram && <a href={info.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a>}{info.facebook && <a href={info.facebook} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a>}</div></div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Alves Construção Civil</span><a href="#inicio">Voltar ao início <ChevronDown className="back-top" size={14} /></a><span>Feito para construir boas ideias.</span></div>
  </footer>
}

function usePageVisibility() {
  useEffect(() => {
    const updateVisibility = () => document.documentElement.classList.toggle('tab-hidden', document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    updateVisibility()
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility)
      document.documentElement.classList.remove('tab-hidden')
    }
  }, [])
}

export default function App() {
  usePageVisibility()
  return <>
    <AmbientBackground />
    <Header />
    <main>
      <Hero />
      <Portfolio id="obras" index="01" title={<>Obras da Alves<br /><em>Construção Civil.</em></>} description="Registros das etapas de construção." items={siteConfig.works} />
      <Portfolio id="projetos" index="02" title={<>Do projeto<br /><em>ao seu espaço.</em></>} description="Fachadas, ambientes e planta residencial. Abra as imagens para ver os detalhes." items={siteConfig.projects} className="design-projects" />
      <Services /><Process /><Contact />
    </main>
    <Footer />
    <WhatsAppLink className="floating-whatsapp" aria-label="Falar com a Alves Construção Civil pelo WhatsApp"><span className="whatsapp-glyph" aria-hidden="true">w</span><span className="floating-label">WhatsApp</span></WhatsAppLink>
  </>
}
