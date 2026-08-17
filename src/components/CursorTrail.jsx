import { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const cursorRef = useRef(null);

  useEffect(() => {
    let rafId;
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${trailX}px`;
        cursorRef.current.style.top = `${trailY}px`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={cursorRef} className="cursor-trail w-6 h-6" />;
}
