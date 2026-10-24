import { useState, useRef, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/animations/FadeIn';
import BlurText from '../components/animations/BlurText';
import styles from './Contact.module.css';
import { buildWhatsAppLink, WHATSAPP_DISPLAY, WHATSAPP_TEL_HREF, SOCIAL_LINKS } from '../config/site';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INIT: FormState = { name: '', phone: '', email: '', service: '', date: '', message: '' };

const SERVICES_LIST = [
  'Haircut & Styling', 'Hair Coloring', 'Keratin / Hair Botox',
  'Hair Spa Treatment', 'Bridal Makeover', 'Party / Event Makeup',
  'Skin Facial', 'HydraFacial', 'Manicure & Pedicure',
  'Nail Art', 'Waxing & Threading', 'Other / Consultation',
];

const HOURS = [
  { day: 'Monday',    time: '9:00 AM – 8:00 PM' },
  { day: 'Tuesday',   time: '9:00 AM – 8:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 8:00 PM' },
  { day: 'Thursday',  time: '9:00 AM – 8:00 PM' },
  { day: 'Friday',    time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday',  time: '8:00 AM – 9:00 PM' },
  { day: 'Sunday',    time: '10:00 AM – 6:00 PM' },
];

const CI_ICONS = {
  pin:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.79-1.79a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  mail:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
};

const SOCIAL_ICONS = {
  instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>,
  facebook:  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  whatsapp:  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
};

interface ContactItem {
  key: keyof typeof CI_ICONS;
  label: string;
  val: string;
  href?: string;
}

const CONTACT_ITEMS: ContactItem[] = [
  { key: 'pin',   label: 'Our Address',        val: '123, Beauty Lane, Main Road, Vijayawada – 520001, Andhra Pradesh' },
  { key: 'phone', label: 'Phone / WhatsApp',    val: WHATSAPP_DISPLAY, href: WHATSAPP_TEL_HREF },
  { key: 'mail',  label: 'Email Us',            val: 'hello@makeoversalon.in', href: 'mailto:hello@makeoversalon.in' },
  { key: 'clock', label: 'Working Hours',       val: 'Mon–Fri: 9am–8pm  |  Sat: 8am–9pm  |  Sun: 10am–6pm' },
];

const PHONE_PATTERN = /^[+]?[\d\s-]{10,16}$/;

const Contact: React.FC = () => {
  const [form, setForm]       = useState<FormState>(INIT);
  const [errors, setErrors]   = useState<FormErrors>({});
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef               = useRef<HTMLFormElement>(null);

  const today = new Date().getDay(); // 0=Sun,1=Mon...6=Sat

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => (prev[name as keyof FormState] ? { ...prev, [name]: undefined } : prev));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.';
    else if (!PHONE_PATTERN.test(form.phone.trim())) next.phone = 'Enter a valid phone number (10+ digits).';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.service) next.service = 'Please select a service.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);

    const lines = [
      'New Appointment Request - MakeOver Salon',
      '',
      `Name: ${form.name.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
    ];
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
    lines.push(`Service: ${form.service}`);
    lines.push(`Preferred Date: ${form.date || 'Flexible'}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);

    const whatsappUrl = buildWhatsAppLink(lines.join('\n'));

    setTimeout(() => {
      setLoading(false);
      setSent(true);
      window.open(whatsappUrl, '_blank');
    }, 500);
  };

  return (
    <main>
      {/* ── PAGE HERO ── */}
      <div className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.p className="breadcrumb" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Home / Contact</motion.p>
          <h1><BlurText text="Get In Touch" delay={60} /></h1>
          <p>We'd love to hear from you! Book an appointment, ask a question or simply say hello — we are always here for you.</p>
        </div>
      </div>

      {/* ── INFO + FORM GRID ── */}
      <section className="section-pad">
        <div className="container">
          <div className={styles.grid}>

            {/* LEFT – Info */}
            <FadeIn direction="left">
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>We're Here for You</h3>
                <p className={styles.infoIntro}>Whether you want to book an appointment, need advice on the right service for your hair or skin, or simply want to know more about what we offer — reach out to us. Our friendly team is just a call or message away!</p>

                <div className={styles.contactItems}>
                  {CONTACT_ITEMS.map(({ key, label, val, href }) => (
                    <div key={label} className={styles.contactItem}>
                      <div className={styles.ciIcon}>{CI_ICONS[key]}</div>
                      <div>
                        <span className={styles.ciLabel}>{label}</span>
                        {href
                          ? <a href={href} className={styles.ciVal}>{val}</a>
                          : <span className={styles.ciVal}>{val}</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hours */}
                <h4 className={styles.hoursTitle}>Working Hours</h4>
                <div className={styles.hoursList}>
                  {HOURS.map(({ day, time }) => {
                    const todayMap: Record<string, number> = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
                    const isToday = todayMap[day] === today;
                    return (
                      <div key={day} className={`${styles.hourRow} ${isToday ? styles.todayRow : ''}`}>
                        <span>{isToday ? `${day} (Today)` : day}</span>
                        <span>{time}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Social */}
                <div className={styles.socialRow}>
                  <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Visit our Instagram profile">{SOCIAL_ICONS.instagram}</a>
                  <a href={SOCIAL_LINKS.facebook}  target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Visit our Facebook page">{SOCIAL_ICONS.facebook}</a>
                  <a href={buildWhatsAppLink()}    target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Chat with us on WhatsApp">{SOCIAL_ICONS.whatsapp}</a>
                </div>
              </div>
            </FadeIn>

            {/* RIGHT – Booking Form */}
            <FadeIn direction="right">
              <div className={styles.formCard}>
                <h3 className={styles.formTitle}>Book an Appointment</h3>
                <p className={styles.formSubtitle}>Fill in the form below and we will confirm your booking via WhatsApp.</p>

                {sent ? (
                  <motion.div
                    className={styles.successBox}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className={styles.successIcon}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="56" height="56"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                    </div>
                    <h3>WhatsApp Opened</h3>
                    <p>Thank you, <strong>{form.name}</strong>! We've opened WhatsApp with your booking details pre-filled. Please review and press send in WhatsApp to complete your request — we'll confirm shortly during working hours.</p>
                    <button className="btn btn-primary" onClick={() => { setSent(false); setForm(INIT); setErrors({}); }}>Book Another →</button>
                  </motion.div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
                    <div className={styles.row2}>
                      <div className={styles.fg}>
                        <label htmlFor="name">Full Name *</label>
                        <input id="name" name="name" type="text" placeholder="Your full name" className={errors.name ? styles.invalid : ''} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} value={form.name} onChange={handleChange} />
                        {errors.name && <span id="name-error" className={styles.fieldError}>{errors.name}</span>}
                      </div>
                      <div className={styles.fg}>
                        <label htmlFor="phone">Phone / WhatsApp *</label>
                        <input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" className={errors.phone ? styles.invalid : ''} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} value={form.phone} onChange={handleChange} />
                        {errors.phone && <span id="phone-error" className={styles.fieldError}>{errors.phone}</span>}
                      </div>
                    </div>

                    <div className={styles.fg}>
                      <label htmlFor="email">Email Address</label>
                      <input id="email" name="email" type="email" placeholder="your@email.com" className={errors.email ? styles.invalid : ''} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} value={form.email} onChange={handleChange} />
                      {errors.email && <span id="email-error" className={styles.fieldError}>{errors.email}</span>}
                    </div>

                    <div className={styles.row2}>
                      <div className={styles.fg}>
                        <label htmlFor="service">Service Required *</label>
                        <select id="service" name="service" className={errors.service ? styles.invalid : ''} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined} value={form.service} onChange={handleChange}>
                          <option value="">Select a service</option>
                          {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {errors.service && <span id="service-error" className={styles.fieldError}>{errors.service}</span>}
                      </div>
                      <div className={styles.fg}>
                        <label htmlFor="date">Preferred Date</label>
                        <input id="date" name="date" type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={handleChange} />
                      </div>
                    </div>

                    <div className={styles.fg}>
                      <label htmlFor="message">Additional Message</label>
                      <textarea id="message" name="message" placeholder="Tell us anything specific — hair length, skin concerns, event date, etc." value={form.message} onChange={handleChange} rows={4} />
                    </div>

                    <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                      {loading ? 'Sending...' : 'Send Booking Request'}
                    </button>

                    <p className={styles.formNote}>
                      By submitting, your details will be sent to us via WhatsApp for confirmation. We will respond within 30 minutes during working hours.
                    </p>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <FadeIn>
        <div className={styles.mapSection}>
          <div className="container">
            <h3 className={styles.mapTitle}>Find Us Here</h3>
            <div className={styles.mapWrap}>
              <iframe
                title="MakeOver Salon Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122067.6208073538!2d80.5786!3d16.5062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff9478f5b65%3A0xb0d24f56e29b2735!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1698000000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </FadeIn>
    </main>
  );
};

export default Contact;
