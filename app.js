
(() => {
  const phoneDisplay = '+92 300 0088884';
  const phoneDigits = '923000088884';
  const email = 'marketing@alnawalenergy.com';
  const instagram = 'https://www.instagram.com/alnawalenergy1?igsh=c2V3czAycjhoam9v';
  const facebook = 'https://www.facebook.com/share/1DdnxnX5zb/?mibextid=wwXIfr';

  const page = document.body.dataset.page || '';
  const nav = [
    ['home','Home','index.html'],
    ['about','About','about.html'],
    ['products','Products','products.html'],
    ['solutions','Solutions','solutions.html'],
    ['projects','Projects','projects.html'],
    ['dealers','Dealers','dealers.html'],
    ['resources','Resources','resources.html'],
    ['contact','Contact','contact.html']
  ];
  const activeFor = (key) => page === key || (['battery','inverter','ess'].includes(page) && key === 'products');
  const brand = `
    <a class="brand" href="index.html" aria-label="Al Nawal Energies home">
      <img src="assets/images/al-nawal-logo.jpg" alt="Al Nawal Batteries and Inverters logo" width="52" height="52">
      <span class="brand-copy"><strong>AL NAWAL ENERGIES</strong><small>Powered by Al Nawal Enterprises Trading Company</small></span>
    </a>`;
  const header = document.querySelector('[data-site-header]');
  if (header) header.innerHTML = `
    <div class="announcement"><div class="container"><strong>Ready Stock Available</strong><span>Nationwide Sales & Support</span><span>Dealer Enquiries Welcome</span></div></div>
    <header class="site-header"><div class="container nav-wrap">
      ${brand}
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span></button>
      <nav class="main-nav" aria-label="Primary navigation">
        ${nav.map(([key,label,url]) => `<a class="${activeFor(key)?'active':''}" href="${url}">${label}</a>`).join('')}
      </nav>
      <div class="nav-actions"><a class="btn btn-ghost btn-sm" href="https://wa.me/${phoneDigits}" target="_blank" rel="noopener">WhatsApp</a><button class="btn btn-primary btn-sm" data-open-quote>Get a Quote</button></div>
    </div></header>`;

  const footer = document.querySelector('[data-site-footer]');
  if (footer) footer.innerHTML = `
    <footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div class="footer-brand">${brand}<p>Reliable hybrid inverter and lithium battery solutions for Pakistani homes, retailers and commercial operations.</p><div class="socials"><a href="${facebook}" target="_blank" rel="noopener" aria-label="Facebook">f</a><a href="${instagram}" target="_blank" rel="noopener" aria-label="Instagram">◎</a><a href="https://www.alnawalenergy.com" target="_blank" rel="noopener" aria-label="Current website">↗</a></div></div>
        <div class="footer-col"><h4>Products</h4><a href="product-inverter.html">Hybrid Inverters</a><a href="product-battery.html">Lithium Batteries</a><a href="commercial-ess.html">Commercial ESS</a><a href="products.html">Product Overview</a></div>
        <div class="footer-col"><h4>Company</h4><a href="about.html">About Us</a><a href="projects.html">Projects</a><a href="dealers.html">Dealer Network</a><a href="resources.html">Knowledge Centre</a></div>
        <div class="footer-col"><h4>Contact</h4><a href="tel:+${phoneDigits}">${phoneDisplay}</a><a href="mailto:${email}">${email}</a><a href="contact.html">25B Khalid Bin Waleed Road,<br>P.E.C.H.S, Karachi</a><a href="privacy.html">Privacy Policy</a></div>
      </div>
      <div class="footer-bottom"><span>© 2026 Al Nawal Enterprises Trading Company. All rights reserved.</span><span>Reliable Energy. Smarter Living.</span></div>
    </div></footer>`;

  document.body.insertAdjacentHTML('beforeend', `
    <a class="whatsapp-float" href="https://wa.me/${phoneDigits}?text=${encodeURIComponent('Hello Al Nawal Energies, I need guidance about an inverter and battery solution.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">WA</a>
    <button class="back-top" aria-label="Back to top">↑</button>
    <div class="mobile-cta"><a href="tel:+${phoneDigits}">Call</a><a href="https://wa.me/${phoneDigits}" target="_blank" rel="noopener">WhatsApp</a><button class="primary" data-open-quote>Get Quote</button></div>
    <div class="modal" id="quoteModal" role="dialog" aria-modal="true" aria-labelledby="quoteTitle">
      <div class="modal-card"><div class="modal-top"><div><span class="kicker">Free Consultation</span><h2 id="quoteTitle">Request an energy recommendation</h2><p class="muted">Submit the details below. Your WhatsApp app will open with a prepared enquiry.</p></div><button class="modal-close" data-close-modal aria-label="Close">×</button></div>
      <form class="form-grid js-whatsapp-form" data-form-type="Quote Request">
        <div class="field"><label for="qName">Full name</label><input id="qName" name="name" required autocomplete="name"></div>
        <div class="field"><label for="qPhone">Phone / WhatsApp</label><input id="qPhone" name="phone" required inputmode="tel" autocomplete="tel"></div>
        <div class="field"><label for="qCity">City</label><input id="qCity" name="city" required autocomplete="address-level2"></div>
        <div class="field"><label for="qType">Requirement</label><select id="qType" name="requirement"><option>Home energy backup</option><option>Shop or office</option><option>Commercial energy storage</option><option>Dealer enquiry</option><option>Technical support</option></select></div>
        <div class="field full"><label for="qMessage">What would you like to power?</label><textarea id="qMessage" name="message" placeholder="Example: 4 fans, 8 lights, refrigerator and internet for 4 hours"></textarea></div>
        <div class="field full"><button class="btn btn-primary" type="submit">Continue on WhatsApp</button></div>
      </form></div>
    </div>`);

  const siteHeader = document.querySelector('.site-header');
  const menu = document.querySelector('.main-nav');
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {menu.classList.remove('open'); toggle?.classList.remove('open'); toggle?.setAttribute('aria-expanded','false');}));

  const backTop = document.querySelector('.back-top');
  const onScroll = () => {
    siteHeader?.classList.toggle('scrolled', window.scrollY > 80);
    backTop?.classList.toggle('show', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  backTop?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

  const modal = document.getElementById('quoteModal');
  const openModal = () => { modal?.classList.add('open'); document.body.classList.add('modal-open'); setTimeout(()=>modal?.querySelector('input')?.focus(),50); };
  const closeModal = () => { modal?.classList.remove('open'); document.body.classList.remove('modal-open'); };
  document.querySelectorAll('[data-open-quote]').forEach(el => el.addEventListener('click', openModal));
  document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  modal?.addEventListener('click', e => { if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

  const waMessage = (form) => {
    const data = new FormData(form);
    const type = form.dataset.formType || 'Website Enquiry';
    const lines = [`Hello Al Nawal Energies,`, ``, `*${type}*`];
    for (const [key,value] of data.entries()) if(String(value).trim()) lines.push(`${key.charAt(0).toUpperCase()+key.slice(1)}: ${value}`);
    return lines.join('\n');
  };
  document.querySelectorAll('.js-whatsapp-form').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    if(!form.reportValidity()) return;
    window.open(`https://wa.me/${phoneDigits}?text=${encodeURIComponent(waMessage(form))}`,'_blank','noopener');
    form.reset(); closeModal();
  }));

  document.querySelectorAll('.faq-question').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  }));

  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){entry.target.classList.add('revealed'); reveal.unobserve(entry.target);}
  }), {threshold:.12});
  document.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el));

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const el = entry.target, end = Number(el.dataset.count || 0), suffix = el.dataset.suffix || '';
    const start = performance.now(), duration = 900;
    const tick = now => { const t=Math.min((now-start)/duration,1); const eased=1-Math.pow(1-t,3); el.textContent=Math.round(end*eased)+suffix; if(t<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); counterObserver.unobserve(el);
  }), {threshold:.5});
  counters.forEach(c => counterObserver.observe(c));


  const heroSlider = document.querySelector('[data-hero-slider]');
  if(heroSlider){
    const slides = [...heroSlider.querySelectorAll('[data-hero-slide]')];
    const dots = [...heroSlider.querySelectorAll('[data-hero-dot]')];
    const video = heroSlider.querySelector('video');
    let current = 0;
    let timer;

    const showSlide = (index, restart = true) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
      });
      if(restart) startAuto();
    };
    const startAuto = () => {
      clearInterval(timer);
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => showSlide(current + 1, false), 6500);
    };
    heroSlider.querySelector('[data-hero-prev]')?.addEventListener('click', () => showSlide(current - 1));
    heroSlider.querySelector('[data-hero-next]')?.addEventListener('click', () => showSlide(current + 1));
    dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.heroDot))));
    heroSlider.addEventListener('mouseenter', () => clearInterval(timer));
    heroSlider.addEventListener('mouseleave', startAuto);
    heroSlider.addEventListener('focusin', () => clearInterval(timer));
    heroSlider.addEventListener('focusout', startAuto);
    heroSlider.addEventListener('keydown', e => {
      if(e.key === 'ArrowLeft') showSlide(current - 1);
      if(e.key === 'ArrowRight') showSlide(current + 1);
    });
    video?.play().catch(() => {});
    showSlide(0);
  }

  const calculator = document.querySelector('[data-calculator]');
  if(calculator){
    const values = {fans:80,lights:12,fridge:180,tv:120,internet:30,computer:250,ac:1400,pump:750};
    const run = () => {
      let watts=0;
      calculator.querySelectorAll('[data-appliance]:checked').forEach(i => watts += values[i.value] || 0);
      watts += Number(calculator.querySelector('[name="extraLoad"]')?.value || 0);
      const hours = Number(calculator.querySelector('[name="backupHours"]')?.value || 4);
      const loadKw = Math.max(watts/1000, .5);
      const sizes=[1.5,3,5,6,8,10,12,20,40,80];
      const recommended=sizes.find(s=>s>=loadKw*1.25) || 80;
      const kwh=(loadKw*hours)/.85;
      const modules=Math.max(1,Math.ceil(kwh/5.12));
      calculator.querySelector('[data-result-load]').textContent=`${loadKw.toFixed(2)} kW`;
      calculator.querySelector('[data-result-inverter]').textContent=`${recommended} kW class`;
      calculator.querySelector('[data-result-battery]').textContent=`${(modules*5.12).toFixed(2)} kWh (${modules} module${modules>1?'s':''})`;
      calculator.querySelector('[data-result-backup]').textContent=`Approx. ${hours} hours`;
      const hidden=calculator.querySelector('[name="calculatorResult"]'); if(hidden) hidden.value=`Estimated load ${loadKw.toFixed(2)} kW; suggested inverter ${recommended} kW; estimated battery ${(modules*5.12).toFixed(2)} kWh; backup ${hours} hours.`;
    };
    calculator.addEventListener('input',run); run();
  }

  document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    const group = btn.closest('[data-filter-group]');
    group?.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active')); btn.classList.add('active');
    const target = btn.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(card => card.hidden = target !== 'all' && card.dataset.category !== target);
  }));

  const popupEligible = !sessionStorage.getItem('alNawalLeadSeen') && window.innerWidth > 720;
  let popupTimer;
  const showLead = () => { if(!popupEligible || modal?.classList.contains('open')) return; sessionStorage.setItem('alNawalLeadSeen','1'); openModal(); };
  if(popupEligible){
    popupTimer=setTimeout(showLead,45000);
    document.addEventListener('mouseout', e => { if(e.clientY <= 0){clearTimeout(popupTimer); showLead();} }, {once:true});
  }
})();
