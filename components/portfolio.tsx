'use client'

import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, BarChart3, BrainCircuit,
  Check, Code2, Copy, Database, Eye, GraduationCap, Mail, MapPin, Menu, Phone, Sparkles, X, Zap,
} from 'lucide-react'

const photo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-11-10%20at%208.44.13%20AM-oMGaWYrW5fUWkLRF57K4mFUyiRi2Cv.jpeg'
const socials = {
  github: 'https://github.com/sarathi-14',
  linkedin: 'https://www.linkedin.com/in/vijayasarathi-s-p-49985332b',
}
const projects = [
  {
    title: 'Ariel Image Detection',
    category: 'Machine Learning',
    number: '01',
    description: 'End-to-end computer vision system for bird and drone classification and detection in aerial imagery using Custom CNN, Transfer Learning, YOLOv8, and Streamlit.',
    stack: ['Python', 'TensorFlow', 'YOLOv8', 'Streamlit'],
    icon: <Eye />,
    github: 'https://github.com/sarathi-14/Arieal-Image-Detection-task2.git',
  },
  {
    title: 'Zomato Sentiment analysis',
    category: 'Machine Learning',
    number: '02',
    description: 'End-to-end ML & NLP system combining restaurant metadata and 10,000 customer reviews to classify multi-class sentiment (Positive, Neutral, Negative) with a Streamlit app.',
    stack: ['Python', 'NLP', 'Scikit-learn', 'Streamlit'],
    icon: <Sparkles />,
    github: 'https://github.com/sarathi-14/zomato-labmentix-intern-task1.git',
  },
  {
    title: 'Iris flower classification',
    category: 'Machine Learning',
    number: '03',
    description: 'A classification project using the Iris dataset to predict flower species from their measurements.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    icon: <BrainCircuit />,
    github: 'https://github.com/sarathi-14/code_alpha_task1',
  },
  {
    title: 'Unemployment analysis in India',
    category: 'Data Science',
    number: '04',
    description: 'Exploring unemployment trends in India through data analysis and visualizations.',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    icon: <BarChart3 />,
    github: 'https://github.com/sarathi-14/code_alpha_task_2',
  },
  {
    title: 'Car price prediction',
    category: 'Machine Learning',
    number: '05',
    description: 'A machine learning project that estimates car prices from vehicle attributes and dataset features.',
    stack: ['Python', 'Pandas', 'Scikit-learn'],
    icon: <Zap />,
    github: 'https://github.com/sarathi-14/code_alpha_task_3',
  },
]
const skillGroups = [
  { title: 'Languages', icon: <Code2 />, items: ['Python', 'Java', 'HTML5', 'CSS3', 'JavaScript'] },
  { title: 'Development', icon: <Database />, items: ['React.js', 'MongoDB', 'Git', 'GitHub', 'VS Code'] },
  { title: 'Data & AI', icon: <BrainCircuit />, items: ['Machine Learning', 'Data Analysis', 'Jupyter Notebook'] },
]
const navItems = ['About', 'Education', 'Skills', 'Projects', 'Experience', 'Contact']

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Vijayasarathi home">
      <span className="brand-mark">v.</span>
      <span>vijayasarathi<span className="brand-dot">.</span></span>
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100
      if (isBottom) {
        setActive('contact')
        return
      }
      const sections = ['home', ...navItems.map(item => item.toLowerCase())]
      const current = sections.reduce((found, id) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top < 150 ? id : found
      }, 'home')
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav-wrap" aria-label="Main navigation">
        <BrandMark />
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {['Home', ...navItems].map(item => (
            <a
              key={item}
              className={active === item.toLowerCase() ? 'nav-active' : ''}
              onClick={() => setOpen(false)}
              href={`#${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Let&apos;s connect <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}

function Hero() {
  const [role, setRole] = useState(0)
  const roles = ['Aspiring Data Scientist', 'Machine Learning Enthusiast', 'Python Developer', 'Full Stack Developer']

  useEffect(() => {
    const timer = window.setInterval(() => setRole(value => (value + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [roles.length])

  return (
    <section className="hero" id="home">
      <div className="hero-grid page-width">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="online-dot" /> Open to internship opportunities</span>
          <p className="hello">Hello, I&apos;m</p>
          <h1>Vijayasarathi<br /><span>S. P.</span></h1>
          <p className="role-line">
            <span className="role-prefix">I&apos;m a</span> <span key={role} className="role-value">{roles[role]}</span>
          </p>
          <p className="hero-description">A Computer Science Engineering student who turns complex data into meaningful insights and builds intelligent, useful solutions.</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore my work <ArrowDownRight size={17} /></a>
            <a href="#contact" className="button button-secondary">Contact me <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-socials">
            <span>Find me on</span>
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><span className="linkedin-mark">in</span></a>
            <span className="social-rule" />
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-orbit orbit-one" />
          <div className="photo-orbit orbit-two" />
          <div className="photo-backdrop" />
          <div className="photo-frame">
            <img
              src={photo}
              alt="Vijayasarathi S. P., Computer Science Engineering student"
              fetchPriority="high"
              onError={(e) => {
                e.currentTarget.src = '/placeholder-user.jpg'
              }}
            />
          </div>
          <div className="float-card float-data">
            <span className="float-icon"><BarChart3 /></span>
            <span><b>Data minded</b><small>Insight to impact</small></span>
          </div>
          <div className="float-card float-code">
            <span className="float-icon cyan"><Code2 /></span>
            <span><b>Always building</b><small>One idea at a time</small></span>
          </div>
          <div className="hero-index">{String(role + 1).padStart(2, '0')} <span>/</span> {String(roles.length).padStart(2, '0')}</div>
          <span className="hero-spark spark-a">✳</span>
          <span className="hero-spark spark-b">✳</span>
        </div>
        <a href="#about" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="page-width">
        <SectionHeading eyebrow="A little about me" title="Curiosity is where it starts." note="I like asking better questions of data—and building things that make the answers useful." />
        <div className="about-grid">
          <div className="about-story reveal">
            <span className="large-quote">“</span>
            <p>I&apos;m a Computer Science Engineering student at <strong>PSR Engineering College</strong> with a strong interest in Data Science, Artificial Intelligence, Machine Learning, and Full Stack Development.</p>
            <p>I enjoy exploring datasets, discovering meaningful patterns, developing predictive models, and transforming technical ideas into practical applications. Through internships and hands-on projects, I&apos;m always improving my technical knowledge and problem-solving abilities.</p>
            <p>My goal is to become a skilled Data Scientist and contribute to building intelligent, data-driven solutions.</p>
            <a className="text-link" href="#contact">A little more about my journey <ArrowRight size={16} /></a>
          </div>
          <div className="about-aside reveal">
            <div className="about-note">
              <span className="note-icon"><Sparkles /></span>
              <div>
                <strong>What drives me</strong>
                <p>Turning the “what if?” into something real, useful, and thoughtful.</p>
              </div>
            </div>
            <div className="stat-grid">
              <div className="stat-card">
                <span className="stat-number">08.36</span>
                <span className="stat-caption">Current CGPA</span>
                <span className="stat-label">Engineering fundamentals</span>
              </div>
              <div className="stat-card stat-blue">
                <span className="stat-number">2028</span>
                <span className="stat-caption">Graduating</span>
                <span className="stat-label">B.E. Computer Science</span>
              </div>
            </div>
            <div className="about-location">
              <MapPin size={16} />
              <span>Based in <strong>Kovilpatti, Tamil Nadu</strong></span>
              <ArrowUpRight size={15} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="page-width">
        <SectionHeading eyebrow="The foundation" title="Education" note="Building a strong foundation in computer science and engineering." />
        <article className="education-card reveal">
          <div className="edu-icon"><GraduationCap /></div>
          <div className="edu-main">
            <span className="edu-date">2024 — 2028</span>
            <h3>B.E. Computer Science and Engineering</h3>
            <p>PSR Engineering College</p>
            <span className="edu-place"><MapPin size={14} /> Tamil Nadu, India</span>
          </div>
          <div className="cgpa-card">
            <span>Current CGPA</span>
            <strong>8.366</strong>
            <small>out of 10</small>
          </div>
          <span className="edu-decoration">EDUCATION</span>
        </article>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-width">
        <SectionHeading eyebrow="Tools of the trade" title="Skills & technologies" note="A growing toolkit for working with data and making ideas real." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <article className="skill-card reveal" key={group.title} style={{ animationDelay: `${i * 100}ms` }}>
              <div className="skill-card-top">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-index">0{i + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map(item => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="skills-foot reveal">
          <span className="skills-foot-icon"><Sparkles /></span>
          <p>Always learning, always experimenting. My favorite tool is the one that gets the job done thoughtfully.</p>
          <span className="skills-foot-note">CURRENTLY EXPLORING</span>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  const filters = ['All', 'Data Science', 'Machine Learning', 'Web Development']
  const visible = projects.filter(project => filter === 'All' || project.category === filter)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section className="section projects-section" id="projects">
      <div className="page-width">
        <SectionHeading eyebrow="Selected work" title="Projects with purpose." note="A few ways I’ve been learning by doing. More ideas are in progress." />
        <div className="project-toolbar">
          <span className="project-count">
            {String(visible.length).padStart(2, '0')} <span>{visible.length === 1 ? 'project' : 'projects'}</span>
          </span>
          <div className="filter-list" role="group" aria-label="Filter projects">
            {filters.map(item => (
              <button
                key={item}
                className={filter === item ? 'filter-active' : ''}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visible.length === 0 ? (
            <div className="no-projects reveal is-visible">
              <p>No projects in this category yet. Check out other categories or visit GitHub for works in progress!</p>
              <a href={socials.github} target="_blank" rel="noreferrer" className="button button-secondary">
                View GitHub Repositories <ArrowUpRight size={14} />
              </a>
            </div>
          ) : (
            visible.map((project, i) => (
              <article
                className="project-card reveal is-visible"
                key={project.title}
                style={{ animationDelay: `${i * 100}ms` }}
                onClick={e => {
                  if ((e.target as HTMLElement).closest('a, button')) return
                  window.open(project.github, '_blank', 'noopener,noreferrer')
                }}
              >
                <div className={`project-art art-${project.number}`}>
                  <div className="project-art-top">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <div className="project-graphic">
                    <div className="graphic-ring ring-one" />
                    <div className="graphic-ring ring-two" />
                    <span>{project.icon}</span>
                  </div>
                  <span className="project-art-caption">FIELD NOTES / {project.number}</span>
                </div>
                <div className="project-body">
                  <div className="project-title-row">
                    <h3>{project.title}</h3>
                    <a
                      className="project-open"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} repository on GitHub`}
                      title="View source code on GitHub"
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.stack.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-actions">
                    <button className="details-link" onClick={() => setSelected(project)}>
                      View details <ArrowRight size={14} />
                    </button>
                    <a
                      className="code-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View code for ${project.title} on GitHub`}
                    >
                      <Code2 size={13} /> Code <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="projects-foot">
          <span>More work is taking shape.</span>
          <a href={socials.github} target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15} /></a>
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close dialog">
              <X />
            </button>
            <span className="eyebrow"><span className="eyebrow-dot" />{selected.category} · {selected.number}</span>
            <h3 id="modal-title">{selected.title}</h3>
            <p>{selected.description}</p>
            <div className="project-tags">
              {selected.stack.map(tag => <span key={tag}>{tag}</span>)}
            </div>
            <div className="modal-actions">
              <a
                href={selected.github}
                target="_blank"
                rel="noreferrer"
                className="button button-primary modal-btn"
              >
                <Code2 size={16} /> View on GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}

function Experience() {
  const roles = [
    { company: 'Wiz Inoa', title: 'MERN Stack Development Intern', icon: <Code2 />, tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'], index: '01' },
    { company: 'CodeAlpha', title: 'Data Science Intern', icon: <BarChart3 />, tags: ['Python', 'Data preprocessing', 'Data analysis', 'Machine learning'], index: '02' },
  ]
  return (
    <section className="section experience-section" id="experience">
      <div className="page-width">
        <SectionHeading eyebrow="Learning in practice" title="Experience" note="Growing my skills through hands-on work and real-world learning." />
        <div className="experience-list">
          {roles.map((role, i) => (
            <article className="experience-item reveal" key={role.company}>
              <div className="experience-rail">
                <span className="experience-node">{role.index}</span>
                {i === 0 && <span className="rail-line" />}
              </div>
              <div className="experience-card">
                <div className="experience-icon">{role.icon}</div>
                <div className="experience-info">
                  <div className="company-row">
                    <h3>{role.company}</h3>
                    <span className="experience-type">INTERNSHIP</span>
                  </div>
                  <p>{role.title}</p>
                  <div className="experience-tags">
                    {role.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <ArrowUpRight className="experience-arrow" size={19} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Certifications() {
  return (
    <section className="section certifications-section" id="certifications">
      <div className="page-width">
        <div className="cert-card reveal">
          <div className="cert-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />Milestones</span>
            <h2>Certifications &amp; achievements</h2>
            <p>Every new skill starts somewhere. This space is ready for the next verified milestone.</p>
          </div>
          <div className="cert-empty">
            <span className="cert-empty-icon"><GraduationCap /></span>
            <strong>More to come</strong>
            <span>Verified certificates and achievements will appear here.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sarathivj14@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = 'mailto:sarathivj14@gmail.com'
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const subject = encodeURIComponent(String(data.get('subject') || 'Portfolio enquiry'))
    const message = String(data.get('message') || '')
    const body = encodeURIComponent(`Hi Vijayasarathi,\n\n${message}\n\nFrom: ${name} (${email})`)

    setSubmitted(true)
    window.location.href = `mailto:sarathivj14@gmail.com?subject=${subject}&body=${body}`
    window.setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="page-width">
        <SectionHeading eyebrow="Start a conversation" title="Let’s connect." note="I’m always interested in meeting developers, recruiters, mentors, and technology enthusiasts." />
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <p className="contact-lede">Have an opportunity, an idea, or just want to talk tech? My inbox is open.</p>
            <button className="email-copy" onClick={copyEmail} type="button">
              <span className="contact-icon"><Mail /></span>
              <span><small>DROP ME A LINE</small><strong>sarathivj14@gmail.com</strong></span>
              <span className="copy-icon">{copied ? <Check /> : <Copy />}</span>
            </button>
            <a className="email-copy" href="tel:+916369811479">
              <span className="contact-icon"><Phone /></span>
              <span><small>GIVE ME A CALL</small><strong>+91 6369811479</strong></span>
              <ArrowUpRight className="copy-icon" />
            </a>
            <div className="contact-location">
              <MapPin size={17} />
              <span>Kovilpatti, Thoothukudi,<br />Tamil Nadu, India</span>
            </div>
            <div className="contact-socials">
              <a href={socials.github} target="_blank" rel="noreferrer"><Code2 /> GitHub <ArrowUpRight /></a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span> LinkedIn <ArrowUpRight /></a>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-heading">
              <span>WRITE A NOTE</span>
              <span className="form-required">All fields required</span>
            </div>
            <label htmlFor="contact-name">
              Full name
              <input id="contact-name" name="name" placeholder="Your name" autoComplete="name" required />
            </label>
            <label htmlFor="contact-email">
              Email address
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label htmlFor="contact-subject">
              Subject
              <input id="contact-subject" name="subject" placeholder="What’s this about?" required />
            </label>
            <label htmlFor="contact-message">
              Message
              <textarea id="contact-message" name="message" placeholder="Tell me a little about it..." rows={4} required />
            </label>
            <button className="button button-primary form-submit" type="submit" disabled={submitted}>
              {submitted ? (
                <>Opening email client... <Check size={16} /></>
              ) : (
                <>Send message <ArrowUpRight size={16} /></>
              )}
            </button>
            <p className="form-note">Opens your default email client to send—no message is stored on this site.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-top">
          <div>
            <BrandMark />
            <p>Computer Science Engineering student<br />Aspiring Data Scientist · Kovilpatti, India</p>
          </div>
          <div className="footer-nav">
            <span>EXPLORE</span>
            {['About', 'Projects', 'Experience', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </div>
          <div className="footer-nav">
            <span>SAY HELLO</span>
            <a href={socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            <a href="mailto:sarathivj14@gmail.com">Email <ArrowUpRight /></a>
          </div>
          <a href="#home" className="back-top">Back to top <ArrowUpRight /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vijayasarathi S. P.</span>
          <span>Designed and developed with passion.</span>
          <span>Made with intention <span className="footer-spark">✳</span></span>
        </div>
      </div>
    </footer>
  )
}

export default function Portfolio() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 350)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => observer.observe(el))
    }

    observeAll()

    const mutationObserver = new MutationObserver(() => {
      observeAll()
    })

    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <a
        href="#home"
        className={`floating-top ${showTop ? 'is-visible' : ''}`}
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </a>
    </>
  )
}
