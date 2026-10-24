import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import { SOCIAL_LINKS, WHATSAPP_TEL_HREF, WHATSAPP_DISPLAY } from '../../config/site';

const SOCIALS = [
  { label: 'Instagram', href: SOCIAL_LINKS.instagram, svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg> },
  { label: 'Facebook',  href: SOCIAL_LINKS.facebook,  svg: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { label: 'YouTube',   href: '#',                    svg: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg> },
];

const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <div className="container">
      <div className={styles.grid}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <div className={styles.logoMark}>M</div>
            <div className={styles.logo}>MakeOver Salon</div>
          </div>
          <p>A sanctuary of beauty where every visit is a transformative experience. We craft looks that celebrate who you truly are — with passion, precision and artistry.</p>
          <div className={styles.social}>
            {SOCIALS.map(({ label, href, svg }) => (
              <a key={label} href={href} className={styles.socialBtn} aria-label={`Visit our ${label} profile`} target="_blank" rel="noopener noreferrer">{svg}</a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h5>Quick Links</h5>
          <ul>
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/gallery', 'Gallery'], ['/pricing', 'Pricing'], ['/contact', 'Contact Us']].map(([to, label]) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h5>Our Services</h5>
          <ul>
            {['Hair Styling & Cuts', 'Hair Coloring', 'Keratin Treatment', 'Skin & Facials', 'Bridal Makeover', 'Nail Art & Care', 'Waxing & Threading', 'Manicure & Pedicure'].map(s => (
              <li key={s}><Link to="/services">{s}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h5>Visit Us</h5>
          <ul className={styles.infoList}>
            <li>123, Beauty Lane, Main Road, Vijayawada — 520001, AP</li>
            <li><a href={WHATSAPP_TEL_HREF}>{WHATSAPP_DISPLAY}</a></li>
            <li><a href="mailto:hello@makeoversalon.in">hello@makeoversalon.in</a></li>
          </ul>
          <h5 style={{ marginTop: '1.5rem' }}>Hours</h5>
          <ul className={styles.hoursList}>
            <li><span>Mon — Fri</span><span>9 AM — 8 PM</span></li>
            <li><span>Saturday</span><span>8 AM — 9 PM</span></li>
            <li><span>Sunday</span><span>10 AM — 6 PM</span></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; 2026 MakeOver Salon. All rights reserved.</p>
        <p>Crafted by Hemanth</p>
      </div>
    </div>
  </footer>
);

export default Footer;
