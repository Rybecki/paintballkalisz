import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crosshair, Shield, Target, Award, Compass, Waves } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceCardProps {
  key?: React.Key;
  service: ServiceItem;
  index?: number;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const getIcon = () => {
    switch (service.id) {
      case 'paintball':
        return <Crosshair className="w-8 h-8 text-[#f59e0b]" />;
      case 'paintball-light':
        return <Crosshair className="w-8 h-8 text-[#f59e0b]" />;
      case 'paintball-dzieci':
        return <Shield className="w-8 h-8 text-[#f59e0b]" />;
      case 'lasertag':
        return <Target className="w-8 h-8 text-[#f59e0b]" />;
      case 'gelblaster':
        return <Target className="w-8 h-8 text-[#f59e0b]" />;
      case 'arrowtag':
      case 'archery-tag':
        return <Award className="w-8 h-8 text-[#f59e0b]" />;
      case 'axe-master':
        return <Compass className="w-8 h-8 text-[#f59e0b]" />;
      case 'kajaki':
        return <Waves className="w-8 h-8 text-[#f59e0b]" />;
      default:
        return <Crosshair className="w-8 h-8 text-[#f59e0b]" />;
    }
  };

  if (service.imageSrc) {
    const ribbonBg = service.ribbonTone === 'green' ? 'bg-emerald-500' : 'bg-[#f59e0b]';

    return (
      <div
        id={`service-card-${service.id}`}
        className="group relative flex flex-col justify-end min-h-[340px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#262e34] hover:border-[#f59e0b]/60 shadow-sm hover:shadow-[0_8px_28px_rgba(245,158,11,0.28)] transition-all duration-300"
      >
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-[#f59e0b]/0 group-hover:bg-[#f59e0b]/35 transition-colors duration-300" />

        {service.ribbon && (
          <div
            className="pointer-events-none absolute top-0 left-0 z-20 w-32 h-32 overflow-hidden"
            aria-hidden="true"
          >
            <span className={`font-display absolute top-[1.35rem] left-[-2.1rem] flex w-[10.5rem] items-center justify-center -rotate-45 ${ribbonBg} py-1.5 text-center text-xs font-bold uppercase tracking-[0.1em] pl-[0.1em] leading-none text-white shadow-md`}>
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

        <div className="relative z-10 p-5 sm:p-6 space-y-3">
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

          <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.04em] text-[#f59e0b]">
            {service.title}
          </h3>

          <p className="text-sm leading-relaxed text-white/90 line-clamp-3">
            {service.shortDescription}
          </p>

          <Link
            to={`/oferta/${service.slug}`}
            className="inline-flex items-center gap-2 mt-1 px-4 py-2 text-sm font-semibold text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/15 hover:text-[#fbbf24] hover:border-[#fbbf24] rounded-md transition-colors"
          >
            <span>Sprawdź ofertę</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      id={`service-card-${service.id}`}
      className="group flex flex-col justify-between bg-[#181c1f] hover:bg-[#2a2116] border border-[#262e34] hover:border-[#f59e0b]/60 rounded-xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-[0_8px_28px_rgba(245,158,11,0.28)]"
    >
      <div>
        <div className="relative h-48 sm:h-52 bg-[#1c2226] border-b border-[#262e34] overflow-hidden">
          <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 w-14 h-14 rounded-full bg-[#131618] border border-[#2d363d] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-200 shadow-inner">
              {getIcon()}
            </div>
            <span className="relative z-10 text-xs font-semibold uppercase tracking-widest text-[#9ca3af]">
              {service.category}
            </span>
            <span className="relative z-10 text-[11px] text-[#6b7280] mt-1">
              [ Miejsce na zdjęcie ]
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-semibold uppercase tracking-[0.04em] text-[#f59e0b] mb-2.5">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#9ca3af] line-clamp-3">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <Link
          to={`/oferta/${service.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#f59e0b] bg-transparent border border-[#f59e0b] hover:bg-[#f59e0b]/10 hover:text-[#fbbf24] hover:border-[#fbbf24] rounded-md transition-colors"
        >
          <span>Sprawdź ofertę</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
