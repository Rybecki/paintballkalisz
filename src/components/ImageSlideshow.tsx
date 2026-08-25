import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLightbox, type GalleryImage } from './ImageLightbox';

export type SlideItem = GalleryImage;

interface ImageSlideshowProps {
  slides: SlideItem[];
  intervalMs?: number;
  className?: string;
  rounded?: string;
}

export default function ImageSlideshow({
  slides,
  intervalMs = 4500,
  className = '',
  rounded = 'rounded-lg',
}: ImageSlideshowProps) {
  const [index, setIndex] = useState(0);
  const { openAt, portal } = useLightbox(slides);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [slides.length, intervalMs]);

  if (!slides.length) return null;

  return (
    <>
      <div className={`relative overflow-hidden bg-[#1c2226] ${rounded} ${className}`}>
        <button
          type="button"
          onClick={() => openAt(index)}
          className="absolute inset-0 z-[1] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f59e0b]"
          aria-label={`Powiększ: ${slides[index].alt || 'zdjęcie'}`}
        />

        <AnimatePresence mode="sync">
          <motion.img
            key={slides[index].src}
            src={slides[index].src}
            alt={slides[index].alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.8, ease: 'easeInOut' },
              scale: { duration: 5.5, ease: 'linear' },
            }}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
            draggable={false}
          />
        </AnimatePresence>

        {slides.length > 1 && (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Slajd ${i + 1}`}
                aria-current={i === index}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-[#f59e0b]' : 'w-1.5 bg-white/45 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>
      {portal}
    </>
  );
}
