import { ARROWTAG_GALLERY } from '../data/arrowtagContent';
import { ImageGallery } from './ImageLightbox';

export default function ArrowtagContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Bitwa łuczników - łuki, maski i strzały z piankowym grotem.
          </p>
        </div>

        <ImageGallery images={ARROWTAG_GALLERY} />
      </div>
    </div>
  );
}
