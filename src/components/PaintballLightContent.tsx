import {
  PAINTBALL_LIGHT_GALLERY,
  PAINTBALL_LIGHT_SECTION_BG,
} from '../data/paintballLightContent';
import { ImageGallery } from './ImageLightbox';

export default function PaintballLightContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="relative overflow-hidden rounded-xl border border-[#262e34] min-h-[220px] sm:min-h-[280px]">
        <img
          src={PAINTBALL_LIGHT_SECTION_BG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131618]/90 via-[#131618]/55 to-transparent" />
        <div className="relative z-10 p-6 sm:p-10 max-w-xl space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Nie masz sprzętu?
          </h2>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            To żaden problem! U nas wypożyczysz lekki marker, maskę, mundur oraz kulki 0.50.
            Wszystko dopasowane pod Soft / Light - bezpieczniejszą i łagodniejszą wersję klasycznego paintballa.
          </p>
        </div>
      </div>

      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Paintball Light na poligonie - ta sama energia, łagodniejsza formuła.
          </p>
        </div>

        <ImageGallery images={PAINTBALL_LIGHT_GALLERY} />
      </div>
    </div>
  );
}
