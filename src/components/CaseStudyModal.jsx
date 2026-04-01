import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CaseStudyModal({ projectId, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Stop body scrolling
    document.body.style.overflow = 'hidden';
    
    // Animate Modal In
    gsap.fromTo(overlayRef.current, 
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.2, ease: 'power4.inOut' }
    );
    
    gsap.fromTo(contentRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.6, ease: 'power3.out' }
    );

    return () => {
      document.body.style.overflow = '';
    };
  }, [projectId]);

  const handleClose = () => {
    // Animate Out
    gsap.to(contentRef.current, { y: -50, opacity: 0, duration: 0.4, ease: 'power2.in' });
    gsap.to(overlayRef.current, { 
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', 
      duration: 0.8, 
      delay: 0.2,
      ease: 'power4.inOut',
      onComplete: onClose
    });
  };

  const projectDetails = {
    'tomorrowland': { title: 'Tomorrowland', desc: 'A digital wonderland built for the greatest electronic music festival on earth. Real-time WebGL rendering brings the festival grounds to millions of virtual attendees globally.' },
    'navy-pier': { title: 'Navy Pier', desc: 'Reinventing the digital presence for Chicago\'s iconic landmark. An award-winning interactive journey matching their new physical scale.' },
    'msi-chicago': { title: 'MSI Chicago', desc: 'Interactive exhibits and storytelling platforms designed to inspire the next generation of scientists and builders.' },
    'phone': { title: 'Louise\'s Phone', desc: 'An immersive narrative experience disguised as a lost mobile device. Sift through messages and files to piece together the gripping story.' },
    'kikk': { title: 'KIKK 2018', desc: 'Visual identity and the award-winning web platform for the KIKK Galaxy art and tech festival.' },
    'kennedy': { title: 'The Kennedy Center', desc: 'A modern cultural hub reflecting a legacy of arts, transforming an aging infrastructure into a vibrant digital platform.' },
    'opera': { title: 'Royal Opera', desc: 'A stunning digital curtain call for the Royal Opera of Wallonia, focusing on premium typography and liquid navigation.' }
  };

  const data = projectDetails[projectId] || { title: 'Unknown Project', desc: 'Project data not found.' };

  return (
    <div 
      ref={overlayRef}
      style={{
        position: 'fixed',
        top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#0a0a0a', color: 'white', zIndex: 1000,
        display: 'flex', flexDirection: 'column', padding: '5vw'
      }}
    >
      <button 
        onClick={handleClose}
        style={{
          alignSelf: 'flex-end', background: 'none', border: 'none', 
          color: 'white', fontSize: '3rem', cursor: 'pointer', zIndex: 1001
        }}
        title="Close Project"
      >
        <i className="ri-close-line"></i>
      </button>

      <div ref={contentRef} style={{ marginTop: 'auto', marginBottom: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <small style={{ color: '#ff3333', textTransform: 'uppercase', letterSpacing: '4px' }}>Case Study</small>
        <h1 style={{ fontSize: '8vw', textTransform: 'uppercase', margin: 0, lineHeight: 1 }}>{data.title}</h1>
        <p style={{ fontSize: '2vw', maxWidth: '800px', color: '#aaa', lineHeight: 1.5 }}>{data.desc}</p>
        
        <div style={{ display: 'flex', gap: '4rem', marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '3rem' }}>
           <div>
             <small style={{ color: '#ffffff', display: 'block', marginBottom: '1rem', opacity: 0.5 }}>SERVICES</small>
             <span style={{ fontSize: '1.2rem'}}>Creative Strategy, Digital Product Design, WebGL</span>
           </div>
           <div>
             <small style={{ color: '#ffffff', display: 'block', marginBottom: '1rem', opacity: 0.5 }}>TIMELINE</small>
             <span style={{ fontSize: '1.2rem'}}>2020 - Ongoing</span>
           </div>
        </div>
      </div>
    </div>
  );
}
