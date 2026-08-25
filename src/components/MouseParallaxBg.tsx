import { useEffect, useRef, useState } from 'react';

interface MouseParallaxBgProps {
  src: string;
  alt?: string;
  strength?: number;
  scale?: number;
  className?: string;
}

export default function MouseParallaxBg({
  src,
  alt = '',
  strength = 28,
  scale = 1.12,
  className = '',
}: MouseParallaxBgProps) {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.current = {
        x: -nx * strength * 2,
        y: -ny * strength * 2,
      };
    };

    const onLeave = () => {
      target.current = { x: 0, y: 0 };
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      const img = el.querySelector<HTMLElement>('[data-parallax-img]');
      if (img) {
        img.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) scale(${scale})`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, [enabled, strength, scale]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <img
        data-parallax-img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: `scale(${scale})` }}
        draggable={false}
      />
      <div className="absolute inset-0 bg-black/25" />
    </div>
  );
}
