import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PricePackage, PricingGroup } from '../types';
import { BOOKING_URL } from '../data/offerData';

interface PricingSectionProps {
  group: PricingGroup;
  showServiceLink?: boolean;
  hideHeader?: boolean;
  showHoverBook?: boolean;
}

const PREMIUM_BALL_PACKAGE_IDS = new Set([
  'nolimit',
  'doboju',
  'blue-pt-nd',
  'red-pt-nd',
  'gb-crazy-pn-cz',
  'gb-crazy-pt-nd',
]);

function isWeekendPackage(pkg: PricePackage) {
  return pkg.badge?.toLowerCase() === 'weekend';
}

function shouldEmphasizeBalls(pkg: PricePackage) {
  return PREMIUM_BALL_PACKAGE_IDS.has(pkg.id) || isWeekendPackage(pkg);
}

function splitBallFeature(item: string): { label: string; value: string } | null {
  const patterns = [
    /^(.*?Ilość kulek:\s*)(.+)$/i,
    /^(Kulki(?:\s*0\.50)?\s*[-–]\s*)(.+)$/i,
    /^(Kulki:\s*)(.+)$/i,
  ];
  for (const re of patterns) {
    const m = item.match(re);
    if (m) return { label: m[1], value: m[2] };
  }
  return null;
}

function isActiveChillFeature(item: string) {
  return /active\s*chill/i.test(item);
}

function FeatureLine({
  item,
  pkgId,
  emphasizeBalls,
}: {
  item: string;
  pkgId: string;
  emphasizeBalls: boolean;
}) {
  const valueClass = 'text-base font-bold text-white';

  if (isActiveChillFeature(item)) {
    return (
      <Link
        to="/o-nas#strefa-chillout"
        className="text-[#f59e0b] hover:text-[#fbbf24] underline underline-offset-2 decoration-[#f59e0b]/40 hover:decoration-[#fbbf24] transition-colors"
      >
        {item}
      </Link>
    );
  }

  if (pkgId === 'platinum') {
    const time = item.match(/^(Czas imprezy:\s*)(2h)$/i);
    if (time) {
      return (
        <span>
          {time[1]}
          <span className={valueClass}>{time[2]}</span>
        </span>
      );
    }
    const players = item.match(/^(Liczba graczy:\s*)(powyżej 10)$/i);
    if (players) {
      return (
        <span>
          {players[1]}
          <span className={valueClass}>{players[2]}</span>
        </span>
      );
    }
  }

  if (pkgId === 'axe-pro' && /^2 tory na wyłączność$/i.test(item)) {
    return <span className={valueClass}>{item}</span>;
  }

  const ball = emphasizeBalls ? splitBallFeature(item) : null;
  if (ball) {
    return (
      <span>
        {ball.label}
        <span className={valueClass}>{ball.value}</span>
      </span>
    );
  }

  return <span>{item}</span>;
}

export default function PricingSection({
  group,
  showServiceLink = false,
  hideHeader = false,
  showHoverBook = true,
}: PricingSectionProps) {
  return (
    <section id={`cennik-${group.id}`} className="scroll-mt-28">
      {(!hideHeader || showServiceLink) && (
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          {!hideHeader && (
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
                {group.title}
              </h2>
              {group.subtitle && (
                <p className="mt-1 text-sm text-[#9ca3af]">{group.subtitle}</p>
              )}
            </div>
          )}
          {showServiceLink && group.serviceSlug && (
            <Link
              to={`/oferta/${group.serviceSlug}`}
              className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
            >
              Zobacz ofertę →
            </Link>
          )}
        </div>
      )}

      <div className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 ${hideHeader ? 'mt-0' : ''}`}>
        {group.packages.map((pkg) => {
          const weekend = isWeekendPackage(pkg);
          const emphasizeBalls = shouldEmphasizeBalls(pkg);

          return (
            <article
              key={pkg.id}
              className={`group relative flex flex-col bg-[#181c1f] border rounded-xl p-5 sm:p-6 transition-colors ${
                showHoverBook ? 'pb-8' : ''
              } ${
                weekend
                  ? 'border-[#f59e0b]/70 hover:border-[#f59e0b]'
                  : pkg.ribbon
                    ? 'border-[#f59e0b]/50 hover:border-[#f59e0b]'
                    : 'border-[#262e34] hover:border-[#f59e0b]/40'
              }`}
            >
              {weekend && (
                <span className="pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 bg-[#181c1f] px-2.5 font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#f59e0b] whitespace-nowrap">
                  Oferta weekendowa
                </span>
              )}

              {pkg.ribbon && (
                <div
                  className="pointer-events-none absolute top-0 right-0 z-10 w-28 h-28 overflow-hidden rounded-tr-xl"
                  aria-hidden="true"
                >
                  <span className="font-display absolute top-[1.15rem] right-[-1.85rem] flex w-[9.5rem] items-center justify-center rotate-45 bg-[#f59e0b] py-1 text-center text-[10px] font-bold uppercase tracking-[0.08em] pl-[0.08em] leading-none text-[#131618] shadow-md">
                    {pkg.ribbon}
                  </span>
                </div>
              )}

              {pkg.badge && (
                <span
                  className={`mb-3 inline-block self-start font-bold uppercase tracking-wider rounded border ${
                    weekend
                      ? 'text-sm px-3 py-1.5 bg-[#f59e0b]/15 text-[#f59e0b] border-[#f59e0b]/50'
                      : 'text-[10px] px-2 py-1 bg-[#242b31] text-[#f59e0b] border-[#303941]'
                  }`}
                >
                  {pkg.badge}
                </span>
              )}

              <h3
                className={`font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.04em] text-white ${
                  pkg.ribbon ? 'pr-10' : ''
                }`}
              >
                {pkg.name}
              </h3>

              <div className="mt-3 mb-5 pb-4 border-b border-[#22292f]">
                <span className="font-display text-xl font-bold text-[#f59e0b]">{pkg.price}</span>
                {pkg.unit && (
                  <span className="ml-1 text-sm text-[#9ca3af]">{pkg.unit}</span>
                )}
              </div>

              <ul className="space-y-2 text-sm text-[#d1d5db] flex-grow">
                {pkg.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <FeatureLine item={item} pkgId={pkg.id} emphasizeBalls={emphasizeBalls} />
                  </li>
                ))}
              </ul>

              {showHoverBook && (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display absolute bottom-0 left-1/2 z-20 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-md bg-[#f59e0b] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#131618] shadow-md transition-all duration-200 hover:bg-[#d97706] opacity-100 pointer-events-auto md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto"
                >
                  Zarezerwuj
                </a>
              )}
            </article>
          );
        })}
      </div>

      {group.footnote && (
        <p className="mt-6 text-xs text-[#717b84] leading-relaxed max-w-3xl">
          {group.footnote}
        </p>
      )}
    </section>
  );
}
