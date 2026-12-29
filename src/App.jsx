import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import Hero from './sections/Hero.jsx';
import { hotel } from './config.js';

const links = [['Home', 'home'], ['Contact', 'contact']];

export default function App() {
  const [open, setOpen] = useState(false);
  const menu = links.map(([label, id]) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
  ));

  return (
    <MotionConfig reducedMotion="user">
      <header>
        <a href="#home" className="brand"><img src="logo.png" alt={hotel.name} /></a>
        <nav className="wide">{menu}</nav>
        <button className={open ? 'burger open' : 'burger'} aria-label="Menu" aria-expanded={open}
          onClick={() => setOpen(!open)}><i /><i /></button>
        <AnimatePresence>
          {open && (
            <motion.nav className="drop" initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{menu}</motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <Hero />
        <section id="contact">
          <h2>Talk to us</h2>
          <a href={`tel:${hotel.phone}`}>{hotel.phone}</a>
          {hotel.emails.map(e => <a key={e} href={`mailto:${e}`}>{e}</a>)}
          <a href={hotel.maps} target="_blank" rel="noreferrer">{hotel.address}</a>
        </section>
      </main>

      <motion.a className="wa" href={hotel.whatsapp} target="_blank" rel="noreferrer"
        aria-label="Chat on WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ delay: 0.8 }} whileHover={{ scale: 1.08 }}>
        <FaWhatsapp />
      </motion.a>
    </MotionConfig>
  );
}
