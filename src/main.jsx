import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaArrowRight, FaBars, FaCalendarCheck, FaCheck, FaChevronDown,
  FaClock, FaCut, FaFacebookF, FaHeart, FaInstagram, FaMapMarkerAlt,
  FaPhoneAlt, FaQuoteLeft, FaShieldAlt, FaStar, FaTimes, FaWhatsapp,
} from 'react-icons/fa'
import heroImage from './assets/barbershop-hero.png'
import galleryImage from './assets/vickey-salon-gallery.png'
import './styles.css'

const business = {
  name: 'Vickey Hair Salon',
  tagline: 'Style That Defines You',
  owner: 'Mr. Vidyadhar Sain',
  phone: '8696923849',
  whatsApp: '6378372410',
  email: 'vikaranshid@gmail.com',
  address: 'Athwas, Fatehpur, Sikar, Rajasthan',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Athwas%2C%20Fatehpur%2C%20Sikar%2C%20Rajasthan',
  instagramUrl: 'https://www.instagram.com/vikaran_8500/',
  facebookUrl: 'https://www.facebook.com/search/top?q=vickey%20hair%20cut',
}

const navLinks = [
  ['About', 'about'], ['Why us', 'why-us'], ['Services', 'services'],
  ['Gallery', 'gallery'], ['Contact', 'contact'],
]

const services = [
  ['Hair Cut', 'A precision cut designed around your features, routine, and style.', 'From ₹150'],
  ['Beard Trim', 'Sharp, balanced beard shaping with a clean and refined finish.', 'From ₹100'],
  ['Hair Styling', 'Polished styling for your everyday look, occasion, or celebration.', 'From ₹200'],
  ['Hair Spa', 'A restorative ritual that nourishes hair and brings back shine.', 'From ₹500'],
  ['Hair Wash', 'A refreshing cleanse and finish for hair that feels renewed.', 'From ₹150'],
  ['Hair Colour', 'Expert colour application for subtle enhancement or bold change.', 'From ₹800'],
  ['Keratin Treatment', 'A smoothing treatment for soft, manageable, healthy-looking hair.', 'From ₹1,500'],
  ['Facial & Head Massage', 'Skin refresh and a deeply relaxing massage in one ritual.', 'From ₹300'],
  ['Kids Hair Cut', 'Comfortable, patient styling for little guests with personality.', 'From ₹100'],
  ['Bridal & Party Styling', 'Camera-ready hair for weddings, parties, and special occasions.', 'Custom'],
]

const reasons = [
  ['Professional Hair Experts', 'Experienced stylists who listen first, then create a look that suits you.', FaCut],
  ['Premium Products', 'Salon-quality products selected for beautiful, lasting results.', FaStar],
  ['Hygienic Environment', 'A clean, calm, carefully maintained space for every appointment.', FaShieldAlt],
  ['Affordable Pricing', 'Exceptional grooming and transparent pricing that respects your budget.', FaCheck],
  ['Personalized Styling', 'Every consultation suits your hair, face shape, and lifestyle.', FaHeart],
  ['Customer Satisfaction', 'We take pride in details that leave every guest feeling confident.', FaCalendarCheck],
]

const testimonials = [
  ['Rohit Sharma', 'The haircut was exactly what I asked for. The salon feels premium, clean, and very welcoming.'],
  ['Priya Verma', 'I loved the styling and the attention to detail. My hair felt healthy, soft, and beautifully finished.'],
  ['Aman Singh', 'Excellent service and a great atmosphere. The team takes time to understand what will suit you best.'],
]

const faqs = [
  ['Do I need to book an appointment?', 'Appointments are recommended so we can reserve the right time and stylist for you. Walk-ins are welcome when availability allows.'],
  ['Do you serve women and kids?', 'Yes. Vickey Hair Salon welcomes men, women, and children for expertly tailored grooming and styling.'],
  ['What are your opening hours?', 'We are open Monday to Sunday, from 9:00 AM to 9:00 PM.'],
  ['Can I contact you on WhatsApp?', 'Absolutely. Use the WhatsApp button to message us directly for an appointment or service enquiry.'],
]

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionTitle({ eyebrow, title, copy, center = false }) {
  return (
    <Reveal className={`section-heading ${center ? 'center' : ''}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </Reveal>
  )
}

function Brand() {
  return <span className="brand-content"><span className="brand-mark">V</span><span>VICKEY HAIR <b>SALON</b></span></span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [notice, setNotice] = useState('')

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  function submitBooking(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    setNotice("Thank you! We'll contact you shortly to confirm your appointment.")
    form.reset()
  }

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Main navigation">
          <button className="brand" onClick={() => scrollTo('top')} aria-label={`${business.name} home`}><Brand /></button>
          <div className="nav-links">
            {navLinks.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          </div>
          <button className="nav-book" onClick={() => scrollTo('booking')}><FaCalendarCheck /> Book appointment</button>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            {navLinks.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
            <button onClick={() => scrollTo('booking')}>Book appointment <FaArrowRight /></button>
          </motion.div>}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="hero" aria-label={`${business.name} introduction`}>
          <img src={heroImage} alt="Expert stylist creating a precise luxury hair cut" />
          <div className="hero-overlay" />
          <div className="hero-content shell">
            <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}><span /> PREMIUM HAIR SALON & GROOMING STUDIO</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>Luxury Hair Salon<br /><em>Experience.</em></motion.h1>
            <motion.p className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>Experience premium grooming with expert hairstylists who create confidence through precision, creativity, and style.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              <button className="btn btn-gold" onClick={() => scrollTo('booking')}>Book appointment <FaArrowRight /></button>
              <button className="btn btn-ghost" onClick={() => scrollTo('services')}>Explore services</button>
            </motion.div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to about Vickey Hair Salon"><span>DISCOVER OUR SALON</span><i /></button>
        </section>

        <section id="about" className="about shell split-section">
          <Reveal className="about-number">01</Reveal>
          <div className="about-copy">
            <SectionTitle eyebrow="About Vickey Hair Salon" title={<>Style that feels <em>like you.</em></>} copy="Vickey Hair Salon is dedicated to professional grooming for men, women, and kids—where modern techniques, premium products, and experienced stylists meet." />
            <Reveal>
              <p>Led by {business.owner}, our studio is built around luxury, professionalism, and customer satisfaction. Step into a spotless, comfortable environment where every service is designed to make you feel your best.</p>
              <button className="text-link" onClick={() => scrollTo('booking')}>Plan your salon visit <FaArrowRight /></button>
            </Reveal>
          </div>
          <Reveal className="about-aside">
            <div className="rule" />
            <p className="script">“Great style starts with<br />a confident feeling<br />in the mirror.”</p>
            <div className="stats"><div><strong>9am</strong><span>Open every day</span></div><div><strong>9pm</strong><span>Last appointment</span></div></div>
          </Reveal>
        </section>

        <section id="why-us" className="why-us"><div className="shell">
          <SectionTitle eyebrow="Why choose us" title={<>A salon experience<br /><em>made personal.</em></>} copy="From consultation to final finish, the difference is in our attention to you." />
          <div className="reason-grid">
            {reasons.map(([title, copy, Icon], index) => <Reveal key={title} delay={index * 0.05}><article className="reason-card"><Icon /><h3>{title}</h3><p>{copy}</p></article></Reveal>)}
          </div>
        </div></section>

        <section id="services" className="services"><div className="shell">
          <SectionTitle eyebrow="Our services" title={<>Tailored care for every <em>look.</em></>} copy="From everyday grooming to celebration-ready styling, find the right service for you." />
          <div className="service-grid service-grid-large">
            {services.map(([name, description, price], index) => <Reveal key={name} delay={index * 0.04}><article className="service-card"><span className="service-no">{String(index + 1).padStart(2, '0')}</span><FaCut className="service-icon" /><h3>{name}</h3><p>{description}</p><footer><strong>{price}</strong><button aria-label={`Book ${name}`} onClick={() => scrollTo('booking')}><FaArrowRight /></button></footer></article></Reveal>)}
          </div>
        </div></section>

        <section id="gallery" className="gallery">
          <div className="shell gallery-heading"><SectionTitle eyebrow="Our gallery" title={<>Crafted for every <em>occasion.</em></>} copy="A refined studio, considered detail, and hair that looks as good as it feels." /></div>
          <div className="gallery-grid gallery-grid-salon">
            <div className="gallery-photo p1" style={{ backgroundImage: `linear-gradient(rgba(10,10,10,.12),rgba(10,10,10,.25)),url(${galleryImage})` }} role="img" aria-label="Luxury salon interior with gold accents" />
            <div className="gallery-photo p2" style={{ backgroundImage: `url(${heroImage})` }} role="img" aria-label="Professional haircut in progress" />
            <div className="gallery-photo p3" style={{ backgroundImage: `url(${galleryImage})` }} role="img" aria-label="Woman receiving premium hair styling" />
            <div className="gallery-note"><p className="eyebrow"><span /> Vickey Hair Salon</p><p>“Style that<br />defines you.”</p></div>
          </div>
        </section>

        <section className="testimonials"><div className="shell">
          <SectionTitle eyebrow="Client stories" title={<>Loved in every <em>reflection.</em></>} center />
          <div className="testimonial-grid">
            {testimonials.map(([name, quote], index) => <Reveal key={name} delay={index * 0.1}><figure><FaQuoteLeft /><blockquote>{quote}</blockquote><figcaption><span>{name}</span><div aria-label="5 out of 5 stars">{[1, 2, 3, 4, 5].map((star) => <FaStar key={star} />)}</div></figcaption></figure></Reveal>)}
          </div>
        </div></section>

        <section className="faq shell">
          <div><SectionTitle eyebrow="Before you visit" title={<>Everything you <em>need to know.</em></>} /><p>Have another question? Call or WhatsApp us and the Vickey Hair Salon team will be happy to help.</p><a className="text-link" href={`tel:+91${business.phone}`}><FaPhoneAlt /> +91 {business.phone}</a></div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => <article key={question} className={openFaq === index ? 'open' : ''}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{question}</span><FaChevronDown /></button><AnimatePresence>{openFaq === index && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{answer}</motion.p>}</AnimatePresence></article>)}
          </div>
        </section>

        <section id="booking" className="booking"><div className="shell booking-layout">
          <div className="booking-intro"><p className="eyebrow"><span /> A time reserved for you</p><h2>Book your<br /><em>appointment.</em></h2><p>Tell us what you need and we’ll help you find the right time and service.</p><div className="contact-detail"><FaMapMarkerAlt /><span>{business.address}</span></div><div className="contact-detail"><FaClock /><span>Monday – Sunday<br />9:00 AM – 9:00 PM</span></div></div>
          <Reveal className="booking-card"><form onSubmit={submitBooking}>
            <div className="form-row"><label>Full name<input required name="name" autoComplete="name" placeholder="Your full name" /></label><label>Phone number<input required type="tel" name="phone" autoComplete="tel" pattern="[0-9+ -]{10,}" placeholder="Your phone number" /></label></div>
            <div className="form-row"><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label><label>Choose a service<select required name="service" defaultValue=""><option value="" disabled>Choose a service</option>{services.map(([name]) => <option key={name}>{name}</option>)}</select></label></div>
            <div className="form-row"><label>Preferred date<input required type="date" name="date" min={new Date().toISOString().split('T')[0]} /></label><label>Preferred time<input required type="time" name="time" min="09:00" max="21:00" /></label></div>
            <label>Special notes <span className="optional">Optional</span><textarea name="notes" rows="3" placeholder="Tell us about your hair goals or occasion..." /></label>
            <button className="btn btn-gold form-submit" type="submit">Request appointment <FaArrowRight /></button>
            {notice && <p className="form-notice" role="status"><FaCheck /> {notice}</p>}
          </form></Reveal>
        </div></section>

        <section id="contact-details" className="contact-section shell">
          <SectionTitle eyebrow="Visit Vickey Hair Salon" title={<>Find your next <em>favourite look.</em></>} copy="Walk in, call, or message us on WhatsApp. We are here every day for your grooming and styling needs." />
          <div className="contact-grid">
            <address className="contact-card"><FaMapMarkerAlt /><h3>Our studio</h3><p>{business.address}</p><a href={business.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <FaArrowRight /></a></address>
            <div className="contact-card"><FaPhoneAlt /><h3>Talk to us</h3><p><a href={`tel:+91${business.phone}`}>+91 {business.phone}</a><br /><a href={`mailto:${business.email}`}>{business.email}</a></p><a href={`https://wa.me/91${business.whatsApp}`} target="_blank" rel="noreferrer">WhatsApp us <FaWhatsapp /></a></div>
            <div className="contact-card"><FaClock /><h3>Opening hours</h3><p>Monday – Sunday<br />9:00 AM – 9:00 PM</p><span>Walk-ins welcome, subject to availability.</span></div>
          </div>
          <div className="map-frame"><iframe title="Map to Vickey Hair Salon" src="https://www.google.com/maps?q=Athwas%2CFatehpur%2CSikar%2CRajasthan&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </section>
      </main>

      <footer id="contact"><div className="shell footer-top footer-contact">
        <div><button className="brand" onClick={() => scrollTo('top')} aria-label="Back to top"><Brand /></button><p className="footer-tagline">{business.tagline}</p></div>
        <div className="footer-links"><strong>Quick links</strong><button onClick={() => scrollTo('services')}>Services</button><button onClick={() => scrollTo('gallery')}>Gallery</button><button onClick={() => scrollTo('booking')}>Book now</button></div>
        <div className="footer-details"><strong>Contact</strong><a href={`tel:+91${business.phone}`}>+91 {business.phone}</a><a href={`mailto:${business.email}`}>{business.email}</a><a href={business.mapUrl} target="_blank" rel="noreferrer">{business.address}</a></div>
        <div className="footer-social"><a href={`https://wa.me/91${business.whatsApp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp /></a><a href={business.instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow on Instagram"><FaInstagram /></a><a href={business.facebookUrl} target="_blank" rel="noreferrer" aria-label="Follow on Facebook"><FaFacebookF /></a></div>
      </div><div className="shell footer-bottom"><span>© 2026 {business.name}. All rights reserved.</span><span>Monday – Sunday · 9:00 AM – 9:00 PM</span></div></footer>
      <a className="whatsapp-float" href={`https://wa.me/91${business.whatsApp}`} target="_blank" rel="noreferrer" aria-label="Chat with Vickey Hair Salon on WhatsApp"><FaWhatsapp /></a>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
