import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    gsap.to(barRef.current, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2 // slight smoothing to the scroll scrub
      }
    });
  }, []);

  return (
    <>
      {/* Hide native scrollbar but allow scrolling */}
      <style>{`
        ::-webkit-scrollbar { 
          display: none; 
        }
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div 
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '4px',
          height: '100vh',
          backgroundColor: 'rgba(255,255,255,0.05)',
          zIndex: 9999
        }}
      >
        <div 
          ref={barRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#ff3333', // glowing red
            transformOrigin: 'top center',
            transform: 'scaleY(0)',
            boxShadow: '0 0 8px rgba(255,51,51,0.5)'
          }}
        />
      </div>
    </>
  );
}
