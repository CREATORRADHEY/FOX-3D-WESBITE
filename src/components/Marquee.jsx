import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Marquee() {
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const sliderRef = useRef(null);
  const xPercent = useRef(0);
  const direction = useRef(-1);
  const requestRef = useRef();

  useEffect(() => {
    let anim;
    
    // We create a ScrollTrigger that modifies our global playback speed and skews the slider
    ScrollTrigger.create({
      trigger: sliderRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        // change direction based on scrolling up or down
        direction.current = self.direction === 1 ? -1 : 1;
        
        // velocity to skew
        const skew = self.getVelocity() / 150;
        gsap.to(sliderRef.current, {
          skewX: skew,
          ease: 'power3',
          duration: 0.8,
          overwrite: true
        });
        
        // speed up animation base on velocity
        xPercent.current -= self.getVelocity() / 3000;
      }
    });

    const animate = () => {
        if (xPercent.current <= -100) {
          xPercent.current = 0;
        }
        if (xPercent.current > 0) {
          xPercent.current = -100;
        }
        gsap.set(textRef1.current, { xPercent: xPercent.current });
        gsap.set(textRef2.current, { xPercent: xPercent.current });
        
        // baseline speed
        xPercent.current += 0.05 * direction.current;
        requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="marquee-container" style={{ overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', position: 'relative', width: '100vw', margin: '15vh 0', padding: '2rem 0', transform: 'rotate(-2deg)' }}>
      <div ref={sliderRef} style={{ display: 'flex', position: 'relative', width: 'fit-content' }}>
        <h1 ref={textRef1} style={{ margin: 0, paddingRight: '50px', fontSize: '10vw', textTransform: 'uppercase', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.3)' }}>
          CREATIVE · DESIGN · TECHNOLOGY · AWWWARDS · 
        </h1>
        <h1 ref={textRef2} style={{ margin: 0, paddingRight: '50px', fontSize: '10vw', textTransform: 'uppercase', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.3)', position: 'absolute', left: '100%', top: 0 }}>
          CREATIVE · DESIGN · TECHNOLOGY · AWWWARDS · 
        </h1>
      </div>
    </div>
  );
}
