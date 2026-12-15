const live = 'https://example.com';

export const site = {
  name: 'Ziad Alaa',
  monogram: 'ZA.',
  location: 'Cairo, Egypt',
  role: 'Freelance web developer',
  email: 'ziadalaa9617@gmail.com',
  whatsapp: '201273639346',
  whatsappBase: 'https://wa.me/',
  seo: {
    title: 'Ziad Alaa — Freelance Web Developer in Cairo',
    description: 'Ziad Alaa builds fast websites for clinics, restaurants, gyms, real estate businesses and online stores that want more bookings and customers.',
    icon: '/src/assets/favicon.svg',
  },
  navigation: [
    { label: 'Work', href: '#work' }, { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
  ],
  links: { home: '#top', main: '#main', work: '#work', contact: '#contact' },
  labels: {
    skip: 'Skip to content', nav: 'Main navigation', open: 'Menu', close: 'Close',
    contact: 'Let’s talk', work: 'View work', whatsapp: 'WhatsApp me', live: 'View live',
    view: 'View', filter: 'Filter projects by category', pause: 'Pause industries',
    play: 'Play industries', back: 'Back to top', empty: 'No education projects in this selection.',
  },
  hero: {
    primaryProject: 'willow-dental',
    secondaryProject: 'kairo-wear',
    status: 'Available for new projects',
    headline: ['Good-looking', 'websites.', 'More bookings.'],
    intro: 'I build fast websites that help businesses get more bookings and customers.',
    preview: 'Preview the Willow Dental Studio project',
  },
  industries: ['Clinics', 'Restaurants', 'Fitness', 'Real Estate', 'E-commerce', 'Education'],
  work: {
    marker: '01 / Portfolio',
    title: 'Selected work',
    intro: 'Eight websites built around what customers need to do next.',
    filters: ['All', 'Healthcare', 'Food', 'Fitness', 'Real Estate', 'Photography', 'E-commerce', 'Education'],
    projects: [
      { id: 'willow-dental', name: 'Willow Dental Studio', category: 'Healthcare', summary: 'Helps patients find the right treatment and request an appointment.', tech: ['React', 'Vite'], image: 'willow-dental.jpg', alt: 'Willow Dental Studio homepage with a treatment room and appointment button', href: 'https://dental-clinic-five-alpha.vercel.app/'},
      { id: 'roast-and-co', name: 'Roast & Co', category: 'Food', summary: 'Gets café visitors from the menu to opening hours and directions.', tech: ['React', 'CSS'], image: 'roast-and-co.jpg', alt: 'Roast & Co café homepage with coffee photography', href: 'https://roast-cafe-ten.vercel.app' },
      { id: 'forge-fitness', name: 'Forge Fitness', category: 'Fitness', summary: 'Turns interest in personal training into coaching enquiries.', tech: ['React', 'Vite'], image: 'forge-fitness.jpg', alt: 'Forge Fitness coaching homepage with gym photography', href: 'https://coach-site-ruddy.vercel.app' },
      { id: 'nile-crest', name: 'Nile Crest Properties', category: 'Real Estate', summary: 'Gives buyers a quick route from a listing to a viewing request.', tech: ['React', 'CSS'], image: 'nile-crest.jpg', alt: 'Nile Crest Properties homepage featuring a contemporary home', href:'https://nile-crest.vercel.app'  },
      { id: 'karim-adel', name: 'Karim Adel Photography', category: 'Photography', summary: 'Lets clients browse places and landscapes and enquire about prints or commissions.', tech: ['React', 'Vite'], image: 'karim-adel.jpg', alt: 'Karim Adel Photography homepage with a cinematic desert landscape', href: 'https://studio-site-rouge.vercel.app' },
      { id: 'kairo-wear', name: 'Kairo Wear', category: 'E-commerce', summary: 'Lets shoppers browse streetwear and place an order on WhatsApp.', tech: ['React', 'WhatsApp'], image: 'kairo-wear.jpg', alt: 'Kairo Wear streetwear storefront with a shopping call to action', href: 'https://kairo-wear-store.vercel.app' },
      { id: 'lumina-skin', name: 'Lumina Skin Clinic', category: 'Healthcare', summary: 'Makes treatment information and booking available in Arabic and English.', tech: ['React', 'i18n', 'RTL'], image: 'lumina-skin.jpg', alt: 'Lumina Skin Clinic homepage with a language selector and booking button', href: 'https://lumina-skin-clinic-eta.vercel.app' },
      { id: 'horizon-school', name: 'Horizon Language School', category: 'Education', summary: 'Helps parents compare programs and start an application in Arabic or English.', tech: ['React', 'i18n', 'RTL'], image: 'horizon-school.jpg', alt: 'Horizon Language School homepage with programs and an application button', href: 'https://school-site-pi-snowy.vercel.app' },
    ],
  },
  services: {
    marker: '02 / Services',
    title: 'Website services',
    intro: 'Launch a business website, add booking or ordering, or get support for the site you already have.',
    quoteLabel: 'Request a quote',
    items: [
      {
        name: 'Business website',
        icon: 'browser',
        features: ['Website design and development', 'Responsive pages for phones and desktops', 'Contact forms and basic search setup'],
        quote: 'Hi Ziad, I’d like a quote for a business website. Can we discuss what my website needs?',
      },
      {
        name: 'Website with online booking or ordering',
        icon: 'calendar',
        features: ['Website design and development', 'Booking calendar or online ordering integration', 'Confirmation setup and a handover walkthrough'],
        quote: 'Hi Ziad, I’d like a quote for a website with online booking or ordering. Can we discuss the best setup for my business?',
      },
      {
        name: 'Ongoing care and support',
        icon: 'support',
        features: ['Content and site updates', 'Performance and maintenance checks', 'Help with website issues'],
        quote: 'Hi Ziad, I’d like a quote for ongoing care and support for my website. Can we discuss what’s included?',
      },
    ],
  },
  process: {
    marker: '03 / Process', title: 'From brief to launch',
    steps: [
      { name: 'Discover', description: 'We define who the site is for and what you want visitors to do.' },
      { name: 'Design', description: 'I shape the pages around your brand and share them for feedback.' },
      { name: 'Build', description: 'I develop the site and test it on phones, tablets and desktops.' },
      { name: 'Launch and Support', description: 'I help you launch and show you how to keep the site up to date.' },
    ],
  },
  about: {
    marker: '04 / About', title: 'Hi, I’m Ziad.',
    bio: 'I’m a freelance web developer in Cairo. I like working directly with business owners and making the decision to book, order or get in touch feel obvious.',
    image: 'ziad-portrait-placeholder.jpg', alt: 'Illustrative portrait for the about section',
    facts: [
      { label: 'Based in', value: 'Cairo, Egypt' },
      { label: 'Work with', value: 'Small businesses' },
      { label: 'Build with', value: 'React and Vite' },
    ],
  },
  contact: {
    marker: '05 / Contact', title: 'Let’s build your website.',
    intro: 'Tell me a little about your business and what you’d like the site to do.',
    name: 'Your name', message: 'What are you planning?', submit: 'Open in WhatsApp',
    draft: (name, message) => `Hi Ziad, I’m ${name}.\n\n${message}`,
  },
  footer: { credits: 'Photography via Pexels', creditsHref: 'https://www.pexels.com/' },
};

export const screenshotCopy = {
  'willow-dental': ['willow', 'WILLOW DENTAL STUDIO', 'A better reason\nto smile.', 'Book an appointment', 'TREATMENTS     THE STUDIO     CONTACT'],
  'roast-and-co': ['roast', 'ROAST & CO.', 'Coffee worth\nstaying for.', 'See the menu', 'COFFEE     MENU     FIND US'],
  'forge-fitness': ['forge', 'FORGE FITNESS', 'GET STRONGER.\nSTAY STRONG.', 'Start coaching', 'COACHING     ABOUT     APPLY'],
  'nile-crest': ['nile', 'NILE CREST PROPERTIES', 'Find a place\nto call home.', 'Browse properties', 'BUY     RENT     CONTACT'],
    'karim-adel': ['layla', 'KARIM ADEL PHOTOGRAPHY', 'Places worth\nthe journey.', 'See the work', 'WORK     SERVICES     CONTACT'],
  'kairo-wear': ['kairo', 'KAIRO WEAR', 'MADE FOR\nTHE STREET.', 'Shop the drop', 'NEW DROP     SHOP     BAG'],
  'lumina-skin': ['lumina', 'LUMINA SKIN CLINIC', 'Skin care,\nmade personal.', 'Book a visit', 'TREATMENTS     ABOUT     AR / EN'],
};