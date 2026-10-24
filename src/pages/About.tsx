import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FadeIn from '../components/animations/FadeIn';
import BlurText from '../components/animations/BlurText';
import TextAnimate from '../components/animations/TextAnimate';
import styles from './About.module.css';

const Icons = {
  gem:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3l3 6H2"/><path d="M13 3l-3 6h12"/></svg>,
  flower:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="12" cy="12" r="3"/><path d="M12 2a4.4 4.4 0 0 1 0 8.8A4.4 4.4 0 0 1 12 2z"/><path d="M12 13.2A4.4 4.4 0 0 1 12 22a4.4 4.4 0 0 1 0-8.8z"/><path d="M2 12a4.4 4.4 0 0 1 8.8 0A4.4 4.4 0 0 1 2 12z"/><path d="M13.2 12A4.4 4.4 0 0 1 22 12a4.4 4.4 0 0 1-8.8 0z"/></svg>,
  leaf:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  award:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  users:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  star:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="28" height="28"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/></svg>,
};

const VALUES = [
  { icon: Icons.gem,    title: 'Excellence',   desc: 'We never compromise on quality — from the products we use to the techniques we apply.' },
  { icon: Icons.flower, title: 'Personalised', desc: 'Every look is crafted uniquely for you. We listen, understand and then create.' },
  { icon: Icons.leaf,   title: 'Wellness',     desc: 'We believe beauty and wellness go hand in hand — your comfort is our priority.' },
  { icon: Icons.award,  title: 'Expertise',    desc: 'Over 12 years of experience backed by certified stylists and ongoing international training.' },
  { icon: Icons.users,  title: 'Trust',        desc: 'We build lasting relationships — our clients return because we earn their trust every visit.' },
  { icon: Icons.star,   title: 'Innovation',   desc: 'We stay ahead of trends with the latest techniques, tools and global product lines.' },
];

const MILESTONES = [
  { year: '2012', title: 'Founded',          desc: 'MakeOver Salon was born from a passion for transformative beauty in Vijayawada.' },
  { year: '2015', title: 'Expansion',        desc: 'Expanded our studio space and added advanced skin and bridal services.' },
  { year: '2018', title: 'Award',            desc: 'Recognised as Best Premium Salon in Vijayawada by the AP Beauty Industry Awards.' },
  { year: '2021', title: '5000+ Brides',     desc: 'Achieved the milestone of styling over 5,000 brides across AP and Telangana.' },
  { year: '2024', title: 'New Treatments',   desc: 'Launched HydraFacial, Nanoplastia and Olaplex advanced hair repair services.' },
  { year: '2026', title: 'Digital Studio',   desc: 'Launched online booking and virtual consultation for our clients.' },
];

const TEAM = [
  { name: 'Meena Devi',   role: 'Founder & Master Stylist',     initials: 'MD', exp: '12+ years experience. Trained in Pune, Mumbai and Singapore. Specialist in bridal makeovers and precision cuts.' },
  { name: 'Kavitha Rao',  role: 'Senior Hair Color Technician', initials: 'KR', exp: "8 years experience. L'Oreal certified colorist. Expert in balayage, ombre, global color and fashion shades." },
  { name: 'Deepa Sharma', role: 'Skin & Facial Expert',         initials: 'DS', exp: '7 years experience. Certified in advanced facials, HydraFacial, chemical peels and skin rejuvenation.' },
  { name: 'Preethi Nair', role: 'Bridal Makeup Artist',         initials: 'PN', exp: '9 years experience. HD and Airbrush certified. Styled 500+ brides with traditional and contemporary looks.' },
];

const About: React.FC = () => (
  <main>
    <div className="page-hero">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.p className="breadcrumb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          Home / About Us
        </motion.p>
        <h1><BlurText text="About MakeOver Salon" delay={60} /></h1>
        <p>Discover the story, the people and the passion behind Vijayawada's most-loved beauty destination.</p>
      </div>
    </div>

    {/* Story */}
    <section className={`section-pad ${styles.storySec}`}>
      <div className="container">
        <div className={styles.storyGrid}>
          <FadeIn direction="left">
            <div className={styles.storyImgWrap}>
              <img src="/images/gallery1.png" alt="MakeOver Salon" className={styles.storyImg} />
              <div className={styles.storyBadge}>
                <span className={styles.badgeNum}>12+</span>
                <span className={styles.badgeLbl}>Years of Excellence</span>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <span className="pill-tag">Our Story</span>
            <h2>Born from a Passion for <TextAnimate text="Transformation" className="text-rose" variant="wave" stagger={0.04} /></h2>
            <div className={styles.storyText}>
              <p>Founded in 2012, MakeOver Salon was born from a single belief — every person deserves to feel extraordinary. What began as a small studio has grown into one of Andhra Pradesh's most celebrated beauty destinations.</p>
              <p>We are certified stylists, makeup artists, skin experts united by our love for the craft. We invest continuously in international training, premium products and cutting-edge techniques.</p>
              <p>Whether you walk in for a quick trim, a bold colour transformation, a rejuvenating facial or your bridal look — we approach every service with the same level of care and artistry.</p>
            </div>
            <div className={styles.miniStats}>
              {[['8K+', 'Happy Clients'], ['500+', 'Brides Styled'], ['15+', 'Expert Stylists']].map(([n, l]) => (
                <div key={l} className={styles.miniStat}>
                  <span className={styles.miniNum}>{n}</span>
                  <span className={styles.miniLbl}>{l}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '2rem' }}>Book an Appointment</Link>
          </FadeIn>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-pad">
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">What Drives Us</span>
          <h2>Our Core <span className="text-rose">Values</span></h2>
          <div className="divider" /><p>Every decision we make is guided by these principles.</p>
        </FadeIn>
        <div className={styles.valuesGrid}>
          {VALUES.map(({ icon, title, desc }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>{icon}</div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="section-pad">
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">Our Journey</span>
          <h2>Milestones & <span className="text-rose">Achievements</span></h2>
          <div className="divider" />
        </FadeIn>
        <div className={styles.timeline}>
          {MILESTONES.map(({ year, title, desc }, i) => (
            <FadeIn key={year} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
              <div className={`${styles.timelineItem} ${i % 2 !== 0 ? styles.right : ''}`}>
                <div className={styles.timelineCard}>
                  <span className={styles.timelineYear}>{year}</span>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
                <div className={styles.timelineDot} />
              </div>
            </FadeIn>
          ))}
          <div className={styles.timelineLine} />
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section-pad">
      <div className="container">
        <FadeIn className="section-header">
          <span className="pill-tag">Meet the Artists</span>
          <h2>Our Expert <span className="text-rose">Team</span></h2>
          <div className="divider" /><p>Passionate professionals who pour their heart into every service.</p>
        </FadeIn>
        <div className={styles.teamGrid}>
          {TEAM.map(({ name, role, initials, exp }, i) => (
            <FadeIn key={name} delay={i * 0.1}>
              <div className={styles.teamCard}>
                <div className={styles.teamAvatar}>{initials}</div>
                <div className={styles.teamInfo}>
                  <h4>{name}</h4>
                  <span className={styles.teamRole}>{role}</span>
                  <p>{exp}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className={styles.ctaBanner}>
      <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <h2 style={{ color: '#fff', maxWidth: 600, margin: '0 auto 1.5rem' }}>Ready for Your <span style={{ color: 'var(--gold-light)' }}>Transformation?</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 480, margin: '0 auto 2.5rem', fontWeight: 300 }}>Come visit us and experience why thousands of clients trust MakeOver Salon.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn" style={{ background: '#fff', color: 'var(--rose)' }}>Book Now</Link>
            <Link to="/services" className="btn" style={{ background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.5)' }}>Explore Services</Link>
          </div>
        </FadeIn>
      </div>
    </section>
  </main>
);

export default About;
