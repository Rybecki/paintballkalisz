import { ImageGallery } from './ImageLightbox';

const EXTRA_GALLERY = [
  {
    src: '/images/extras/dart-pilkarski-01.jpg',
    alt: 'Dart piłkarski 3-metrowy Paintball Kalisz - tarcza i piłka',
  },
  {
    src: '/images/extras/dart-pilkarski-02.jpg',
    alt: 'Dart piłkarski 3-metrowy Paintball Kalisz na poligonie',
  },
];

export default function PartyExtras() {
  return (
    <div className="space-y-6 pt-4 border-t border-[#22292f]">
      <div className="space-y-2 max-w-2xl">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
          Dodatki do Twojej imprezy!
        </h2>
        <ul className="text-sm sm:text-base text-[#d1d5db] leading-relaxed space-y-1.5 list-disc list-inside marker:text-[#f59e0b]">
          <li>Dart piłkarski 3-metrowy</li>
          <li>Kostkarki do lodu, ekspresy do kawy, grill</li>
        </ul>
        <p className="text-sm text-[#9ca3af] pt-1">
          Ceny ustalamy indywidualnie do Państwa potrzeb.
        </p>
      </div>

      <ImageGallery
        images={EXTRA_GALLERY}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl"
        itemClassName="relative aspect-[3/4] overflow-hidden rounded-lg border border-[#262e34]"
      />
    </div>
  );
}
