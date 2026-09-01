import React, { useState } from 'react';
import { Phone, MapPin, Calendar, ExternalLink, Send, CheckCircle2, MessageSquare, Mail } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import { PHONE_NUMBER, CONTACT_EMAIL, BOOKING_URL, GOOGLE_MAPS_URL, LOCATION_NAME } from '../data/offerData';
import { ContactFormData } from '../types';

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setError('Wymagana jest zgoda na przetwarzanie danych w celu kontaktu.');
      return;
    }

    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        consent: false,
      });
    }, 600);
  };

  return (
    <div className="bg-[#131618] text-[#e5e7eb] min-h-screen">
      <SEO
        title="Kontakt | Paintball Kalisz"
        description="Skontaktuj się z Paintball Kalisz: telefonicznie (+48 725 699 998), zarezerwuj online lub wyślij zapytanie przez formularz. Sprawdź dojazd na mapie!"
      />

      
      <section className="py-16 sm:py-20 border-b border-[#20272c] bg-[#161a1d]">
        <Reveal immediate className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f59e0b]">
            Jesteśmy do Twojej dyspozycji
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em]">
            Kontakt i <span className="text-[#f59e0b]">Rezerwacje</span>
          </h1>
          <p className="text-base sm:text-lg text-[#9ca3af] leading-relaxed max-w-2xl mx-auto">
            Masz pytania dotyczące poligonu, spływów kajakowych lub chcesz ustalić szczegóły imprezy? Zadzwoń, napisz lub skorzystaj z systemu rezerwacji.
          </p>
        </Reveal>
      </section>

      
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            
            <Reveal className="lg:col-span-5 space-y-8">
              
              
              <div className="bg-[#181d21] border border-[#242b30] rounded-xl p-6 sm:p-8 space-y-6">
                <img
                  src="/images/logo.png?v=2"
                  alt="Paintball Kalisz"
                  width={112}
                  height={112}
                  className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
                />
                <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-[#f3f4f6] flex items-center">
                  <Phone className="w-5 h-5 mr-2.5 text-[#f59e0b]" />
                  <span>Rezerwacje</span>
                </h2>

                <div className="flex flex-col gap-3">
                  <p className="text-sm text-[#9ca3af]">
                    Rezerwacje telefoniczne lub poprzez formularz online.
                  </p>

                  <a
                    href="tel:+48725699998"
                    className="block text-2xl font-extrabold text-[#f59e0b] hover:text-[#fbbf24] transition-colors"
                  >
                    {PHONE_NUMBER}
                  </a>

                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="block text-sm sm:text-base font-medium text-[#e5e7eb] hover:text-[#f59e0b] transition-colors break-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#f59e0b] shrink-0" />
                      <span>{CONTACT_EMAIL}</span>
                    </span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#22292f]">
                  <a
                    id="contact-booking-btn"
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display w-full flex items-center justify-center px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-colors shadow-sm"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>REZERWACJE ONLINE</span>
                    <ExternalLink className="w-4 h-4 ml-1.5" />
                  </a>
                </div>
              </div>

              
              <div className="bg-[#181c1f] border border-[#242b30] rounded-xl p-6 space-y-4">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-[#f3f4f6]">
                  Godziny rozgrywek
                </h3>
                <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
                  Rozgrywki prowadzimy przez 7 dni w tygodniu po wcześniejszej rezerwacji terminu. Godziny dostosowujemy indywidualnie do potrzeb grupy (w tym gry zmierzchowe i nocne lasertag).
                </p>
              </div>

            </Reveal>

            
            <Reveal delay={0.08} className="lg:col-span-7 bg-[#181d21] border border-[#242b30] rounded-xl p-6 sm:p-10">
              <div className="mb-6 space-y-2">
                <h2 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] text-[#f3f4f6] flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-[#f59e0b]" />
                  <span>Napisz do nas</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#9ca3af]">
                  Wypełnij poniższy formularz - odpowiemy najszybciej jak to możliwe.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-lg bg-[#15231b] border border-[#225032] text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#22c55e] mx-auto" />
                  <h3 className="text-lg font-bold text-[#f3f4f6]">
                    Dziękujemy za wiadomość!
                  </h3>
                  <p className="text-sm text-[#9ca3af] max-w-md mx-auto">
                    Twoje zapytanie zostało przesłane. Skontaktujemy się z Tobą telefonicznie lub mailowo w celu omówienia szczegółów.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#f3f4f6] bg-[#1e262b] hover:bg-[#283138] rounded-md transition-colors"
                  >
                    Wyślij kolejną wiadomość
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded bg-[#381d1d] border border-[#6b2c2c] text-xs text-[#fca5a5]">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#9ca3af] mb-1.5">
                        Imię i nazwisko *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="np. Jan Kowalski"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#131618] border border-[#2a333a] focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] text-[#f3f4f6] text-sm placeholder-[#5a646d] outline-none transition-colors"
                      />
                    </div>

                    
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#9ca3af] mb-1.5">
                        Numer telefonu *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+48 000 000 000"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#131618] border border-[#2a333a] focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] text-[#f3f4f6] text-sm placeholder-[#5a646d] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#9ca3af] mb-1.5">
                        Adres e-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="twoj@email.pl"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#131618] border border-[#2a333a] focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] text-[#f3f4f6] text-sm placeholder-[#5a646d] outline-none transition-colors"
                      />
                    </div>

                    
                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-[#9ca3af] mb-1.5">
                        Temat zapytania
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#131618] border border-[#2a333a] focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] text-[#f3f4f6] text-sm outline-none transition-colors"
                      >
                        <option value="">Wybierz temat...</option>
                        <option value="Paintball">Paintball</option>
                        <option value="Paintball Light">Paintball Light</option>
                        <option value="Paintball dla dzieci">Paintball dla dzieci</option>
                        <option value="Lasertag">Lasertag</option>
                        <option value="Gelblaster">Gelblaster</option>
                        <option value="Arrowtag">Arrowtag</option>
                        <option value="Axe Master">Axe Master</option>
                        <option value="Kajaki">Spływy kajakowe Prosną</option>
                        <option value="Impreza firmowa / Integracja">Impreza firmowa / Integracja</option>
                        <option value="Inne">Inne zapytanie</option>
                      </select>
                    </div>
                  </div>

                  
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#9ca3af] mb-1.5">
                      Wiadomość *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Napisz orientacyjny termin, liczbę osób lub Twoje pytania..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#131618] border border-[#2a333a] focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] text-[#f3f4f6] text-sm placeholder-[#5a646d] outline-none transition-colors resize-none"
                    />
                  </div>

                  
                  <div className="flex items-start space-x-2.5 pt-1">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded border-[#2a333a] bg-[#131618] text-[#f59e0b] focus:ring-[#f59e0b]"
                    />
                    <label htmlFor="consent" className="text-xs text-[#8b949e] leading-snug cursor-pointer select-none">
                      Wyrażam zgodę na przetwarzanie podanych danych osobowych w celu kontaktu zwrotnego i obsługi zapytania przez Paintball Kalisz.
                    </label>
                  </div>

                  
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="font-display w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#131618] bg-[#f59e0b] hover:bg-[#d97706] disabled:opacity-50 rounded-md transition-colors cursor-pointer"
                    >
                      {loading ? (
                        <span>Wysyłanie...</span>
                      ) : (
                        <>
                          <span>Wyślij wiadomość</span>
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </Reveal>

          </div>
        </div>
      </section>

      
      <section id="mapa-sekcja" className="py-16 sm:py-20 bg-[#161a1d] border-t border-[#20272c]">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#f59e0b]">
                Jak do nas dotrzeć
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f4f6] uppercase tracking-[0.06em] mt-1">
                Lokalizacja
              </h2>
              <p className="text-sm text-[#9ca3af] mt-1 max-w-xl">
                {LOCATION_NAME} (Współrzędne GPS: 51.7341049, 18.1495421)
              </p>
            </div>

            <a
              id="open-google-maps-btn"
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center justify-center px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#f3f4f6] bg-[#1f262b] hover:bg-[#283138] border border-[#2d373f] rounded-md transition-colors shrink-0"
            >
              <MapPin className="w-4 h-4 mr-2 text-[#f59e0b]" />
              <span>OTWÓRZ W GOOGLE MAPS</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-60" />
            </a>
          </div>

          
          <div className="w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden border border-[#242b30] shadow-inner bg-[#181d21] relative">
            <iframe
              title="Mapa dojazdu Paintball Kalisz"
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2460.672520658793!2d18.1469672!3d51.7341049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ac5f756073809%3A0xa1969a58b68aa4a0!2sPaintball%20Kalisz%20%7C%20Kajaki%20Prosna%20%7C%20Lasertag%20%7C%20%C5%81ucznictwo%20%7C%20Atrakcje%20dla%20dzieci!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.05) brightness(0.95)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

        </Reveal>
      </section>

    </div>
  );
}
