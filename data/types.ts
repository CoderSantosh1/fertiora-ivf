export type Link = { label: string; href: string };

export type NavItem = {
  label: string;
  href?: string;
  children?: Link[];
};

export type Heading = { eyebrow?: string; title: string; accent?: string };
export type Metadata = { title: string };
export type Step = { title: string; text: string };
export type Band = { image: string; title: string; accent: string; button: { label: string; href: string } };
export type Stat = { value: string; label: string };
export type Picture = { image: string; imageAlt: string };

export type PageBanner = {
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  breadcrumbs?: { label: string; href?: string }[];
  /** the taller home page banner */
  tall?: boolean;
};

/* ---------- common (used on every page) ---------- */
export type HeaderData = {
  logoText: string;
  tagline: string;
  navigation: NavItem[];
  cta: Link;
  labels: { mainNav: string; openMenu: string; closeMenu: string; logoHome: string };
};

export type FooterData = {
  logoText: string;
  description: string;
  phone: string;
  phoneHref: string;
  email: string;
  socials: { label: string; icon: string; href: string }[];
  columns: { title: string; links: Link[] }[];
  contact: { title: string; address: string };
  image: string;
  imageAlt: string;
  bottomLinks: Link[];
  copyright: { text: string; platform: string; platformHref: string };
};

export type CommonData = {
  Metadata: { title: string; titleTemplate: string; description: string; language: string };
  Labels: { breadcrumbHome: string; breadcrumbAria: string; ratingAria: string };
  Icons: { address: string; phone: string; hours: string; email: string; check: string; star: string; badges: Record<string, string>; social: Record<string, string> };
  Header: HeaderData;
  Footer: FooterData;
  CtaBanner: { eyebrow: string; text: string; image: string; title: string; accent: string; primary: Link; secondary: Link };
  NotFound: { code: string; title: string; image: string; button: Link };
};

/* ---------- shared collections ---------- */
export type Detail = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  intro: string;
  icon: string;
  image: string;
  highlights: string[];
  steps: Step[];
  idealFor: string[];
};

export type Doctor = { name: string; role: string; years: string; bio: string; image: string };
export type Location = { city: string; address: string; phone: string; hours: string; flagship: boolean; image: string };
export type Testimonial = { name: string; text: string; note: string; treatment: string; image: string; avatar?: string; rating: number };
export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  read: string;
  excerpt: string;
  image: string;
  body: string[];
  author?: string;
  authorRole?: string;
  authorImage?: string;
};

export type SharedData = {
  treatments: Detail[];
  services: Detail[];
  doctors: Doctor[];
  locations: Location[];
  testimonials: Testimonial[];
  posts: Post[];
  faqs: { q: string; a: string }[];
};

/* ---------- pages ---------- */
type BannerPage = { Metadata: Metadata; PageBanner: PageBanner };

export type CardsPage = BannerPage & {
  Cards: Heading & { items: { title: string; text: string; image: string; href?: string }[] };
};

export type DetailPage = {
  Metadata: Metadata;
  eyebrow: string;
  breadcrumb: string;
  button: Link;
  steps: Heading;
  more: Heading;
  ideal: { title: string; accent: string };
};

export type ContactFormData = {
  labels: { name: string; email: string; phone: string; interest: string; message: string };
  interests: string[];
  submit: string;
  success: { icon: string; title: string; text: string };
};

export type BookingFormData = {
  labels: Record<"treatment" | "clinic" | "date" | "time" | "name" | "phone" | "email", string>;
  treatments: string[];
  slots: string[];
  submit: string;
  success: { icon: string; title: string; text: string };
};

export type PagesData = {
  "book-consultation": Picture & { Metadata: { title: string }; eyebrow: string; title: string; accent: string; text: string; steps: string[]; Form: BookingFormData };
  home: {
    Hero: PageBanner;
    About: Heading & Picture & { inset: string; text: string; badges: { icon: string; label: string }[]; button: Link };
    Treatments: Heading;
    Stats: { items: Stat[] };
    Gallery: Heading & { items: { image: string; label: string }[]; tour: { title: string; label: string; href: string } };
    Services: Heading & Picture & { text: string; button: Link; badge: string; team: { title: string; members: string[] }; active: number; items: { title: string; text: string; href: string }[] };
    Testimonials: Heading & { score: string; caption: string; previous: string; next: string };
    Blog: Heading & { button: Link; readMore: string; limit: number };
  };
  about: BannerPage & {
    Story: Heading & Picture & { text: string; button: Link; stats: Stat[] };
    Values: Heading & { items: { title: string; text: string; image: string }[] };
  };
  doctors: BannerPage & { Band: Band };
  "treatment-detail": DetailPage;
  "service-detail": DetailPage;
  gallery: BannerPage;
  "why-choose-us": CardsPage;
  "care-programs": CardsPage;
  faqs: BannerPage & Picture;
  testimonials: BannerPage;
  contact: BannerPage & Picture & { email: string; Form: ContactFormData; Locations: { title: string; accent: string; flagshipLabel: string; button: Link } };
  blog: BannerPage & { readMore: string };
  legal: { bannerImage: string; note: string; items: { slug: string; title: string; text: string[] }[] };
  "blog-detail": { backLink: Link; author: string; relatedTitle: string };
};

export type SiteData = {
  common: CommonData;
  shared: SharedData;
  pages: PagesData;
};
