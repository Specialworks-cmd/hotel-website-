import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { hotel } from '../config.js';

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.rise', { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out' });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={root}>
      <h1 className="rise">{hotel.tagline}</h1>
      <p className="rise">{hotel.name}, Uyo, Akwa Ibom State.</p>
      <div className="rise actions">
        <a className="btn" href={hotel.whatsapp} target="_blank" rel="noreferrer">Make an enquiry</a>
        <a className="btn line" href="#contact">Contact us</a>
      </div>
    </section>
  );
}
