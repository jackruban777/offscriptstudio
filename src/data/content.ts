export type ServiceId = 'web' | 'catalogue' | 'creative' | 'branding' | 'invitation'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const values = [
  { n: '01', title: 'Creativity', text: 'Creating distinctive visual experiences.' },
  { n: '02', title: 'Technology', text: 'Building functional and responsive digital solutions.' },
  { n: '03', title: 'Simplicity', text: 'Making professional digital services accessible and affordable.' },
]

export const services = {
  web: {
    n: '01',
    title: 'Website & Web Development',
    description:
      'Professional websites that establish your business online and communicate your services effectively.',
    items: [
      'Business websites',
      'Landing pages',
      'Corporate websites',
      'Portfolio websites',
      'Website redesign',
      'Responsive website development',
      'Contact forms',
      'WhatsApp integration',
    ],
    cta: 'Explore Web Solutions',
    target: '#pkg-business',
    enquiry: 'Website Development',
  },
  catalogue: {
    n: '02',
    title: 'Digital Product Catalogues',
    description:
      'Transform traditional product catalogues into interactive digital experiences where customers can explore products and specifications.',
    items: [
      'Product categories',
      'Product images',
      'Product descriptions',
      'Technical specifications',
      'Search and filtering',
      'PDF catalogue downloads',
      'Product enquiry options',
      'WhatsApp integration',
    ],
    cta: 'Explore Digital Catalogues',
    target: '#pkg-catalogue',
    enquiry: 'Digital Product Catalogue',
  },
  creative: {
    n: '03',
    title: 'Creative Design & Advertisements',
    description:
      'Creative promotional materials that help businesses communicate their products, services and offers.',
    items: [
      'Promotional posters',
      'Social media advertisements',
      'Product launch creatives',
      'Festival promotional designs',
      'Business banners',
      'Marketing creatives',
      'Social media post designs',
    ],
    cta: 'Explore Creative Design',
    target: '#pkg-creative',
    enquiry: 'Advertisements & Creative Design',
  },
  branding: {
    n: '04',
    title: 'Branding & Graphic Design',
    description: 'Build a recognizable identity through professional visual branding.',
    items: [
      'Logo design',
      'Brand identity',
      'Brand colour selection',
      'Typography selection',
      'Visiting card design',
      'Company profiles',
      'Business brochures',
      'Product packaging designs',
    ],
    cta: 'Explore Branding',
    target: '#pkg-branding',
    enquiry: 'Branding',
  },
  invitation: {
    n: '05',
    title: 'Invitation Design',
    description:
      'Creative digital invitations for personal celebrations, corporate events and special occasions.',
    items: [
      'Wedding invitations',
      'Birthday invitations',
      'Engagement invitations',
      'Corporate invitations',
      'College event invitations',
      'Annual day invitations',
      'Digital invitation videos',
    ],
    cta: 'Explore Invitations',
    target: '#individual',
    enquiry: 'Invitation Design',
  },
} as const

export type ProjectId = 'apex' | 'voltedge' | 'woodora' | 'launch' | 'annualday' | 'nova'

export interface Project {
  id: ProjectId
  n: string
  name: string
  category: string
  description: string
  enquiry: string
  shows: string[]
}

export const projects: Project[] = [
  {
    id: 'apex',
    n: '01',
    name: 'Apex Industrial Systems',
    category: 'Industrial Manufacturing Website',
    description: 'A professional website showcasing industrial machinery and equipment.',
    enquiry: 'Website Development',
    shows: ['Machinery range overview', 'Capability and service sections', 'Quote request and WhatsApp contact'],
  },
  {
    id: 'voltedge',
    n: '02',
    name: 'VoltEdge Electricals',
    category: 'Digital Product Catalogue',
    description:
      'An online catalogue for electrical products with detailed specifications and product categories.',
    enquiry: 'Digital Product Catalogue',
    shows: ['Category navigation and product search', 'Technical specification tables', 'Product enquiry and PDF download'],
  },
  {
    id: 'woodora',
    n: '03',
    name: 'Woodora Furnitures',
    category: 'Furniture Website',
    description: 'A product showcase website for furniture manufacturers and showrooms.',
    enquiry: 'Website Development',
    shows: ['Collection-led product gallery', 'Showroom and contact pages', 'Google Maps and WhatsApp links'],
  },
  {
    id: 'launch',
    n: '04',
    name: 'Pixel Product Launch',
    category: 'Advertisement Design',
    description: 'A promotional advertisement for a fictional product launch.',
    enquiry: 'Advertisements & Creative Design',
    shows: ['Poster and social media formats', 'Clear single message and call to action', 'Launch date treatment'],
  },
  {
    id: 'annualday',
    n: '05',
    name: 'Corporate Annual Day',
    category: 'Invitation Design',
    description: 'A professional digital invitation for a corporate event.',
    enquiry: 'Invitation Design',
    shows: ['Event details laid out for quick reading', 'Shareable format for WhatsApp', 'Matching variants for other events'],
  },
  {
    id: 'nova',
    n: '06',
    name: 'Nova Business Solutions',
    category: 'Branding',
    description: 'A complete brand identity demonstration.',
    enquiry: 'Branding',
    shows: ['Logo and wordmark', 'Colour palette and typography', 'Visiting card and stationery'],
  },
]

export interface Package {
  id: string
  n: string
  name: string
  price: number
  kind: string
  description: string
  features: string[]
  tag?: string
  enquiry: string
}

export const packages: Package[] = [
  {
    id: 'starter', n: '01', name: 'Starter', price: 2499, kind: 'Website',
    description: 'For businesses looking for their first professional online presence.',
    features: ['Single-page landing website', 'Business introduction', 'Services overview', 'Contact information', 'WhatsApp integration', 'Mobile-responsive design'],
    enquiry: 'Landing Page',
  },
  {
    id: 'business', n: '02', name: 'Business', price: 5999, kind: 'Website',
    description: 'For businesses that need a professional multi-page website.',
    features: ['Up to 5 website pages', 'Home page', 'About Us page', 'Services page', 'Gallery page', 'Contact page', 'Responsive design', 'Contact form', 'WhatsApp integration', 'Google Maps integration'],
    enquiry: 'Website Development',
  },
  {
    id: 'catalogue', n: '03', name: 'Catalogue', price: 9999, kind: 'Website + catalogue',
    description: 'For manufacturers and businesses that want to showcase their products online.',
    features: ['Professional business website', 'Digital product catalogue', 'Product categories', 'Product images and descriptions', 'Technical specifications', 'Product enquiry options', 'PDF catalogue download', 'WhatsApp integration', 'Responsive design'],
    tag: 'Recommended for manufacturers',
    enquiry: 'Digital Product Catalogue',
  },
  {
    id: 'creative', n: '04', name: 'Creative', price: 1999, kind: 'Design',
    description: 'For businesses that need professional promotional designs.',
    features: ['5 promotional posters', '2 advertisement creatives', '5 social media post designs', 'Festival promotional designs'],
    enquiry: 'Advertisements & Creative Design',
  },
  {
    id: 'branding', n: '05', name: 'Branding', price: 2999, kind: 'Design',
    description: 'For businesses looking to establish their brand identity.',
    features: ['Business logo design', 'Brand colour selection', 'Typography selection', 'Visiting card design', 'Basic brand identity guidelines'],
    enquiry: 'Branding',
  },
  {
    id: 'complete', n: '06', name: 'Complete Digital', price: 14999, kind: 'Everything',
    description: 'A comprehensive digital package for businesses.',
    features: ['Professional business website', 'Digital product catalogue', 'Business logo and branding', '5 promotional posters', '5 social media creatives', 'WhatsApp integration', 'Mobile-responsive design'],
    tag: 'Most comprehensive',
    enquiry: 'Complete Digital Package',
  },
]

export const individualServices = [
  { name: 'Wedding Invitation Design', price: '₹499' },
  { name: 'Birthday Invitation Design', price: '₹299' },
  { name: 'Corporate Invitation Design', price: '₹499' },
  { name: 'Promotional Poster', price: '₹299' },
  { name: 'Business Advertisement', price: '₹499' },
  { name: 'Visiting Card Design', price: '₹299' },
  { name: 'Logo Design', price: '₹999' },
  { name: 'Social Media Post', price: '₹199' },
  { name: 'Website Redesign', price: '₹1,999' },
  { name: 'Website Maintenance', price: '₹499/month' },
]

export const industries = [
  'Manufacturing', 'Electrical Products', 'Furniture', 'Agriculture', 'Automotive',
  'Construction', 'Retail', 'Education', 'Healthcare', 'Events',
]

export const process = [
  { n: '01', title: 'Discover', text: 'Understand the business and customer requirements.' },
  { n: '02', title: 'Plan', text: 'Finalize the features, project scope and quotation.' },
  { n: '03', title: 'Design', text: 'Prepare the website layouts and creative concepts.' },
  { n: '04', title: 'Develop', text: 'Build the website or create the requested designs.' },
  { n: '05', title: 'Review', text: 'Collect feedback and complete agreed revisions.' },
  { n: '06', title: 'Deliver', text: 'Deliver the final designs or deploy the website.' },
  { n: '07', title: 'Support', text: 'Provide maintenance and additional services where required.' },
]

export const reasons = [
  { title: 'Affordable Starting Prices', text: 'Packages begin at ₹1,999.' },
  { title: 'Professional Designs', text: 'Layouts and creatives prepared around your business.' },
  { title: 'Responsive Websites', text: 'Built to work on mobile, tablet and desktop.' },
  { title: 'Creative Solutions', text: 'Concepts shaped around your products and audience.' },
  { title: 'Business-Focused Approach', text: 'Scope, features and pricing are agreed before work begins.' },
  { title: 'Multiple Digital Services Under One Roof', text: 'Websites, catalogues, branding, advertisements and invitations.' },
  { title: 'Customized Solutions', text: 'Separate quotations for larger or specific requirements.' },
  { title: 'Ongoing Support', text: 'Website maintenance and updates available from ₹499 a month.' },
]

export const serviceOptions = [
  'Website Development', 'Landing Page', 'Digital Product Catalogue', 'Website Redesign',
  'Advertisements & Creative Design', 'Branding', 'Invitation Design', 'Complete Digital Package', 'Other',
]

export const budgetOptions = [
  'Below ₹5,000', '₹5,000 – ₹10,000', '₹10,000 – ₹20,000', '₹20,000 – ₹50,000', 'Above ₹50,000',
]

export const formatINR = (n: number) => '₹' + n.toLocaleString('en-IN')
