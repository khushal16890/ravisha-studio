import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  groundX: number;
  groundY: number;
  radius: number;
  alpha: number;
  speed: number;
  offset: number;
}

type RevealState = 'ground' | 'gather' | 'hold' | 'fall';

export function ParticleBrandReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let state: RevealState = prefersReducedMotion ? 'hold' : 'ground';
    let stateStart = performance.now();
    let targets: Array<{ x: number; y: number }> = [];
    let particles: Particle[] = [];

    const groundWait = 800;
    const gatherTime = 1100;
    const holdTime = 5000;
    const fallTime = 2200;

    const makeTargets = () => {
      const temp = document.createElement('canvas');
      temp.width = width;
      temp.height = height;
      const tempContext = temp.getContext('2d');
      if (!tempContext) return;

      tempContext.fillStyle = '#F7F1E8';
      tempContext.textAlign = 'center';
      tempContext.textBaseline = 'middle';

      const baseSize = Math.min(width * 0.115, height * 0.19, 112);
      tempContext.font = `700 ${baseSize}px Georgia, serif`;
      tempContext.fillText('RAVISHA', width / 2, height / 2 - baseSize * 0.22);

      tempContext.font = `500 ${baseSize * 0.34}px Inter, sans-serif`;
      tempContext.fillText('STUDIOS', width / 2, height / 2 + baseSize * 0.58);

      const pixels = tempContext.getImageData(0, 0, width, height).data;
      const nextTargets: Array<{ x: number; y: number }> = [];
      const step = width < 640 ? 6 : 5;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (pixels[(y * width + x) * 4 + 3] > 100) {
            nextTargets.push({ x, y });
          }
        }
      }

      for (let i = nextTargets.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [nextTargets[i], nextTargets[j]] = [nextTargets[j], nextTargets[i]];
      }
      targets = nextTargets;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      makeTargets();

      const count = width < 640 ? 650 : 1000;
      particles = Array.from({ length: count }, (_, index) => {
        const groundX = (index / (count - 1)) * width;
        const groundY = height - 42;
        return {
          x: groundX,
          y: groundY,
          tx: groundX,
          ty: groundY,
          groundX,
          groundY,
          radius: 0.9 + Math.random() * 1.2,
          alpha: 0.58 + Math.random() * 0.42,
          speed: 0.032 + Math.random() * 0.025,
          offset: Math.random() * Math.PI * 2,
        };
      });

      if (state === 'hold') {
        particles.forEach((particle, index) => {
          const target = targets[index % targets.length];
          if (target) {
            particle.x = target.x;
            particle.y = target.y;
            particle.tx = target.x;
            particle.ty = target.y;
          }
        });
      }
    };

    const gatherParticles = () => {
      particles.forEach((particle, index) => {
        const target = targets[index % targets.length];
        if (target) {
          particle.tx = target.x;
          particle.ty = target.y;
        }
      });
    };

    const groundParticles = () => {
      particles.forEach((particle) => {
        particle.tx = particle.groundX;
        particle.ty = particle.groundY;
      });
    };

    const changeState = (nextState: RevealState, time: number) => {
      state = nextState;
      stateStart = time;
      if (nextState === 'gather') gatherParticles();
      if (nextState === 'fall') groundParticles();
    };

    const animate = (time: number) => {
      context.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        const elapsed = time - stateStart;
        if (state === 'ground' && elapsed >= groundWait) changeState('gather', time);
        if (state === 'gather' && elapsed >= gatherTime) changeState('hold', time);
        if (state === 'hold' && elapsed >= holdTime) changeState('fall', time);
        if (state === 'fall' && elapsed >= fallTime) changeState('ground', time);
      }

      particles.forEach((particle) => {
        particle.x += (particle.tx - particle.x) * particle.speed;
        particle.y += (particle.ty - particle.y) * particle.speed;

        if (state === 'hold') {
          particle.x += Math.sin(time * 0.001 + particle.offset) * 0.04;
          particle.y += Math.cos(time * 0.001 + particle.offset) * 0.04;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = '#D8C4A5';
        context.globalAlpha = particle.alpha;
        context.shadowBlur = state === 'hold' ? 8 : 3;
        context.shadowColor = '#D8C4A5';
        context.fill();
      });

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(animate);
    };

    resize();
    stateStart = performance.now();
    frame = window.requestAnimationFrame(animate);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="relative h-[480px] sm:h-[520px] lg:h-[560px] w-full overflow-hidden border-b border-[#D8C4A5]/15 bg-[#21140F]"
      aria-label="Ravisha Studios particle brand reveal"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(216,196,165,0.09), transparent 32%), linear-gradient(135deg, rgba(247,241,232,0.025), transparent 55%)',
        }}
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
        <a
          href="#main-content"
          className="inline-flex items-center rounded-full border border-[#D8C4A5]/45 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F1E8] transition-colors hover:border-[#D8C4A5] hover:text-[#D8C4A5]"
        >
          Let&apos;s create together
        </a>
      </div>
    </div>
  );
}
