  import { useState } from 'react'

const projects = [
  {
    name: 'The quiet retreat',
    type: 'Residential · A considered home',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    className: 'project-card--large',
  },
  {
    name: 'Soft geometry',
    type: 'Living room · Soft minimalism',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
    className: '',
  },
  {
    name: 'A slower morning',
    type: 'Bedroom · A softer start',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
    className: '',
  },
]

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/casainterio.design/' },
  { name: 'Facebook', href: 'https://www.facebook.com/casainterio.design/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/casainterio.design/' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function SocialIcon({ name }) {
  return (
    <>
      {name === 'Instagram' && (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle className="social-dot" cx="17.5" cy="6.8" r="1" />
        </svg>
      )}
      {name === 'Facebook' && (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M14.2 20v-7.3h2.5l.4-2.9h-2.9V8c0-.8.2-1.4 1.4-1.4h1.6V4a20 20 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4V9.8H8.4v2.9H11V20" />
        </svg>
      )}
      {name === 'LinkedIn' && (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M6 9v9M6 6.1v.1M10 18v-9m0 4c0-2.3 6-3 6 0v5M4 4h16v16H4z" />
        </svg>
      )}
    </>
  )
}

function Header({ onHomeClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href="#home"
        aria-label="Casa Interio home"
        onClick={() => {
          setMenuOpen(false)
          onHomeClick()
        }}
      >
        <span className="wordmark__name">casa interio</span>
        <span className="wordmark__tagline">INTERIORS WITH INTENTION</span>
      </a>
      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => {
              setMenuOpen(false)
              if (href === '#home') onHomeClick()
            }}
          >
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s talk <ArrowIcon />
        </a>
      </nav>
    </header>
  )
}

function Hero({ openingKey, onHomeClick }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero__image"
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
        alt="Warm, natural-toned contemporary living room"
        fetchPriority="high"
      />
      <div className="hero__shade" />
      <div key={openingKey} className="opening-mark" aria-label="Casa Interio">
        <span>casa interio</span>
      </div>
      <Header onHomeClick={onHomeClick} />
      <div className="hero__content">
        <p className="eyebrow hero__eyebrow"><span /> INTERIOR DESIGN · MADE PERSONAL</p>
        <h1 className="hero__title" id="hero-title">
          <span>A feeling</span>
          <br />
          <span>called <em>home.</em></span>
        </h1>
        <p className="hero__copy">
          Thoughtful spaces, made personal. We bring warmth, character, and a little
          bit of you into every corner.
        </p>
        <a className="button button--light" href="#projects">
          Explore our work <ArrowIcon />
        </a>
      </div>
      <div className="hero__socials" aria-label="Social media">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.name}
          >
            <SocialIcon name={social.name} />
          </a>
        ))}
      </div>
      <div className="hero__bottom">
        <span>DESIGNED TO FEEL LIKE YOU</span>
        <a href="#about">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></a>
        <span>THOUGHTFUL BY DESIGN</span>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section-pad" id="about" aria-labelledby="about-title">
      <div className="about__intro">
        <p className="eyebrow"><span /> A LITTLE ABOUT US</p>
        <h2 className="section-title" id="about-title">
          Good design is how a space <em>makes you feel.</em>
        </h2>
      </div>
      <div className="about__body">
        <div className="about__image-wrap">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
            alt="Sunlit living space with natural textures and carefully chosen furniture"
            loading="lazy"
          />
          <span className="about__image-note">MADE FOR SLOWER MORNINGS</span>
        </div>
        <div className="about__story">
          <p>
            CASA INTERIORO is an interior design studio dedicated to creating
            refined, functional, and thoughtfully curated spaces. We believe great
            design lies in the perfect balance of vision, precision, and execution.
          </p>
          <p>
            With a detail-oriented approach, we work closely with our clients to
            understand their aspirations and translate them into personalised
            design solutions. From residential interiors to commercial spaces, we
            focus on delivering designs that combine aesthetic excellence,
            intelligent space planning, and quality craftsmanship. Every project
            is an opportunity to create something distinctive, purposeful, and
            timeless.
          </p>
          <a className="text-link" href="#contact">Get to know our process <ArrowIcon /></a>
          <div className="about__stats">
            <div><strong>Start to finish</strong><small>THOUGHTFUL, ALL THE WAY THROUGH</small></div>
            <div><strong>Made for you</strong><small>NEVER ONE-SIZE-FITS-ALL</small></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BrandQuote() {
  return (
    <figure className="brand-quote">
      <blockquote>
        <p>A home is not just where you live. It is how you feel, every day.</p>
      </blockquote>
      <figcaption>CASA INTERIO</figcaption>
    </figure>
  )
}

function Projects() {
  return (
    <section className="projects section-pad" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> A FEW FAVOURITES</p>
          <h2 className="section-title" id="projects-title">Spaces with a <em>story.</em></h2>
        </div>
        <p className="section-heading__copy">
          Every home is different. That&apos;s the whole point.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className={`project-card ${project.className}`} key={project.name}>
            <a className="project-card__image" href="#contact" aria-label={`Enquire about a project like ${project.name}`}>
              <img src={project.image} alt={`${project.name} interior design project`} loading="lazy" />
              <span className="project-card__number">0{index + 1}</span>
              <span className="project-card__arrow"><ArrowIcon /></span>
            </a>
            <div className="project-card__details">
              <h3>{project.name}</h3>
              <span>{project.type}</span>
            </div>
          </article>
        ))}
      </div>
      <BeforeAfter />
    </section>
  )
}

function BeforeAfter() {
  const [position, setPosition] = useState(52)

  return (
    <div className="transformation">
      <div className="transformation__intro">
        <p className="eyebrow"><span /> THE LITTLE DETAILS ADD UP</p>
        <h3>Same four walls.<br /><em>A whole new feeling.</em></h3>
        <p>Drag the line to see how thoughtful design can change a space.</p>
      </div>
      <div className="comparison">
        <img
          className="comparison__after"
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
          alt="Illustrative living room example after interior styling"
          loading="lazy"
        />
        <div className="comparison__before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85&sat=-100"
            alt="Illustrative living room example before interior styling"
            loading="lazy"
          />
        </div>
        <span className="comparison__label comparison__label--before">BEFORE</span>
        <span className="comparison__label comparison__label--after">AFTER</span>
        <div className="comparison__handle" style={{ left: `${position}%` }} aria-hidden="true">
          <span>↔</span>
        </div>
        <input
          className="comparison__range"
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare the before and after interior design"
        />
      </div>
    </div>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <p className="eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
        <h2 className="section-title" id="contact-title">Let&apos;s make room<br />for <em>something lovely.</em></h2>
        <p>Tell us a little about your space. We&apos;ll be in touch to talk through what feels right for you.</p>
        <a className="contact__email" href="#enquiry-form">Start a conversation <ArrowIcon /></a>
        <a
          className="contact__whatsapp"
          href="https://wa.me/?text=Hi%20Casa%20Interio%2C%20I%27d%20love%20to%20talk%20about%20a%20project."
          target="_blank"
          rel="noreferrer"
        >
          Or say hello on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
      <form className="enquiry-form" id="enquiry-form" onSubmit={handleSubmit}>
        <div className="enquiry-form__row">
          <label>
            Your name
            <input name="name" type="text" placeholder="How should we call you?" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
        </div>
        <label>
          What are you dreaming up?
          <select name="project" defaultValue="" required>
            <option value="" disabled>Choose a project type</option>
            <option>My home</option>
            <option>One special room</option>
            <option>A work or hospitality space</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          A little more about it <span className="optional">(optional)</span>
          <textarea name="message" rows="3" placeholder="The space, your ideas, your timeline — anything you like." />
        </label>
        <button className="button button--dark" type="submit">
          Send your enquiry <ArrowIcon />
        </button>
        {submitted && (
          <p className="form-notice" role="status">
            Thanks for sharing your project. This enquiry form is a preview and isn&apos;t connected to an inbox yet.
          </p>
        )}
      </form>
    </section>
  )
}

function Footer({ onHomeClick }) {
  const footerLinks = [
    ['Home', '#home'],
    ['About us', '#about'],
    ['Projects', '#projects'],
    ['Contact us', '#contact'],
  ]

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="footer-brand__name" href="#home" onClick={onHomeClick}>casa interio</a>
          <p>Thoughtful interiors, made personal.</p>
          <div className="social-links" aria-label="Social media">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name}>
                {social.name === 'Instagram' && <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-dot" cx="17.5" cy="6.8" r="1" /></svg>}
                {social.name === 'Facebook' && <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14.2 20v-7.3h2.5l.4-2.9h-2.9V8c0-.8.2-1.4 1.4-1.4h1.6V4a20 20 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4V9.8H8.4v2.9H11V20" /></svg>}
                {social.name === 'LinkedIn' && <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9v9M6 6.1v.1M10 18v-9m0 4c0-2.3 6-3 6 0v5M4 4h16v16H4z" /></svg>}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-contact">
          <h2>Let&apos;s talk</h2>
          <a href="#contact">Planning a home project?</a>
          <div className="footer-contact__details">
            <p><strong>Address:</strong> Ayodhya Nagar, Nagpur | Pune</p>
            <p><strong>Phone:</strong> <a href="tel:+919404479185">9404479185</a></p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:interiorkshitija24@gmail.com">interiorkshitija24@gmail.com</a>
            </p>
          </div>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <h2>Find your way</h2>
          {footerLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={href === '#home' ? onHomeClick : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CASA INTERIO. MADE WITH CARE.</span>
        <a href="#home" className="back-to-top" onClick={onHomeClick}>BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}

function App() {
  const [openingKey, setOpeningKey] = useState(0)
  const restartOpening = () => setOpeningKey((key) => key + 1)

  return (
    <>
      <main>
        <Hero openingKey={openingKey} onHomeClick={restartOpening} />
        <BrandQuote />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer onHomeClick={restartOpening} />
      <a
        className="whatsapp-float"
        href="https://wa.me/?text=Hi%20Casa%20Interio%2C%20I%27d%20love%20to%20talk%20about%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Casa Interio on WhatsApp"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.7Z" /><path d="M9 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.3 0 .6.4.7 1.1 1.3 1.8 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.2.3.4 0 .3-.2 1.1-.7 1.5-.5.4-1.2.6-2 .4-1-.2-2.2-.7-3.3-1.7-1.2-1.1-2-2.4-2.2-3.3-.2-.7 0-1.4.4-1.9.2-.1.5-.1.8-.1Z" /></svg>
      </a>
    </>
  )
}

export default App
