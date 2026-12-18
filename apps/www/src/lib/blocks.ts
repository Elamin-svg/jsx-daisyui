export type BlockEntry = {
  /** Preview name, matches the file name in registry/blocks/react/<category>. */
  name: string;
  title: string;
  description: string;
};

export type BlockCategory = {
  /** URL segment and folder name in registry/blocks/react. */
  slug: string;
  /** Search phrase for titles and headings, e.g. "pricing table". */
  keyword: string;
  title: string;
  description: string;
  blocks: BlockEntry[];
};

export const blockCategories: BlockCategory[] = [
  {
    slug: "navbar",
    keyword: "navbar",
    title: "Navbars",
    description: "Top navigation with menus, actions and mobile dropdowns.",
    blocks: [
      { name: "block-navbar-simple", title: "Simple", description: "Logo on the left, links and one action on the right." },
      { name: "block-navbar-centered", title: "Centered links", description: "Links in the middle, sign-in and sign-up on the right." },
      { name: "block-navbar-split", title: "Centered logo", description: "Links on the left, the logo in the middle, search and cart on the right." },
      { name: "block-navbar-hamburger", title: "Menu button", description: "A menu button on every screen size that opens large links with descriptions." },
      { name: "block-navbar-mega", title: "Mega menu", description: "A product dropdown with icons, descriptions and a featured card." },
    ],
  },
  {
    slug: "hero",
    keyword: "hero section",
    title: "Heroes",
    description: "The first section of a page: a headline, a call to action and an image.",
    blocks: [
      { name: "block-hero", title: "Hero with signup", description: "A centered hero with an email signup form and a row of key numbers." },
      { name: "block-hero-newsletter", title: "Hero with newsletter", description: "A centered heading with an email signup, reader avatars and a wide image below." },
      { name: "block-hero-showcase", title: "Hero with split heading", description: "The heading and the call to action side by side, over a full-bleed photo." },
      { name: "block-hero-overlap", title: "Hero with overlapping images", description: "Copy and a checklist next to two overlapping photos and a rating card." },
      { name: "block-hero-overlay", title: "Hero over an image", description: "Text on a full photo with a gradient scrim and a video tour card." },
      { name: "block-hero-collage", title: "Hero with photo collage", description: "A centered heading framed by tilted photos, which become a scroll row on small screens." },
    ],
  },
  {
    slug: "features",
    keyword: "feature section",
    title: "Features",
    description: "Explain what the product does with grids, lists, cards and images.",
    blocks: [
      { name: "block-features", title: "Feature grid", description: "Six features with icons in a responsive grid under a section heading." },
      { name: "block-features-split", title: "Text and image", description: "A feature with two key numbers and actions next to a square image." },
      { name: "block-features-list", title: "Icon list", description: "Three features with icons beside a tall image." },
      { name: "block-features-cards", title: "Image cards", description: "Three cards with an inset image, a title and a link." },
      { name: "block-features-bento", title: "Bento grid", description: "One large tile with a browser mockup and two smaller tiles." },
    ],
  },
  {
    slug: "logos",
    keyword: "logo cloud",
    title: "Logos",
    description: "Show who already uses the product.",
    blocks: [
      { name: "block-logos-row", title: "Logo row", description: "A single centered row of logos under one line of text." },
      { name: "block-logos-grid", title: "Logo grid", description: "Eight logos on tiles in a four-column grid." },
      { name: "block-logos-marquee", title: "Scrolling logos", description: "An endless row of logos that pauses on hover and respects reduced motion." },
      { name: "block-logos-split", title: "Text and logos", description: "A heading and a button next to a grid of logos split by hairlines." },
      { name: "block-logos-results", title: "Logos with results", description: "Linked customer cards, each with a logo and one result." },
    ],
  },
  {
    slug: "stats",
    keyword: "stats section",
    title: "Stats",
    description: "Key numbers, from a simple row to goals with progress bars.",
    blocks: [
      { name: "block-stats-row", title: "Stat row", description: "Four stats in one bar under a centered heading." },
      { name: "block-stats-split", title: "Text and stats", description: "A heading on the left and four large numbers on the right." },
      { name: "block-stats-cards", title: "Stat cards", description: "Three tall cards in different colors with one number each." },
      { name: "block-stats-image", title: "Image and stats", description: "A photo with a floating number next to a list of stats." },
      { name: "block-stats-progress", title: "Goals", description: "Goals with progress bars and current and target values." },
    ],
  },
  {
    slug: "testimonials",
    keyword: "testimonial",
    title: "Testimonials",
    description: "Quotes and reviews from customers.",
    blocks: [
      { name: "block-testimonials-quote", title: "Single quote", description: "One large quote with a rating, avatar and company." },
      { name: "block-testimonials-grid", title: "Review grid", description: "Three review cards with ratings and avatars." },
      { name: "block-testimonials-split", title: "Portrait and quote", description: "A tall portrait next to a quote and two results." },
      { name: "block-testimonials-masonry", title: "Masonry wall", description: "Short and long quotes in balanced columns." },
      { name: "block-testimonials-carousel", title: "Carousel", description: "A swipeable row of reviews where the next card peeks in." },
    ],
  },
  {
    slug: "pricing",
    keyword: "pricing table",
    title: "Pricing",
    description: "Plans, prices and comparisons.",
    blocks: [
      { name: "block-pricing", title: "Three plans", description: "Three plans side by side, with the recommended plan highlighted." },
      { name: "block-pricing-toggle", title: "Monthly or yearly", description: "Three plans with a switch between monthly and yearly prices." },
      { name: "block-pricing-single", title: "Single plan", description: "One plan with everything it includes and the price in a side panel." },
      { name: "block-pricing-comparison", title: "Comparison table", description: "Plans as columns and features as rows, with actions at the bottom." },
      { name: "block-pricing-two", title: "Two plans", description: "A free and a paid plan with a strip for group plans below." },
    ],
  },
  {
    slug: "faq",
    keyword: "FAQ section",
    title: "FAQ",
    description: "Answer common questions before people ask them.",
    blocks: [
      { name: "block-faq-accordion", title: "Accordion", description: "A centered accordion with a contact prompt below." },
      { name: "block-faq-split", title: "Heading and accordion", description: "A sticky heading and button next to an accordion." },
      { name: "block-faq-grid", title: "Question grid", description: "All answers visible in a three-column grid." },
      { name: "block-faq-icons", title: "Questions with icons", description: "Centered questions, each with an icon." },
      { name: "block-faq-contact", title: "Accordion and contact", description: "An accordion next to a card for booking a call." },
    ],
  },
  {
    slug: "cta",
    keyword: "call to action",
    title: "Call to action",
    description: "Sections that ask for the next step.",
    blocks: [
      { name: "block-cta-split", title: "Text and image", description: "A heading and two buttons next to an image." },
      { name: "block-cta-newsletter", title: "Newsletter", description: "An email signup inside a tinted panel." },
      { name: "block-cta-banner", title: "Image banner", description: "Centered text and buttons over a dimmed photo." },
      { name: "block-cta-card", title: "Colored card", description: "A primary-colored card with the text on one side and actions on the other." },
      { name: "block-cta-app", title: "App download", description: "Store buttons next to a phone mockup that bleeds off the bottom." },
    ],
  },
  {
    slug: "team",
    keyword: "team section",
    title: "Team",
    description: "Introduce the people behind the product.",
    blocks: [
      { name: "block-team-grid", title: "Photo grid", description: "Eight people with square photos in a four-column grid." },
      { name: "block-team-avatars", title: "Avatars", description: "Round avatars with a hiring card in the last slot." },
      { name: "block-team-list", title: "List", description: "A heading next to a linked list of partners." },
      { name: "block-team-cards", title: "Bio cards", description: "Cards with a photo, short bio and contact links." },
      { name: "block-team-founders", title: "Founders", description: "Two founders with larger photos and longer bios." },
    ],
  },
  {
    slug: "contact",
    keyword: "contact form",
    title: "Contact",
    description: "Forms and details for getting in touch.",
    blocks: [
      { name: "block-contact-form", title: "Form", description: "A centered form with name, email, message and consent." },
      { name: "block-contact-split", title: "Details and form", description: "Email, phone and address next to a form with a topic picker." },
      { name: "block-contact-cards", title: "Channels", description: "Three cards that route people to sales, support or press." },
      { name: "block-contact-locations", title: "Locations", description: "Office cards with a photo, address, hours and directions." },
      { name: "block-contact-faq", title: "Form and FAQ", description: "A short form next to the questions people ask first." },
    ],
  },
  {
    slug: "footer",
    keyword: "footer",
    title: "Footers",
    description: "The bottom of every page: links, legal and contact details.",
    blocks: [
      { name: "block-footer-columns", title: "Link columns", description: "Logo and tagline, three link columns and a legal bar." },
      { name: "block-footer-newsletter", title: "With newsletter", description: "A newsletter panel above the link columns." },
      { name: "block-footer-centered", title: "Centered", description: "Logo, links, social icons and copyright on one centered axis." },
      { name: "block-footer-wordmark", title: "Big wordmark", description: "A dark footer that ends in an oversized wordmark." },
      { name: "block-footer-contact", title: "With contact details", description: "Address, phone and opening hours for a local business." },
    ],
  },
  {
    slug: "auth",
    keyword: "login and signup",
    title: "Authentication",
    description: "Sign in, sign up and verification screens.",
    blocks: [
      { name: "block-login", title: "Login", description: "A sign-in card with a social login, email and password fields." },
      { name: "block-auth-signup", title: "Sign up", description: "A sign-up card with name, email, password and terms." },
      { name: "block-auth-split", title: "Split sign-in", description: "A sign-in form next to a photo with a customer quote." },
      { name: "block-auth-magic", title: "Magic link", description: "An email-only sign-in that confirms where the link was sent." },
      { name: "block-auth-otp", title: "Verification code", description: "Six code boxes that advance as you type and accept a pasted code." },
    ],
  },
];

export function getBlockCategory(slug: string): BlockCategory | undefined {
  return blockCategories.find((category) => category.slug === slug);
}

/** Component names a block imports from "@/components/ui/<name>". */
export function getBlockComponents(source: string | undefined): string[] {
  if (!source) return [];
  const names = new Set<string>();
  for (const match of source.matchAll(/["']@\/components\/ui\/([\w-]+)["']/g)) {
    names.add(match[1]);
  }
  return [...names].sort();
}
