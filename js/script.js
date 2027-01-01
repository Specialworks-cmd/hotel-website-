// EDIT CONTACTS AND PHOTOS HERE
const PHONE='+2349034150588', WA='https://wa.me/2349034150588';
const EMAILS=['Pauleyo007@gmail.com','donzimex@gmail.com'];
const ADDRESS='Plot 1, Ediene Ikot Obio Imo, Opposite Police Station, Uyo, Akwa Ibom State, Nigeria.';
const HELLO=WA+'?text='+encodeURIComponent('Hello, I would like to make an enquiry about Primenest Suites Services.');
const PICS={lounge:4332,bed1:4329,bed2:4327,bed3:4326,dining:4333,kitchen:4321,jacuzzi:4324,bathroom:4322,outside:4330,kitchen2:4331,fridge:4320,tv:4328,wifi:4325};
const ROOMS=[['Lounge','lounge'],['Bedroom one','bed1'],['Bedroom two','bed2'],['Dining room','dining'],['Kitchen','kitchen'],['Jacuzzi','jacuzzi'],['Bathroom','bathroom'],['Outside','outside'],['Bedroom detail','bed3'],['Kitchen sink area','kitchen2'],['Fridge and microwave','fridge'],['Smart TV','tv'],['Wi-Fi','wifi']];
const AMENITIES=[
['couch','Spacious lounge','A roomy lounge to relax in.'],
['wifi','Fast and reliable Wi-Fi','Stay connected during your stay.'],
['tv','Smart TV','Netflix, YouTube and other entertainment options.'],
['utensils','Comfortable dining room','A comfortable place for meals.'],
['snowflake','Air-conditioned rooms','Keep your room cool.'],
['bolt','24/7 electricity','Power day and night.'],
['laptop','Dedicated workspace','A spot set aside for work.'],
['kitchen-set','Fully equipped kitchen','Prepare your own meals.'],
['box','Refrigerator','Keep food and drinks cold.'],
['fire-burner','Microwave','Warm meals quickly.'],
['hot-tub-person','Luxurious jacuzzi','Unwind in the jacuzzi.'],
['sparkles','Spotless bathrooms','Clean bathrooms.'],
['shower','Showers','Refresh any time.']];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

function photo(key,alt){
  const box=document.createElement('div'); box.className='ph';
  const img=new Image(); img.alt=alt; img.loading='lazy';
  img.onload=()=>box.classList.add('ok');
  img.onerror=()=>{box.className='ph no';box.textContent='Photo: IMG_'+PICS[key]+'.jpeg'};
  img.src='assets/images/IMG_'+PICS[key]+'.jpeg'; box.append(img); return box;
}
$('.hero .bg').style.backgroundImage='url(assets/images/IMG_'+PICS.outside+'.jpeg)';
$('.expand').append(photo('lounge','Primenest lounge'));
ROOMS.forEach(([name,file],i)=>{
  const c=document.createElement('article'); c.className='card reveal';
  c.innerHTML='<h3>'+name+'</h3>'; c.prepend(photo(file,name)); $('#rooms').append(c);
  const b=document.createElement('button'); b.className='reveal'; b.setAttribute('aria-label','Open '+name);
  b.append(photo(file,name)); b.onclick=()=>openBox(i); $('.gallery').append(b);
});
AMENITIES.forEach(([icon,name,text])=>{
  const b=document.createElement('button'); b.className='amenity reveal'; b.setAttribute('aria-expanded','false');
  b.innerHTML=`<i class="fa-solid fa-${icon}"></i><b>${name}</b><span>+</span><p>${text}</p>`;
  b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
  $('#amenityList').append(b);
});

// Lightbox
let current=0,startX=0;
function openBox(i){
  current=(i+ROOMS.length)%ROOMS.length;
  const [name,file]=ROOMS[current];
  $('#box .slot').replaceChildren(photo(file,name));
  $('#caption').textContent=name; $('#box').hidden=false;
  $('#like').classList.toggle('on',saved().includes(file)); $('#close').focus();
}
const saved=()=>{try{return JSON.parse(localStorage.getItem('likes'))||[]}catch{return []}};
$('#like').onclick=()=>{
  const f=ROOMS[current][1]; let l=saved();
  l=l.includes(f)?l.filter(x=>x!==f):[...l,f];
  try{localStorage.setItem('likes',JSON.stringify(l))}catch{}
  $('#like').classList.toggle('on',l.includes(f));
};
$('#prev').onclick=()=>openBox(current-1);
$('#next').onclick=()=>openBox(current+1);
$('#close').onclick=()=>$('#box').hidden=true;
$('#box').ontouchstart=e=>startX=e.touches[0].clientX;
$('#box').ontouchend=e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>60)openBox(current+(d<0?1:-1))};
addEventListener('keydown',e=>{if($('#box').hidden)return;if(e.key==='Escape')$('#box').hidden=true;if(e.key==='ArrowLeft')openBox(current-1);if(e.key==='ArrowRight')openBox(current+1)});

// Toast, copy, share
let timer;
function toast(m){const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(timer);timer=setTimeout(()=>t.className='',3000)}
async function copy(text,b){
  try{await navigator.clipboard.writeText(text);toast('Copied');const old=b.innerHTML;b.innerHTML='<i class="fa-solid fa-check"></i> Copied';b.disabled=true;setTimeout(()=>{b.innerHTML=old;b.disabled=false},1500)}
  catch{toast('Could not copy. Press and hold to copy.')}
}
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy||location.href.split('#')[0],b));
$('#share').onclick=()=>navigator.share?navigator.share({title:'Primenest Suites Services',url:location.href.split('#')[0]}).catch(()=>{}):copy(location.href,$('#share'));

// Menus
$('#menu').onclick=()=>{const o=$('nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o);$('#menu').innerHTML=`<i class="fa-solid fa-${o?'xmark':'bars'}"></i>`};
$$('nav a').forEach(a=>a.onclick=()=>{if($('nav').classList.contains('open'))$('#menu').click()});
$('#plus').onclick=()=>$('.goo').classList.toggle('open');

// Scroll effects
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  $('#progress').style.width=y/max*100+'%';
  $('#top').hidden=y<600;
  if(!calm){
    $('.hero .bg').style.transform=`translateY(${Math.min(y,innerHeight)*.08}px)`;
    const p=Math.max(0,Math.min(1,1-$('.expand').getBoundingClientRect().top/innerHeight));
    $('.expand').style.clipPath=`inset(${12*(1-p)}% ${10*(1-p)}% round ${30*(1-p)}px)`;
  }
}
addEventListener('scroll',onScroll,{passive:true}); onScroll();
$('#top').onclick=()=>scrollTo({top:0});
const seen=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in'); seen.unobserve(e.target);
  const n=e.target.dataset.count;
  if(n){let i=0;const t=setInterval(()=>{e.target.textContent=++i;if(i>=n)clearInterval(t)},60)}
}));
$$('.reveal,[data-count]').forEach(el=>seen.observe(el));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
$$('section[id]').forEach(s=>spy.observe(s));

// 3D tilt (mouse only)
if(!calm&&matchMedia('(hover:hover)').matches)$$('.card').forEach(c=>{
  c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*8}deg)`};
  c.onmouseleave=()=>c.style.transform='';
});

// Enquiry form
const form=$('form'), fields=$$('form input:not([type=checkbox]),form textarea');
const today=new Date().toLocaleDateString('en-CA');
form.checkin.min=form.checkout.min=today;
fields.forEach(f=>{
  const wrap=f.closest('.field');
  const x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label','Clear field');
  x.onclick=()=>{f.classList.add('fade');setTimeout(()=>{f.value='';f.classList.remove('fade');update()},250)};
  wrap.append(x);
});
function update(){
  const req=fields.filter(f=>f.required);
  $('progress').value=req.filter(f=>f.value&&f.validity.valid).length/req.length;
  form.checkout.min=form.checkin.value||today;
}
form.oninput=()=>{update();$('#done').hidden=true};
function check(f){
  const wrap=f.closest('.field'),ok=f.validity.valid;
  wrap.classList.remove('bad');void wrap.offsetWidth;wrap.classList.toggle('bad',!ok);
  wrap.querySelector('.err').textContent=ok?'':f.validationMessage;
  return ok;
}
form.onsubmit=e=>{
  e.preventDefault();
  form.checkout.setCustomValidity(form.checkout.value&&form.checkout.value<=form.checkin.value?'Check-out must be after check-in.':'');
  const bad=[...fields,form.consent].filter(f=>!check(f));
  if(bad.length){bad[0].focus();return toast('Please check the marked fields.')}
  const btn=$('#submit');btn.disabled=true;btn.innerHTML='<span class="spin"></span> Preparing';
  setTimeout(()=>{
    const text='Reservation enquiry\n'+fields.map(f=>f.dataset.label+': '+f.value).join('\n');
    $('#send').href=WA+'?text='+encodeURIComponent(text);
    $('#done').hidden=false;btn.disabled=false;btn.textContent='Prepare enquiry';toast('Enquiry ready to send');
  },500);
};
$('#send').onclick=()=>{
  if(calm)return;
  for(let i=0;i<60;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${Math.random()*100}vw;background:${['#E31B2B','#0755B8','#071B3B'][i%3]};animation-delay:${Math.random()*.5}s`;document.body.append(c);setTimeout(()=>c.remove(),3200)}
};

// QR codes
function qr(id,text,file){
  if(!window.QRCode){$(id).textContent='QR code could not load. Refresh the page.';return}
  const box=$(id);new QRCode(box,{text,width:200,height:200,correctLevel:QRCode.CorrectLevel.M});
  const b=document.createElement('button');b.className='btn blue';b.textContent='Download';
  b.onclick=()=>{const c=document.createElement('canvas');c.width=c.height=480;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,480,480);g.drawImage(box.querySelector('canvas'),40,40,400,400);const a=document.createElement('a');a.href=c.toDataURL();a.download=file+'.png';a.click()};
  box.after(b);
}
qr('#qrWa',WA,'primenest-whatsapp');
qr('#qrContact',['BEGIN:VCARD','VERSION:3.0','FN:PRIMENEST SUITES SERVICES','ORG:PRIMENEST SUITES SERVICES','TEL:'+PHONE,...EMAILS.map(m=>'EMAIL:'+m),'ADR:;;'+ADDRESS.replace(/,/g,'\\,')+';;;;','END:VCARD'].join('\n'),'primenest-contact');
// Website QR waits for the published (non-preview) address
if(location.hostname.endsWith('github.io'))$('#qrSite').textContent='This code appears after the site is published on its final address.';
else qr('#qrSite',location.origin+location.pathname,'primenest-website');
$$('.hello').forEach(a=>a.href=HELLO);
// THIRD ROOM PHOTO
(()=>{
PICS.bed4=4350;
const i=ROOMS.push(['Bedroom three','bed4'])-1;
let card=[...$('#rooms').children].find(c=>c.querySelector('h3').textContent==='Bedroom three');
if(!card){card=document.createElement('article');card.className='card';card.innerHTML='<h3>Bedroom three</h3>';$('#rooms').children[2].after(card)}
card.querySelector('.ph')?.remove(); card.querySelector('p')?.remove();
card.prepend(photo('bed4','Bedroom three'));
const b=document.createElement('button'); b.setAttribute('aria-label','Open Bedroom three');
b.append(photo('bed4','Bedroom three')); b.onclick=()=>openBox(i);
$('.gallery').children[2].after(b);
})();
// PREMIUM UPGRADE
(()=>{
// Add only real reviews you have approved, e.g. {name:'Guest name',stars:5,text:'Their words',date:'2027-01-15'},
const REVIEWS=[];
const n=REVIEWS.length, avg=n?(REVIEWS.reduce((s,r)=>s+r.stars,0)/n).toFixed(1):0;
const sec=document.createElement('section'); sec.id='reviews';
sec.innerHTML=`<h2>Guest Experiences</h2><div id="summary"></div><div class="grid" id="reviewList"></div>
<button class="btn" id="leave" aria-expanded="false">Leave a Review</button>
<form id="reviewForm" hidden>
<label>Your name *<input name="guest" required></label>
<fieldset class="rate" aria-label="Star rating">${[5,4,3,2,1].map(i=>`<input type="radio" name="stars" id="s${i}" value="${i}" required><label for="s${i}" title="${i} stars">★</label>`).join('')}</fieldset>
<label>Your review *<textarea name="text" rows="4" required></textarea></label>
<label>Email (optional, never shown)<input name="email" type="email"></label>
<button class="btn blue">Prepare review</button>
<p id="reviewNote" role="status"></p><a class="btn" id="reviewSend" target="_blank" rel="noopener" hidden>Send on WhatsApp</a>
</form>`;
$('#enquire').before(sec);
$('#summary').innerHTML=n?`<p><b>${avg} out of 5</b> from ${n} review(s)</p>`+[5,4,3,2,1].map(i=>`<div>${i}★ <progress max="${n}" value="${REVIEWS.filter(r=>r.stars===i).length}"></progress></div>`).join(''):'<p>No reviews yet. Stayed with us? Be the first to share your experience.</p>';
REVIEWS.forEach(r=>{const c=document.createElement('article');c.className='review';
  c.innerHTML='<div class="stars"></div><p></p><b></b> <small></small>';
  c.children[0].textContent='★'.repeat(r.stars);c.children[1].textContent=r.text;c.children[2].textContent=r.name;c.children[3].textContent=r.date;
  $('#reviewList').append(c)});
const rf=$('#reviewForm');
$('#leave').onclick=()=>{rf.hidden=!rf.hidden;$('#leave').setAttribute('aria-expanded',!rf.hidden)};
rf.oninput=()=>{$('#reviewSend').hidden=true;$('#reviewNote').textContent=''};
rf.onsubmit=e=>{e.preventDefault();const f=new FormData(rf);
  const msg=`Guest review\nName: ${f.get('guest')}\nRating: ${f.get('stars')}/5\nReview: ${f.get('text')}`+(f.get('email')?`\nEmail: ${f.get('email')}`:'');
  $('#reviewSend').href=WA+'?text='+encodeURIComponent(msg);$('#reviewSend').hidden=false;
  $('#reviewNote').textContent='Ready. Press send in WhatsApp. It appears here only after the property approves it.'};

// QR descriptions and copy buttons
[['#qrWa','Scan to chat on WhatsApp.',WA],['#qrContact','Scan to save our contact details.'],['#qrSite','Scan to open this website.',location.href.split('#')[0]]].forEach(([id,text,link])=>{
  const box=$(id).parentElement,p=document.createElement('p');p.textContent=text;box.append(p);
  if(link){const b=document.createElement('button');b.className='btn';b.textContent='Copy link';b.onclick=()=>copy(link,b);box.append(b)}
});
// Save contact without scanning
const vcf=['BEGIN:VCARD','VERSION:3.0','N:;PRIMENEST SUITES SERVICES;;;','FN:PRIMENEST SUITES SERVICES','TEL:'+PHONE,...EMAILS.map(m=>'EMAIL:'+m),'ADR:;;'+ADDRESS.replace(/,/g,'\\,')+';;;;','END:VCARD'].join('\r\n');
const save=document.createElement('a');save.className='btn blue';save.textContent='Save our contact';
save.href='data:text/vcard;charset=utf-8,'+encodeURIComponent(vcf);save.download='primenest.vcf';
$('#qrContact').parentElement.append(save);
// THIRD ROOM: change these words when the client sends the details
const THIRD={name:'Bedroom three',text:'Details coming soon.'};
const cards=[...$('#rooms').children];
let third=cards.find(c=>c.querySelector('h3').textContent===THIRD.name);
if(!third){
  third=document.createElement('article'); third.className='card';
  third.innerHTML='<div class="ph no">Photo coming soon</div><h3></h3><p></p>';
  third.querySelector('h3').textContent=THIRD.name; third.querySelector('p').textContent=THIRD.text;
  cards[2].after(third);
}
[cards[1],cards[2],third].forEach(c=>{
  const b=document.createElement('button'); b.className='btn'; b.textContent='Enquire about this room';
  b.onclick=()=>{$('#m').value='I am interested in '+c.querySelector('h3').textContent+'.';$('#done').hidden=true;$('#enquire').scrollIntoView()};
  c.append(b);
});
})();
// FIX THIRD PHOTO NAME
(()=>{
const file='assets/images/9afc2fa2-b4bd-47c0-83e6-1e378a98fff4.jpeg', old=photo;
photo=(key,alt)=>{const box=old(key,alt);if(key==='bed4')box.querySelector('img').src=file;return box};
$$('img[alt="Bedroom three"]').forEach(i=>i.src=file);
})();
// DAILY PRICE
(()=>{
const badge=document.createElement('p');
badge.innerHTML='<b style="font-size:1.6rem">₦100,000</b> per night';
badge.style.cssText='border:2px solid #c9ae7c;border-radius:40px;padding:8px 24px;background:#0007;color:#fff';
$('.hero .row').before(badge);
const note=document.createElement('p');
note.innerHTML='Daily rate: <b>₦100,000 per night</b>';
note.style.cssText='font-size:1.25rem;text-align:center';
$('#enquire form').before(note);
})();
// SAVED REVIEWS
(()=>{
const api='https://kkupepjplzbqqdxjwrsz.supabase.co/rest/v1/reviews';
const SB_KEY='sb_publishable_az3iSzOF0pxqUyfujqcjbQ_5som5nod';
const rf=$('#reviewForm'), msg=$('#reviewNote');
rf.querySelector('button').textContent='Submit review';
const trap=document.createElement('input');
trap.name='website';trap.tabIndex=-1;trap.autocomplete='off';
trap.style.cssText='position:absolute;left:-9999px';rf.append(trap);

rf.onsubmit=async e=>{
  e.preventDefault();
  if(trap.value)return;
  const f=new FormData(rf), btn=rf.querySelector('button');
  btn.disabled=true;msg.textContent='Sending…';
  try{
    const r=await fetch(api,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({name:f.get('guest').trim(),stars:+f.get('stars'),body:f.get('text').trim(),email:f.get('email')||null})});
    if(r.status===409){msg.textContent='You have already sent this review.';return}
    if(!r.ok)throw new Error(r.status);
    rf.reset();msg.textContent='Thank you! Your review will appear after approval.';toast('Review received');
  }catch{msg.textContent='Your review was not saved. Please try again.'}
  finally{btn.disabled=false}
};

fetch(api+'?select=name,stars,body,created_at&status=eq.approved&order=created_at.desc',{headers:{apikey:SB_KEY}})
.then(r=>{if(!r.ok)throw 0;return r.json()}).then(list=>{
  if(!list.length)return;
  const n=list.length, avg=(list.reduce((s,r)=>s+r.stars,0)/n).toFixed(1);
  $('#summary').innerHTML='<p><b>'+avg+' out of 5</b> from '+n+' review(s)</p>'+[5,4,3,2,1].map(i=>'<div>'+i+'★ <progress max="'+n+'" value="'+list.filter(r=>r.stars===i).length+'"></progress></div>').join('');
  $('#reviewList').replaceChildren(...list.map(r=>{
    const c=document.createElement('article');c.className='review';
    [['div','stars','★'.repeat(r.stars)],['p','',r.body],['b','',r.name],['small','',' '+new Date(r.created_at).toLocaleDateString()]].forEach(([t,k,v])=>{const x=document.createElement(t);x.className=k;x.textContent=v;c.append(x)});
    return c;
  }));
}).catch(()=>{});
})();
// INSTANT REVIEWS
new MutationObserver(()=>{
  const m=$('#reviewNote');
  if(m.textContent.includes('after approval')){m.textContent='Thank you! Your review is now live.';setTimeout(()=>location.reload(),2000)}
}).observe($('#reviewNote'),{childList:true});