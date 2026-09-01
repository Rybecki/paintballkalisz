import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import ServiceCard from '../components/ServiceCard';
import HeroSlideshow from '../components/HeroSlideshow';
import MouseParallaxBg from '../components/MouseParallaxBg';
import Reveal from '../components/Reveal';
import { SERVICES, BOOKING_URL, PHONE_NUMBER } from '../data/offerData';

export default function HomePage() {
  return (
    <div className="bg-[#131618] text-[#e5e7eb] flex flex-col">
      <SEO
        title="Paintball Kalisz | Paintball, Lasertag, Arrowtag i więcej"
        description="Paintball Kalisz - profesjonalne rozgrywki paintballowe, lasertag, arrowtag, axe master i spływy kajakowe w Kaliszu. Sprawdź ofertę i zarezerwuj online!"
      />

      <section
        id="hero"
        className="relative h-dvh min-h-dvh w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
      >
        <HeroSlideshow />

        <Reveal immediate className="relative z-10 max-w-4xl mx-auto space-y-8 pb-10">
          <h1 className="font-brand text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl uppercase drop-shadow-lg leading-none tracking-wide">
            <span className="relative z-0 block text-white">Paintball</span>
            <span className="relative z-10 block text-[#f59e0b] -mt-3 sm:-mt-5 md:-mt-7 lg:-mt-8">
              Kalisz
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-[#e5e7eb]/90 leading-relaxed font-normal drop-shadow-md">
            Najlepszy sposób na wolną chwilę. Wybierz pakiet z naszej oferty, który najbardziej Ci odpowiada, przyjedź i zagraj! Zapraszamy wszystkich chętnych, prowadzimy rozgrywki dla dużych zorganizowanych grup jak i imprezy otwarte, gdzie zainteresowanych dzielimy na drużyny.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              id="hero-cta-booking"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] active:bg-[#b45309] rounded-md transition-all shadow-md hover:shadow-[#f59e0b]/20"
            >
              <span>REZERWACJE ONLINE</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>

            <Link
              id="hero-cta-offer"
              to="/oferta"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#f3f4f6] bg-[#131618]/55 hover:bg-[#131618]/75 border border-white/20 backdrop-blur-sm rounded-md transition-all"
            >
              <span>OFERTA</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="oferta-sekcja" className="py-20 sm:py-24 bg-[#161a1d] border-t border-[#20272c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.08em]">
              Nasza Oferta
            </h2>
            <p className="text-sm sm:text-base text-[#9ca3af]">
              Wybierz aktywność dopasowaną do Twojej ekipy - od tradycyjnego paintballa po spływy kajakowe Prosną.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.04, 0.2)}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}

            <Reveal delay={0.16}>
              <div className="group flex flex-col items-center justify-center text-center min-h-[340px] sm:min-h-[380px] rounded-xl border border-dashed border-[#3d4750] hover:border-[#f59e0b]/60 bg-[#181c1f] hover:bg-[#1e2327] p-6 sm:p-8 transition-all duration-300">
                <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.04em] text-[#f59e0b] mb-3">
                  Masz własny pomysł?
                </h3>
                <p className="text-sm leading-relaxed text-[#9ca3af] max-w-xs mb-6">
                  Skontaktuj się z nami - dopasujemy atrakcje, pakiet i scenariusz do Twojej ekipy.
                </p>
                <Link
                  to="/kontakt"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
                >
                  <span>Kontakt</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              to="/oferta"
              className="font-display inline-flex items-center text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
            >
              <span>Zobacz szczegółowy katalog oferty</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        id="o-nas-sekcja"
        className="relative py-24 sm:py-32 border-t border-[#20272c] overflow-hidden"
      >
        <MouseParallaxBg src="/images/about-teaser.jpg" strength={32} scale={1.14} />

        <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-[0.08em] drop-shadow-md">
              O Paintball Kalisz
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto drop-shadow">
              Od lat zapewniamy naszym klientom najlepszą rozrywkę i adrenalinę. Organizujemy rozgrywki taktyczne na profesjonalnie przygotowanym poligonie, dbając o bezpieczeństwo, świetny sprzęt i niezapomniany klimat.
            </p>
          </div>

          <div>
            <Link
              id="home-about-cta"
              to="/o-nas"
              className="font-display inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/15 rounded-md transition-colors"
            >
              <span>POZNAJ NAS</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="cta-sekcja" className="py-20 sm:py-24 bg-[#181d21] border-t border-b border-[#242b30]">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
              Gotowi na dawkę adrenaliny?
            </h2>
            <p className="text-base sm:text-lg text-[#9ca3af] max-w-2xl mx-auto leading-relaxed">
              Zarezerwuj termin i sprawdź, dlaczego Paintball Kalisz to świetny pomysł na aktywną rozrywkę.
            </p>
          </div>

          <div>
            <a
              id="cta-section-btn"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center justify-center px-9 py-4 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-all shadow-md hover:shadow-[#f59e0b]/20"
            >
              <span>ZAREZERWUJ TERMIN</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </div>
        </Reveal>
      </section>

      <section
        id="kontakt-teaser-sekcja"
        className="relative py-20 sm:py-24 border-t border-[#20272c] overflow-hidden"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/images/contact-teaser.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131618]/90 via-black/40 to-black/30" />
        </div>

        <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-[0.08em] drop-shadow-md">
              Lokalizacja i Kontakt
            </h2>
            <p className="text-base text-white/85 max-w-xl mx-auto drop-shadow">
              Nasz poligon i przystań kajakowa znajdują się w Kaliszu. Skontaktuj się z nami telefonicznie lub sprawdź trasę dojazdu na mapie.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+48725699998"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-white bg-black/35 hover:bg-black/50 border border-white/25 rounded-md transition-colors backdrop-blur-sm"
            >
              <Phone className="w-4 h-4 mr-2 text-[#f59e0b]" />
              <span>{PHONE_NUMBER}</span>
            </a>

            <Link
              id="home-contact-cta"
              to="/kontakt"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/15 rounded-md transition-colors"
            >
              <span>Kontakt</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
