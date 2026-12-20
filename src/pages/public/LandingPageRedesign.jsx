import { ArrowRight, Building2, ClipboardCheck, GraduationCap, MapPin, ShieldCheck, Wrench, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import OptimizedImage from '../../components/common/OptimizedImage'
import PublicHeader from '../../components/layout/PublicHeader'

const buildingImages = [
  { src:'/images/jigyasa-entrance.jpg', alt:'Jigyasa University entrance and main campus building', label:'Main entrance' },
  { src:'/images/jigyasa-building.jpg', alt:'Jigyasa University academic building', label:'Academic block' },
  { src:'/images/jigyasa-staff.jpg', alt:'Jigyasa University staff group', label:'University staff' },
  { src:'/images/jigyasa-event.jpg', alt:'Jigyasa University campus event', label:'Campus event' },
]

export default function LandingPageRedesign() {
  const { theme } = useApp()
  const hero = theme.heroImage || '/images/jigyasa-entrance.jpg'

  return (
    <div className="redesign-public-page">
      <PublicHeader />
      <main>
        <section className="redesign-hero">
          <OptimizedImage src={hero} alt="University campus" className="redesign-hero-image" width={2000} height={1200} eager sizes="100vw" />
          <div className="redesign-hero-overlay" style={{ opacity: Math.max(theme.overlay / 100, 0.42) }} />
          <div className="redesign-container hero-layout">
            <div className="hero-copy">
              <p className="hero-kicker"><span /> Campus operations platform</p>
              <h1>{theme.heading}</h1>
              <p className="hero-description">{theme.subtitle}</p>
              <div className="hero-actions">
                <Link className="button-primary button-large" to="/login/student"><ClipboardCheck size={18} /> Report a complaint</Link>
                <a className="button-secondary-light button-large" href="#campus">Explore the campus <ArrowRight size={17} /></a>
              </div>
            </div>
            <aside className="hero-info-panel" aria-label="Demo platform status">
              <span>Platform overview</span>
              <strong>Campus connected</strong>
              <div className="hero-info-grid"><div><b>8</b><small>Campus areas</small></div><div><b>3</b><small>Portal roles</small></div></div>
              <p>Demonstration workspace</p>
            </aside>
          </div>
        </section>

        <section className="service-strip redesign-container" id="services">
          <article><span className="feature-icon"><ShieldCheck /></span><div><h3>Clear ownership</h3><p>Every request has a visible status and assigned team.</p></div></article>
          <article><span className="feature-icon"><Wrench /></span><div><h3>Faster maintenance</h3><p>Standard workflows connect reports with assigned work.</p></div></article>
          <article><span className="feature-icon"><Building2 /></span><div><h3>Campus-wide visibility</h3><p>Monitor buildings, rooms and maintenance activity.</p></div></article>
        </section>

        <section className="campus-section redesign-section" id="campus">
          <div className="redesign-container">
            <div className="section-heading"><p>Campus information</p><h2>One connected campus experience</h2><span>Find facilities, understand operations and report issues from a shared digital workspace.</span></div>
            <div className="campus-editorial-grid">
              <article className="campus-story-card">
                <OptimizedImage src={buildingImages[0].src} alt={buildingImages[0].alt} width={1200} height={820} sizes="(max-width: 900px) 100vw, 58vw" />
                <div className="campus-story-copy"><span>{buildingImages[0].label}</span><h3>Main Academic Building</h3><p>Lecture halls, faculty offices and administrative services in a central learning environment.</p></div>
              </article>
              <aside className="campus-location-card">
                <div className="location-card-heading"><MapPin size={20} /><div><span>Campus directory</span><h3>Essential locations</h3></div></div>
                <ul><li><b>Academic</b><span>Classrooms and laboratories</span></li><li><b>Library</b><span>Reading and resource spaces</span></li><li><b>Facilities</b><span>Maintenance support areas</span></li></ul>
                <Link to="/student/map" className="inline-link">Open campus map <ArrowRight size={15} /></Link>
              </aside>
            </div>
          </div>
        </section>

        <section className="workflow-section redesign-section">
          <div className="redesign-container workflow-grid">
            <div className="workflow-copy"><p className="section-kicker">How it works</p><h2>A clear process from report to resolution</h2><p>GENOVA AI gives every role a defined view of the maintenance request lifecycle.</p><Link to="/login/student" className="inline-link">Submit a demonstration complaint <ArrowRight size={15} /></Link></div>
            <div className="workflow-steps">
              <article><span>01</span><div><h3>Report an issue</h3><p>Add location, category, priority and supporting photographs.</p></div></article>
              <article><span>02</span><div><h3>Get assigned</h3><p>The admin assigns the request to the appropriate maintenance team.</p></div></article>
              <article><span>03</span><div><h3>Track resolution</h3><p>Students and staff follow progress through a clear activity timeline.</p></div></article>
            </div>
          </div>
        </section>

        <section className="gallery-section redesign-section" id="gallery">
          <div className="redesign-container">
            <div className="section-heading section-heading-left"><p>Campus life</p><h2>Facilities designed for learning</h2></div>
            <div className="editorial-gallery">
              {buildingImages.map((image, index) => <figure key={image.src}><OptimizedImage {...image} width={1200} height={index ? 760 : 860} sizes="(max-width: 800px) 100vw, 50vw" /><figcaption>{image.label}</figcaption></figure>)}
              <figure className="gallery-callout"><GraduationCap size={28} /><h3>Built around students</h3><p>Keep campus spaces ready for teaching, study and everyday university life.</p><Link to="/login/student" className="inline-link">Explore student portal <ArrowRight size={15} /></Link></figure>
            </div>
          </div>
        </section>

        <section className="institution-section redesign-section">
          <div className="redesign-container institution-grid">
            <article className="institution-photo"><OptimizedImage src="/images/jigyasa-staff.jpg" alt="Jigyasa University staff group" width={1500} height={1000} sizes="(max-width:900px) 100vw, 58vw" /></article>
            <div className="institution-copy"><p className="section-kicker">University community</p><h2>People supporting every campus service</h2><p>Students, faculty and maintenance teams share a clear digital process for reporting and resolving campus operations.</p></div>
          </div>
        </section>

        <section className="public-cta"><div className="redesign-container public-cta-inner"><div><p>Access GENOVA AI</p><h2>Choose your demonstration portal</h2></div><div className="public-cta-actions"><Link to="/login/student">Student Portal</Link><Link to="/login/staff">Staff Portal</Link><Link to="/login/admin">Admin Portal</Link></div></div></section>
      </main>

      <footer className="public-footer"><div className="redesign-container public-footer-inner"><div className="public-brand footer-brand"><img className="brand-logo" src="/images/genova-ai-logo.png" alt="GENOVA AI" /><img className="jigyasa-brand-logo" src="/images/jigyasa-university-logo.png" alt="Jigyasa University" /><span className="brand-copy"><strong>GENOVA.AI</strong><small>JIGYASA UNIVERSITY</small></span></div><div className="footer-links"><Link to="/login/student">Student</Link><Link to="/login/staff">Staff</Link><Link to="/login/admin">Admin</Link></div></div></footer>
    </div>
  )
}
