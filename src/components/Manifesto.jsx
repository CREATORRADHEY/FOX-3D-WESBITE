import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const textRef = useRef(null);

  useEffect(() => {
    // Split the text into individual characters
    const splitText = new SplitType(textRef.current, { types: 'chars,words' });

    // Set initial state
    gsap.set(splitText.chars, { opacity: 0.1 });

    // Stagger the opacity from 0.1 to 1 based on scroll progress (scrub)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".manifesto-section",
        start: 'top 40%', 
        end: 'bottom 80%', 
        scrub: 1, // smooth scrubbing
      }
    });

    tl.to(splitText.chars, {
      opacity: 1,
      stagger: 0.05,
      ease: 'none',
      color: '#ffffff'
    });

    return () => {
      tl.kill();
      splitText.revert();
    };
  }, []);

  return (
    <section className="manifesto-section" style={{ padding: '20vh 5vw', minHeight: '150vh', position: 'relative' }}>
      <div style={{ marginLeft: '40vw', display: 'flex', flexDirection: 'column', gap: '3rem', paddingTop: '30vh' }}>
          <small style={{ color: '#ff3333', textTransform: 'uppercase', letterSpacing: '4px', fontWeight: 600, fontSize: '0.9rem' }}>The Vision</small>
          <p ref={textRef} style={{ fontSize: '3vw', fontWeight: 300, lineHeight: 1.4, margin: 0, color: 'rgba(255,255,255,0.1)', maxWidth: '1000px', letterSpacing: '-0.5px' }}>
            We are Dogstudio. An independent creative agency operating at the intersection of art, design, and technology. 
            <br/><br/>
            We don't just build websites; we architect immersive environments that breathe, listen, and react. Because creating the impossible demands rigorous physics, deep emotion, and a little bit of magic.
          </p>
      </div>
    </section>
  );
}
