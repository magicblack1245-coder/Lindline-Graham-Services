import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Building2, ChevronDown, ChevronRight, Home, Menu, Phone, Sofa, Truck, Warehouse, X } from 'lucide-react';
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, navLinks, serviceLinks, type FaqItem, type ServiceIcon } from '@/siteData';

type Navigate = (path: string) => void;

type HeaderProps = {
  path: string;
  navigate: Navigate;
};

const iconMap: Record<ServiceIcon, typeof Home> = { home: Home, sofa: Sofa, warehouse: Warehouse, building: Building2, truck: Truck, briefcase: BriefcaseBusiness };

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`}>
      <img src="/logo-circle.png" alt="Lindline Graham Services" />
      <span className="brand-copy"><strong>LINDLINE</strong><small>GRAHAM SERVICES</small></span>
    </span>
  );
}

export function Header({ path, navigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [path]);

  const isServiceActive = serviceLinks.some((link) => link.path === path);
  const go = (nextPath: string): void => {
    setServicesOpen(false);
    navigate(nextPath);
  };

  return (
    <header className="site-header">
      <div className="utility-bar"><div className="shell utility-inner"><span>Southwestern New Jersey property cleanup</span><a href={PHONE_LINK}><Phone size={14} /> {PHONE_DISPLAY}</a></div></div>
      <div className="shell header-inner">
        <button className="brand-button" onClick={() => go('/')} aria-label="Go to the Lindline Graham Services homepage"><BrandMark /></button>
        <nav className={`main-nav ${mobileOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => <button className={path === link.path ? 'nav-link nav-link--active' : 'nav-link'} key={link.path} onClick={() => go(link.path)}>{link.label}</button>)}
          <div className="nav-dropdown">
            <button className={isServiceActive ? 'nav-link nav-link--active' : 'nav-link'} onClick={() => setServicesOpen((open) => !open)} aria-expanded={servicesOpen}>Services <ChevronDown size={15} className={servicesOpen ? 'rotate-180' : ''} /></button>
            <div className={`dropdown-panel ${servicesOpen ? 'dropdown-panel--open' : ''}`}>
              {serviceLinks.map((link) => <button key={link.path} onClick={() => go(link.path)}>{link.label}<ArrowUpRight size={15} /></button>)}
            </div>
          </div>
          <a className="nav-call" href={PHONE_LINK}><Phone size={16} /> Call now</a>
          <button className="button button--small" onClick={() => go('/contact')}>Get a free quote <ArrowUpRight size={16} /></button>
        </nav>
        <button className="mobile-toggle" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>{mobileOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

export function Footer({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><BrandMark compact /><p>Professional junk removal, pressure washing, and landscaping services throughout Southwestern New Jersey.</p><a className="footer-phone" href={PHONE_LINK}><Phone size={16} /> {PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
        <div><p className="footer-label">Explore</p><div className="footer-links">{[...navLinks.slice(0, 2), ...serviceLinks, ...navLinks.slice(2)].map((link) => <button key={link.path} onClick={() => navigate(link.path)}>{link.label}</button>)}</div></div>
        <div><p className="footer-label">Services</p><div className="footer-links"><button onClick={() => navigate('/junk-removal')}>Junk removal</button><button onClick={() => navigate('/junk-removal')}>Furniture removal</button><button onClick={() => navigate('/junk-removal')}>Property cleanouts</button><button onClick={() => navigate('/pressure-washing-landscaping')}>Pressure washing</button><button onClick={() => navigate('/pressure-washing-landscaping')}>Landscaping</button></div></div>
        <div className="footer-note"><p className="footer-label">Start a conversation</p><p>Tell us what needs attention and we’ll help you decide the next step.</p><button className="button button--light" onClick={() => navigate('/contact')}>Request a quote <ArrowUpRight size={16} /></button></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Lindline Graham Services LLC</span><button onClick={() => navigate('/privacy')}>Privacy policy</button><span className="footer-credit">Made By <a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Vizentra Solutions</a></span></div>
    </footer>
  );
}

export function PageLoader() {
  return <div className="page-loader"><div className="loader-orbit"><span></span><img src="/logo-circle.png" alt="" /></div><p>Preparing your space</p></div>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = (): void => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return visible ? <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ChevronRight size={18} className="back-to-top-icon" /></button> : null;
}

export function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading--light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function ServiceIcon({ icon }: { icon: ServiceIcon }) {
  const Icon = iconMap[icon];
  return <span className="service-icon"><Icon size={23} strokeWidth={1.6} /></span>;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{items.map((item, index) => <div className={`faq-item ${open === index ? 'faq-item--open' : ''}`} key={item.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{item.answer}</p></div></div>)}</div>;
}

export function PageIntro({ eyebrow, title, text, image, children }: { eyebrow: string; title: string; text: string; image: string; children?: ReactNode }) {
  return <section className="page-intro"><div className="page-intro-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, .86), rgba(0, 0, 0, .34)), url(${image})` }} /><div className="shell page-intro-content"><span className="eyebrow eyebrow--gold">{eyebrow}</span><h1>{title}</h1><p>{text}</p>{children}</div></section>;
}

export function ImageLightbox({ image, alt, onClose }: { image: string; alt: string; onClose: () => void }) {
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={onClose}><button onClick={onClose} aria-label="Close image preview"><X /></button><img src={image} alt={alt} onClick={(event) => event.stopPropagation()} /></div>;
}
