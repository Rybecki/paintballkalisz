import { ExternalLink, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import PricingSection from '../components/PricingSection';
import Reveal from '../components/Reveal';
import { PRICING_GROUPS, EXTRA_OPTIONS, BOOKING_URL } from '../data/offerData';

export default function PricingPage() {
  return (
    <div className="bg-[#131618] text-[#e5e7eb] min-h-screen">
      <SEO
        title="Cennik | Paintball Kalisz"
        description="Cennik Paintball Kalisz: paintball, paintball dla dzieci, lasertag, gelblaster, łucznictwo, arrowtag, axe master i dodatki."
      />

      <section className="py-16 sm:py-20 border-b border-[#20272c] bg-[#161a1d]">
        <Reveal immediate className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f59e0b]">
            Przejrzyste zasady i pakiety
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Cennik <span className="text-[#f59e0b]">Usług</span>
          </h1>
          <p className="text-base sm:text-lg text-[#9ca3af] leading-relaxed max-w-2xl mx-auto">
            Sprawdź pakiety dla każdej atrakcji. Rezerwacja telefoniczna lub online.
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {PRICING_GROUPS.map((group) => (
            <Reveal key={group.id}>
              <PricingSection group={group} showServiceLink />
            </Reveal>
          ))}

          <Reveal>
            <section id="cennik-dodatki" className="scroll-mt-28">
              <div className="mb-6 sm:mb-8">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
                  Dodatki
                </h2>
                <p className="mt-1 text-sm text-[#9ca3af]">
                  Opcje dodatkowe do pakietów i rozgrywek
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#262e34] bg-[#181c1f]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#262e34] bg-[#141719]">
                      <th className="font-display text-left text-xs font-semibold uppercase tracking-[0.12em] text-[#9ca3af] px-4 sm:px-6 py-3.5">
                        Opcja
                      </th>
                      <th className="font-display text-right text-xs font-semibold uppercase tracking-[0.12em] text-[#9ca3af] px-4 sm:px-6 py-3.5">
                        Cena
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXTRA_OPTIONS.map((opt) => (
                      <tr
                        key={opt.name}
                        className="border-b border-[#22292f] last:border-0 hover:bg-[#1e2327] transition-colors"
                      >
                        <td className="px-4 sm:px-6 py-3.5 text-[#d1d5db]">{opt.name}</td>
                        <td className="px-4 sm:px-6 py-3.5 text-right font-semibold text-[#f59e0b] whitespace-nowrap">
                          {opt.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </Reveal>

          <Reveal className="text-center pt-4 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
              Gotowi na rezerwację?
            </h2>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center justify-center gap-2 px-9 py-4 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Zarezerwuj termin</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
