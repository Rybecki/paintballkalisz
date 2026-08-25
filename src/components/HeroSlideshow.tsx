import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const SLIDES = [
  {
    src: '/images/hero/paintball-action.png',
    alt: 'Dynamiczna akcja paintball na polu',
    position: 'object-center',
  },
  {
    src: '/images/hero/axe-throwing.png',
    alt: 'Rzucanie toporem - siekiery w tarczy',
    position: 'object-[center_22%]',
  },
  {
    src: '/images/hero/paintball-kids.png',
    alt: 'Grupa graczy paintball w kamuflażu na poligonie',
    position: 'object-[center_28%]',
  },
  {
    src: '/images/hero/team-lineup.png',
    alt: 'Drużyna paintball przed rozgrywką w Kaliszu',
    position: 'object-center',
  },
] as const;

const INTERVAL_MS = 6000;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={SLIDES[index].src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 7, ease: 'linear' },
            }}
          >
            <img
              src={SLIDES[index].src}
              alt=""
              className={`h-full w-full object-cover ${SLIDES[index].position}`}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-[#131618]/45 via-[#131618]/50 to-[#131618]/92" />
        <div className="absolute inset-0 bg-[#131618]/20" />
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Pokaż slajd ${i + 1}: ${slide.alt}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? 'w-8 bg-[#f59e0b]'
                : 'w-1.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </>
  );
}
