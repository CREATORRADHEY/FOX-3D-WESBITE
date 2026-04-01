import { useProgress, Html } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// This component sits inside the Canvas (R3F context) as Suspense fallback
export function CanvasLoader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{ color: 'white', fontSize: '1rem', fontFamily: 'monospace' }}>
        {Math.round(progress)}%
      </div>
    </Html>
  )
}

// This is the fullscreen cinematic overlay rendered outside the canvas
export function CinematicLoader({ onComplete }) {
  const overlayRef = useRef(null)
  const progressBarRef = useRef(null)
  const percentRef = useRef(null)
  const taglineRef = useRef(null)
  const paw1 = useRef(null)
  const paw2 = useRef(null)
  const paw3 = useRef(null)
  const paw4 = useRef(null)
  const { progress, active } = useProgress()

  // Animate the progress bar / number
  useEffect(() => {
    if (percentRef.current) {
      gsap.to(percentRef.current, {
        innerText: Math.round(progress),
        duration: 0.3,
        snap: { innerText: 1 },
        ease: 'power1.out',
      })
    }
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        width: `${progress}%`,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }, [progress])

  // When loading is done, wipe the overlay away
  useEffect(() => {
    if (!active && progress === 100) {
      const tl = gsap.timeline({
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.display = 'none'
          if (onComplete) onComplete()
        },
      })
      tl.to(taglineRef.current, { opacity: 0, y: -20, duration: 0.4 })
        .to(percentRef.current?.parentElement, { opacity: 0, duration: 0.3 }, '-=0.2')
        .to(progressBarRef.current?.parentElement, { opacity: 0, duration: 0.3 }, '<')
        .to([paw1.current, paw2.current, paw3.current, paw4.current], {
          opacity: 0,
          stagger: 0.1,
          duration: 0.2,
        }, '-=0.2')
        .to(overlayRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.0,
          ease: 'power4.inOut',
        })
    }
  }, [active, progress, onComplete])

  // Paw print entry animation on mount
  useEffect(() => {
    gsap.fromTo(
      [paw1.current, paw2.current, paw3.current, paw4.current],
      { opacity: 0, scale: 0, rotate: -20 },
      { opacity: 1, scale: 1, rotate: 0, stagger: 0.18, duration: 0.5, ease: 'back.out(1.7)', delay: 0.3 }
    )
    gsap.fromTo(taglineRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' })
  }, [])

  return (
    <div ref={overlayRef} className="loader-overlay">
      <div className="loader-paws">
        <span ref={paw1} className="loader-paw">🐾</span>
        <span ref={paw2} className="loader-paw">🐾</span>
        <span ref={paw3} className="loader-paw">🐾</span>
        <span ref={paw4} className="loader-paw">🐾</span>
      </div>

      <div className="loader-center">
        <p ref={taglineRef} className="loader-tagline">Art. Design. Technology.</p>
        <div className="loader-percent-wrap">
          <span ref={percentRef} className="loader-percent">0</span>
          <span className="loader-percent-sym">%</span>
        </div>
        <div className="loader-bar-wrap">
          <div ref={progressBarRef} className="loader-bar"></div>
        </div>
      </div>

      <div className="loader-footer">
        <span>DOGSTUDIO®</span>
        <span>Loading Experience</span>
      </div>
    </div>
  )
}
