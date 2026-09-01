import { Link, Navigate, useParams } from 'react-router-dom';
import { ExternalLink, Check, ArrowLeft, Calendar, Download } from 'lucide-react';
import SEO from '../components/SEO';
import PricingSection from '../components/PricingSection';
import Reveal from '../components/Reveal';
import PartyExtras from '../components/PartyExtras';
import KajakiRoutes from '../components/KajakiRoutes';
import PaintballContent from '../components/PaintballContent';
import PaintballLightContent from '../components/PaintballLightContent';
import PaintballDzieciContent from '../components/PaintballDzieciContent';
import LasertagContent from '../components/LasertagContent';
import GelblasterContent from '../components/GelblasterContent';
import ArrowtagContent from '../components/ArrowtagContent';
import AxeMasterContent from '../components/AxeMasterContent';
import IntegracjeContent from '../components/IntegracjeContent';
import WieczoryContent from '../components/WieczoryContent';
import { PARENTAL_CONSENT_PDF } from '../data/paintballDzieciContent';
import { PAINTBALL_LIGHT_HERO } from '../data/paintballLightContent';
import {
  getServiceBySlug,
  getPricingForService,
  BOOKING_URL,
} from '../data/offerData';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/oferta" replace />;
  }

  const pricing = getPricingForService(service.slug);
  const isKajaki = service.slug === 'kajaki';
  const isPaintball = service.slug === 'paintball';
  const isPaintballLight = service.slug === 'paintball-light';
  const isPaintballDzieci = service.slug === 'paintball-dla-dzieci';
  const isLasertag = service.slug === 'lasertag';
  const isGelblaster = service.slug === 'gelblaster';
  const isArrowtag = service.slug === 'arrowtag';
  const isAxeMaster = service.slug === 'axe-master';
  const isIntegracje = service.slug === 'imprezy-integracyjne';
  const isWieczory = service.slug === 'wieczory-kawalerskie-panienskie';
  const heroImageSrc = isPaintballLight ? PAINTBALL_LIGHT_HERO : service.imageSrc;

  return (
    <div className="bg-[#131618] text-[#e5e7eb] min-h-screen">
      <SEO
        title={`${service.title} | Paintball Kalisz`}
        description={service.shortDescription}
        image={heroImageSrc || service.logoSrc}
      />

      <section className="relative min-h-[45vh] sm:min-h-[50vh] flex items-end overflow-hidden border-b border-[#20272c]">
        {heroImageSrc && (
          <div className="absolute inset-0" aria-hidden="true">
            <img
              src={heroImageSrc}
              alt=""
              className={`h-full w-full object-cover ${
                isKajaki
                  ? 'object-bottom'
                  : isPaintball
                    ? 'object-[center_30%]'
                    : isPaintballLight
                      ? 'object-[center_26%]'
                      : isPaintballDzieci
                        ? 'object-top'
                        : isArrowtag
                          ? 'object-center md:object-[center_28%]'
                          : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131618] via-[#131618]/50 to-transparent" />
          </div>
        )}

        <Reveal immediate className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-4">
          <Link
            to="/oferta"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#f59e0b] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Wróć do oferty</span>
          </Link>

          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f59e0b] block">
            {service.category}
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
            {service.logoSrc && (
              <img
                src={service.logoSrc}
                alt=""
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-xl shrink-0"
                aria-hidden="true"
              />
            )}
            <div className="space-y-3 min-w-0">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-[0.06em]">
                {service.title}
              </h1>
              {service.tagline ? (
                <p className="text-base sm:text-lg text-white/90 max-w-2xl font-medium">
                  {service.tagline}
                </p>
              ) : (
                <p className="text-sm sm:text-base text-white/85 max-w-2xl">
                  Dla kogo: {service.suitableFor}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="space-y-4">
            <p className="text-base sm:text-lg text-[#d1d5db] leading-relaxed">
              {service.fullDescription}
            </p>
            {service.descriptionParagraphs?.map((para) => (
              <p key={para} className="text-base sm:text-lg text-[#d1d5db] leading-relaxed">
                {para}
              </p>
            ))}

            {(isPaintballDzieci || isPaintball) && (
              <a
                href={PARENTAL_CONSENT_PDF}
                download="Zgoda-rodzicow-opiekunow-Paintball-Kalisz.pdf"
                className="font-display inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Zgoda dla rodziców / opiekunów</span>
              </a>
            )}

            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#9ca3af] mb-3">
                Co zapewniamy
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#d1d5db]">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {isKajaki && (
            <Reveal>
              <KajakiRoutes />
            </Reveal>
          )}
          {isPaintball && (
            <Reveal>
              <PaintballContent />
            </Reveal>
          )}
          {isPaintballLight && (
            <Reveal>
              <PaintballLightContent />
            </Reveal>
          )}
          {isPaintballDzieci && (
            <Reveal>
              <PaintballDzieciContent />
            </Reveal>
          )}
          {isLasertag && (
            <Reveal>
              <LasertagContent />
            </Reveal>
          )}
          {isGelblaster && (
            <Reveal>
              <GelblasterContent />
            </Reveal>
          )}
          {isArrowtag && (
            <Reveal>
              <ArrowtagContent />
            </Reveal>
          )}
          {isAxeMaster && (
            <Reveal>
              <AxeMasterContent />
            </Reveal>
          )}
          {isIntegracje && (
            <Reveal>
              <IntegracjeContent />
            </Reveal>
          )}
          {isWieczory && (
            <Reveal>
              <WieczoryContent />
            </Reveal>
          )}

          {pricing.length > 0 && (
            <Reveal>
              <PartyExtras />
            </Reveal>
          )}

          {pricing.length > 0 ? (
            <Reveal className="space-y-14 pt-4 border-t border-[#22292f]">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
                Cennik
              </h2>
              {pricing.map((group) => (
                <PricingSection
                  key={group.id}
                  group={group}
                  hideHeader={pricing.length === 1}
                  showHoverBook={false}
                />
              ))}
            </Reveal>
          ) : (
            <Reveal className="pt-4 border-t border-[#22292f] space-y-2 text-center">
              <h2 className="font-display text-2xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
                Cennik
              </h2>
              <p className="text-sm text-[#9ca3af]">
                {service.priceNote}. Szczegóły ustalimy indywidualnie - skontaktuj się z nami lub zarezerwuj termin.
              </p>
            </Reveal>
          )}

          <Reveal className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Zarezerwuj</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/cennik"
              className="font-display inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
            >
              Pełny cennik
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
