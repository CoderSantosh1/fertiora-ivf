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
  variant?: string; // "pill" (default) | "full" | "arch" | "collage" | "center"
  gallery?: string[];
  hideButton?: boolean;
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  breadcrumbs: { label: string; href?: string }[];
};

/* ---------- common (used on every page) ---------- */
export type HeaderData = {
  logoText: string;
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
  CtaBanner: { image: string; title: string; accent: string; primary: Link; secondary: Link };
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
export type Testimonial = { name: string; text: string; note: string; treatment: string; image: string; rating: number };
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
  processSteps: (Step & { image: string })[];
  successRates: { age: string; rate: number }[];
};

/* ---------- pages ---------- */
type BannerPage = { Metadata: Metadata; PageBanner: PageBanner };

export type DetailPage = {
  Metadata: Metadata;
  bannerImage: string;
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
  "book-consultation": Picture & { Metadata: { title: string }; eyebrow: string; title: string; accent: string; steps: string[]; Form: BookingFormData };
  home: {
    Hero: { button: Link; previous: string; next: string; play: string; pause: string; slides: { image: string; title: string; alt: string }[] };
    About: Heading & Picture & { text: string; badges: { icon: string; label: string }[]; button: Link };
    Treatments: Heading;
    Stats: { items: Stat[] };
    Process: Heading & { button: Link; steps: (Step & { image: string })[] };
    Services: Heading & Picture & { rows: { slug: string; text: string; image: string }[] };
    Testimonials: Heading & { text: string; button: Link; previous: string; next: string; goTo: string };
    Blog: Heading & { button: Link; readMore: string; limit: number };
  };
  about: BannerPage & {
    Story: Heading & Picture & { text: string; button: Link; stats: Stat[] };
    Values: Heading & { items: { title: string; text: string; image: string }[] };
  };
  doctors: BannerPage & { Band: Band };
  "treatment-detail": DetailPage;
  "service-detail": DetailPage;
  "ivf-process": BannerPage & { Band: Band };
  "success-rates": BannerPage & Picture & { disclaimer: string };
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
