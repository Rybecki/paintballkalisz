export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  descriptionParagraphs?: string[];
  tagline?: string;
  features: string[];
  category: string;
  suitableFor: string;
  priceNote: string;
  imageAlt: string;
  imageSrc?: string;
  logoSrc?: string;
  ribbon?: string;
  ribbonTone?: 'green' | 'orange';
  filters: string[];
  /** Krótka notka na kafelku (np. grupa wiekowa) */
  cardNote?: string;
}

export interface KayakRoute {
  id: string;
  title: string;
  accent: 'green' | 'blue' | 'red';
  difficultyLabel: string;
  duration: string;
  lead?: string;
  idealFor?: string[];
  onRoute: string[];
  body: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface OfferFilter {
  id: string;
  label: string;
  group?: 'Grupa wiekowa' | 'Temat imprezy';
}

export interface PricePackage {
  id: string;
  name: string;
  price: string;
  unit?: string;
  badge?: string;
  ribbon?: string;
  features: string[];
}

export interface PricingGroup {
  id: string;
  title: string;
  subtitle?: string;
  serviceSlug?: string;
  packages: PricePackage[];
  footnote?: string;
}

export interface ExtraOption {
  name: string;
  price: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}
