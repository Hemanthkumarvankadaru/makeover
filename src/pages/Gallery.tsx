import { useState, type JSX } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedContent from '../components/animations/AnimatedContent';
import SpotlightCard from '../components/animations/SpotlightCard';
import BlurText from '../components/animations/BlurText';
import styles from './Gallery.module.css';

type GCategory = 'all' | 'bridal' | 'hair' | 'skin' | 'nails' | 'studio';

interface GalleryItem {
  id: number;
  category: Exclude<GCategory, 'all'>;
  src?: string;
  label: string;
  desc: string;
}

const ITEMS: GalleryItem[] = [
  {id: 1,category: 'bridal',src: '/images/gallery1.png',label: 'Classic Bridal Makeover',desc: 'Traditional HD bridal look',},
  {id: 2,category: 'hair',src: '/images/gallery2.png',label: 'Balayage Transformation',desc: 'Sun-kissed hand-painted color',},
  {id: 3,category: 'studio',src: '/images/salon_hero.png',label: 'Our Studio',desc: 'Luxury salon interior',},
  {id: 4,category: 'nails',src: '/images/nail-art-design.png',label: 'Nail Art Design',desc: 'Custom floral nail art',},
  {id: 5,category: 'skin',src: '/images/hydrafacial-glow.png',label: 'HydraFacial Glow',desc: 'Post-HydraFacial radiance',},
  {id: 6,category: 'bridal',src: '/images/modern-bridal-look.png',label: 'Modern Bridal Look',desc: 'Contemporary airbrush makeup',},
  {id: 7,category: 'hair',src: '/images/ombre-color.png',label: 'Ombre Color',desc: 'Dark-to-blonde ombre',},
  {id: 8,category: 'nails',src: '/images/spa-pedicure.png',label: 'Spa Pedicure',desc: 'Botanical spa treatment',},
  {id: 9,category: 'skin',src: '/images/luxury-facial.png',label: 'Luxury Facial',desc: 'Anti-aging ritual',},
  {id: 10,category: 'hair',src: '/images/precision-cut.png',label: 'Precision Cut',desc: 'Modern layered cut',},
  {id: 11,category: 'bridal',src: '/images/reception-makeup.png',label: 'Reception Makeup',desc: 'Glamorous reception look',},
  {id: 12,category: 'studio',src: '/images/styling-stations.png',label: 'Styling Stations',desc: 'Premium salon setup',},
];

const TABS: { key: GCategory; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'bridal', label: 'Bridal' }, { key: 'hair', label: 'Hair' },
  { key: 'skin', label: 'Skin' }, { key: 'nails', label: 'Nails' }, { key: 'studio', label: 'Studio' },
];

const PlaceholderIcon: React.FC<{ cat: string }> = ({ cat }) => {
  const icons: Record<string, JSX.Element> = {
    nails: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40"><path d="M7 12a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" /><path d="M9 12V7M12 7V4M15 12V7" /></svg>,
    skin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" /></svg>,
    bridal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
    hair: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" y1="4" x2="8.12" y2="15.88" /></svg>,
    studio: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>,
  };
  return icons[cat] || icons.hair;
};

const Gallery: React.FC = () => {
  const [active, setActive] = useState<GCategory>('all');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const filtered = active === 'all' ? ITEMS : ITEMS.filter(i => i.category === active);

  return (
    <main>
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.p className="breadcrumb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Home / Gallery</motion.p>
          <h1><BlurText text="Our Gallery" delay={60} /></h1>
          <p>A visual showcase of transformations and artistry that happens inside MakeOver Salon every day.</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <AnimatedContent distance={40} duration={0.6}>
            <div className={styles.tabs}>
              {TABS.map(({ key, label }) => (
                <button key={key} className={`${styles.tab} ${active === key ? styles.tabActive : ''}`} onClick={() => setActive(key)}>{label}</button>
              ))}
            </div>
          </AnimatedContent>

          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35, delay: i * 0.04 }}>
                  <SpotlightCard className={styles.gridItem} spotlightColor="rgba(200,82,110,0.18)" spotlightSize={400}>
                    <div className={styles.imgWrap} onClick={() => setLightbox(item)}>
                      {item.src
                        ? (
                          <img
                            src={item.src}
                            alt={item.label}
                            className={styles.img}
                            onError={e => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling?.classList.remove(styles.hidden);
                            }}
                          />
                        )
                        : null
                      }
                      <div className={`${styles.placeholder} ${item.src ? styles.hidden : ''}`}>
                        <PlaceholderIcon cat={item.category} /><span>{item.label}</span>
                      </div>
                      <div className={styles.overlay}>
                        <h4>{item.label}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div className={styles.lightbox} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <motion.div className={styles.lbInner} initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.88, opacity: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }} onClick={e => e.stopPropagation()}>
              {lightbox.src
                ? <img src={lightbox.src} alt={lightbox.label} className={styles.lbImg} />
                : <div className={styles.lbPlaceholder}><PlaceholderIcon cat={lightbox.category} /></div>
              }
              <div className={styles.lbCaption}>
                <h3>{lightbox.label}</h3>
                <p>{lightbox.desc}</p>
              </div>
              <button className={styles.lbClose} onClick={() => setLightbox(null)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
