import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, Menu, X, Monitor, Camera, Network, ShoppingCart,
  Fingerprint, Megaphone, Code2, CheckCircle2, ShieldCheck,
  Headphones, ChevronRight, Mail, MapPin, Phone, MessageCircle,
  Laptop, Layers3, Zap
} from 'lucide-react'
import { siteConfig } from './siteConfig'

const services = [
  {
    icon: Monitor,
    number: '01',
    title: 'ICT Solutions',
    description: 'Reliable business technology, including laptops, desktops, printers, scanners and essential IT accessories.',
    tags: ['Computing', 'Workstations', 'IT equipment'],
  },
  {
    icon: Camera,
    number: '02',
    title: 'CCTV & Surveillance',
    description: 'Surveillance solutions designed to help monitor, protect and manage your premises with confidence.',
    tags: ['IP cameras', 'NVR systems', 'Monitoring'],
  },
  {
    icon: Network,
    number: '03',
    title: 'Networking Solutions',
    description: 'Connected infrastructure for dependable communication, network access and business operations.',
    tags: ['Network setup', 'Infrastructure', 'Connectivity'],
  },
  {
    icon: ShoppingCart,
    number: '04',
    title: 'POS Systems',
    description: 'Point-of-sale technology to support smoother transactions and day-to-day retail operations.',
    tags: ['Retail systems', 'POS hardware', 'Integration'],
  },
  {
    icon: Fingerprint,
    number: '05',
    title: 'Attendance & Access Control',
    description: 'Biometric and RFID-based attendance and access control solutions for organized, controlled workplaces.',
    tags: ['Biometric', 'RFID', 'Access control'],
  },
  {
    icon: Megaphone,
    number: '06',
    title: 'Digital Marketing',
    description: 'Digital growth services that help businesses build visibility, connect with audiences and strengthen their online presence.',
    tags: ['SEO', 'Social media', 'Digital campaigns'],
  },
  {
    icon: Code2,
    number: '07',
    title: 'Software Development',
    description: 'Websites, web applications and mobile solutions shaped around your business processes and goals.',
    tags: ['Web development', 'Mobile apps', 'Business software'],
  },
]

const capabilities = [
  { icon: ShieldCheck, title: 'Practical solutions', text: 'Technology recommendations aligned with your business requirements.' },
  { icon: Layers3, title: 'Connected expertise', text: 'Hardware, infrastructure, software and digital services under one roof.' },
  { icon: Headphones, title: 'People-first support', text: 'Clear communication from understanding your needs to planning a solution.' },
]

const portfolioItems = [
  { category: 'Infrastructure', title: 'Business IT infrastructure', text: 'Planning and deployment support for workplace technology and connected systems.', icon: Network },
  { category: 'Security', title: 'Surveillance solutions', text: 'Camera and monitoring solutions designed around site coverage and operational needs.', icon: Camera },
  { category: 'Software', title: 'Web & mobile applications', text: 'Digital products and business applications built to support everyday workflows.', icon: Code2 },
]

function Logo() {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <a className="brand" href="#home" aria-label={`${siteConfig.companyName} home`}>
      {!imageFailed && (
        <img
          className="brand-logo"
          src={siteConfig.logoPath}
          alt={`${siteConfig.companyName} logo`}
          onError={() => setImageFailed(true)}
        />
      )}
      {imageFailed && <>
        <span className="brand-mark">V<span>T</span></span>
        <span className="brand-name">{siteConfig.companyName}<small>TECHNOLOGY SOLUTIONS</small></span>
      </>}
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 20)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])
  const links = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Portfolio', '#portfolio'], ['Contact', '#contact']]
  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowRight size={15} /></a>
        </nav>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Hero() {
  const visualRef = useRef(null)

  const moveVisual = (event) => {
    if (!visualRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = visualRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    visualRef.current.style.setProperty('--move-x', `${x * 14}px`)
    visualRef.current.style.setProperty('--move-y', `${y * 14}px`)
  }

  const resetVisual = () => {
    visualRef.current?.style.setProperty('--move-x', '0px')
    visualRef.current?.style.setProperty('--move-y', '0px')
  }

  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="eyebrow light"><span className="eyebrow-dot"></span> Technology for business growth</span>
          <h1>Smart technology.<br /><span>Stronger possibilities.</span></h1>
          <p className="hero-lead">From IT infrastructure and security to software and digital growth, Virtue Tech helps bring the right technology together for your business.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Explore our services <ArrowRight size={17} /></a>
            <a className="button button-outline" href="#contact">Talk to our team</a>
          </div>
          <div className="hero-note"><span className="note-line"></span> One partner for connected technology solutions</div>
        </div>
        <div className="hero-visual" ref={visualRef} onMouseMove={moveVisual} onMouseLeave={resetVisual} aria-label="Illustration of connected technology services">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="visual-core"><span className="core-v">V</span><span>VIRTUE TECH</span><small>CONNECTED SOLUTIONS</small></div>
          <div className="floating-card card-top"><Monitor size={19} /><span>ICT solutions</span></div>
          <div className="floating-card card-right"><ShieldCheck size={19} /><span>Smart security</span></div>
          <div className="floating-card card-bottom"><Code2 size={19} /><span>Digital products</span></div>
          <div className="floating-card card-left"><Network size={19} /><span>Connectivity</span></div>
          <span className="visual-spark spark-one">✳</span><span className="visual-spark spark-two">✦</span>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>ICT & INFRASTRUCTURE</span><i></i><span>SECURITY</span><i></i><span>SOFTWARE</span><i></i><span>DIGITAL GROWTH</span>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-panel">
            <div className="panel-top"><span className="panel-dot"></span><span className="panel-dot"></span><span className="panel-dot"></span><b>virtue.tech / solutions</b></div>
            <div className="panel-content">
              <span className="panel-kicker">TECHNOLOGY, CONNECTED</span>
              <div className="panel-big">Build<br />what’s next<span>.</span></div>
              <div className="panel-bars"><i></i><i></i><i></i><i></i><i></i></div>
              <div className="panel-caption"><Zap size={15} /> Technology with purpose</div>
            </div>
          </div>
          <div className="about-stamp"><span>V</span><small>VIRTUE<br />TECH</small></div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="About Virtue Tech" title="Technology should move your business forward." description="We bring together essential IT solutions and digital capabilities to help businesses work smarter, operate confidently and grow." />
          <p className="body-copy">Virtue Tech is a technology solutions company focused on making business technology more accessible and effective. Our services span ICT equipment, surveillance, networking, POS, attendance and access control, digital marketing, and custom software development.</p>
          <p className="body-copy">We believe the right solution starts with understanding the challenge. Our approach is practical, collaborative and focused on your operational needs.</p>
          <a className="text-link" href="#contact">Get to know us <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading eyebrow="What we do" title="Solutions for the way you work." description="Explore our range of technology services, designed to support your business from everyday operations to digital transformation." centered />
        <div className="services-grid">
          {services.map(({ icon: Icon, number, title, description, tags }) => (
            <article className="service-card" key={title}>
              <div className="service-card-top"><span className="service-icon"><Icon size={22} /></span><span className="service-number">{number}</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" className="card-link" aria-label={`Ask about ${title}`}><ArrowRight size={18} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="why-section">
      <div className="container why-grid">
        <div>
          <span className="eyebrow light">Why Virtue Tech</span>
          <h2>One connected approach.<br /><span>Many ways forward.</span></h2>
          <p>Business challenges rarely fit into one category. We look at the bigger picture and help you explore technology that works together.</p>
          <a className="button button-light" href="#contact">Discuss your requirements <ArrowRight size={17} /></a>
        </div>
        <div className="capability-list">
          {capabilities.map(({ icon: Icon, title, text }, index) => (
            <div className="capability" key={title}>
              <div className="capability-icon"><Icon size={21} /></div>
              <div><span className="capability-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>
              <ChevronRight className="capability-arrow" size={19} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Portfolio() {
  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <div className="portfolio-heading">
          <SectionHeading eyebrow="Our capabilities" title="Technology built around real needs." description="A snapshot of the areas where we can help plan, deliver and support technology solutions." />
          <a className="text-link desktop-link" href="#contact">Start a project <ArrowRight size={16} /></a>
        </div>
        <div className="portfolio-grid">
          {portfolioItems.map(({ category, title, text, icon: Icon }, index) => (
            <article className={`portfolio-card portfolio-card-${index + 1}`} key={title}>
              <div className="portfolio-art">
                <div className="art-grid"></div><div className="art-icon"><Icon size={39} strokeWidth={1.4} /></div>
                <span className="art-index">0{index + 1}</span>
              </div>
              <div className="portfolio-info"><span className="eyebrow">{category}</span><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <p className="portfolio-note"><CheckCircle2 size={16} /> Portfolio examples can be replaced with your verified projects, client-approved photos and case studies.</p>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: 'General enquiry', message: '' })
  const emailBody = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.service}\n\n${form.message}`)
  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Website enquiry - Virtue Tech')}&body=${emailBody}`
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello Virtue Tech, I would like to discuss a business enquiry.')}`
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-copy">
            <span className="eyebrow light">Let’s connect</span>
            <h2>Have a project<br />in mind<span>?</span></h2>
            <p>Tell us what you’re looking to achieve. We’ll help you explore the right technology solution for your business.</p>
            <div className="contact-details">
              <a href={`mailto:${siteConfig.email}`}><Mail size={18} /><span><small>Email us</small>{siteConfig.email}</span></a>
              <div><MapPin size={18} /><span><small>Location</small>{siteConfig.location}</span></div>
              <div><Phone size={18} /><span><small>Phone</small>{siteConfig.phoneDisplay}</span></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => { event.preventDefault(); window.location.href = emailHref }}>
            <div className="form-heading"><h3>Send an enquiry</h3><p>Complete the details below and your email app will open with your message.</p></div>
            <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required /></label>
            <label>Email address<input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required /></label>
            <label>What do you need?
              <select name="service" value={form.service} onChange={handleChange}>
                <option>General enquiry</option>
                {services.map(service => <option key={service.title}>{service.title}</option>)}
              </select>
            </label>
            <label>Message<textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us a little about your requirements..." rows="4" required /></label>
            <button className="button button-primary submit-button" type="submit">Prepare email <ArrowRight size={17} /></button>
            <a className="whatsapp-link" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Contact us on WhatsApp</a>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div><Logo /><p className="footer-tagline">Technology that moves your business forward.</p></div>
        <div className="footer-links"><span>Explore</span><a href="#about">About</a><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#contact">Contact</a></div>
        <div className="footer-links"><span>Our services</span><a href="#services">ICT & Infrastructure</a><a href="#services">Security & Surveillance</a><a href="#services">Software Development</a><a href="#services">Digital Marketing</a></div>
        <a className="back-top" href="#home">Back to top ↑</a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</span><span>Built to move business forward.</span></div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`)
    }

    const revealElements = document.querySelectorAll('.section-heading, .about-visual, .about-copy, .service-card, .capability, .portfolio-card, .contact-shell')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    revealElements.forEach((element) => {
      element.classList.add('reveal')
      observer.observe(element)
    })

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateScrollProgress)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main><Hero /><About /><Services /><WhyUs /><Portfolio /><Contact /></main>
      <Footer />
    </>
  )
}
