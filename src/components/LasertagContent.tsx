import { LASERTAG_GALLERY } from '../data/lasertagContent';
import { ImageGallery } from './ImageLightbox';

export default function LasertagContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Lasertag Jungle - bez kulek, bez siniaków, pełna adrenalina.
          </p>
        </div>

        <ImageGallery images={LASERTAG_GALLERY} />
      </div>
    </div>
  );
}
