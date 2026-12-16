export const PHONE_DISPLAY = '(856) 689-6433';
export const PHONE_LINK = 'tel:+18566896433';
export const EMAIL = 'lindlinegrahamservices@gmail.com';

export const images = {
  hero: 'https://images.pexels.com/photos/5933476/pexels-photo-5933476.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  crew: 'https://images.pexels.com/photos/39037921/pexels-photo-39037921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  furniture: 'https://images.pexels.com/photos/7464712/pexels-photo-7464712.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pressure: 'https://images.pexels.com/photos/4876639/pexels-photo-4876639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pressureDetail: 'https://images.pexels.com/photos/6873023/pexels-photo-6873023.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  landscape: 'https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mowing: 'https://images.pexels.com/photos/28180214/pexels-photo-28180214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  garden: 'https://images.pexels.com/photos/8333119/pexels-photo-8333119.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'Contact', path: '/contact' },
];

export const serviceLinks = [
  { label: 'Junk Removal', path: '/junk-removal' },
  { label: 'Pressure Washing & Landscaping', path: '/pressure-washing-landscaping' },
];

export const removalServices = [
  { title: 'Household Junk Removal', description: 'Clear unwanted household clutter and restore clean, usable space in the rooms that matter most.', icon: 'home' },
  { title: 'Furniture Removal', description: 'Make room for what is next with thoughtful removal of unwanted furniture and bulky items.', icon: 'sofa' },
  { title: 'Garage Cleanouts', description: 'Take back your garage with a practical, organized cleanout for accumulated items and clutter.', icon: 'warehouse' },
  { title: 'Property Cleanouts', description: 'Bring order back to a property with a coordinated cleanup designed around your needs.', icon: 'building' },
  { title: 'General Debris Removal', description: 'Discuss unwanted debris and accumulated materials with a local team that keeps the process clear.', icon: 'truck' },
  { title: 'Residential & Commercial', description: 'Removal inquiries are welcome for homes, offices, rentals, and commercial properties.', icon: 'briefcase' },
];

export const faqs = {
  home: [
    { question: 'What kinds of projects do you take on?', answer: 'Lindline Graham Services focuses on junk removal first, with additional pressure washing and landscaping services for residential and commercial inquiries.' },
    { question: 'Do you serve my location?', answer: 'We serve Southwestern New Jersey. Contact us with your property location and project details so we can discuss availability.' },
    { question: 'How do I get a quote?', answer: 'Call, email, or send a quote request with a few project details. We will use that information to start a conversation about your needs.' },
  ],
  junk: [
    { question: 'What should I include in my junk removal request?', answer: 'Tell us what needs to go, the approximate quantity, where the items are located, and anything important about property access. Photos are welcome.' },
    { question: 'Do you remove hazardous or restricted materials?', answer: 'Please mention any unusual or restricted materials when you contact us. We will discuss what is appropriate for your project before scheduling.' },
    { question: 'Can businesses request junk removal?', answer: 'Yes. Residential and commercial cleanup inquiries are welcome throughout Southwestern New Jersey.' },
  ],
  services: [
    { question: 'What surfaces can be discussed for pressure washing?', answer: 'We can discuss exterior surfaces, driveways, walkways, patios, and other outdoor maintenance needs as part of your request.' },
    { question: 'What does landscaping service include?', answer: 'Landscaping inquiries can include general yard maintenance, cleanup, outdoor property improvements, and appearance-focused projects.' },
    { question: 'Can I ask about more than one service?', answer: 'Absolutely. Tell us everything you would like to improve and we can discuss the right combination for your property.' },
  ],
  areas: [
    { question: 'What area do you cover?', answer: 'Our stated service area is Southwestern New Jersey. We do not publish unconfirmed town or ZIP code lists, so please contact us to check your specific location.' },
    { question: 'Do you work with commercial properties?', answer: 'Yes. Commercial service inquiries are welcome for junk removal, pressure washing, and landscaping needs.' },
  ],
  contact: [
    { question: 'What happens after I send a request?', answer: 'Your request opens a prepared email in your mail app with the details you entered. Review it and send it to our team so we can follow up.' },
    { question: 'Can I attach project photos?', answer: 'Yes. The form includes an optional photo field. Your mail app may ask you to add the files after the prepared message opens.' },
    { question: 'Is the quote request free?', answer: 'The request is a no-obligation way to start a conversation about your project and availability.' },
  ],
};

export type FaqItem = { question: string; answer: string };
export type ServiceIcon = 'home' | 'sofa' | 'warehouse' | 'building' | 'truck' | 'briefcase';
