const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const menuBtn = $('#menuBtn'), menu = $('#menu');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}
menuBtn.onclick = () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
menu.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Expandable details
$$('.more').forEach(b => b.onclick = () =>
  b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));

// Skeleton, then photo
$$('.ph img').forEach(img => {
  const done = () => img.parentElement.classList.add(img.naturalWidth ? 'loaded' : 'failed');
  if (img.complete && img.naturalWidth) done();
  else { img.onload = done; img.onerror = done; }
});

// 3D tilt: mouse only
if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  $$('.card').forEach(card => {
    card.onpointermove = e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    };
    card.onpointerleave = () => card.style.transform = '';
  });
}

// Counters: only real values
const stats = $$('#stats p');
stats.forEach(p => p.hidden = !p.dataset.value);
$('#stats').hidden = stats.every(p => p.hidden);
const io = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  io.unobserve(entry.target);
  const end = Number(entry.target.dataset.value), out = $('b', entry.target);
  if (calm) return out.textContent = end;
  const start = performance.now();
  requestAnimationFrame(function step(now) {
    const t = Math.min((now - start) / 1400, 1);
    out.textContent = Math.round(end * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(step);
  });
}), { threshold: .5 });
stats.filter(p => !p.hidden).forEach(p => io.observe(p));

// Toast
let timer;
function toast(message, isError) {
  const t = $('#toast');
  t.textContent = message;
  t.className = isError ? 'show error' : 'show';
  clearTimeout(timer);
  timer = setTimeout(() => t.className = '', 4000);
}

// Enquiry form
const form = $('form');
const fields = $$('input[required]', form);
function check(input) {
  const ok = input.validity.valid;
  input.setAttribute('aria-invalid', !ok);
  input.nextElementSibling.textContent = ok ? '' :
    input.type === 'email' ? 'Enter a valid email address.' : 'Fill in this field.';
  return ok;
}
fields.forEach(i => i.onblur = () => check(i));
const d = new Date();
d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
$('[name=arrival]').min = d.toISOString().slice(0, 10);

form.onsubmit = async e => {
  e.preventDefault();
  const bad = fields.filter(i => !check(i));
  if (bad.length) { bad[0].focus(); return toast('Check the marked fields.', true); }
  const btn = $('button[type=submit]', form);
  btn.disabled = true;
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!res.ok) throw new Error(res.status);
    form.hidden = true;
    $('#done').hidden = false;
    $('#done').focus();
    toast('Enquiry sent.');
  } catch {
    toast('Not sent. Check your connection and try again.', true);
    btn.disabled = false;
  }
};