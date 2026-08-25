import { useCallback, useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export type GalleryImage = {
  src: string;
  alt: string;
};

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  const titleId = useId();
  const current = images[index];
  const hasMany = images.length > 1;

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + images.length) % images.length);
  }, [index, images.length, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % images.length);
  }, [index, images.length, onIndexChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, goPrev, goNext]);

  if (!current) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6"
      onClick={onClose}
    >
      <p id={titleId} className="sr-only">
        {current.alt || 'Podgląd zdjęcia'}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Zamknij"
        className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {hasMany && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Poprzednie zdjęcie"
            className="absolute left-2 sm:left-4 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Następne zdjęcie"
            className="absolute right-2 sm:right-4 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <img
        src={current.src}
        alt={current.alt}
        className="max-h-[85vh] max-w-[min(96vw,1200px)] object-contain select-none"
        onClick={(e) => e.stopPropagation()}
        draggable={false}
      />

      {hasMany && (
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-display text-xs tracking-[0.12em] text-white/70">
          {index + 1} / {images.length}
        </span>
      )}
    </div>,
    document.body
  );
}

interface ImageGalleryProps {
  images: GalleryImage[];
  className?: string;
  itemClassName?: string;
}
export function ImageGallery({
  images,
  className = 'grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3',
  itemClassName = 'relative aspect-square overflow-hidden rounded-lg border border-[#262e34]',
}: ImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!images.length) return null;

  return (
    <>
      <div className={className}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`group ${itemClassName} cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]`}
            aria-label={`Powiększ: ${img.alt || `zdjęcie ${i + 1}`}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}

interface LightboxableImageProps {
  images: GalleryImage[];
  index: number;
  className?: string;
  imgClassName?: string;
  rounded?: string;
}
export function LightboxableImage({
  images,
  index,
  className = '',
  imgClassName = 'absolute inset-0 h-full w-full object-cover',
  rounded = '',
}: LightboxableImageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const img = images[index];
  if (!img) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenIndex(index)}
        className={`group relative block w-full overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] ${rounded} ${className}`}
        aria-label={`Powiększ: ${img.alt || 'zdjęcie'}`}
      >
        <img
          src={img.src}
          alt={img.alt}
          className={`${imgClassName} transition-transform duration-300 group-hover:scale-105`}
          loading="lazy"
        />
      </button>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}
export function useLightbox(images: GalleryImage[]) {
  const [index, setIndex] = useState<number | null>(null);

  const openAt = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);

  const portal =
    index !== null ? (
      <Lightbox
        images={images}
        index={index}
        onClose={close}
        onIndexChange={setIndex}
      />
    ) : null;

  return { openAt, close, portal, isOpen: index !== null };
}
