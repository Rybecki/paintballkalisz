import { Check } from 'lucide-react';
import { KAYAK_ROUTES } from '../data/kajakiContent';
import type { KayakRoute } from '../types';
import { LightboxableImage } from './ImageLightbox';

const accentDot: Record<KayakRoute['accent'], string> = {
  green: 'bg-emerald-500',
  blue: 'bg-sky-500',
  red: 'bg-red-500',
};

const accentBorder: Record<KayakRoute['accent'], string> = {
  green: 'border-emerald-500/40',
  blue: 'border-sky-500/40',
  red: 'border-red-500/40',
};

const routeImages = KAYAK_ROUTES.map((r) => ({
  src: r.imageSrc,
  alt: r.imageAlt,
}));

export default function KajakiRoutes() {
  return (
    <div className="space-y-16 sm:space-y-20 pt-6 border-t border-[#22292f]">
      <div className="space-y-2 max-w-2xl">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
          Trasy spływów
        </h2>
        <p className="text-sm sm:text-base text-[#9ca3af]">
          Od krótkiego, spokojnego odcinka po pełnodniową przygodę na Prośnie - wybierz trasę pod siebie.
        </p>
      </div>

      <div className="space-y-16 sm:space-y-24">
        {KAYAK_ROUTES.map((route, index) => {
          const imageFirst = index % 2 === 0;
          return (
            <article
              key={route.id}
              id={`trasa-${route.id}`}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              <div className={imageFirst ? 'lg:order-1' : 'lg:order-2'}>
                <LightboxableImage
                  images={routeImages}
                  index={index}
                  className={`aspect-[4/3] rounded-xl border ${accentBorder[route.accent]}`}
                />
              </div>

              <div className={`space-y-4 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-block h-3 w-3 rounded-full shrink-0 ${accentDot[route.accent]}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-[0.05em]">
                    {route.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#9ca3af]">
                  <span>
                    Poziom trudności:{' '}
                    <span className="text-[#e5e7eb]">{route.difficultyLabel}</span>
                  </span>
                  <span>
                    Czas:{' '}
                    <span className="text-[#e5e7eb]">{route.duration}</span>
                  </span>
                </div>

                {route.lead && (
                  <p className="text-base text-[#d1d5db] leading-relaxed">{route.lead}</p>
                )}

                {route.idealFor && route.idealFor.length > 0 && (
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#9ca3af] mb-2">
                      Idealna dla
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#d1d5db]">
                      {route.idealFor.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {route.onRoute.length > 0 && (
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#9ca3af] mb-2">
                      Na trasie
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#d1d5db]">
                      {route.onRoute.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {route.body.map((para) => (
                  <p key={para} className="text-sm sm:text-base text-[#d1d5db] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
