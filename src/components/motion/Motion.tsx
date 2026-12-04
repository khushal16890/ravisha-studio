declare module 'react' {
  interface HTMLAttributes<T> {
    staggerClassName?: string;
  }
}

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useInView<T extends HTMLElement>(rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) {
      setInView(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.14 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`motion-reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  step?: number;
}

export function Stagger({ children, className = '', step = 75 }: StaggerProps) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        let staggerClassName = '';
        let content = child;

        if (isValidElement<{ staggerClassName?: string }>(child) && child.props.staggerClassName) {
          staggerClassName = child.props.staggerClassName;
          const { staggerClassName: _span, ...rest } = child.props;
          content = cloneElement(child as ReactElement<Record<string, unknown>>, rest);
        }

        return (
          <Reveal
            delay={Math.min(index, 6) * step}
            className={`h-full [&>*]:h-full ${staggerClassName}`}
          >
            {content}
          </Reveal>
        );
      })}
    </div>
  );
}

interface TextRevealProps {
  text: string;
  className?: string;
  accentWords?: string[];
}

export function TextReveal({ text, className = '', accentWords = [] }: TextRevealProps) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const accents = new Set(accentWords);
  const words = text.split(' ');

  return (
    <span ref={ref} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="motion-word">
          <span
            className={`motion-word-inner ${inView ? 'is-in' : ''} ${
              accents.has(word) ? 'text-[#D8C4A5]' : ''
            }`}
            style={{ '--reveal-delay': `${Math.min(index, 14) * 52}ms` } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || prefersReducedMotion()) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
