import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // GSAP quickTo for buttery smooth 120fps tracking
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

    let isHovering = false;

    const movePointer = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", movePointer);

    // Magnetic / Expand logic for interactables
    const handleMouseEnter = () => {
      isHovering = true;
      gsap.to(cursor, { scale: 4, duration: 0.3, ease: 'back.out(2)' });
    };

    const handleMouseLeave = () => {
      isHovering = false;
      gsap.to(cursor, { scale: 1, duration: 0.3, ease: 'power3.out' });
    };

    // Attach to elements we want to magnetic snap / hover
    const attachHoverEvents = () => {
      const interactables = document.querySelectorAll('a, button, .title, h1');
      interactables.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Give the DOM a tiny bit to render
    setTimeout(attachHoverEvents, 500);

    return () => {
      window.removeEventListener("mousemove", movePointer);
      const interactables = document.querySelectorAll('a, button, .title, h1');
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor"></div>;
};

export default CustomCursor;
