/* ==========================================================================
   Core Interactions: Theme Toggle, i18n Switcher, Mobile Nav, Filters, Modal
   ========================================================================== */

(function () {
  const THEME_KEY = 'dm_theme';
  const LANG_KEY = 'dm_lang';

  /* ---------- Theme Management ---------- */
  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggleBtn.innerHTML =
        theme === 'dark'
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(savedTheme);

  /* ---------- Language / i18n Management ---------- */
  function applyLanguage(lang) {
    const dict = (window.DM_I18N && window.DM_I18N[lang]) || (window.DM_I18N && window.DM_I18N.id);
    if (!dict) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Re-apply theme icon now that DOM is loaded
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    // Language buttons
    const savedLang = localStorage.getItem(LANG_KEY) || 'id';
    applyLanguage(savedLang);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        localStorage.setItem(LANG_KEY, lang);
        applyLanguage(lang);
      });
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Mobile Dropdown toggles
    document.querySelectorAll('.nav-dropdown-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (window.innerWidth <= 880) {
          e.preventDefault();
          const parent = btn.closest('.nav-item');
          if (parent) parent.classList.toggle('open');
        }
      });
    });

    // Back-to-top button
    const btt = document.getElementById('backToTop');
    if (btt) {
      window.addEventListener('scroll', () => {
        btt.classList.toggle('show', window.scrollY > 300);
      });
      btt.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Generic Filter & Search Engine (used in Projects, Certificates, Publications)
    const filterContainers = document.querySelectorAll('[data-filter-root]');
    filterContainers.forEach((root) => {
      const buttons = root.querySelectorAll('.filter-btn');
      const searchInput = root.querySelector('.search-input');
      const items = root.querySelectorAll('[data-category]');
      const counter = root.querySelector('.filter-count');
      let activeCategory = 'all';

      function updateFilter() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visible = 0;

        items.forEach((item) => {
          const cat = (item.getAttribute('data-category') || '').toLowerCase();
          const text = item.textContent.toLowerCase();
          const matchCat = activeCategory === 'all' || cat.split(',').includes(activeCategory);
          const matchSearch = !query || text.includes(query);
          const show = matchCat && matchSearch;
          item.style.display = show ? '' : 'none';
          if (show) visible++;
        });

        if (counter) {
          const unit = counter.getAttribute('data-unit') || 'item';
          counter.textContent = `${visible} ${unit}`;
        }
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = (btn.getAttribute('data-filter') || 'all').toLowerCase();
          updateFilter();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', updateFilter);
      }

      updateFilter();
    });

    // Certificate Preview Modal
    const modal = document.getElementById('certModal');
    const modalTitle = document.getElementById('certModalTitle');
    const modalBody = document.getElementById('certModalBody');
    const modalClose = document.getElementById('certModalClose');

    if (modal && modalTitle && modalBody) {
      document.querySelectorAll('[data-cert-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const title = btn.getAttribute('data-title') || 'Sertifikat';
          const issuer = btn.getAttribute('data-issuer') || '';
          const year = btn.getAttribute('data-year') || '';
          const cat = btn.getAttribute('data-cat') || '';
          const desc = btn.getAttribute('data-desc') || '';
          const img = btn.getAttribute('data-img') || '';
          const certNo = btn.getAttribute('data-cert-no') || '';

          modalTitle.textContent = title;
          if (img) {
            modalBody.innerHTML = `
              <div style="border-radius:12px;overflow:hidden;border:1px solid var(--border);margin-bottom:1rem;background:var(--surface-2);">
                <img src="${img}" alt="${title}" style="width:100%;height:auto;display:block;">
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
                <span class="pill brand">${cat}</span>
                <span class="pill gold">${year}</span>
                ${certNo ? `<span class="pill">No: ${certNo}</span>` : ''}
              </div>
              <p style="font-size:0.88rem;color:var(--text-2);margin-bottom:0.4rem;">${desc}</p>
              <p style="font-size:0.82rem;color:var(--muted);margin-bottom:0;"><strong>Penerbit:</strong> ${issuer}</p>
            `;
          } else {
            modalBody.innerHTML = `
              <div class="cert-preview-sheet">
                <div class="eyebrow" style="margin-bottom:0.4rem;">${cat} · ${year}</div>
                <h3 style="font-size:1.3rem;margin-bottom:0.5rem;">${title}</h3>
                <p style="font-size:0.9rem;margin-bottom:0.9rem;">Diberikan kepada <strong style="color:var(--text);">Dinianti Marselia</strong></p>
                <p style="font-size:0.86rem;color:var(--text-2);max-width:30rem;margin:0 auto 1.1rem;">${desc}</p>
                <div style="display:inline-flex;align-items:center;gap:0.5rem;padding:0.4rem 0.9rem;border-radius:999px;background:var(--brand-soft);color:var(--brand);font-size:0.78rem;font-weight:700;">
                  Penerbit: ${issuer}
                </div>
                <p style="font-size:0.74rem;color:var(--muted);margin-top:1.1rem;margin-bottom:0;">
                  Tip: Anda dapat mengganti preview ini dengan file gambar sertifikat asli di folder <code>assets/images/certs/</code>.
                </p>
              </div>
            `;
          }
          modal.classList.add('open');
        });
      });

      function closeModal() {
        modal.classList.remove('open');
      }

      if (modalClose) modalClose.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });
    }

    // Contact Form mailto handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cName').value.trim();
        const email = document.getElementById('cEmail').value.trim();
        const subject = document.getElementById('cSubject').value.trim() || 'Kolaborasi / Pertanyaan';
        const message = document.getElementById('cMessage').value.trim();
        const targetEmail = contactForm.getAttribute('data-recipient') || 'dinianti.marselia@uhamka.ac.id';

        const body = `Halo Dinianti Marselia,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
        window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }
  });
})();
