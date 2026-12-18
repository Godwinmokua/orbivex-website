/* ==========================================================================
   Orbivex Technologies – Unified Rich Footer Injector
   Renders the same premium footer across all pages into #site-footer-root.
   ========================================================================== */

(function () {
  'use strict';

  const root = document.getElementById('site-footer-root');
  if (!root) return;

  const year = new Date().getFullYear();

  root.innerHTML = `
  <footer class="site-footer rich-footer" role="contentinfo">
    <div class="container">

      <div class="footer-cta" data-reveal="fade">
        <div>
          <span class="eyebrow">Let's Build Together</span>
          <h3>Have a project in mind? Tell us what you need and we will respond with a clear next step.</h3>
        </div>
        <div class="footer-cta-actions">
          <a href="contact.html" class="btn btn-primary">Start a Project</a>
          <a href="https://wa.me/254747691046?text=Hello%20Orbivex%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project."
             class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
        </div>
      </div>

      <div class="footer-grid">

        <div class="footer-col footer-brand-col">
          <a href="index.html" class="brand" aria-label="Orbivex Technologies Home">
            <svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M44.5 16.5C39.8 12.2 33.2 10 26.5 11.2 16.2 13 8.8 22.5 9.7 33c.8 9.4 8.7 16.7 18.2 16.9 5.8.1 11.2-2.3 15-6.6"
                    stroke="#1264F4" stroke-width="6.5" stroke-linecap="round"/>
              <path d="M20 47L44 16" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M32 27L41 35" stroke="#1264F4" stroke-width="5.5" stroke-linecap="round"/>
              <circle cx="48" cy="14" r="5.5" fill="#1264F4"/>
            </svg>
            <span class="brand-text">
              <span class="brand-name">ORBIVE<span>X</span></span>
              <span class="brand-sub">TECHNOLOGIES</span>
            </span>
          </a>

          <p>Orbivex Technologies is a technology-driven company delivering innovative software, web, mobile, cloud, networking and ISP solutions that help organizations streamline operations, improve efficiency and grow sustainably.</p>

          <div class="footer-badges">
            <span class="footer-badge">Nairobi, Kenya</span>
            <span class="footer-badge">Innovate. Develop. Elevate.</span>
          </div>

          <div class="footer-social" aria-label="Contact channels">
            <a href="https://wa.me/254747691046" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
            </a>
            <a href="mailto:info@orbivextechnologies.co.ke" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>
            </a>
            <a href="tel:+254747691046" aria-label="Call">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="portfolio.html">Portfolio</a></li>
            <li><a href="blog.html">Blog / Insights</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="sitemap.xml">Sitemap</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Our Services</h4>
          <ul class="footer-links">
            <li><a href="services.html#software-development">Software Development</a></li>
            <li><a href="services.html#web-solutions">Web Solutions</a></li>
            <li><a href="services.html#ecommerce">E-commerce Solutions</a></li>
            <li><a href="services.html#mobile-apps">Mobile Applications</a></li>
            <li><a href="services.html#networking-isp">Networking &amp; ISP</a></li>
            <li><a href="services.html#cloud-devops">Cloud &amp; DevOps</a></li>
            <li><a href="services.html#it-support">IT Support &amp; Consultancy</a></li>
            <li><a href="services.html#cybersecurity">Cybersecurity</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contact Information</h4>
          <ul class="footer-contact">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z"/></svg>
              <span><a href="tel:+254747691046">+254 747 691 046</a><br>
              <a href="https://wa.me/254747691046" target="_blank" rel="noopener noreferrer">WhatsApp Chat</a></span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>
              <span>
                <a href="mailto:info@orbivextechnologies.co.ke">info@orbivextechnologies.co.ke</a><br>
                <a href="mailto:inquiry@orbivextechnologies.co.ke">inquiry@orbivextechnologies.co.ke</a><br>
                <a href="mailto:support@orbivextechnologies.co.ke">support@orbivextechnologies.co.ke</a>
              </span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Nairobi, Kenya<br>Mon–Fri: 8:00–18:00 EAT<br>Sat: 9:00–14:00 EAT</span>
            </li>
          </ul>
        </div>

      </div>

      <div class="footer-legal">
        <span>&copy; ${year} Orbivex Technologies. All rights reserved.</span>
        <span>Innovate. Develop. Elevate.</span>
        <span><a href="contact.html">Request Privacy Policy / Terms</a></span>
      </div>

    </div>
  </footer>`;
})();