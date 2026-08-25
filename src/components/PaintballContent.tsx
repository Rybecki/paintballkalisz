import { PAINTBALL_GALLERY, PAINTBALL_SCENARIOS } from '../data/paintballContent';
import { ImageGallery, LightboxableImage } from './ImageLightbox';

const scenarioImages = PAINTBALL_SCENARIOS
  .map((s) =>
    s.imageSrc
      ? { src: s.imageSrc, alt: s.imageAlt ?? s.title }
      : null
  )
  .filter((x): x is { src: string; alt: string } => x !== null);

export default function PaintballContent() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <div className="pt-6 border-t border-[#22292f] space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
          Nie masz sprzętu?
        </h2>
        <p className="text-base text-[#d1d5db] leading-relaxed">
          To żaden problem! U nas wypożyczysz komplet - marker, maskę, mundur oraz kulki.
          Możesz też wyposażyć się w dodatki, takie jak rękawice, kamizelka czy pas.
          Sprawdź naszą ofertę, by dowiedzieć się więcej o szczegółach!
        </p>
      </div>

      <div className="pt-6 border-t border-[#22292f] space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Galeria
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Klimat poligonu Paintball Kalisz.
          </p>
        </div>

        <ImageGallery images={PAINTBALL_GALLERY} />
      </div>

      <div className="pt-6 border-t border-[#22292f] space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Scenariusze
          </h2>
          <p className="text-sm sm:text-base text-[#9ca3af]">
            Wybierz tryb rozgrywki - od klasycznego deathmatchu po misje specjalne.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {PAINTBALL_SCENARIOS.map((scenario) => {
            const imgIndex = scenario.imageSrc
              ? scenarioImages.findIndex((img) => img.src === scenario.imageSrc)
              : -1;

            return (
              <article
                key={scenario.id}
                id={`scenariusz-${scenario.id}`}
                className="space-y-3 border-l-2 border-[#f59e0b]/50 pl-4 sm:pl-5"
              >
                {scenario.imageSrc && imgIndex >= 0 && (
                  <LightboxableImage
                    images={scenarioImages}
                    index={imgIndex}
                    className="aspect-[16/10] rounded-lg border border-[#262e34] mb-1"
                  />
                )}
                <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.04em] text-[#f59e0b]">
                  {scenario.title}
                </h3>
                <p className="text-sm sm:text-base text-[#d1d5db] leading-relaxed">
                  {scenario.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
