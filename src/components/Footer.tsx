import { Link } from 'react-router-dom';
import { Phone, MapPin, Calendar, ExternalLink, Mail } from 'lucide-react';
import { PHONE_NUMBER, CONTACT_EMAIL, SOCIAL_LINKS, BOOKING_URL, GOOGLE_MAPS_URL } from '../data/offerData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f1113] border-t border-[#20262b] text-[#9ca3af] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          
          <div className="space-y-4">
            <Link to="/" className="inline-flex flex-col items-start gap-3 group">
              <img
                src="/images/logo.png?v=2"
                alt="Paintball Kalisz"
                width={112}
                height={112}
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-brand text-3xl sm:text-4xl uppercase leading-none tracking-wide">
                <span className="relative z-0 block text-[#f3f4f6]">Paintball</span>
                <span className="relative z-10 block text-[#f59e0b] -mt-1.5 sm:-mt-2">
                  Kalisz
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#8b949e]">
              Kompleksowe centrum aktywnej rozrywki na świeżym powietrzu w Kaliszu. Paintball, Lasertag, Arrowtag, Axe Master, atrakcje dla dzieci oraz spływy kajakowe Prosną.
            </p>
          </div>

          
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f3f4f6] mb-4">
              Nawigacja
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#f59e0b] transition-colors">
                  Strona główna
                </Link>
              </li>
              <li>
                <Link to="/o-nas" className="hover:text-[#f59e0b] transition-colors">
                  O nas
                </Link>
              </li>
              <li>
                <Link to="/oferta" className="hover:text-[#f59e0b] transition-colors">
                  Oferta
                </Link>
              </li>
              <li>
                <Link to="/cennik" className="hover:text-[#f59e0b] transition-colors">
                  Cennik
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="hover:text-[#f59e0b] transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f3f4f6] mb-4">
              Kontakt i Rezerwacje
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href="tel:+48725699998"
                  className="inline-flex items-center text-[#e5e7eb] hover:text-[#f59e0b] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 mr-2.5 text-[#f59e0b] shrink-0" />
                  <span>{PHONE_NUMBER}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center text-[#e5e7eb] hover:text-[#f59e0b] transition-colors font-medium break-all"
                >
                  <Mail className="w-4 h-4 mr-2.5 text-[#f59e0b] shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start text-xs leading-relaxed text-[#9ca3af] hover:text-[#f3f4f6] transition-colors"
                >
                  <MapPin className="w-4 h-4 mr-2 text-[#f59e0b] shrink-0 mt-0.5" />
                  <span>Kalisz, ul. Wczasowa</span>
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>System rezerwacji online</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>

          
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f3f4f6] mb-4">
              Social Media
            </h3>
            <p className="text-xs text-[#8b949e] mb-4">
              Śledź nasze relacje z poligonu, nowości i zdjęcia z rozgrywek.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                aria-label="Paintball Kalisz na Facebooku"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                aria-label="Paintball Kalisz na Instagramie"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                aria-label="Paintball Kalisz na YouTube"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                aria-label="Paintball Kalisz na TikToku"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.4a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        
        <div className="mt-12 pt-8 border-t border-[#1b2024] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#717b84]">
          <p>© Paintball Kalisz - wszelkie prawa zastrzeżone.</p>
          <p>
            Design &amp; realizacja:{' '}
            <a
              href="https://patryktomczyk.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
            >
              patryktomczyk.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
