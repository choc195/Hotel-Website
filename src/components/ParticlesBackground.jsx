import { useEffect, useRef, useState } from 'react';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let mouseRadius = 150;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Color schemes - choose one or make it dynamic
    const colorSchemes = {
      warm: ['#F5A623', '#E8833A', '#D4A574', '#C9A96E', '#B8860B'],
      cool: ['#4A90D9', '#5B6ABF', '#7C83C9', '#A8B5E0', '#2C3E7A'],
      gold: ['#D4AF37', '#C9A96E', '#F5D76E', '#E8C84A', '#B8860B'],
      elegant: ['#E8D5B7', '#D4C5A9', '#F0E6D3', '#C9B99A', '#B8A88A']
    };

    const currentScheme = colorSchemes.gold; // Change to 'warm', 'cool', or 'elegant'

    const numParticles = Math.min(120, Math.floor(window.innerWidth / 12));
    const connectionDistance = Math.min(200, Math.max(120, window.innerWidth / 6));

    // Create particles with more variety
    for (let i = 0; i < numParticles; i++) {
      const size = Math.random() * 4 + 1.5;
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        r: size,
        baseR: size,
        color: currentScheme[Math.floor(Math.random() * currentScheme.length)],
        alpha: Math.random() * 0.5 + 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
        orbitRadius: Math.random() * 100 + 50,
        orbitSpeed: (Math.random() - 0.5) * 0.005,
        orbitX: Math.random() * canvas.width,
        orbitY: Math.random() * canvas.height,
        hasOrbit: Math.random() > 0.7,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
      });
    }

    // Create some larger "star" particles
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 6 + 3,
        baseR: 0,
        color: '#F5D76E',
        alpha: Math.random() * 0.3 + 0.1,
        pulseSpeed: Math.random() * 0.01 + 0.005,
        pulseOffset: Math.random() * Math.PI * 2,
        isStar: true,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
      });
    }

    const animate = () => {
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 1.5
      );
      gradient.addColorStop(0, 'rgba(255, 215, 0, 0.03)');
      gradient.addColorStop(0.5, 'rgba(200, 180, 140, 0.02)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw connections first (behind particles)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionDistance) {
            const alpha = 0.15 * (1 - dist / connectionDistance);
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            gradient.addColorStop(0, `rgba(212, 175, 55, ${alpha * 0.5})`);
            gradient.addColorStop(0.5, `rgba(255, 215, 0, ${alpha})`);
            gradient.addColorStop(1, `rgba(212, 175, 55, ${alpha * 0.5})`);
            
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.6 + (1 - dist / connectionDistance) * 0.8;
            ctx.stroke();

            // Glow effect for closer connections
            if (dist < connectionDistance * 0.3) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(255, 215, 0, ${alpha * 0.3})`;
              ctx.lineWidth = 3;
              ctx.shadowColor = 'rgba(212, 175, 55, 0.3)';
              ctx.shadowBlur = 10;
              ctx.stroke();
              ctx.shadowBlur = 0;
            }
          }
        }
      }

      // Mouse connections (with glow)
      if (mouseX > 0 && mouseY > 0) {
        for (const p of particles) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseRadius) {
            const alpha = 0.4 * (1 - dist / mouseRadius);
            const gradient = ctx.createLinearGradient(p.x, p.y, mouseX, mouseY);
            gradient.addColorStop(0, `rgba(255, 215, 0, ${alpha * 0.5})`);
            gradient.addColorStop(1, `rgba(255, 200, 100, ${alpha})`);
            
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8 + (1 - dist / mouseRadius) * 0.5;
            ctx.shadowColor = 'rgba(255, 215, 0, 0.2)';
            ctx.shadowBlur = 8;
            ctx.stroke();
            ctx.shadowBlur = 0;
          }
        }

        // Mouse glow effect
        const gradient = ctx.createRadialGradient(
          mouseX, mouseY, 0,
          mouseX, mouseY, mouseRadius
        );
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0.08)');
        gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.04)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Pulse effect
        const pulse = Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.3 + 0.7;
        const currentR = p.isStar ? p.r * (0.8 + 0.2 * pulse) : p.r * pulse;
        
        // Twinkle effect for stars
        const twinkle = Math.sin(time * p.twinkleSpeed + p.pulseOffset) * 0.3 + 0.7;
        const currentAlpha = p.isStar ? p.alpha * twinkle : p.alpha;

        // Orbit movement for some particles
        if (p.hasOrbit) {
          p.orbitX += p.orbitSpeed;
          p.orbitY += p.orbitSpeed * 0.7;
          const orbitOffsetX = Math.sin(p.orbitX) * 30;
          const orbitOffsetY = Math.cos(p.orbitY) * 30;
          p.x += (orbitOffsetX * 0.01);
          p.y += (orbitOffsetY * 0.01);
        }

        // Normal movement
        p.x += p.vx;
        p.y += p.vy;

        // Boundary collision with smooth bounce
        if (p.x < 0 || p.x > canvas.width) {
          p.vx *= -0.9;
          p.x = Math.max(0, Math.min(canvas.width, p.x));
        }
        if (p.y < 0 || p.y > canvas.height) {
          p.vy *= -0.9;
          p.y = Math.max(0, Math.min(canvas.height, p.y));
        }

        // Mouse interaction - attract/repel
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          p.x -= dx * force * 0.015;
          p.y -= dy * force * 0.015;
          
          // Speed up near mouse
          p.vx += dx * 0.0002;
          p.vy += dy * 0.0002;
        }

        // Draw particle glow
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, currentR * 3
        );
        gradient.addColorStop(0, `rgba(255, 215, 0, ${currentAlpha * 0.6})`);
        gradient.addColorStop(0.3, `rgba(212, 175, 55, ${currentAlpha * 0.3})`);
        gradient.addColorStop(1, `rgba(212, 175, 55, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(p.x - currentR * 3, p.y - currentR * 3, currentR * 6, currentR * 6);

        // Draw main particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentR, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentAlpha * 0.9;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.isStar ? 15 : 5;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        // Draw inner bright core
        if (p.isStar || p.r > 2.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentR * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.globalAlpha = currentAlpha * 0.5;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      animId = requestAnimationFrame(animate);
    };

    const onMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('mouseleave', onMouseLeave);

    // Handle visibility change for performance
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        opacity: 0.85,
        filter: 'blur(0.5px)',
      }}
    />
  );
}