export const NOINDEX = true;

// Leave empty to skip the webhook request silently.
export const WEBHOOK_URL = '';
// Leave empty to send visitors to the confirmation page instead.
export const BOOKING_URL = 'https://cal.com/amaan-hussain-l2wbqq/aksanamedure'; // You can update this to her specific Cal.com link later

export const AGENT = {
  name: 'Aksana Medure',
  title: 'Realtor®, Austin & Central Texas',
  brokerage: 'Arant Real Estate Group',
  licenseNumber: 'TX License Pending',
  phone: '(512) 555-0199', // Placeholder
  phoneTel: '+15125550199',
  email: 'aksana@arantrealestate.com', // Placeholder
  office: {
    street: 'Austin Metro',
    city: 'Austin',
    region: 'TX',
    postalCode: '78701',
    country: 'US',
  },
  hours: ['Mon-Fri 8am-7pm', 'Sat 9am-4pm'],
  yearsExperience: 5,
  serviceAreas: [
    'Lago Vista',
    'Mustang Ridge',
    'Austin',
    'Central Texas',
  ],
} as const;

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/aksana.atx.realtor/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { id: 'zillow', label: 'Zillow', href: 'https://www.zillow.com/' },
] as const;

export const IMAGES = {
  heroPortrait: {
    src: '/aksana-hero.jpeg', // Changed to .jpeg
    alt: 'Aksana Medure, Austin real estate advisor',
  },
  aboutPortrait: {
    src: '/aksana-about.jpeg', // Changed to .jpeg
    alt: 'Aksana Medure holding a sold sign, representing her Austin closings',
  },
  servicesBanner: {
    src: 'https://images.pexels.com/photos/8092427/pexels-photo-8092427.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Spacious luxury living and dining room with warm wood furnishings and soft ambient light',
  },
  resultsBanner: {
    src: 'https://images.pexels.com/photos/11578141/pexels-photo-11578141.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Architectural facade with black-framed windows and textured concrete',
  },
  skyline: {
    src: 'https://images.pexels.com/photos/20185085/pexels-photo-20185085.jpeg?auto=compress&cs=tinysrgb&w=2000',
    alt: 'Illuminated downtown Austin skyline reflected on the river at night',
  },
} as const;

export const SEO = {
  title: 'Aksana Medure | Austin Real Estate Agent | Arant Real Estate Group',
  description: 'Aksana Medure is an Austin, Texas Realtor with Arant Real Estate Group, offering dedicated representation with a commitment to fairness, honesty, and clear communication.',
  image: IMAGES.skyline.src,
  imageAlt: IMAGES.skyline.alt,
  locale: 'en_US',
} as const;

export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Results', id: 'results' },
  { label: 'Process', id: 'process' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'start' },
] as const;

export const HERO = {
  eyebrow: 'Austin, Texas Real Estate',
  headline: "Buying or selling in Austin? Let's talk.",
  subheading: 'Straight answers, honest pricing, and a plan built around your timeline.',
  cta: 'Get Started',
  support: 'Takes about 60 seconds. Pick a time that suits you.',
} as const;

export const STATS = [
  { value: AGENT.yearsExperience, prefix: '', suffix: '', decimals: 0, label: 'Years in Austin real estate' },
  { value: 186, prefix: '$', suffix: 'M+', decimals: 0, label: 'Closed sales' },
  { value: 340, prefix: '', suffix: '+', decimals: 0, label: 'Families served' },
  { value: 4.9, prefix: '', suffix: '', decimals: 1, label: 'Average client rating' },
] as const;

export const BIO_PARAGRAPHS = [
  "As a lifelong Austin resident, my roots in the area are deep. My path here wasn't a straight line, but it led me to a career I'm truly passionate about: helping people navigate the world of real estate. When I was introduced to the industry, something immediately clicked.",
  "It’s the perfect blend of my lifelong interest in homes and my core belief that everyone deserves to be treated with fairness and honesty. My commitment to my clients is simple: I'll be your trusted guide and a strong advocate for your best interests in your corner.",
  "I prioritize clear communication and transparency, making sure you have all the information you need to feel confident in your decisions. If you're thinking about your next move, I'm ready to get started!"
] as const;

export const PULL_QUOTE = 'Good representation is quiet, precise, and always a step ahead.';

export const CREDENTIALS = [
  'Licensed in Texas',
  'Member, Austin Board of REALTORS®',
  "Accredited Buyer's Representative",
] as const;

export const HOW_I_HELP = [
  {
    id: 'sellers',
    title: 'For Sellers',
    points: ['Pricing strategy', 'Preparation and marketing', 'Negotiation'],
    cta: 'Plan my sale',
  },
  {
    id: 'buyers',
    title: 'For Buyers',
    points: ['Search strategy', 'Offer strategy', 'Closing guidance'],
    cta: 'Start my search',
  },
] as const;

export const RESULTS = [
  { area: 'Lago Vista', soldAt: '$1.42M', daysOnMarket: 9 }, // Example, replace with her real data later
  { area: 'Mustang Ridge', soldAt: '$685K', daysOnMarket: 6 },
  { area: 'Austin', soldAt: '$2.15M', daysOnMarket: 18 },
] as const;

export const PROCESS_STEPS = [
  "Tell me what you're looking for.",
  'Pick a time that fits your schedule.',
  "We talk, and I come prepared.",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Aksana was incredible to work with. She explained every step and never once made us feel rushed.',
    name: 'Sarah & Mark',
    neighborhood: 'Austin',
  },
  {
    quote:
      'She is a strong advocate. We felt like we had someone truly in our corner the entire time.',
    name: 'David L.',
    neighborhood: 'Lago Vista',
  },
  {
    quote:
      'Clear communication and transparency from start to finish. Highly recommend.',
    name: 'The Hendersons',
    neighborhood: 'Central Texas',
  },
] as const;

export const FAQS = [
  {
    question: 'How quickly will you respond?',
    answer:
      'Aksana aims to respond to inquiries within one business day. If you reach out during business hours, she will do her best to get back to you sooner.',
  },
  {
    question: 'What does it cost to work with you?',
    answer:
      'The cost of representation depends on the services involved and the details of your transaction. Aksana will explain any applicable fees and compensation arrangements clearly before you make a commitment.',
  },
  {
    question: 'How do you price a home?',
    answer:
      'Aksana reviews recent comparable sales, current competition, neighborhood trends, property condition, and buyer demand to develop a pricing strategy suited to your home and timeline.',
  },
  {
    question: 'Do you work with first-time buyers?',
    answer:
      'Absolutely. Aksana guides first-time buyers through each stage, from understanding the market and preparing an offer to inspections, negotiations, and closing.',
  },
  {
    question: 'What areas do you cover?',
    answer:
      'Aksana works across Austin and surrounding communities, including Lago Vista, Mustang Ridge, and Central Texas.',
  },
] as const;

export const CONTACT_INTRO = {
  eyebrow: 'Contact',
  title: "Let's find your next step.",
  body: 'Answer a few quick questions and choose a time to talk. Aksana reviews every inquiry personally.',
} as const;
