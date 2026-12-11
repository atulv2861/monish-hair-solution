const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`

export const images = {
  hero: unsplash('1503951914875-452162b0f3f1', 1000),
  // Hero slideshow. Replace these with the salon's own photos (put files in src/assets/ and import them).
  heroSlides: [
    { src: unsplash('1503951914875-452162b0f3f1', 1920), alt: 'Premium barber shop interior' },
    { src: unsplash('1599351431202-1e0f0137899a', 1920), alt: 'Barber giving a precision haircut' },
    { src: unsplash('1622286342621-4bd786c2447c', 1920), alt: 'Beard grooming' },
    { src: unsplash('1621605815971-fbc98d665033', 1920), alt: 'Hair styling tools' },
  ],
  feature: unsplash('1621605815971-fbc98d665033', 1000),
  gallery: [
    { src: unsplash('1599351431202-1e0f0137899a', 900), alt: 'Barber haircut' },
    { src: unsplash('1621605815971-fbc98d665033', 700), alt: 'Hair styling' },
    { src: unsplash('1503951914875-452162b0f3f1', 700), alt: 'Barber shop' },
    { src: unsplash('1622286342621-4bd786c2447c', 700), alt: 'Beard grooming' },
    { src: unsplash('1512690459411-b9245aed614b', 700), alt: "Men's grooming" },
  ],
} as const

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
] as const

export const services = [
  {
    num: '01 / HAIR',
    title: 'Haircut & Styling',
    text: 'Classic cuts, modern fades, texture and personalised styling.',
    price: 'Starting at ₹150',
  },
  {
    num: '02 / HAIR SOLUTIONS',
    title: 'Hair Patch',
    text: 'Non-surgical hair replacement, hair wigs, hair loss prevention and restoration — consultation, fitting and maintenance.',
    price: 'Consultation required',
  },
  {
    num: '03 / SKIN',
    title: 'Facial & Cleanup',
    text: 'Refreshing facial treatments and cleanup for a clean, healthy look.',
    price: 'Starting at ₹399',
  },
  {
    num: '04 / COLOUR',
    title: 'Hair Colour',
    text: 'Global colour, grey coverage and highlights to suit your style.',
    price: 'Starting at ₹499',
  },
  {
    num: '05 / BEARD',
    title: 'Beard Grooming',
    text: 'Sharp beard trims, shaping and clean, detailed finishing.',
    price: 'Starting at ₹100',
  },
  {
    num: '06 / CARE',
    title: 'Hair Spa & Care',
    text: 'Relaxing hair and scalp care to refresh and condition your hair.',
    price: 'Starting at ₹499',
  },
] as const

export const featurePoints = [
  'Personalised style consultation',
  'Attention to detail and finishing',
  'Hair patch consultation and care',
  'Professional grooming services',
] as const

export const bookingServices = [
  'Haircut & Styling',
  'Hair Patch Consultation',
  'Facial & Cleanup',
  'Hair Colour',
  'Beard Grooming',
  'Hair Spa & Care',
] as const

export const timeSlots = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
] as const

/** Salon phone numbers: `display` is shown on the page, `tel` is the dial link (E.164). */
const PHONES = [{ display: '+91 93365 69912', tel: '+919336569912' }] as const

export const contactCards = [
  {
    label: 'Visit',
    title: 'Our Location',
    lines: [
      'Beside LIC Office, Awadhpuri Colony,',
      'Beniganj, Faizabad (Ayodhya), Uttar Pradesh 224001',
    ],
  },
  {
    label: 'Call / WhatsApp',
    title: 'Get in touch',
    lines: [...PHONES.map((p) => p.display), 'Or book on WhatsApp using the form above.'],
  },
  {
    label: 'Opening hours',
    title: "We're here for you",
    lines: ['Open daily · Closes 9 PM', 'Confirm the opening time with the salon.'],
  },
] as const

/** Salon WhatsApp number: country code + number, digits only. Public by nature (it appears in every wa.me link). */
export const whatsappNumber = '919336569912'

export const salonInfo = {
  about:
    'Premium grooming, expert hair solutions and a refined salon experience for men in Ayodhya. Precision, style and confidence in every visit.',
  address:
    'Beside LIC Office, Awadhpuri Colony, Beniganj, Faizabad (Ayodhya), Uttar Pradesh 224001',
  phones: PHONES,
  hours: 'Open daily · Closes 9 PM',
  footerBg: unsplash('1599351431202-1e0f0137899a', 1600),
} as const

export const quickLinks = [
  { href: '#booking', label: 'Book Appointment' },
  { href: '#services', label: 'Hair Patch & Wigs' },
  { href: '#faq', label: 'FAQ' },
  { href: '#/privacy', label: 'Privacy Policy' },
  { href: '#/terms', label: 'Terms of Use' },
] as const

export const credit = { name: 'Infiniq Technologies', url: 'https://www.infiniq.tech/' } as const

export const about = {
  eyebrow: 'About Monish Hair Solution',
  title: 'Your grooming and hair solution studio in Ayodhya.',
  paragraphs: [
    "Monish Hair Solution is a men's grooming studio in Ayodhya (Faizabad), offering haircuts and styling, beard grooming, facials, hair colour and hair spa — along with specialised hair solutions.",
    'If you are dealing with hair loss, we help with non-surgical hair replacement, hair patches, wigs, hair loss prevention and restoration, starting with an honest one-to-one consultation.',
  ],
  points: [
    { title: 'Hair Solutions', text: 'Non-surgical hair replacement, patches and wigs.' },
    { title: 'Men’s Grooming', text: 'Cuts, fades, beard shaping and clean finishing.' },
    { title: 'Skin & Hair Care', text: 'Facials, cleanup, colour and hair spa.' },
    { title: 'Personal Consultation', text: 'Advice that suits your look, comfort and budget.' },
  ],
  image: {
    src: unsplash('1622286342621-4bd786c2447c', 1000),
    alt: 'Beard grooming at Monish Hair Solution',
  },
} as const

export const faqs = [
  {
    q: 'How do I book an appointment?',
    a: 'Fill in the booking form on this page and send it — it opens WhatsApp with your request ready to send. You can also use any “WhatsApp Booking” button.',
  },
  {
    q: 'Is my appointment confirmed once I send the form?',
    a: 'No. The form sends a request only. Your appointment is confirmed when the salon replies and agrees a time with you.',
  },
  {
    q: 'What services do you offer?',
    a: 'Haircuts and styling, beard grooming, facials and cleanup, hair colour, hair spa, and hair solutions such as non-surgical hair replacement, hair patches and wigs.',
  },
  {
    q: 'Do I need a consultation for a hair patch or wig?',
    a: 'Yes. Hair patch and other hair solution services start with a consultation so we can recommend what suits you.',
  },
  {
    q: 'How much do services cost?',
    a: 'Prices shown on the website are indicative starting prices. The final price depends on hair length, product and treatment, so please confirm with the salon before booking.',
  },
  {
    q: 'Where are you located and when are you open?',
    a: 'Beside LIC Office, Awadhpuri Colony, Beniganj, Faizabad (Ayodhya), Uttar Pradesh 224001. We are open daily and close at 9 PM — please confirm the opening time with the salon.',
  },
  {
    q: 'What happens to the details I enter in the form?',
    a: 'They are placed in a WhatsApp message on your device and sent only when you press send. The website itself does not store them. See our Privacy Policy for details.',
  },
] as const

/** Placeholder profile links (platform home pages). Replace with the salon's real pages. */
export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/' },
  { name: 'Facebook', url: 'https://www.facebook.com/' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/' },
] as const
