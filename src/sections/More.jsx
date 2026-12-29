import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import QRCode from 'qrcode';
import { hotel } from '../config.js';

gsap.registerPlugin(ScrollTrigger);
const QR_LINK = 'https://wa.me/2349034150588';

const faqs = [
  ['How can I make a reservation?', 'Send an enquiry below, call, email or chat on WhatsApp. The hotel must confirm it before it is a booking.'],
  ['Where is the hotel?', hotel.address],
  ['How can I contact the hotel?', `Call ${hotel.phone} or email ${hotel.emails.join(' or ')}.`],
];

const css = `
.grow { height: 100svh; overflow: hidden; }
.frame { height: 100%; display: grid; place-content: center; justify-items: center; gap: 1rem; padding: 2rem; text-align: center; background: linear-gradient(140deg, var(--blue), var(--navy)); color: #fff; }
.frame img { width: min(60vw, 280px); border-radius: 50%; }
.part { padding: 5rem 6vw; max-width: 760px; margin: auto; display: grid; gap: 1rem; }
.part input, .part textarea { width: 100%; padding: .8rem; font: inherit; border: 1px solid #aab3c5; transition: box-shadow .3s; }
.part input:focus, .part textarea:focus { box-shadow: 0 0 0 3px #1239a655; }
.part button, .part .go { justify-self: start; padding: .9rem 1.5rem; border: 0; background: var(--red); color: #fff; font: 700 1rem Manrope, sans-serif; cursor: pointer; }
details { border-bottom: 1px solid #ccd2df; padding: 1rem 0; }
summary { cursor: pointer; font-weight: 700; }
iframe { width: 100%; height: 320px; border: 0; }
.qr { width: 220px; }
`;

export default function More() {
  const root = useRef(null);
  const [qr, setQr] = useState('');
  const [link, setLink] = useState('');
  const [arrive, setArrive] = useState('');
  const today = new Date().toLocaleDateString('en-CA');

  useEffect(() => { QRCode.toDataURL(QR_LINK, { width: 600, margin: 4 }).then(setQr); }, []);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.frame', { clipPath: 'inset(18% 12% 18% 12% round 40px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: '.grow', start: 'top top', end: '+=90%', scrub: true, pin: true },
      });
      gsap.utils.toArray('.part > *').forEach(el => gsap.from(el, {
        y: 40, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: el, start: 'top 90%' },
      }));
    }, root);
    return () => mm.revert();
  }, []);

  function send(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const text = `Reservation enquiry\n` + Object.entries(d).map(([k, v]) => `${k}: ${v}`).join('\n');
    setLink(`${QR_LINK}?text=${encodeURIComponent(text)}`);
  }

  return (
    <div ref={root}>
      <style>{css}</style>
      <div className="grow"><div className="frame">
        <img src="logo.png" alt="" />
        <h2>{hotel.tagline}</h2>
      </div></div>

      <form className="part" onSubmit={send} onChange={() => setLink('')}>
        <h2>Reservation enquiry</h2>
        <label>Name *<input name="Name" required /></label>
        <label>Email *<input name="Email" type="email" required /></label>
        <label>Phone *<input name="Phone" type="tel" required /></label>
        <label>Check-in *<input name="Check-in" type="date" min={today} required onChange={e => setArrive(e.target.value)} /></label>
        <label>Check-out *<input name="Check-out" type="date" min={arrive || today} required /></label>
        <label>Guests *<input name="Guests" type="number" min="1" required /></label>
        <label>Message<textarea name="Message" rows="3" /></label>
        <button>Prepare enquiry</button>
        {link && <p role="status">✓ Ready. Nothing is sent until you press send in WhatsApp.</p>}
        {link && <a className="go" href={link} target="_blank" rel="noreferrer">Continue to WhatsApp</a>}
      </form>

      <section className="part">
        <h2>Questions</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <section className="part">
        <h2>Find us</h2>
        <p>{hotel.address}</p>
        <iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.address)}&output=embed`} />
        <a className="go" href={hotel.maps} target="_blank" rel="noreferrer">Get directions</a>
      </section>

      <section className="part">
        <h2>Scan to chat with us on WhatsApp</h2>
        {qr && <img className="qr" src={qr} alt="WhatsApp QR code" />}
        {qr && <a className="go" href={qr} download="primenest-whatsapp-qr.png">Download QR code</a>}
      </section>
    </div>
  );
}
