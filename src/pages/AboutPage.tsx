import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck, Wrench, Users, Flame, Award, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import ImageSlideshow from '../components/ImageSlideshow';
import { ImageGallery } from '../components/ImageLightbox';
import Reveal from '../components/Reveal';
import { BOOKING_URL } from '../data/offerData';

const POLIGON_SLIDES = [
  {
    src: '/images/about/poligon/smoke.jpg',
    alt: 'Akcja na poligonie Paintball Kalisz - dym i przeszkody',
  },
  {
    src: '/images/about/poligon/doorway.jpg',
    alt: 'Gracz paintball w budynku taktycznym na poligonie',
  },
  {
    src: '/images/about/poligon/tires-aerial.jpg',
    alt: 'Widok z góry - zasłony z opon i gracze na poligonie',
  },
  {
    src: '/images/about/poligon/tower-aerial.jpg',
    alt: 'Wieża i beczki na poligonie Paintball Kalisz',
  },
  {
    src: '/images/about/poligon/briefing.jpg',
    alt: 'Odprawa grupy przed rozgrywką na poligonie',
  },
];

const CHILLOUT_SLIDES = [
  {
    src: '/images/about/chillout/ognisko-grupa.jpg',
    alt: 'Strefa chillout - ognisko i pieczenie kiełbasek po rozgrywce',
  },
  {
    src: '/images/about/chillout/ognisko-dzieci.jpg',
    alt: 'Strefa chillout - odpoczynek przy ognisku na poligonie',
  },
];

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="w-6 h-6 text-[#f59e0b]" />,
      title: "Wieloletnie doświadczenie",
      description: "Od lat prowadzimy profesjonalne rozgrywki w Kaliszu i okolicach. Wiemy, jak dobrać scenariusze gier, aby każda grupa bawiła się doskonale."
    },
    {
      icon: <Wrench className="w-6 h-6 text-[#f59e0b]" />,
      title: "Profesjonalny i zadbany sprzęt",
      description: "Używamy sprawdzonych markerów, masek termalnych zapobiegających parowaniu oraz atestowanych zabezpieczeń, regularnie serwisowanych i dezynfekowanych."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#f59e0b]" />,
      title: "Bezpieczeństwo na 1. miejscu",
      description: "Każda rozgrywka poprzedzona jest dokładnym instruktażem BHP. Nad przebiegiem gry stale czuwa sędzia i instruktor."
    },
    {
      icon: <Users className="w-6 h-6 text-[#f59e0b]" />,
      title: "Organizacja imprez i integracji",
      description: "Przygotowujemy niezapomniane wieczory kawalerskie, panieńskie, imprezy firmowe, urodziny dla dzieci oraz wyjścia ze znajomymi."
    },
    {
      icon: <Flame className="w-6 h-6 text-[#f59e0b]" />,
      title: "Odpoczynek przy ognisku",
      description: "Po pełnych emocji starciach na poligonie zapraszamy do zadaszonej strefy chilloutu, gdzie można zorganizować ognisko, pieczenie kiełbasek lub grilla."
    }
  ];

  return (
    <div className="bg-[#131618] text-[#e5e7eb] min-h-screen">
      <SEO
        title="O nas | Paintball Kalisz"
        description="Poznaj Paintball Kalisz - wieloletnie doświadczenie, profesjonalny sprzęt i bezpieczna zabawa na leśnym poligonie i rzece Prośnie."
      />

      
      <section className="relative min-h-[70vh] flex items-center border-b border-[#20272c] overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/images/about-hero.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131618]/85 via-[#131618]/35 to-[#131618]/45" />
        </div>

        <Reveal immediate className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 text-center space-y-6">
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-[0.06em] drop-shadow-lg">
            Paintball <span className="text-[#f59e0b]">Kalisz</span>
          </h1>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-3xl mx-auto drop-shadow">
            Od lat zapewniamy naszym klientom najlepszą rozrywkę i adrenalinę - organizujemy nie tylko Paintball, ale także Paintball dla dzieci, Lasertag, Arrowtag i Axe Master. Wyposażymy Cię w najlepszy sprzęt i zadbamy o to, by każda chwila na Poligonie była dla Ciebie ekscytująca! Po rozgrywce możesz odpocząć przy ognisku, a to wszystko w Twojej okolicy!
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-colors"
            >
              <span>Rezerwacje</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <Link
              to="/oferta"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/15 rounded-md transition-colors"
            >
              <span>Oferta</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <Reveal>
          <div className="bg-[#181d21] border border-[#242b30] rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-stretch gap-8 lg:gap-10">
            <div className="max-w-xl space-y-4 flex flex-col justify-center lg:w-[42%] shrink-0">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.08em]">
                Poligon przygotowany pod emocjonującą rywalizację
              </h2>
              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed">
                Nasz teren gier w Kaliszu został zaaranżowany w oparciu o naturalne ukształtowanie leśnego krajobrazu, przeszkody taktyczne, okopy oraz bazy zespołowe. Zapewnia to zróżnicowaną dynamikę gry i możliwość realizacji rozmaitych scenariuszy taktycznych.
              </p>
            </div>

            <ImageSlideshow
              slides={POLIGON_SLIDES}
              className="w-full lg:flex-1 min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] aspect-[4/3] lg:aspect-auto"
              rounded="rounded-lg"
            />
          </div>
          </Reveal>

          <Reveal>
          <div
            id="strefa-chillout"
            className="scroll-mt-28 bg-[#181d21] border border-[#242b30] rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row-reverse items-stretch gap-8 lg:gap-10"
          >
            <div className="max-w-xl space-y-4 flex flex-col justify-center lg:w-[42%] shrink-0">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.08em]">
                Strefa chillout
              </h2>
              <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed">
                Po pełnych emocji starciach na poligonie zapraszamy do strefy chilloutu. Możecie rozpalić ognisko, upiec kiełbaski, odpocząć przy stole i podsumować najlepsze momenty gry - w luźnej, integracyjnej atmosferze.
              </p>
            </div>

            <div className="w-full lg:flex-1 min-h-[240px]">
              <ImageGallery
                images={CHILLOUT_SLIDES}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 h-full"
                itemClassName="relative overflow-hidden rounded-lg min-h-[200px] sm:min-h-[280px] bg-[#1c2226] border border-[#262e34]"
              />
            </div>
          </div>
          </Reveal>

          <Reveal>
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] tracking-[0.08em] uppercase">
                Dlaczego warto wybrać Paintball Kalisz?
              </h2>
              <p className="text-sm text-[#9ca3af] mt-2">
                Stawiamy na najwyższy standard obsługi, bezpieczną zabawę oraz elastyczne podejście do każdej grupy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-[#181c1f] border border-[#242b30] rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-[#37414b] transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#14181a] border border-[#2c353c] flex items-center justify-center shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-[#f59e0b] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9ca3af]">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </Reveal>

          <Reveal>
          <div className="pt-8 border-t border-[#22292f] text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.08em]">
              Przekonaj się osobiście na polu walki
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/oferta"
                className="font-display w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
              >
                <span>SPRAWDŹ OFERTĘ</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-colors shadow-sm"
              >
                <span>ZAREZERWUJ</span>
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
          </Reveal>

        </div>
      </section>
    </div>
  );
}
