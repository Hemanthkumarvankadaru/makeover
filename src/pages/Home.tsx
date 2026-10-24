import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BlurText   from '../components/animations/BlurText';
import TextAnimate from '../components/animations/TextAnimate';
import FadeIn     from '../components/animations/FadeIn';
import styles from './Home.module.css';
import { WHATSAPP_TEL_HREF } from '../config/site';

/* ── SVG Icon set (no emojis) ── */
const Icon = {
  scissors: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>,
  palette:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  sparkles: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/><path d="M19 17l.9 2.7L22.6 21l-2.7.9L19 24l-.9-2.7L15.4 21l2.7-.9z"/><path d="M5 17l.6 1.8L7.4 19l-1.8.6L5 21.4l-.6-1.8L2.6 19l1.8-.6z"/></svg>,
  heart:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  nail:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M7 12a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M9 12V7"/><path d="M12 7V4"/><path d="M15 12V7"/></svg>,
  hair:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.8 8.2 6.8 9.7"/><path d="M12 2c5.5 0 10 4.5 10 10 0 4.4-2.8 8.2-6.8 9.7"/><path d="M12 22v-8"/><path d="M12 14c-2.8 0-5-2.2-5-5"/><path d="M12 14c2.8 0 5-2.2 5-5"/></svg>,
  award:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  leaf:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  shield:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  star:     <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  arrow:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  phone:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.79-1.79a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
};

const SERVICES = [
  { icon: Icon.scissors, title: 'Hair Styling & Cuts',   desc: 'Precision cuts, blowouts, elegant updos and styling for every hair type — from casual everyday to red-carpet events.',  price: 'From ₹450' },
  { icon: Icon.palette,  title: 'Hair Coloring',          desc: 'Root touch-ups, global color, balayage, ombre and highlights using premium L\'Oréal and Schwarzkopf products.',          price: 'From ₹1,000' },
  { icon: Icon.hair,     title: 'Keratin Treatment',      desc: 'Smooth, frizz-free hair with advanced keratin, hair botox, Olaplex bond repair and anti-dandruff scalp therapies.',       price: 'From ₹2,500' },
  { icon: Icon.sparkles, title: 'Skin & Facials',         desc: 'Customized facials for every skin type — hydrating, anti-aging, HydraFacial, de-tan and luxury brand treatments.',        price: 'From ₹600' },
  { icon: Icon.heart,    title: 'Bridal Makeover',        desc: 'Your dream look — HD or airbrush makeup, bridal hair, saree draping and full pre-bridal packages for your big day.',      price: 'From ₹8,000' },
  { icon: Icon.nail,     title: 'Nail Art & Care',        desc: 'Classic manicure, spa pedicure, gel extensions and custom nail art designs for perfectly polished hands and feet.',        price: 'From ₹500' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma',  service: 'Bridal Makeover',  text: 'I had my bridal makeover done at MakeOver Salon and I looked absolutely stunning on my wedding day. The team understood exactly what I wanted — traditional yet elegant. Truly a dream team!', initials: 'PS' },
  { name: 'Ananya Reddy',  service: 'Balayage & Color', text: 'Best balayage in Vijayawada! The colorist is a true artist. My hair looks natural, vibrant and the color has lasted beautifully for months. Will definitely be back for my next appointment!', initials: 'AR' },
  { name: 'Sunitha Naidu', service: 'Keratin Treatment',text: 'The keratin treatment was a game-changer for me. Smooth, frizz-free and manageable hair for the first time in years! The experience was luxurious and the staff wonderfully professional.', initials: 'SN' },
];

const STATS = [
  { num: '12+', lbl: 'Years of Excellence' },
  { num: '8K+', lbl: 'Happy Clients' },
  { num: '500+',lbl: 'Brides Styled' },
  { num: '15+', lbl: 'Expert Stylists' },
];

const WHY = [
  { icon: Icon.award,    title: 'Award-Winning Stylists',  desc: 'Our team of 15+ certified professionals brings global expertise and ongoing international training to every service.' },
  { icon: Icon.leaf,     title: 'Premium Products Only',   desc: 'We use L\'Oréal, Olaplex, MAC, O3+ and Schwarzkopf — world-class, skin-friendly brands for the best results.' },
  { icon: Icon.shield,   title: 'Hygienic & Safe',         desc: 'Fully sterilized equipment, hygienic workstations and a safe, welcoming environment for every client visit.' },
  { icon: Icon.calendar, title: 'Easy Appointments',       desc: 'Book via call or WhatsApp — we work around your schedule and confirm within 30 minutes during working hours.' },
];

const Home: React.FC = () => (
  <main>
    {/* ── HERO ── */}
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>

        <motion.div
          className={styles.heroMeta}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.heroLine} />
          Est. 2012 · Premium Beauty Studio · Vijayawada
          <div className={styles.heroLine} />
        </motion.div>

        <motion.h1
          className={styles.heroTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Where Beauty <br />
          <em className={styles.heroEm}>
            <BlurText text="Meets Artistry" delay={75} />
          </em>
        </motion.h1>

        <motion.p
          className={styles.heroDesc}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
        >
          Step into MakeOver Salon — a sanctuary of elegance and transformation.
          From expert haircuts and vibrant colors to radiant bridal makeovers,
          we craft your most beautiful version.
        </motion.p>

        <motion.div
          className={styles.heroBtns}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
        >
          <Link to="/contact" className="btn btn-primary">Book Appointment</Link>
          <Link to="/services" className="btn btn-outline-dark">Explore Services</Link>
        </motion.div>

        {/* Stats row */}
        <div className={styles.statsRow}>
          {STATS.map(({ num, lbl }, i) => (
            <motion.div
              key={lbl}
              className={styles.statItem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
            >
              <span className={styles.statNum}>{num}</span>
              <span className={styles.statLbl}>{lbl}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hero image panel */}
      <motion.div
        className={styles.heroImagePanel}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
      >
        <div className={styles.heroImgFrame}>
          <img
            src="/images/gallery1.png"
            alt="MakeOver Salon bridal transformation"
            className={styles.heroImg}
          />
          <div className={styles.heroImgOverlay} />
        </div>
        <div className={styles.heroImgBadge}>
          <div className={styles.badgeStars}>
            {[1,2,3,4,5].map(n => <span key={n} className={styles.starSvg}>{Icon.star}</span>)}
          </div>
          <div className={styles.badgeText}>
            <strong>4.9 / 5.0</strong>
            <span>8,000+ Reviews</span>
          </div>
        </div>
        <div className={styles.heroImgFloat}>
          <span className={styles.floatNum}>500+</span>
          <span className={styles.floatLbl}>Brides Styled</span>
        </div>
      </motion.div>
    </section>

    {/* ── MARQUEE STRIP ── */}
    <div className={styles.marqueeStrip}>
      <div className={styles.marqueeTrack}>
        {[
          'Hair Styling','Bridal Makeover','Skin Care','Hair Coloring',
          'Keratin Treatment','Manicure & Pedicure','Makeup Artist','Nail Art',
          'Hair Styling','Bridal Makeover','Skin Care','Hair Coloring',
          'Keratin Treatment','Manicure & Pedicure','Makeup Artist','Nail Art',
        ].map((t, i) => (
          <span key={i} className={styles.marqueeItem}>
            <span className={styles.marqueeDot} />
            {t}
          </span>
        ))}
      </div>
    </div>

    {/* ── SERVICES ── */}
    <section className={`section-pad ${styles.servicesSec}`}>
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">What We Offer</span>
          <h2>Our Signature <span className="text-rose">Services</span></h2>
          <div className="divider" />
          <p>From everyday grooming to grand bridal transformations, we offer a full spectrum of premium beauty services tailored to bring out the best in you.</p>
        </FadeIn>

        <div className={styles.servicesGrid}>
          {SERVICES.map(({ title, desc, price }, i) => (
            <FadeIn key={title} delay={i * 0.08} direction="up">
              <div className={styles.serviceCard}>
                <h3 className={styles.svcTitle}>{title}</h3>
                <p className={styles.svcDesc}>{desc}</p>
                <div className={styles.svcFooter}>
                  <span className={styles.svcPrice}>{price}</span>
                  <Link to="/services" className={styles.svcLink}>
                    Learn more {Icon.arrow}
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center" style={{ marginTop: '3.5rem' }}>
          <Link to="/services" className="btn btn-gold">View All Services</Link>
        </FadeIn>
      </div>
    </section>

    {/* ── WHY CHOOSE US ── */}
    <section className={`section-pad ${styles.whySec}`}>
      <div className="container">
        <div className={styles.whyGrid}>
          <FadeIn direction="left" style={{ position: 'relative' }}>
            <div className={styles.whyImgWrap}>
              <img
                src="/images/gallery2.png"
                alt="Professional hair coloring at MakeOver Salon"
                className={styles.whyImg}
              />
              <div className={styles.whyImgAccent} />
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <span className="pill-tag">Why Choose Us</span>
            <h2>We Don't Just Style — <br /><em className="text-rose">We Transform</em></h2>
            <p className={styles.whyDesc}>
              At MakeOver Salon, every client is treated as a work of art. We combine international styling techniques with a deep understanding of Indian beauty traditions to create looks that are authentically you — only more radiant.
            </p>
            <div className={styles.whyFeatures}>
              {WHY.map(({ icon, title, desc }) => (
                <div key={title} className={styles.whyFeature}>
                  <div className={styles.featureIcon}>{icon}</div>
                  <div>
                    <strong className={styles.featureTitle}>{title}</strong>
                    <p className={styles.featureDesc}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: '2.5rem' }}>
              Our Story
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>

    {/* ── GALLERY PREVIEW ── */}
    <section className={`section-pad ${styles.gallerySec}`}>
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">Portfolio</span>
          <h2>Our <span className="text-rose">Transformations</span></h2>
          <div className="divider" />
          <p>A glimpse into the magic we create — every session is a masterpiece of craft, creativity and care.</p>
        </FadeIn>

        <div className={styles.galleryPreviewGrid}>
          <FadeIn delay={0}>
            <div className={styles.gItem}>
              <img
                src="/images/gallery1.png"
                alt="Bridal makeover transformation"
                onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add(styles.gBroken); }}
              />
              <div className={styles.gOverlay}><span>Bridal Makeover</span></div>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className={styles.gItem}>
              <img
                src="/images/gallery2.png"
                alt="Hair coloring transformation"
                onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add(styles.gBroken); }}
              />
              <div className={styles.gOverlay}><span>Hair Coloring</span></div>
            </div>
          </FadeIn>
          <FadeIn delay={0.16}>
            <div className={styles.gItem}>
              <img
                src="/images/salon_hero.png"
                alt="MakeOver Salon interior"
                onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add(styles.gBroken); }}
              />
              <div className={styles.gOverlay}><span>Our Studio</span></div>
            </div>
          </FadeIn>
          <FadeIn delay={0.16}>
            <div className={styles.gItem}>
              <img
                src="/images/nail-art-design.png"
                alt="Nail Art"
                onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add(styles.gBroken); }}
              />
              <div className={styles.gOverlay}><span>Nail Art</span></div>
            </div>
          </FadeIn>
           <FadeIn delay={0.16}>
            <div className={styles.gItem}>
              <img
                src="/images/luxury-facial.png"
                alt="Skin Facial"
                onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.classList.add(styles.gBroken); }}
              />
              <div className={styles.gOverlay}><span>Skin Facial</span></div>
            </div>
          </FadeIn>
        </div>

        <FadeIn className="text-center" style={{ marginTop: '3rem' }}>
          <Link to="/gallery" className="btn btn-outline">View Full Gallery</Link>
        </FadeIn>
      </div>
    </section>

    {/* ── TESTIMONIALS ── */}
    <section className={`section-pad ${styles.testimonialSec}`}>
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">Client Love</span>
          <h2>What Our <span className="text-rose">Clients Say</span></h2>
          <div className="divider" />
        </FadeIn>

        <div className={styles.testimonialGrid}>
          {TESTIMONIALS.map(({ name, service, text, initials }, i) => (
            <FadeIn key={name} delay={i * 0.12} className={styles.testimonialItem}>
              <div className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>
                  {[1,2,3,4,5].map(n => <span key={n} className={styles.starSvg}>{Icon.star}</span>)}
                </div>
                <p className={styles.testimonialText}>"{text}"</p>
                <div className={styles.testimonialReviewer}>
                  <div className={styles.reviewerAvatar}>{initials}</div>
                  <div>
                    <strong>{name}</strong>
                    <small>{service}</small>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA BANNER ── */}
    <section className={styles.ctaBanner}>
      <div className={styles.ctaBannerBg} />
      <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <span className="pill-tag" style={{ background: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}>
            Ready to Glow?
          </span>
          <h2 style={{ color: '#fff', maxWidth: 600, margin: '0 auto 1.4rem' }}>
            Book Your{' '}
            <TextAnimate text="Transformation" className={styles.ctaHighlight} variant="wave" stagger={0.05} />
            {' '}Today
          </h2>
          <p className={styles.ctaDesc}>
            Treat yourself to an unforgettable beauty experience. Walk in as you are — walk out as the best version of yourself.
          </p>
          <div className={styles.ctaBtns}>
            <Link to="/contact" className="btn" style={{ background: '#fff', color: 'var(--rose)', boxShadow: '0 6px 28px rgba(0,0,0,0.18)' }}>
              Book Appointment
            </Link>
            <a href={WHATSAPP_TEL_HREF} className="btn" style={{ background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.5)' }}>
              {Icon.phone} Call Us Now
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  </main>
);

export default Home;
