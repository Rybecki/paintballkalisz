import { Check } from 'lucide-react';
import { GELBLASTER_GALLERY, GELBLASTER_HIGHLIGHTS } from '../data/gelblasterContent';
import { ImageGallery } from './ImageLightbox';

export default function GelblasterContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Dlaczego Gelblaster?
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Bezpieczna zabawa. Wielkie emocje. Zero nudy!
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-[#d1d5db]">
          {GELBLASTER_HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#f59e0b] shrink-0 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Gelblaster na poligonie - drużynowa zabawa dla najmłodszych.
          </p>
        </div>

        <ImageGallery
          images={GELBLASTER_GALLERY}
          className="grid grid-cols-1 gap-3 sm:gap-4 max-w-3xl"
          itemClassName="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#262e34]"
        />
      </div>
    </div>
  );
}
