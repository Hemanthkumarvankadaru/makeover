import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';
import { WHATSAPP_DISPLAY } from '../../config/site';

const LINKS = [
  { to: '/',         label: 'Home'     },
  { to: '/about',    label: 'About'    },
  { to: '/services', label: 'Services' },
  { to: '/gallery',  label: 'Gallery'  },
  { to: '/pricing',  label: 'Pricing'  },
  { to: '/contact',  label: 'Contact'  },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className={`container ${styles.inner}`}>

          {/* ── Logo ── */}
          <NavLink to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <div className={styles.logoMark}>M</div>
            <div className={styles.logoText}>
              <span className={styles.logoMain}>MakeOver</span>
              <span className={styles.logoSub}>Beauty &amp; Styling Studio</span>
            </div>
          </NavLink>

          {/* ── Desktop Links ── */}
          <ul className={styles.links}>
            {LINKS.slice(0, 5).map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/contact" className={styles.ctaBtn}>
                Book Appointment
              </NavLink>
            </li>
          </ul>

          {/* ── Hamburger ── */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Toggle navigation menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className={styles.drawerInner}>
              <ul>
                {LINKS.map(({ to, label }, i) => (
                  <motion.li
                    key={to}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <NavLink
                      to={to}
                      end={to === '/'}
                      className={({ isActive }) => `${styles.drawerLink} ${isActive ? styles.drawerActive : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className={styles.drawerContact}>
                <p>{WHATSAPP_DISPLAY}</p>
                <p>hello@makeoversalon.in</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
