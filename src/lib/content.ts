export type Crumb = { name: string; path: string };

export type Card = {
  title: string;
  text?: string;
  href?: string;
  enquire?: boolean;
};

export type PageSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: Card[];
};

export type PageFaq = { question: string; answer: string };

export type PhoneCta = { label: string; tel: string; display: string };

export type PageContent = {
  path: string;
  title: string;
  description: string;
  /** When true, the title is used as-is and the layout template does not add the brand again. */
  absolute?: boolean;
  crumbs: Crumb[];
  eyebrow?: string;
  h1: string;
  intro: string[];
  image?: { src: string; alt: string };
  sections: PageSection[];
  faqs?: PageFaq[];
  related?: Card[];
  whatsapp: string;
  phones?: PhoneCta[];
  /** One short price/visa note, shown once near the end of the page. */
  quoteNote?: boolean;
};
