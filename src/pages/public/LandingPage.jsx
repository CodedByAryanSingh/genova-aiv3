import { ArrowRight, Building2, MapPin, ShieldCheck, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import OptimizedImage from '../../components/common/OptimizedImage'

const campusImages = [
  {
    src: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=86',
    srcSet: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=600&q=82 600w, https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=900&q=86 900w, https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=86 1200w',
    alt: 'Modern university academic building',
  },
  {
    src: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=86',
    srcSet: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=82 600w, https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=86 900w, https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=86 1200w',
    alt: 'University campus facilities',
  },
]

const galleryImages = [
  ['photo-1562774053-701939374585', 'University campus exterior'],
  ['photo-1498243691581-b145c3f54a5a', 'Contemporary university building'],
  ['photo-1562774053-701939374585', 'Campus study environment'],
  ['photo-1498243691581-b145c3f54a5a', 'Campus learning facilities'],
]

export default function LandingPage() {
  const { theme } = useApp()
  const hero = theme.heroImage || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=88'
  const heroSrcSet = theme.heroImage ? undefined : 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=84 900w, https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=86 1400w, https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=88 2000w'

  return (
    <div className="public-page">
      <header className="public-nav">
        <Link to="/" className="public-brand" aria-label="GENOVA AI home"><div className="brand-mark">G</div><div><strong>GENOVA</strong><span>AI CAMPUS</span></div></Link>
        <nav aria-label="Landing page navigation"><a href="#campus">Campus</a><a href="#services">Services</a><a href="#gallery">Gallery</a></nav>
        <div className="public-login-links"><Link to="/login/student">Student</Link><Link to="/login/staff">Staff</Link><Link className="primary" to="/login/admin">Admin</Link></div>
      </header>

      <main>
        <section className="hero-section" style={{ '--hero-position': theme.position, '--hero-fit': theme.fit }}>
          <OptimizedImage src={hero} srcSet={heroSrcSet} alt="University campus" className="hero-media" width={2000} height={1200} eager sizes="100vw" />
          <div className="hero-overlay" style={{ opacity: theme.overlay / 100 }} />
          <div className="hero-content">
            <div className="eyebrow"><span /> Intelligent Campus Operations</div>
            <h1>{theme.heading}</h1>
            <p>{theme.subtitle}</p>
            <div className="hero-actions"><Link className="hero-primary" to="/login/student">Report a complaint <ArrowRight size={18} /></Link><a className="hero-secondary" href="#campus">Explore campus</a></div>
          </div>
          <div className="hero-panel" aria-label="Campus operations availability"><span>Campus operations</span><strong>98.4%</strong><small>Service availability</small><div className="signal-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div></div>
        </section>

        <section className="info-strip" id="services">
          <div><ShieldCheck /><span><b>Transparent workflow</b><small>Track every update</small></span></div>
          <div><Wrench /><span><b>Fast maintenance</b><small>Smart task assignment</small></span></div>
          <div><Building2 /><span><b>Campus-wide coverage</b><small>Multiple departments</small></span></div>
        </section>

        <section className="campus-section" id="campus">
          <div className="section-heading"><span>Campus information</span><h2>One connected campus experience</h2><p>A simple, organized way to report issues and keep facilities ready for learning.</p></div>
          <div className="campus-grid">
            <article className="feature-card image-card"><OptimizedImage {...campusImages[0]} width={1200} height={760} sizes="(max-width: 900px) 100vw, 33vw" /><div><span>01</span><h3>Main Academic Building</h3><p>Lecture halls, faculty offices and administrative services.</p></div></article>
            <article className="feature-card location-card"><MapPin /><h3>Campus locations</h3><p>7 buildings · 42 floors · 210 rooms</p><div className="mini-map" aria-label="Stylized campus location preview"><span className="map-pin one" /><span className="map-pin two" /><span className="map-road" /><span className="map-road second" /></div></article>
            <article className="feature-card image-card"><OptimizedImage {...campusImages[1]} width={1200} height={760} sizes="(max-width: 900px) 100vw, 33vw" /><div><span>02</span><h3>Campus facilities</h3><p>Labs, library, dining, sports and student spaces.</p></div></article>
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="section-heading"><span>Campus life</span><h2>Built for a better university experience</h2></div>
          <div className="gallery-grid">
            {galleryImages.map(([photo, alt], index) => <OptimizedImage key={`${photo}-${index}`} src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${index % 2 ? 800 : 1000}&q=86`} srcSet={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=500&q=82 500w, https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=86 800w, https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=86 1200w`} alt={alt} width={1200} height={800} sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 25vw" />)}
          </div>
        </section>
      </main>

      <footer className="public-footer"><div className="public-brand"><div className="brand-mark">G</div><div><strong>GENOVA</strong><span>AI CAMPUS</span></div></div><p>Intelligent Campus Operations and Maintenance Management System</p><div><Link to="/login/student">Student login</Link><Link to="/login/staff">Staff login</Link><Link to="/login/admin">Admin login</Link></div></footer>
    </div>
  )
}
