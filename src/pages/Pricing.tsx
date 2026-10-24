import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedContent from '../components/animations/AnimatedContent';
import SpotlightCard   from '../components/animations/SpotlightCard';
import BlurText         from '../components/animations/BlurText';
import styles from './Pricing.module.css';

interface PriceRow { service: string; price: string; note?: string; }
interface PriceSection { title: string; rows: PriceRow[]; }

const PRICING: PriceSection[] = [
  { title:'Hair Styling & Cuts', rows:[
    { service:"Women's Haircut & Styling", price:'₹450 – ₹1,200' },{ service:"Men's Haircut", price:'₹250 – ₹600' },
    { service:"Kids' Haircut", price:'₹200 – ₹450' },{ service:'Blow-dry / Blast Dry', price:'₹350 – ₹800' },
    { service:'Hair Setting / Curling', price:'₹500 – ₹1,000' },{ service:'Updo / Party Styling', price:'₹800 – ₹2,000' },
  ]},
  { title:'Hair Coloring', rows:[
    { service:'Root Touch-up', price:'₹1,000 – ₹2,200' },{ service:'Global Color', price:'₹2,500 – ₹7,500' },
    { service:'Highlights (Foil)', price:'₹3,000 – ₹6,500' },{ service:'Balayage / Ombre', price:'₹3,500 – ₹8,500' },
    { service:'Fashion / Bold Color', price:'₹4,000 – ₹10,000' },{ service:'Toner / Gloss', price:'₹800 – ₹2,000' },
  ]},
  { title:'Hair Treatments', rows:[
    { service:'Basic Hair Spa', price:'₹600 – ₹1,000' },{ service:'Advanced Hair Spa', price:'₹1,500 – ₹4,500', note:'Olaplex / Kerastase' },
    { service:'Keratin Smoothening', price:'₹2,500 – ₹9,000' },{ service:'Hair Botox', price:'₹3,500 – ₹9,900' },
    { service:'Nanoplastia', price:'₹4,000 – ₹11,000' },{ service:'Rebonding / Straightening', price:'₹2,500 – ₹8,000' },
    { service:'Anti-Hair Fall Treatment', price:'₹1,200 – ₹3,500' },
  ]},
  { title:'Skin & Facials', rows:[
    { service:'Fruit / Herbal Clean-up', price:'₹600 – ₹1,200' },{ service:'Classic / De-tan Facial', price:'₹1,000 – ₹2,000' },
    { service:'Premium Brand Facial', price:'₹2,000 – ₹5,000', note:'O3+ / Skeyndor' },{ service:'HydraFacial', price:'₹3,500 – ₹7,000' },
    { service:'Anti-Aging Facial', price:'₹3,000 – ₹6,000' },{ service:'Pigmentation Treatment', price:'₹3,500 – ₹7,000' },
  ]},
  { title:'Bridal & Makeup', rows:[
    { service:'Party / Guest Makeup', price:'₹1,500 – ₹4,500' },{ service:'Engagement Makeup', price:'₹3,500 – ₹8,000' },
    { service:'Reception / HD Makeup', price:'₹5,000 – ₹12,000' },{ service:'Bridal Makeover (Full)', price:'₹8,000 – ₹25,000', note:'Incl. hair, draping' },
    { service:'Pre-Bridal Package', price:'₹5,000 – ₹15,000', note:'Multi-session' },{ service:'Photoshoot / Airbrush', price:'₹4,000 – ₹10,000' },
  ]},
  { title:'Nails & Grooming', rows:[
    { service:'Classic Manicure', price:'₹500 – ₹800' },{ service:'Classic Pedicure', price:'₹600 – ₹1,000' },
    { service:'Spa Manicure / Pedicure', price:'₹1,200 – ₹2,500 each' },{ service:'Nail Art (per nail)', price:'₹50 – ₹200' },
    { service:'Gel Extensions', price:'₹1,500 – ₹2,500' },{ service:'Threading (Eyebrows)', price:'₹50 – ₹100' },
    { service:'Full Body Waxing (Rica)', price:'₹1,200 – ₹2,000' },
  ]},
];

const Pricing: React.FC = () => (
  <main>
    <div className="page-hero">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.p className="breadcrumb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Home / Pricing</motion.p>
        <h1><BlurText text="Service Pricing" delay={60} /></h1>
        <p>Transparent, competitive pricing for all our premium beauty services.</p>
      </div>
    </div>

    <AnimatedContent distance={30} duration={0.6}>
      <div className={styles.noteBanner}>
        <div className="container">
          <div className={styles.noteInner}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="22" height="22" style={{ flexShrink: 0, color: 'var(--gold)', marginTop: 2 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            <p>All prices are <strong>indicative starting prices</strong> and may vary based on hair length, density and specific product requirements. A personalized quote will be provided after consultation.</p>
          </div>
        </div>
      </div>
    </AnimatedContent>

    <section className="section-pad">
      <div className="container">
        <div className={styles.pricingGrid}>
          {PRICING.map((section, si) => (
            <AnimatedContent key={section.title} delay={si * 0.06} distance={50} blur={4}>
              <SpotlightCard className={styles.priceCard} spotlightColor="rgba(200,82,110,0.1)">
                <div className={styles.cardHeader}><h3>{section.title}</h3></div>
                <div className={styles.rows}>
                  {section.rows.map(({ service, price, note }, ri) => (
                    <div key={ri} className={styles.row}>
                      <div>
                        <span className={styles.svcName}>{service}</span>
                        {note && <span className={styles.svcNote}>{note}</span>}
                      </div>
                      <span className={styles.svcPrice}>{price}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>

    <section className="section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <AnimatedContent distance={40} blur={6} className="section-header">
          <span className="pill-tag">Value Bundles</span>
          <h2>Special <span className="text-rose">Packages</span></h2>
          <div className="divider" />
          <p>Save more with our curated combo packages designed for brides, students and regulars.</p>
        </AnimatedContent>

        <div className={styles.packages}>
          {[
            { name:'Glow Package', price:'₹2,999', tag:'Most Popular', features:['Facial (Classic)','Hair Spa','Threading','Mini Manicure','Head Massage'], color:'var(--rose)' },
            { name:'Bridal Premium', price:'₹18,999', tag:'Best Value', features:['Complete Bridal Makeup','Bridal Hair & Draping','Pre-Bridal Facial','Full Body Waxing','Manicure & Pedicure','Threading'], color:'var(--gold)' },
            { name:'Hair Goddess', price:'₹4,999', tag:'Trending', features:['Global Hair Color','Keratin Treatment','Advanced Hair Spa','Haircut & Styling','Head Massage'], color:'var(--rose)' },
          ].map(({ name, price, tag, features, color }) => (
            <AnimatedContent key={name} distance={50} blur={4}>
              <SpotlightCard className={styles.pkgCard} spotlightColor={color === 'var(--gold)' ? 'rgba(184,145,58,0.15)' : 'rgba(200,82,110,0.12)'}>
                <span className={styles.pkgTag} style={{ background: color }}>{tag}</span>
                <h3 className={styles.pkgName}>{name}</h3>
                <div className={styles.pkgPrice}>{price}<span>/package</span></div>
                <ul className={styles.pkgFeatures}>
                  {features.map(f => <li key={f}><span style={{ color }}>&#10003;</span> {f}</li>)}
                </ul>
                <Link to="/contact" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }}>Book Package</Link>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Pricing;
