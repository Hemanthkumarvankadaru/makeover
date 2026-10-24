import { useState, type JSX } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedContent from '../components/animations/AnimatedContent';
import SpotlightCard  from '../components/animations/SpotlightCard';
import BlurText        from '../components/animations/BlurText';
import styles from './Services.module.css';
import { buildWhatsAppLink, WHATSAPP_TEL_HREF } from '../config/site';

type Category = 'all' | 'hair' | 'skin' | 'bridal' | 'nails' | 'grooming';

interface Service {
  id: number;
  category: Exclude<Category, 'all'>;
  title: string;
  desc: string;
  features: string[];
  price: string;
  duration: string;
  badge?: string;
}

const SvcIcon: React.FC<{ cat: string }> = ({ cat }) => {
  const map: Record<string, JSX.Element> = {
    hair:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>,
    skin:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 17l.9 2.7L22.6 21l-2.7.9L19 24"/><path d="M5 17l.6 1.8L7.4 19l-1.8.6L5 21.4"/></svg>,
    bridal:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    nails: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26"><path d="M7 12a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M9 12V7M12 7V4M15 12V7"/></svg>,
    grooming:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>,
  };
  return map[cat] || map.hair;
};

const SERVICES: Service[] = [
  { id:1, category:'hair', title:'Precision Haircut & Styling', desc:'Expert haircuts tailored to your face shape, hair texture and personal style — from casual chic to red-carpet elegance.', features:['Consultation included','Blow-dry & finish','Suitable for all hair types','Men, women & kids'], price:'₹450 – ₹1,200', duration:'45–90 min', badge:'Popular' },
  { id:2, category:'hair', title:'Global Hair Coloring', desc:"Full head color using premium L'Oreal and Schwarzkopf products. Rich, long-lasting shades that look stunning and stay vibrant.", features:['Root-to-tip coverage','Patch test included','Post-color conditioning','Toning & gloss finish'], price:'₹2,500 – ₹7,500', duration:'2–3 hrs' },
  { id:3, category:'hair', title:'Balayage & Highlights', desc:'Hand-painted natural-looking color — sun-kissed balayage, dramatic ombre and classic foil highlights.', features:['Balayage / Ombre / Highlights','Custom color mix','Toner application','Keratin protection coat'], price:'₹3,000 – ₹8,500', duration:'3–4 hrs', badge:'Trending' },
  { id:4, category:'hair', title:'Keratin & Smoothening', desc:'Long-lasting smooth, frizz-free hair with advanced keratin, hair botox and nanoplastia treatments.', features:['Lasts 3–6 months','Frizz elimination','Shine enhancement','Heat protection coat'], price:'₹2,500 – ₹11,000', duration:'3–5 hrs' },
  { id:5, category:'hair', title:'Hair Spa & Treatments', desc:'Deep conditioning, Olaplex bond repair, anti-hair fall therapy and scalp detox for healthy hair.', features:['Deep conditioning','Scalp massage','Protein care','Anti-dandruff therapy'], price:'₹600 – ₹4,500', duration:'60–90 min' },
  { id:6, category:'skin', title:'Classic & Luxury Facials', desc:'Customized facials for every skin type — refreshing clean-ups to luxury anti-aging brand treatments.', features:['Skin analysis','Deep cleansing','Massage & mask','O3+ / Skeyndor brands'], price:'₹600 – ₹5,000', duration:'60–90 min', badge:'Best Seller' },
  { id:7, category:'skin', title:'HydraFacial', desc:'The ultimate skin-rejuvenation — cleanses, exfoliates, extracts and hydrates in one session.', features:['Multi-step protocol','Instant glow','No downtime','All skin types'], price:'₹3,500 – ₹7,000', duration:'60–75 min', badge:'Premium' },
  { id:8, category:'skin', title:'De-tan & Skin Brightening', desc:'Target sun damage, pigmentation and uneven tone with specialized de-tan protocols.', features:['Tan removal','Pigmentation correction','Brightening mask','SPF finish'], price:'₹1,000 – ₹3,500', duration:'60 min' },
  { id:9, category:'bridal', title:'Bridal Makeover Package', desc:'Complete bridal look — HD or airbrush makeup, hair styling, draping and accessories.', features:['Consultation & trial','HD / Airbrush makeup','Bridal hair & draping','Saree / lehenga draping'], price:'₹8,000 – ₹25,000', duration:'4–6 hrs', badge:'Signature' },
  { id:10, category:'bridal', title:'Pre-Bridal Package', desc:'Complete pre-wedding beauty ritual — facials, clean-ups, waxing, threading over multiple sessions.', features:['3–5 session package','Customized plan','Skin & hair prep','Threading & waxing'], price:'₹5,000 – ₹15,000', duration:'Multi-session' },
  { id:11, category:'bridal', title:'Party & Event Makeup', desc:'Glamorous, long-lasting makeup for receptions, cocktail nights, festive occasions.', features:['Foundation to finish','Lashes included','Setting spray','Touch-up kit'], price:'₹1,500 – ₹5,000', duration:'60–90 min' },
  { id:12, category:'nails', title:'Classic Manicure & Pedicure', desc:'Relaxing hand and foot care — soak, scrub, massage, cuticle care and polish.', features:['Soak & exfoliate','Cuticle care','Massage','Polish of choice'], price:'₹500 – ₹1,000', duration:'45–60 min' },
  { id:13, category:'nails', title:'Spa Manicure & Pedicure', desc:'Luxury spa-level treatment with botanical soaks, paraffin masks and extended massage.', features:['Aromatic soak','Paraffin / mask','Extended massage','Gel polish upgrade'], price:'₹1,200 – ₹2,500', duration:'75–90 min', badge:'Luxe' },
  { id:14, category:'nails', title:'Nail Art & Extensions', desc:'Custom nail art designs, gel extensions, acrylics and gel polish applications.', features:['Custom nail art','Gel / acrylic extensions','Nail stamping','Chrome & glitter'], price:'₹800 – ₹2,500', duration:'60–90 min' },
  { id:15, category:'grooming', title:'Full Body Waxing', desc:'Smooth, hair-free skin with premium Rica, chocolate or normal wax — quick and lasting.', features:['Rica / chocolate / normal','Full / half body','Soothing gel finish','Hygienic single-use strips'], price:'₹400 – ₹2,000', duration:'45–90 min' },
  { id:16, category:'grooming', title:'Threading & Clean-Up', desc:'Precise eyebrow shaping and full-face threading for well-groomed, defined brows.', features:['Eyebrow shaping','Upper lip / chin','Full face threading','Soothing aloe finish'], price:'₹50 – ₹350', duration:'15–30 min' },
];

const TABS: { key: Category; label: string }[] = [
  { key:'all', label:'All Services' },
  { key:'hair', label:'Hair' },
  { key:'skin', label:'Skin' },
  { key:'bridal', label:'Bridal' },
  { key:'nails', label:'Nails' },
  { key:'grooming', label:'Grooming' },
];

const Services: React.FC = () => {
  const [active, setActive] = useState<Category>('all');
  const filtered = active === 'all' ? SERVICES : SERVICES.filter(s => s.category === active);

  return (
    <main>
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.p className="breadcrumb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Home / Services</motion.p>
          <h1><BlurText text="Our Services" delay={60} /></h1>
          <p>From everyday grooming to grand bridal transformations — discover our full menu of premium beauty services.</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <AnimatedContent distance={40} duration={0.7}>
            <div className={styles.tabs}>
              {TABS.map(({ key, label }) => (
                <button key={key} className={`${styles.tab} ${active === key ? styles.tabActive : ''}`} onClick={() => setActive(key)}>{label}</button>
              ))}
            </div>
          </AnimatedContent>

          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((svc, i) => (
                <motion.div key={svc.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35, delay: i * 0.03 }}>
                  <Link
                    to="/contact"
                    className={styles.cardLink}
                    aria-label={`Book ${svc.title} — go to appointment booking`}
                  >
                    <SpotlightCard className={styles.serviceCard} spotlightColor="rgba(200,82,110,0.12)">
                      {svc.badge && <span className={styles.badge}>{svc.badge}</span>}
                      <div className={styles.cardTop}>
                        <div className={styles.iconBox}><SvcIcon cat={svc.category} /></div>
                        <div className={styles.meta}>
                          <span className={styles.duration}>{svc.duration}</span>
                          <span className={styles.price}>{svc.price}</span>
                        </div>
                      </div>
                      <h3>{svc.title}</h3>
                      <p className={styles.desc}>{svc.desc}</p>
                      <ul className={styles.features}>
                        {svc.features.map(f => <li key={f}><span className={styles.check}>&#10003;</span>{f}</li>)}
                      </ul>
                      <span className={styles.bookBtn}>Book This Service</span>
                    </SpotlightCard>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className={styles.ctaBanner}>
        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <AnimatedContent distance={50} blur={6}>
            <h2 style={{ color: '#fff', maxWidth: 600, margin: '0 auto 1.2rem' }}>Can't Decide? <span style={{ color: 'var(--gold-light)' }}>We'll Help You Choose!</span></h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 480, margin: '0 auto 2.5rem', fontWeight: 300 }}>Call us or drop a message on WhatsApp. We will recommend the best package for your hair, skin and occasion.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: '#fff', color: 'var(--rose)' }}>WhatsApp Us</a>
              <a href={WHATSAPP_TEL_HREF} className="btn" style={{ background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.5)' }}>Call Now</a>
            </div>
          </AnimatedContent>
        </div>
      </section>
    </main>
  );
};

export default Services;
