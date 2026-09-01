import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Calendar, Download } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import { SERVICES, BOOKING_URL, OFFER_FILTERS, filterServices } from '../data/offerData';
import { PARENTAL_CONSENT_PDF } from '../data/paintballDzieciContent';

export default function OfferPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => filterServices(activeFilter), [activeFilter]);

  const ageFilters = OFFER_FILTERS.filter((f) => f.group === 'Grupa wiekowa');
  const themeFilters = OFFER_FILTERS.filter((f) => f.group === 'Temat imprezy');

  return (
    <div className="bg-[#131618] text-[#e5e7eb] min-h-screen">
      <SEO
        title="Oferta | Paintball Kalisz"
        description="Katalog atrakcji Paintball Kalisz: paintball, paintball light, lasertag, gelblaster, arrowtag, axe master, kajaki, imprezy integracyjne oraz wieczory kawalerskie i panieńskie."
      />

      <section className="py-16 sm:py-20 border-b border-[#20272c] bg-[#161a1d]">
        <Reveal immediate className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f59e0b]">
            Kompleksowa oferta aktywnej rozrywki
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Katalog <span className="text-[#f59e0b]">Usług</span>
          </h1>
          <p className="text-base sm:text-lg text-[#9ca3af] leading-relaxed max-w-2xl mx-auto">
            Filtruj według grupy wiekowej lub tematu imprezy - każda atrakcja ma własną podstronę ze szczegółami.
          </p>
        </Reveal>
      </section>

      <section className="border-b border-[#20272c] bg-[#14181b]">
        <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`font-display px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-md border transition-colors ${
                activeFilter === 'all'
                  ? 'bg-[#f59e0b] border-[#f59e0b] text-[#131618]'
                  : 'bg-transparent border-[#2d373f] text-[#d1d5db] hover:border-[#f59e0b]/50 hover:text-[#f59e0b]'
              }`}
            >
              Wszystkie
            </button>
            <span className="text-xs text-[#6b7280] hidden sm:inline ml-1">
              {filtered.length} z {SERVICES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="space-y-3">
              <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9ca3af]">
                Grupa wiekowa
              </h2>
              <div className="flex flex-wrap gap-2">
                {ageFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`font-display px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] rounded-md border transition-colors ${
                      activeFilter === f.id
                        ? 'bg-[#f59e0b] border-[#f59e0b] text-[#131618]'
                        : 'bg-transparent border-[#2d373f] text-[#d1d5db] hover:border-[#f59e0b]/50 hover:text-[#f59e0b]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9ca3af]">
                Temat imprezy
              </h2>
              <div className="flex flex-wrap gap-2">
                {themeFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`font-display px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] rounded-md border transition-colors ${
                      activeFilter === f.id
                        ? 'bg-[#f59e0b] border-[#f59e0b] text-[#131618]'
                        : 'bg-transparent border-[#2d373f] text-[#d1d5db] hover:border-[#f59e0b]/50 hover:text-[#f59e0b]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="pt-6 sm:pt-8 pb-14 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg border border-[#2a3238] bg-[#181c1f] px-3.5 py-2.5 sm:px-4 sm:py-3">
            <p className="text-xs sm:text-sm text-[#d1d5db] leading-snug max-w-3xl">
              Klasyczny <span className="text-white font-semibold">paintball</span> jest dostępny{' '}
              <span className="text-white font-semibold">od 12 lat</span> za zgodą rodzica lub opiekuna.
            </p>
            <a
              href={PARENTAL_CONSENT_PDF}
              download="Zgoda-rodzicow-opiekunow-Paintball-Kalisz.pdf"
              className="font-display inline-flex shrink-0 items-center justify-center gap-1.5 px-3.5 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Zgoda dla rodziców / opiekunów</span>
            </a>
          </Reveal>

          {filtered.length === 0 ? (
            <Reveal>
              <p className="text-center text-[#9ca3af] py-12">
                Brak atrakcji w tej kategorii. Wybierz inny filtr.
              </p>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filtered.map((service, index) => (
                <Reveal key={service.id} delay={Math.min(index * 0.04, 0.2)}>
                  <Link
                    id={`service-detail-${service.id}`}
                    to={`/oferta/${service.slug}`}
                    className="group relative flex flex-col justify-end min-h-[300px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#262e34] hover:border-[#f59e0b]/60 shadow-sm hover:shadow-[0_8px_28px_rgba(245,158,11,0.28)] transition-all duration-300"
                  >
                    {service.imageSrc ? (
                      <img
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[#1c2226]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
                    <div className="absolute inset-0 bg-[#f59e0b]/0 group-hover:bg-[#f59e0b]/25 transition-colors duration-300" />

                    {service.ribbon && (
                      <div
                        className="pointer-events-none absolute top-0 left-0 z-20 w-32 h-32 overflow-hidden"
                        aria-hidden="true"
                      >
                        <span
                          className={`font-display absolute top-[1.35rem] left-[-2.1rem] flex w-[10.5rem] items-center justify-center -rotate-45 py-1.5 text-center text-xs font-bold uppercase tracking-[0.1em] pl-[0.1em] leading-none text-white shadow-md ${
                            service.ribbonTone === 'green' ? 'bg-emerald-500' : 'bg-[#f59e0b]'
                          }`}
                        >
                          {service.ribbon}
                        </span>
                      </div>
                    )}

                    {service.logoSrc && (
                      <img
                        src={service.logoSrc}
                        alt=""
                        className={`pointer-events-none absolute z-20 h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-lg ${
                          service.ribbon ? 'top-12 left-3' : 'top-3 left-3'
                        }`}
                        loading="lazy"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 p-5 sm:p-6 space-y-2">
                      {service.category !== 'Temat imprezy' && (
                        <span className="font-display block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                          {service.category}
                        </span>
                      )}
                      {service.cardNote && (
                        <span className="block w-fit font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] px-2 py-1 rounded">
                          {service.cardNote}
                        </span>
                      )}
                      <h2 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.04em] text-[#f59e0b]">
                        {service.title}
                      </h2>
                      <p className="text-sm text-white/85 line-clamp-2">
                        {service.shortDescription}
                      </p>
                      <span className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-white">
                        Szczegóły i cennik
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-[#161a1d] border-t border-[#20272c]">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.08em]">
            Nie wiesz, którą atrakcję wybrać?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/cennik"
              className="font-display inline-flex items-center justify-center px-7 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
            >
              Porównaj cennik
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Zarezerwuj</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
