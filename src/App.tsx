import { FormEvent, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, CircleCheck, Clock3, Home, Mail, MapPin, MoveRight, Phone, Sparkles, Truck, Upload } from 'lucide-react';
import { BackToTop, FaqAccordion, Footer, Header, ImageLightbox, PageIntro, PageLoader, SectionHeading, ServiceIcon } from '@/components';
import { EMAIL, faqs, images, PHONE_DISPLAY, PHONE_LINK, removalServices, type ServiceIcon as ServiceIconName } from '@/siteData';

type Navigate = (path: string) => void;

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  propertyType: string;
  service: string;
  description: string;
  date: string;
};

const initialForm: FormState = { name: '', phone: '', email: '', address: '', propertyType: 'Residential', service: 'Junk Removal', description: '', date: '' };

function ActionButton({ children, onClick, light = false, secondary = false }: { children: React.ReactNode; onClick?: () => void; light?: boolean; secondary?: boolean }) {
  return <button className={`button ${light ? 'button--light' : ''} ${secondary ? 'button--outline' : ''}`} onClick={onClick}>{children}<ArrowUpRight size={17} /></button>;
}

function TextLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return <button className="text-link" onClick={onClick}>{children}<ArrowRight size={16} /></button>;
}

function PageFrame({ children, navigate }: { children: React.ReactNode; navigate: Navigate }) {
  return <><Header path={window.location.pathname} navigate={navigate} /><main className="page-content">{children}</main><Footer navigate={navigate} /><BackToTop /></>;
}

function HomePage({ navigate }: { navigate: Navigate }) {
  const [galleryImage, setGalleryImage] = useState<string | null>(null);
  return <>
    <section className="hero-section">
      <div className="hero-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, .92) 0%, rgba(0, 0, 0, .62) 51%, rgba(0, 0, 0, .3) 100%), url(${images.hero})` }} />
      <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
      <div className="shell hero-content"><span className="eyebrow eyebrow--gold hero-reveal">Proudly serving Southwestern New Jersey</span><h1 className="hero-reveal hero-reveal--delay">Clear the clutter.<br /><em>Reclaim your space.</em></h1><p className="hero-lede hero-reveal hero-reveal--delay-two">From unwanted furniture and household junk to property cleanouts and outdoor maintenance, we make it easier to keep your property clean, organized, and looking its best.</p><div className="hero-actions hero-reveal hero-reveal--delay-three"><ActionButton onClick={() => navigate('/contact')}>Get a free quote</ActionButton><a className="hero-call" href={PHONE_LINK}><span className="hero-call-icon"><Phone size={17} /></span> Call now — {PHONE_DISPLAY}</a></div><div className="hero-proof"><span><CircleCheck size={16} /> Junk removal focus</span><span><CircleCheck size={16} /> Clear communication</span></div></div>
      <div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={16} /></div>
    </section>
    <section className="intro-section section-pad"><div className="shell intro-grid"><div className="intro-mark"><span>01</span><div className="intro-line" /></div><div className="intro-copy"><span className="eyebrow">The clean start you need</span><h2>Your property cleanup solution <em>starts here.</em></h2><p>Whether you’re clearing out unwanted items, cleaning up a property, or improving your outdoor space, Lindline Graham Services provides practical solutions to help get the job done.</p><TextLink onClick={() => navigate('/junk-removal')}>Explore our services</TextLink></div><div className="intro-aside"><span className="aside-number">NJ</span><p>Local property care with a hands-on approach.</p></div></div></section>
    <section className="services-section section-pad section-tint"><div className="shell"><SectionHeading eyebrow="What we can clear" title="More room for what matters." text="Junk removal is our primary focus. Pressure washing and landscaping round out a practical approach to property care." /><div className="service-grid service-grid--home"><HomeServiceCard featured icon="truck" title="Junk removal" description="Get rid of unwanted clutter and reclaim valuable space. We help with junk removal and property cleanups to make your home or business cleaner and more organized." onClick={() => navigate('/junk-removal')} /><HomeServiceCard icon="spark" title="Pressure washing" description="Refresh the appearance of exterior surfaces with professional pressure washing inquiries that help remove dirt, grime, and unwanted buildup." onClick={() => navigate('/pressure-washing-landscaping')} /><HomeServiceCard icon="leaf" title="Landscaping" description="Improve your outdoor space with landscaping services designed to help maintain a neat, attractive, and welcoming property." onClick={() => navigate('/pressure-washing-landscaping')} /></div></div></section>
    <section className="split-section section-pad"><div className="shell split-grid"><div className="split-image split-image--tall" style={{ backgroundImage: `url(${images.crew})` }}><span className="image-caption">Professional property cleanup imagery</span></div><div className="split-copy"><span className="eyebrow">Why Lindline & Graham</span><h2>Less clutter.<br /><em>Cleaner spaces.</em><br />Better results.</h2><p>Every project starts with listening. We keep the process practical, clear, and centered on the property in front of us.</p><ul className="check-list"><li><Check size={17} /> Junk removal is always front and center</li><li><Check size={17} /> Convenient cleanup solutions</li><li><Check size={17} /> Residential and commercial inquiries</li><li><Check size={17} /> Southwestern New Jersey service area</li></ul><ActionButton secondary onClick={() => navigate('/about')}>Learn about us</ActionButton></div></div></section>
    <section className="before-after-section section-pad"><div className="shell"><SectionHeading eyebrow="Visualize the difference" title="A cleaner space changes everything." text="Explore a few examples of the kind of work we discuss with customers. Stock photography is used for inspiration, not as a record of completed projects." /><BeforeAfter /><div className="gallery-grid"><GalleryImage image={images.furniture} alt="Furniture being carried into a van" label="Furniture removal" onClick={() => setGalleryImage(images.furniture)} /><GalleryImage image={images.pressure} alt="Exterior pressure washing work" label="Exterior care" onClick={() => setGalleryImage(images.pressure)} /><GalleryImage image={images.landscape} alt="Manicured landscaped property" label="Outdoor upkeep" onClick={() => setGalleryImage(images.landscape)} /></div></div>{galleryImage && <ImageLightbox image={galleryImage} alt="Project inspiration" onClose={() => setGalleryImage(null)} />}</section>
    <section className="area-banner"><div className="area-banner-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, .95), rgba(0, 0, 0, .7)), url(${images.landscape})` }} /><div className="shell area-banner-content"><span className="eyebrow eyebrow--gold">Proudly local</span><h2>Serving Southwestern<br /><em>New Jersey.</em></h2><p>From junk removal and property cleanouts to pressure washing and landscaping, we help customers keep their properties in better shape.</p><ActionButton light onClick={() => navigate('/service-areas')}>Check service availability</ActionButton></div></section>
    <section className="faq-section section-pad"><div className="shell faq-grid"><SectionHeading eyebrow="Questions, answered" title="A clear path forward." text="Have a project in mind? Start with the answers below, then reach out when you’re ready." /><FaqAccordion items={faqs.home} /></div></section>
    <FinalCta navigate={navigate} />
  </>;
}

function HomeServiceCard({ title, description, icon, featured = false, onClick }: { title: string; description: string; icon: string; featured?: boolean; onClick: () => void }) {
  return <button className={`home-service-card ${featured ? 'home-service-card--featured' : ''}`} onClick={onClick}><span className="card-kicker">0{featured ? '1' : title === 'Pressure washing' ? '2' : '3'}</span><span className="home-service-icon">{icon === 'truck' ? <Truck /> : icon === 'spark' ? <Sparkles /> : <span className="leaf-icon">✦</span>}</span><h3>{title}</h3><p>{description}</p><span className="card-link">Explore service <ArrowUpRight size={16} /></span></button>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(54);
  return <div className="before-after"><img src={images.landscape} alt="Clean landscaped property" /><div className="before-layer" style={{ width: `${position}%` }}><img src={images.crew} alt="Property cleanup work" /></div><span className="before-label">Before</span><span className="after-label">After</span><input type="range" min="5" max="95" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-label="Compare before and after imagery" /><span className="slider-handle" style={{ left: `${position}%` }}><MoveRight size={16} /></span></div>;
}

function GalleryImage({ image, alt, label, onClick }: { image: string; alt: string; label: string; onClick: () => void }) {
  return <button className="gallery-image" onClick={onClick}><img src={image} alt={alt} loading="lazy" /><span>{label}<ArrowUpRight size={16} /></span></button>;
}

function AboutPage({ navigate }: { navigate: Navigate }) {
  return <><PageIntro eyebrow="About the company" title="A practical partner for cleaner properties." text="Lindline Graham Services helps customers throughout Southwestern New Jersey with junk removal, pressure washing, and landscaping solutions." image={images.crew}><ActionButton onClick={() => navigate('/contact')}>Start a conversation</ActionButton></PageIntro><section className="section-pad"><div className="shell story-grid"><div><span className="eyebrow">Who we are</span><h2>Property care, without the runaround.</h2></div><div className="story-copy"><p>Lindline Graham Services is a property services business specializing in junk removal and offering additional exterior maintenance services. The focus is straightforward: understand the project, communicate clearly, and help customers move toward a cleaner space.</p><p>From a single unwanted item to a larger property cleanup inquiry, each conversation starts with the details of your property and what you want to accomplish.</p></div></div></section><section className="about-panels section-pad section-tint"><div className="shell about-grid"><AboutPanel number="01" title="What we do" text="Junk removal comes first, supported by pressure washing and landscaping services for the exterior spaces around your property." /><AboutPanel number="02" title="Our approach" text="Practical solutions, attention to project needs, and customer-focused service from the first call to the final cleared space." /><AboutPanel number="03" title="Our goal" text="Help customers enjoy cleaner spaces and better-looking properties, with a process that feels easy to understand." /></div></section><section className="section-pad"><div className="shell image-story"><div className="image-story-main" style={{ backgroundImage: `url(${images.furniture})` }}><span className="image-caption">Professional furniture removal imagery</span></div><div className="image-story-side" style={{ backgroundImage: `url(${images.garden})` }}><span className="image-caption">Professional outdoor maintenance imagery</span></div></div></section><FaqBlock eyebrow="About Lindline Graham" title="Good questions are welcome." items={faqs.home} /><FinalCta navigate={navigate} /></>;
}

function AboutPanel({ number, title, text }: { number: string; title: string; text: string }) {
  return <article className="about-panel"><span>{number}</span><h3>{title}</h3><p>{text}</p></article>;
}

function JunkRemovalPage({ navigate }: { navigate: Navigate }) {
  return <><PageIntro eyebrow="Primary service" title="Reclaim your space with professional junk removal." text="Unwanted clutter taking up valuable space? Lindline Graham Services helps customers clear out unwanted items and restore order to their properties." image={images.hero}><div className="page-intro-actions"><ActionButton onClick={() => navigate('/contact')}>Get a junk removal quote</ActionButton><a href={PHONE_LINK} className="outline-light-link"><Phone size={16} /> Call now</a></div></PageIntro><section className="section-pad"><div className="shell"><SectionHeading eyebrow="A clearer way forward" title="Make room for what’s next." text="Tell us what needs to go and we’ll discuss the project, access, and the right next step." /><div className="removal-grid">{removalServices.map((service, index) => <article className={`removal-card ${index === 0 ? 'removal-card--primary' : ''}`} key={service.title}><span className="removal-number">0{index + 1}</span><ServiceIcon icon={service.icon as ServiceIconName} /><h3>{service.title}</h3><p>{service.description}</p><button onClick={() => navigate('/contact')}>Discuss this service <ArrowUpRight size={15} /></button></article>)}</div></div></section><section className="process-section section-pad"><div className="shell process-grid"><div className="process-intro"><span className="eyebrow eyebrow--gold">How it works</span><h2>Simple steps.<br /><em>Clear expectations.</em></h2><p>No guesswork, no overcomplication. Just a straightforward conversation about your property and what you want removed.</p></div><div className="process-list"><ProcessStep number="01" title="Contact us" text="Tell us what needs to be removed." /><ProcessStep number="02" title="Share details" text="Describe the items and property access." /><ProcessStep number="03" title="Get a quote" text="Discuss the project and pricing." /><ProcessStep number="04" title="Clear your space" text="Coordinate your removal service." /></div></div></section><section className="image-callout section-pad"><div className="shell image-callout-grid"><div className="image-callout-image" style={{ backgroundImage: `url(${images.furniture})` }}><span className="image-caption">Professional furniture removal imagery</span></div><div><span className="eyebrow">Junk removal inquiries welcome</span><h2>Your clutter-free space is just a call away.</h2><p>Let’s talk through the items, the property, and what a clean finish looks like for you.</p><ActionButton onClick={() => navigate('/contact')}>Request a junk removal quote</ActionButton></div></div></section><FaqBlock eyebrow="Junk removal FAQ" title="Before you reach out." items={faqs.junk} /><FinalCta navigate={navigate} /></>;
}

function ProcessStep({ number, title, text }: { number: string; title: string; text: string }) {
  return <div className="process-step"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ChevronRight size={19} /></div>;
}

function ServicesPage({ navigate }: { navigate: Navigate }) {
  return <><PageIntro eyebrow="Additional services" title="Bring back the clean look of your property." text="Pressure washing and landscaping services designed to help maintain more attractive, welcoming outdoor spaces." image={images.pressure}><ActionButton onClick={() => navigate('/contact')}>Request a service</ActionButton></PageIntro><section className="service-feature section-pad"><div className="shell service-feature-grid"><div className="service-feature-image" style={{ backgroundImage: `url(${images.pressure})` }}><span className="service-feature-tag">01 / Pressure washing</span><span className="image-caption">Professional pressure washing imagery</span></div><div className="service-feature-copy"><span className="eyebrow">Exterior surface care</span><h2>Refresh the appearance of your property.</h2><p>Improve the appearance of exterior surfaces with pressure washing services designed to remove dirt, grime, and unwanted buildup.</p><ul className="check-list"><li><Check size={17} /> Exterior surface cleaning</li><li><Check size={17} /> Driveway cleaning inquiries</li><li><Check size={17} /> Walkway and patio inquiries</li><li><Check size={17} /> Outdoor property maintenance</li></ul><ActionButton onClick={() => navigate('/contact')}>Request pressure washing</ActionButton></div></div></section><section className="service-feature service-feature--reverse section-pad section-tint"><div className="shell service-feature-grid"><div className="service-feature-image" style={{ backgroundImage: `url(${images.landscape})` }}><span className="service-feature-tag">02 / Landscaping</span><span className="image-caption">Professional landscaping imagery</span></div><div className="service-feature-copy"><span className="eyebrow">Outdoor property care</span><h2>Make your outdoor space look its best.</h2><p>Maintain and improve your outdoor property with landscaping services designed to create cleaner, more attractive outdoor spaces.</p><ul className="check-list"><li><Check size={17} /> General landscaping</li><li><Check size={17} /> Yard maintenance</li><li><Check size={17} /> Outdoor property improvements</li><li><Check size={17} /> Landscaping cleanup inquiries</li></ul><ActionButton onClick={() => navigate('/contact')}>Request landscaping services</ActionButton></div></div></section><FaqBlock eyebrow="Outdoor service FAQ" title="A few helpful answers." items={faqs.services} /><FinalCta navigate={navigate} /></>;
}

function AreasPage({ navigate }: { navigate: Navigate }) {
  return <><PageIntro eyebrow="Service area" title="Your local property cleanup solution in Southwestern New Jersey." text="Lindline Graham Services provides junk removal, pressure washing, and landscaping services throughout Southwestern New Jersey." image={images.landscape}><ActionButton onClick={() => navigate('/contact')}>Check availability</ActionButton></PageIntro><section className="section-pad"><div className="shell areas-grid"><div className="areas-copy"><span className="eyebrow">Serving the region</span><h2>Local help for the property in front of you.</h2><p>Not sure if we cover your location? Contact us with your property details and the kind of work you need. We’ll discuss availability before moving forward.</p><div className="area-points"><div><MapPin size={19} /><span>Southwestern New Jersey</span></div><div><Home size={19} /><span>Residential property services</span></div><div><Building2 size={19} /><span>Commercial property services</span></div><div><Sparkles size={19} /><span>Junk removal, pressure washing, and landscaping inquiries</span></div></div><ActionButton onClick={() => navigate('/contact')}>Contact us about your location</ActionButton></div><div className="map-card"><div className="map-topline"><span><MapPin size={15} /> Service area overview</span><span className="map-status">Local coverage</span></div><iframe title="Southwestern New Jersey service area map" loading="lazy" src="https://www.google.com/maps?q=Southwestern+New+Jersey&output=embed" /><p>This map is an overview of the stated service region, not a published service-radius guarantee.</p></div></div></section><FaqBlock eyebrow="Service area FAQ" title="Wondering if we cover your address?" items={faqs.areas} /><FinalCta navigate={navigate} /></>;
}

function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [prepared, setPrepared] = useState(false);
  const updateField = (field: keyof FormState, value: string): void => setForm((current) => ({ ...current, [field]: value }));
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const subject = encodeURIComponent(`Quote request from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProperty address: ${form.address}\nProperty type: ${form.propertyType}\nService: ${form.service}\nPreferred date: ${form.date || 'Not specified'}\n\nProject details:\n${form.description}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setPrepared(true);
  };
  return <><PageIntro eyebrow="Contact & quote requests" title="Let’s get your property cleaned up." text="Whether you need junk removed, an exterior cleaned, or your outdoor space improved, Lindline Graham Services is ready to hear about your project." image={images.crew} /><section className="section-pad contact-section"><div className="shell contact-grid"><div className="contact-sidebar"><span className="eyebrow">Start here</span><h2>Tell us what needs attention.</h2><p>Share a few details and we’ll use them to begin a clear conversation about your project.</p><div className="contact-details"><a href={PHONE_LINK}><span><Phone size={18} /></span><div><small>Call us</small><strong>{PHONE_DISPLAY}</strong></div></a><a href={`mailto:${EMAIL}`}><span><Mail size={18} /></span><div><small>Email us</small><strong>{EMAIL}</strong></div></a><div><span><MapPin size={18} /></span><div><small>Service area</small><strong>Southwestern New Jersey</strong></div></div></div><div className="contact-hours"><Clock3 size={18} /><p>Tell us what you need and we’ll discuss the next step.</p></div></div><form className="quote-form" onSubmit={submit}><div className="form-heading"><span className="eyebrow">Free quote request</span><h2>Let’s talk about your project.</h2><p>Required fields are marked by your browser.</p></div><div className="form-row"><label>Full name<input required value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Your name" /></label><label>Phone number<input required type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} placeholder="(856) 000-0000" /></label></div><div className="form-row"><label>Email address<input required type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" /></label><label>Property address<input required value={form.address} onChange={(event) => updateField('address', event.target.value)} placeholder="Street, town, NJ" /></label></div><div className="form-row"><label>Property type<select value={form.propertyType} onChange={(event) => updateField('propertyType', event.target.value)}><option>Residential</option><option>Commercial</option></select></label><label>Service required<select value={form.service} onChange={(event) => updateField('service', event.target.value)}><option>Junk Removal</option><option>Furniture Removal</option><option>Garage Cleanouts</option><option>Property Cleanouts</option><option>General Debris Removal</option><option>Pressure Washing</option><option>Landscaping</option><option>Other</option></select></label></div><label>Preferred service date<input type="date" value={form.date} onChange={(event) => updateField('date', event.target.value)} /></label><label>Tell us what needs to be removed<textarea required value={form.description} onChange={(event) => updateField('description', event.target.value)} placeholder="What items, how much, and anything important about access?" rows={5} /></label><label className="file-field"><span><Upload size={17} /> Upload photos <small>(optional)</small></span><input type="file" accept="image/*" multiple /></label><button className="button form-submit" type="submit">Request my quote <ArrowUpRight size={17} /></button>{prepared && <div className="form-notice" role="status"><Check size={17} /><span>Your email app should open with the request prepared. Review the details and send it to complete the inquiry.</span></div>}</form></div></section><section className="contact-map-section"><div className="shell"><div className="map-card map-card--wide"><div className="map-topline"><span><MapPin size={15} /> Southwestern New Jersey</span><span className="map-status">Service area overview</span></div><iframe title="Southwestern New Jersey map" loading="lazy" src="https://www.google.com/maps?q=Southwestern+New+Jersey&output=embed" /></div></div></section><FaqBlock eyebrow="Contact FAQ" title="Before you send your request." items={faqs.contact} /></>;
}

function FaqBlock({ eyebrow, title, items }: { eyebrow: string; title: string; items: { question: string; answer: string }[] }) {
  return <section className="faq-section section-pad section-tint"><div className="shell faq-grid"><SectionHeading eyebrow={eyebrow} title={title} text="If your question is not here, reach out and we’ll talk it through." /><FaqAccordion items={items} /></div></section>;
}

function FinalCta({ navigate }: { navigate: Navigate }) {
  return <section className="final-cta"><div className="shell final-cta-inner"><div><span className="eyebrow eyebrow--gold">Make the next move</span><h2>Ready to get rid of the clutter?</h2><p>Let Lindline Graham Services help you reclaim your space and improve your property.</p></div><div className="final-cta-actions"><ActionButton light onClick={() => navigate('/contact')}>Get a free quote</ActionButton><a href={PHONE_LINK}><Phone size={16} /> {PHONE_DISPLAY}</a></div></div></section>;
}

function PrivacyPage({ navigate }: { navigate: Navigate }) {
  return <><PageIntro eyebrow="Privacy" title="Privacy policy." text="A simple overview of how this website handles your information." image={images.garden}><ActionButton onClick={() => navigate('/contact')}>Contact us</ActionButton></PageIntro><section className="section-pad legal-page"><div className="shell legal-copy"><p className="legal-updated">Last updated December 2026</p><h2>Information you choose to share</h2><p>When you use the quote request form, the information you enter is prepared in an email addressed to Lindline Graham Services. Your mail app controls whether and when that message is sent.</p><h2>How information is used</h2><p>Information shared by phone or email is used to respond to your project inquiry and discuss service availability. We do not sell inquiry information.</p><h2>Photography</h2><p>Images on this website are illustrative stock photography from Pexels and are not presented as completed Lindline Graham Services projects.</p><h2>Questions</h2><p>For questions about this policy, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p></div></section></>;
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [loading, setLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setLoading(false), reduced ? 80 : 1100);
    const onPopState = (): void => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => { window.clearTimeout(timer); window.removeEventListener('popstate', onPopState); };
  }, []);

  const navigate: Navigate = (nextPath: string): void => {
    if (nextPath === path) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    setTransitioning(true);
    window.history.pushState({}, '', nextPath);
    window.setTimeout(() => { setPath(nextPath); window.scrollTo(0, 0); setTransitioning(false); }, 300);
  };

  useEffect(() => {
    const pageTitles: Record<string, string> = { '/': 'Lindline Graham Services | Junk Removal & Property Care', '/about': 'About Us | Lindline Graham Services', '/junk-removal': 'Junk Removal | Lindline Graham Services', '/pressure-washing-landscaping': 'Pressure Washing & Landscaping | Lindline Graham Services', '/service-areas': 'Service Areas | Lindline Graham Services', '/contact': 'Contact & Free Quote | Lindline Graham Services', '/privacy': 'Privacy Policy | Lindline Graham Services' };
    document.title = pageTitles[path] ?? pageTitles['/'];
    window.scrollTo(0, 0);
  }, [path]);

  if (loading) return <PageLoader />;
  const page = path === '/' ? <HomePage navigate={navigate} /> : path === '/about' ? <AboutPage navigate={navigate} /> : path === '/junk-removal' ? <JunkRemovalPage navigate={navigate} /> : path === '/pressure-washing-landscaping' ? <ServicesPage navigate={navigate} /> : path === '/service-areas' ? <AreasPage navigate={navigate} /> : path === '/contact' ? <ContactPage /> : path === '/privacy' ? <PrivacyPage navigate={navigate} /> : <HomePage navigate={navigate} />;
  return <div className="app-shell"><PageFrame navigate={navigate}><div className={transitioning ? 'page-transition page-transition--out' : 'page-transition'} key={path}>{page}</div></PageFrame></div>;
}

export default App;
