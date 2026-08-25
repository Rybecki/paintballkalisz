import { INTEGRACJE_GALLERY } from '../data/integracjeContent';
import { ImageGallery } from './ImageLightbox';

export default function IntegracjeContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Team building na poligonie - adrenalina, współpraca i chill przy ognisku.
          </p>
        </div>

        <ImageGallery
          images={INTEGRACJE_GALLERY}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3"
          itemClassName="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#262e34]"
        />
      </div>
    </div>
  );
}
