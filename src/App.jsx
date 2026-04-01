import './App.css'
import Dog from './components/Dog'
import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import { CinematicLoader, CanvasLoader } from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Swarm from './components/Swarm'
import LiquidBackground from './components/LiquidBackground'
import Magnetic from './components/Magnetic'
import Marquee from './components/Marquee'
import Manifesto from './components/Manifesto'
import ProgressBar from './components/ProgressBar'
import CaseStudyModal from './components/CaseStudyModal'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loaded, setLoaded] = useState(false)
  const [activeImageId, setActiveImageId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const emailRef = useRef(null)
  const s3HeadRef = useRef(null)
  const s3SubRef = useRef(null)
  const s3EmailRef = useRef(null)
  const s3SocialsRef = useRef(null)
  const s3FooterRef = useRef(null)
  const heroHeadRef = useRef(null)

  // ── Lenis smooth scroll + GSAP ScrollTrigger sync ──────────────────
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })

    // Connect Lenis to GSAP ticker so ScrollTrigger stays in sync
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
    }
  }, [])

  // ── Section 3 scroll animations (runs after load) ──────────────────
  useEffect(() => {
    if (!loaded) return

    const ctx = gsap.context(() => {
      // ── Splitting text animations ──
      const heroSplit = new SplitType(heroHeadRef.current, { types: 'chars' })
      gsap.from(heroSplit.chars, {
        y: 60,
        opacity: 0,
        stagger: 0.05,
        duration: 1.2,
        ease: 'power4.out',
      })

      const projectTitles = document.querySelectorAll('.title h1')
      projectTitles.forEach(title => {
        const splitTitle = new SplitType(title, { types: 'chars' })
        gsap.from(splitTitle.chars, {
          scrollTrigger: {
            trigger: title,
            start: 'top 90%',
          },
          y: 40,
          opacity: 0,
          stagger: 0.02,
          duration: 0.8,
          ease: 'power3.out'
        })
      })

      gsap.fromTo(
        s3HeadRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: '#section-3', start: 'top 80%' }
        }
      )
      gsap.fromTo(
        s3SubRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: '#section-3', start: 'top 75%' }
        }
      )
      gsap.fromTo(
        s3EmailRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, delay: 0.4, ease: 'power3.out',
          scrollTrigger: { trigger: '#section-3', start: 'top 70%' }
        }
      )
      gsap.fromTo(
        s3SocialsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '#section-3', start: 'top 65%' }
        }
      )
      gsap.fromTo(
        s3FooterRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 1, delay: 0.8,
          scrollTrigger: { trigger: '#section-3', start: 'top 60%' }
        }
      )
    })

    return () => ctx.revert()
  }, [loaded])

  return (
    <>
      <CustomCursor />
      <ProgressBar />
      {selectedProject && <CaseStudyModal projectId={selectedProject} onClose={() => setSelectedProject(null)} />}
      {/* Cinematic Loader UI (outside Canvas) */}
      <CinematicLoader onComplete={() => setLoaded(true)} />

      <main>
        <div className="images">
          <div id='tomorrowland'></div>
          <div id='navy-pier'></div>
          <div id='msi-chicago'></div>
          <div id='phone'></div>
          <div id='kikk'></div>
          <div id='kennedy'></div>
          <div id='opera'></div>
        </div>

        <Canvas
          id='canvas-elem'
          style={{
            height: "100vh",
            width: "100vw",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1,
          }}>
          <Suspense fallback={<CanvasLoader />}>
            <LiquidBackground activeImageId={activeImageId} />
            <Swarm />
            <Dog />
          </Suspense>
        </Canvas>

        {/* ── SECTION 1 — Hero ─────────────────────────────────────── */}
        <section id='section-1'>
          <nav>
            <Magnetic>
              <div className="nav-elem">
                <i className="ri-arrow-right-s-line"></i> Our Show reel
              </div>
            </Magnetic>
            <Magnetic>
              <div className="nav-elem">
                <i className="ri-menu-3-line"></i>
              </div>
            </Magnetic>
          </nav>
          <div className="middle">
            <div className="left">
              <h1 ref={heroHeadRef}>WE <br /> Make <br /> Good <br />Shit</h1>
            </div>
            <div className="right"></div>
          </div>
          <div className="bottom">
            <div className="left"></div>
            <div className="right">
              <p>
                Dogstudio is a multidisciplinary <br />
                creative studio at the intersection <br />
                of art, design and technology.
              </p>
            </div>
          </div>

          <div className="first-line"></div>
          <div className="second-line"></div>

        </section>

        {/* ── SECTION Manifesto ─────────────────────────────────────── */}
        <Manifesto />

        {/* ── SECTION 2 — Portfolio ─────────────────────────────────── */}
        <section id='section-2'>
          <div className="titles">
            <div img-title="tomorrowland" className="title" onClick={() => setSelectedProject('tomorrowland')} onMouseEnter={() => setActiveImageId('tomorrowland')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>Tomorrowland</h1>
            </div>
            <div img-title="navy-pier" className="title" onClick={() => setSelectedProject('navy-pier')} onMouseEnter={() => setActiveImageId('navy-pier')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1> Navy Pier</h1>
            </div>
            <div img-title="msi-chicago" className="title" onClick={() => setSelectedProject('msi-chicago')} onMouseEnter={() => setActiveImageId('msi-chicago')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>  MSI Chicago</h1>
            </div>
            <div img-title="phone" className="title" onClick={() => setSelectedProject('phone')} onMouseEnter={() => setActiveImageId('phone')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>This Was Louise's Phone</h1>
            </div>
            <div img-title="kikk" className="title" onClick={() => setSelectedProject('kikk')} onMouseEnter={() => setActiveImageId('kikk')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>KIKK Festival 2018</h1>
            </div>
            <div img-title="kennedy" className="title" onClick={() => setSelectedProject('kennedy')} onMouseEnter={() => setActiveImageId('kennedy')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>The Kennedy Center</h1>
            </div>
            <div img-title="opera" className="title" onClick={() => setSelectedProject('opera')} onMouseEnter={() => setActiveImageId('opera')} onMouseLeave={() => setActiveImageId(null)}>
              <small>2020 - ONGOING</small>
              <h1>Royal Opera Of Wallonia</h1>
            </div>
          </div>
        </section>

        {/* ── SECTION Marquee Divider ───────────────────────────────── */}
        <section id="marquee">
          <Marquee />
        </section>

        {/* ── SECTION 3 — Contact ───────────────────────────────────── */}
        <section id='section-3'>
          {/* Decorative lines */}
          <div className="s3-line-top"></div>

          <div className="s3-inner">
            {/* Eyebrow label */}
            <div className="s3-eyebrow">
              <span className="s3-dot"></span>
              <span>Get In Touch</span>
            </div>

            {/* Big heading */}
            <h1 ref={s3HeadRef} className="s3-heading">
              Let's Make<br />
              <span className="s3-heading-accent">Good Shit</span><br />
              Together.
            </h1>

            {/* Sub text */}
            <p ref={s3SubRef} className="s3-sub">
              We're a multidisciplinary creative studio always looking<br />
              for the next challenge. Tell us about your project.
            </p>

            {/* Email CTA */}
            <div ref={s3EmailRef} className="s3-email-wrap">
              <Magnetic>
                <a
                  ref={emailRef}
                  href="mailto:hello@dogstudio.co"
                  className="s3-email"
                  id="contact-email"
                >
                  <span className="s3-email-label">Say Hello</span>
                  <span className="s3-email-text">hello@dogstudio.co</span>
                  <span className="s3-email-arrow">
                    <i className="ri-arrow-right-up-line"></i>
                  </span>
                </a>
              </Magnetic>
            </div>

            {/* Divider */}
            <div className="s3-divider"></div>

            {/* Socials + Location */}
            <div ref={s3SocialsRef} className="s3-bottom-row">
              <div className="s3-socials">
                <span className="s3-socials-label">Follow Us</span>
                <div className="s3-socials-links">
                  <Magnetic><a href="#" id="social-instagram" className="s3-social-link">Instagram</a></Magnetic>
                  <Magnetic><a href="#" id="social-twitter" className="s3-social-link">Twitter / X</a></Magnetic>
                  <Magnetic><a href="#" id="social-linkedin" className="s3-social-link">LinkedIn</a></Magnetic>
                  <Magnetic><a href="#" id="social-dribbble" className="s3-social-link">Dribbble</a></Magnetic>
                </div>
              </div>

              <div className="s3-location">
                <span className="s3-socials-label">Where We Are</span>
                <p>Brussels, Belgium 🇧🇪<br />+ Global</p>
              </div>

              <div className="s3-awards">
                <span className="s3-socials-label">Recognition</span>
                <p>Awwwards SOTD<br />FWA of the Day<br />CSS Design Awards</p>
              </div>
            </div>
          </div>

          {/* Footer bar */}
          <div ref={s3FooterRef} className="s3-footer">
            <span>© 2025 Dogstudio. All rights reserved.</span>
            <span className="s3-footer-paw">🐾 Made with love & code</span>
            <Magnetic>
              <a href="#section-1" id="back-to-top" className="s3-back-top">
                Back to top <i className="ri-arrow-up-line"></i>
              </a>
            </Magnetic>
          </div>
        </section>

      </main>
    </>
  )
}

export default App
