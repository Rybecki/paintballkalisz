import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ExternalLink, Phone, ChevronDown } from 'lucide-react';
import { BOOKING_URL, PHONE_NUMBER, PHONE_NUMBER_CLEAN, SERVICES } from '../data/offerData';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [mobileOfferOpen, setMobileOfferOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isOfferSection = location.pathname.startsWith('/oferta');

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setOfferOpen(false);
    setMobileOfferOpen(false);
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const transparent = isHome && !scrolled && !mobileMenuOpen;

  const linkClass = (active: boolean) =>
    `font-display text-sm font-medium uppercase tracking-[0.12em] transition-colors duration-200 py-1 border-b-2 ${
      active
        ? 'text-white border-[#f59e0b]'
        : 'text-white border-transparent hover:text-white/80 hover:border-white/40'
    }`;

  const mobileLinkClass = (active: boolean) =>
    `font-display block px-3 py-2.5 rounded-md text-base font-medium uppercase tracking-[0.08em] transition-colors ${
      active
        ? 'bg-[#22292f] text-[#f59e0b] font-semibold'
        : 'text-[#d1d5db] hover:bg-[#1f252b] hover:text-white'
    }`;

  const mobileMenu = mobileMenuOpen
    ? createPortal(
        <>
          <button
            type="button"
            className="md:hidden fixed top-[5.5rem] sm:top-24 inset-x-0 bottom-0 z-[60] bg-black/55"
            aria-label="Zamknij menu"
            onClick={closeMenu}
          />
          <div
            className="md:hidden fixed top-[5.5rem] sm:top-24 inset-x-0 z-[61] max-h-[calc(100dvh-5.5rem)] sm:max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-b border-[#22292f] bg-[#161a1d] shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Menu nawigacji"
          >
            <nav className="px-4 pt-3 pb-2">
              <ul className="space-y-1">
                <li>
                  <NavLink
                    to="/"
                    end
                    onClick={closeMenu}
                    className={({ isActive }) => mobileLinkClass(isActive)}
                  >
                    Strona główna
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/o-nas"
                    onClick={closeMenu}
                    className={({ isActive }) => mobileLinkClass(isActive)}
                  >
                    O nas
                  </NavLink>
                </li>
                <li>
                  <div
                    className={`flex items-center gap-1.5 px-3 py-2.5 rounded-md ${
                      isOfferSection
                        ? 'bg-[#22292f] text-[#f59e0b]'
                        : 'text-[#d1d5db]'
                    }`}
                  >
                    <NavLink
                      to="/oferta"
                      end
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `font-display text-base font-medium uppercase tracking-[0.08em] transition-colors ${
                          isActive || isOfferSection
                            ? 'text-[#f59e0b] font-semibold'
                            : 'text-[#d1d5db] hover:text-white'
                        }`
                      }
                    >
                      Oferta
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileOfferOpen((v) => !v)}
                      className="inline-flex items-center justify-center p-0.5 text-current hover:text-[#f59e0b] transition-colors"
                      aria-expanded={mobileOfferOpen}
                      aria-label={mobileOfferOpen ? 'Zwiń ofertę' : 'Rozwiń ofertę'}
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          mobileOfferOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileOfferOpen && (
                    <ul className="ml-3 mt-1 mb-1 space-y-0.5 border-l border-[#2a3238] pl-3">
                      <li>
                        <Link
                          to="/oferta"
                          onClick={closeMenu}
                          className="font-display block px-2 py-2 text-sm uppercase tracking-[0.06em] text-[#f59e0b] hover:text-[#fbbf24]"
                        >
                          Wszystkie atrakcje
                        </Link>
                      </li>
                      {SERVICES.map((service) => (
                        <li key={service.id}>
                          <Link
                            to={`/oferta/${service.slug}`}
                            onClick={closeMenu}
                            className="font-display block px-2 py-2 text-sm uppercase tracking-[0.06em] text-[#9ca3af] hover:text-[#f59e0b]"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li>
                  <NavLink
                    to="/cennik"
                    onClick={closeMenu}
                    className={({ isActive }) => mobileLinkClass(isActive)}
                  >
                    Cennik
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/kontakt"
                    onClick={closeMenu}
                    className={({ isActive }) => mobileLinkClass(isActive)}
                  >
                    Kontakt
                  </NavLink>
                </li>
              </ul>
            </nav>

            <div className="px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#22292f] space-y-2">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display w-full flex items-center justify-center px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md shadow transition-colors"
              >
                <span>ZAREZERWUJ ONLINE</span>
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <a
                href={`tel:${PHONE_NUMBER_CLEAN}`}
                className="font-display w-full flex items-center justify-center px-4 py-2.5 text-sm font-semibold tracking-[0.06em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 rounded-md transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>
            </div>
          </div>
        </>,
        document.body
      )
    : null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          transparent
            ? 'bg-transparent border-b border-transparent'
            : 'bg-[#131618]/95 backdrop-blur-md border-b border-[#22292f]'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-[5.5rem] sm:h-24">
            <Link
              to="/"
              onClick={closeMenu}
              className="group relative z-10 flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b] rounded-full"
              aria-label="Paintball Kalisz - Strona główna"
            >
              <img
                src="/images/logo.png?v=2"
                alt="Paintball Kalisz"
                width={80}
                height={80}
                className="h-[4.25rem] w-[4.25rem] sm:h-20 sm:w-20 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            <nav className="pointer-events-none absolute inset-0 hidden md:flex items-center justify-center">
              <ul className="pointer-events-auto flex items-center space-x-7">
                <li>
                  <NavLink to="/" end className={({ isActive }) => linkClass(isActive)}>
                    Strona główna
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/o-nas" className={({ isActive }) => linkClass(isActive)}>
                    O nas
                  </NavLink>
                </li>

                <li
                  className="relative"
                  onMouseEnter={() => setOfferOpen(true)}
                  onMouseLeave={() => setOfferOpen(false)}
                >
                  <button
                    type="button"
                    className={`${linkClass(isOfferSection)} inline-flex items-center gap-1`}
                    aria-expanded={offerOpen}
                    aria-haspopup="true"
                    onClick={() => setOfferOpen((v) => !v)}
                  >
                    Oferta
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${offerOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {offerOpen && (
                    <div className="absolute left-1/2 top-full z-50 pt-2 -translate-x-1/2">
                      <div className="min-w-[220px] rounded-lg border border-[#2d373f] bg-[#161a1d]/98 backdrop-blur-md shadow-xl py-2">
                        <Link
                          to="/oferta"
                          className="font-display block px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#f59e0b] hover:bg-[#1f252b]"
                        >
                          Wszystkie atrakcje
                        </Link>
                        <div className="my-1 border-t border-[#2a3238]" />
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={`/oferta/${service.slug}`}
                            className="font-display block px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] text-white/90 hover:bg-[#1f252b] hover:text-[#f59e0b]"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                <li>
                  <NavLink to="/cennik" className={({ isActive }) => linkClass(isActive)}>
                    Cennik
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/kontakt" className={({ isActive }) => linkClass(isActive)}>
                    Kontakt
                  </NavLink>
                </li>
              </ul>
            </nav>

            <div className="relative z-10 hidden md:flex items-center gap-3">
              <a
                href={`tel:${PHONE_NUMBER_CLEAN}`}
                className="font-display inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 active:bg-[#f59e0b]/15 rounded-md transition-all duration-150"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] active:bg-[#b45309] rounded-md transition-all duration-150 shadow-sm hover:shadow-[#f59e0b]/20 hover:shadow-md cursor-pointer"
              >
                <span>REZERWACJE</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-80" />
              </a>
            </div>

            <div className="relative z-10 flex items-center gap-2 md:hidden">
              <a
                href={`tel:${PHONE_NUMBER_CLEAN}`}
                className="inline-flex items-center justify-center p-2 text-[#f59e0b] border border-[#f59e0b] rounded-md hover:bg-[#f59e0b]/10 transition-colors"
                aria-label={`Zadzwoń ${PHONE_NUMBER}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display inline-flex items-center px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded transition-colors"
              >
                REZERWACJE
              </a>

              <button
                onClick={() => setMobileMenuOpen((open) => !open)}
                type="button"
                className="p-2 rounded-md text-[#e5e7eb] hover:text-white hover:bg-white/10 focus:outline-none focus:ring-1 focus:ring-[#f59e0b]"
                aria-expanded={mobileMenuOpen}
                aria-label="Przełącz menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenu}
    </>
  );
}
