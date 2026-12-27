export const brand = {
  name: 'TechSuccession',
  tagline: 'Software for local businesses in India.',
  whatsappFallback: '9511618005',
  phoneDisplayFallback: '+91 95116 18005',
  emailFallback: 'hello@techsuccession.in',
  instagramHandle: 'techsuccession_org',
  instagramUrl: 'https://instagram.com/techsuccession_org',
  hoursDisplay: '9 AM to 9 PM IST',
  defaultWhatsAppMessage: 'Hi, we would like to discuss a software project.',
} as const;

export const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const footerLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

export const budgetOptions = [
  'Under ₹10,000',
  '₹10,000–25,000',
  '₹25,000–50,000',
  '₹50,000–1L',
  '₹1L+',
  'Not sure',
] as const;

export interface IndustryItem {
  id: string;
  name: string;
  problem: string;
  solution: string;
  prefill: string;
}

export const industriesList: IndustryItem[] = [
  {
    id: 'print-shops',
    name: 'Print Shops',
    problem: 'Paper registers lose track of print jobs, pending balances and pickup dates.',
    solution: 'Order board, GST billing and WhatsApp pickup status.',
    prefill: 'We run a print shop and need software for order tracking, billing and customer updates.',
  },
  {
    id: 'restaurants',
    name: 'Restaurants',
    problem: 'Waiters spend peak hours repeating menus and manually relaying table orders.',
    solution: 'QR menu, live kitchen display and simple table billing.',
    prefill: 'We run a restaurant and need a QR menu and ordering workflow.',
  },
  {
    id: 'coaching-classes',
    name: 'Coaching Classes',
    problem: 'Daily attendance sheets and fee reminders take hours every week.',
    solution: 'Batch attendance, fee ledgers and parent notifications.',
    prefill: 'We run coaching classes and need attendance and fee management software.',
  },
  {
    id: 'gyms',
    name: 'Gyms',
    problem: 'Missed membership renewals and manual entry logs hurt steady cash flow.',
    solution: 'Member directory, renewal alerts and attendance logs.',
    prefill: 'We run a gym and need membership tracking and renewal reminders.',
  },
  {
    id: 'salons',
    name: 'Salons',
    problem: 'Walk-in queues, phone bookings and staff commissions get tangled on busy days.',
    solution: 'Appointment booking, client history and daily billing.',
    prefill: 'We run a salon and need appointment booking and billing software.',
  },
  {
    id: 'medical-stores',
    name: 'Medical Stores',
    problem: 'Expiring stock and scattered reorder notes cause lost sales and errors.',
    solution: 'Batch inventory alerts, quick billing and purchase records.',
    prefill: 'We run a medical store and need inventory and billing software.',
  },
  {
    id: 'retail',
    name: 'Retail',
    problem: 'No single view of fast-moving items, low stock and daily profit.',
    solution: 'Simple POS billing, stock counts and customer ledger.',
    prefill: 'We run a retail shop and need POS billing and inventory management.',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    problem: 'Property enquiries sit in WhatsApp chats and miss follow-ups.',
    solution: 'Listing showcase, lead tracker and follow-up reminders.',
    prefill: 'We work in real estate and need a property listing site and lead tracker.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Requirements',
    description: 'We map how your shop, class or team works today and list the exact features you need.',
  },
  {
    step: '02',
    title: 'UI/UX',
    description: 'We lay out clean screens for mobile and desktop so your staff can use the tool without training.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'We build the website, app or dashboard in clear milestones you can review on your phone.',
  },
  {
    step: '04',
    title: 'Testing',
    description: 'We check forms, payments, offline flows and layout across real screen sizes before launch.',
  },
  {
    step: '05',
    title: 'Deployment and Support',
    description: 'We launch on fast hosting, hand over access and stay available during the included support window.',
  },
];

export const mergedServiceFallbacks = [
  {
    id: 'business-website',
    name: 'Business Website',
    price: '₹7,999',
    includes: 'Up to 5 pages, responsive, enquiry forms, WhatsApp, SEO basics, Google Maps, 1 month support',
  },
  {
    id: 'pwa',
    name: 'Progressive Web App',
    price: '₹14,999',
    includes: 'Website features, offline use, install to home screen, push notifications, 2 months support',
  },
  {
    id: 'android-app',
    name: 'Android App',
    price: '₹19,999',
    includes: 'Custom APK, customer login, notifications, catalogue, orders, Play Store listing, 3 months support',
  },
  {
    id: 'management-software',
    name: 'Management Software',
    price: '₹24,999',
    includes: 'Billing, inventory, staff, analytics, reports, multi-user, 3 months support',
  },
  {
    id: 'ai-automation',
    name: 'AI Automation',
    price: 'Custom quote',
    includes: 'Chat systems, lead follow-up, workflows',
  },
] as const;
