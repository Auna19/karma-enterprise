// Image asset mappings for the project
// All images are served from /assets/ (copied from Supporting documents)

export const ASSETS = {
  logo: '/assets/logo.jpeg',

  // CEO / Founder photos
  ceo: {
    main: '/assets/ceo/ceo-main.jpg',
    seated: '/assets/ceo/ceo-seated.jpg',
    formal: '/assets/ceo/ceo-formal.jpg',
    casual: '/assets/ceo/ceo-casual.jpg',
    extra: '/assets/ceo/ceo-extra.jpg',
  },

  // Event photos (hero + portfolio)
  events: {
    hero1: '/assets/images/event-hero-1.jpeg',      // Grand floral entrance
    hero2: '/assets/images/event-hero-2.jpeg',      // Luxury hall with beams
    arabic1: '/assets/images/event-arabic-1.jpeg',    // Arabic decor gold interior
    arabic2: '/assets/images/event-arabic-2.jpeg',    // Arabic arched backdrop
    arabic3: '/assets/images/event-arabic-3.jpeg',    // Arabian lanterns close-up
    arabic4: '/assets/images/event-arabic-4.jpeg',    // Arabic poufs golden
    arabic5: '/assets/images/event-arabic-5.jpeg',    // Arabic top-down
    arabic6: '/assets/images/event-arabic-6.jpeg',    // Arabic outdoor arch
    floral1: '/assets/images/event-floral-1.jpeg',    // Floral chandeliers pink
    floral2: '/assets/images/event-floral-2.jpeg',    // Pink garden with lights
    floral3: '/assets/images/event-floral-3.jpeg',    // Floral details
    floral4: '/assets/images/event-floral-4.jpeg',    // Hall with flowers
    decor1: '/assets/images/event-decor-1.jpeg',
    decor2: '/assets/images/event-decor-2.jpeg',
    decor3: '/assets/images/event-decor-3.jpeg',
    decor4: '/assets/images/event-decor-4.jpeg',
    decor5: '/assets/images/event-decor-5.jpeg',
    decor6: '/assets/images/event-decor-6.jpeg',
    decor7: '/assets/images/event-decor-7.jpeg',
    decor8: '/assets/images/event-decor-8.jpeg',
    decor9: '/assets/images/event-decor-9.jpeg',
    decor10: '/assets/images/event-decor-10.jpeg',
    decor11: '/assets/images/event-decor-11.jpeg',
    decor12: '/assets/images/event-decor-12.webp',
  },

  // Videos
  videos: {
    hero: '/assets/videos/hero.mp4',
    reel1: '/assets/videos/reel-1.mp4',
    reel2: '/assets/videos/reel-2.mp4',
    v1: '/assets/videos/event-video-1.mp4',
    v2: '/assets/videos/event-video-2.mp4',
    v3: '/assets/videos/event-video-3.mp4',
    v4: '/assets/videos/event-video-4.mp4',
    v5: '/assets/videos/event-video-5.mp4',
    v6: '/assets/videos/event-video-6.mp4',
    v7: '/assets/videos/event-video-7.mp4',
    v8: '/assets/videos/event-video-8.mp4',
    v9: '/assets/videos/event-video-9.mp4',
    v10: '/assets/videos/event-video-10.mp4',
    v11: '/assets/videos/event-video-11.mp4',
    v12: '/assets/videos/event-video-12.mp4',
    v13: '/assets/videos/event-video-13.mp4',
    v14: '/assets/videos/event-video-14.mp4',
    v15: '/assets/videos/event-video-15.mp4',
    v16: '/assets/videos/event-video-16.mp4',
  }
}

export const CONTACT = {
  email: 'Karmaabubakar00@gmail.com',
  phone: '+234 816 847 1875',
  phoneAlt: '',
  whatsapp: 'https://wa.me/2348168471875',
  instagram: 'https://www.instagram.com/karmaa_enterprise?jplx=NDZvajRyNGl5czNv',
  facebook: 'https://www.facebook.com/share/1EywyzXEQH/',
  tel: 'tel:+2348168471875',
  mailto: 'mailto:Karmaabubakar00@gmail.com',
}

export const SERVICES = [
  {
    id: 1,
    title: 'Wedding Planning',
    description: 'Your wedding day deserves every detail to be perfect. We plan and coordinate every element — from the first bloom to the final farewell — ensuring a seamlessly beautiful celebration of your love.',
    icon: '💍',
    category: 'weddings',
  },
  {
    id: 2,
    title: 'Corporate Events',
    description: 'Elevate your brand with professionally executed corporate events. We handle conferences, product launches, award ceremonies, and company celebrations with precision and style.',
    icon: '🏢',
    category: 'corporate',
  },
  {
    id: 3,
    title: 'Birthday Celebrations',
    description: 'Mark every milestone in extraordinary fashion. From intimate gatherings to grand birthday galas, we craft personalized celebrations that reflect your unique personality.',
    icon: '🎂',
    category: 'celebrations',
  },
  {
    id: 4,
    title: 'Engagement Ceremonies',
    description: 'Begin your forever story with a ceremony that captures the magic of the moment. We design and execute engagement celebrations that you and your guests will treasure for a lifetime.',
    icon: '💎',
    category: 'celebrations',
  },
  {
    id: 5,
    title: 'Event Decoration & Styling',
    description: 'Transforming spaces into extraordinary environments is our art. We curate stunning decorative themes — from lush florals to dramatic lighting — creating immersive visual experiences.',
    icon: '✨',
    category: 'decoration',
  },
  {
    id: 6,
    title: 'Souvenir & Gift Curation',
    description: 'Every guest deserves to leave with something beautiful. We design and curate bespoke souvenirs and gifts that reflect your event\'s theme and leave a lasting impression.',
    icon: '🎁',
    category: 'souvenirs',
  },
  {
    id: 7,
    title: 'Private Parties',
    description: 'Whether an intimate dinner or a lavish private gathering, we create exclusive experiences tailored to your vision, managing every detail so you can be fully present.',
    icon: '🥂',
    category: 'celebrations',
  },
  {
    id: 8,
    title: 'Venue Coordination',
    description: 'Finding and preparing the perfect venue is our expertise. We scout, negotiate, and transform venues into spectacular event spaces aligned with your vision and budget.',
    icon: '🏛️',
    category: 'coordination',
  },
]

export const EVENT_PACKAGES = [
  {
    id: 'Basic',
    tier: '01',
    name: 'Basic',
    subtitle: 'Essential Planning & Coordination',
    description: 'Ideal for intimate gatherings and streamlined celebrations that need reliable structure and calm execution.',
    features: [
      'Event concept & timeline planning',
      'Vendor coordination & scheduling',
      'Essential venue setup oversight',
      'On-day event supervision',
    ],
    featured: false,
  },
  {
    id: 'Premium',
    tier: '02',
    name: 'Premium',
    subtitle: 'Full Planning, Decor & Catering',
    description: 'Designed for weddings, milestone birthdays, and corporate events seeking cohesive styling and seamless coordination.',
    features: [
      'Everything in Basic, plus full concept design',
      'Custom floral & venue decoration styling',
      'Catering & hospitality coordination',
      'Dedicated full-day management team',
    ],
    featured: true,
  },
  {
    id: 'Luxury',
    tier: '03',
    name: 'Luxury',
    subtitle: 'Bespoke End-to-End Experience',
    description: 'Crafted for grand celebrations and signature occasions with statement installations and white-glove care.',
    features: [
      'Everything in Premium, plus bespoke production',
      'Architectural & grand floral installations',
      'Curated bespoke guest souvenirs & gifting',
      'Priority concierge & end-to-end direction',
    ],
    featured: false,
  },
]
