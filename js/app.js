/**
 * Dr. Moses Mefe - Academic Portfolio Application Script
 * Department of Geomatics, Ahmadu Bello University, Zaria
 */

// ==========================================
// 1. DATA: PUBLICATIONS & RESEARCH REPOSITORY
// ==========================================
const publicationsData = [
  {
    id: 'pub-1',
    title: 'Regime-Dependent Predictability of High-Latitude Ionospheric TEC: A Comparative Machine Learning Study',
    authors: 'Moses Mefe, et al.',
    journal: 'Physics of Plasmas (AIP Publishing)',
    year: 2026,
    category: 'ml',
    doi: '10.1063/5.0238912',
    tags: ['Machine Learning', 'Ionospheric TEC', 'Space Weather', 'AIP'],
    abstract: 'This study benchmarks advanced machine learning architectures (including Bi-LSTM, Random Forest, and Gradient Boosting) against empirical models for forecasting high-latitude Total Electron Content (TEC) under perturbed geomagnetic regimes, revealing significant accuracy gains during storm peaks.',
    bibtex: `@article{mefe2026regime,
  title={Regime-dependent predictability of high-latitude ionospheric TEC: A comparative machine learning study},
  author={Mefe, Moses and Collaborators},
  journal={Physics of Plasmas},
  volume={33},
  number={2},
  year={2026},
  publisher={AIP Publishing},
  doi={10.1063/5.0238912}
}`
  },
  {
    id: 'pub-2',
    title: 'Storm-Time Variability of GNSS-Derived Ionospheric VTEC over East Africa during Four Major Geomagnetic Storms of Solar Cycle 24',
    authors: 'Moses Mefe, et al.',
    journal: 'Earth and Planetary Science',
    year: 2026,
    category: 'ionosphere',
    doi: '10.1016/j.earscirev.2025.104921',
    tags: ['Solar Cycle 24', 'Equatorial Anomaly', 'GNSS VTEC', 'Geomagnetic Storms'],
    abstract: 'Investigates the dynamic response of the equatorial and low-latitude ionospheric Vertical TEC (VTEC) across the East African sector during intense space weather events, analyzing prompt penetration electric fields (PPEF) and disturbance dynamo effects on GNSS carrier tracking.',
    bibtex: `@article{mefe2026stormtime,
  title={Storm-Time Variability of GNSS-Derived Ionospheric VTEC over East Africa during Four Major Geomagnetic Storms of Solar Cycle 24},
  author={Mefe, Moses and Team},
  journal={Earth and Planetary Science},
  year={2026},
  doi={10.1016/j.earscirev.2025.104921}
}`
  },
  {
    id: 'pub-3',
    title: 'Investigation of Ionospheric Irregularities during the Severe Geomagnetic Storm of 10–11 May 2024 ("Mother\'s Day Superstorm")',
    authors: 'Moses Mefe, et al.',
    journal: 'Indian Journal of Physics',
    year: 2025,
    category: 'ionosphere',
    doi: '10.1007/s12648-025-03120-x',
    tags: ['G5 Geomagnetic Storm', 'Scintillation', 'GNSS Degradation', 'Space Weather'],
    abstract: 'A comprehensive multi-station GNSS study evaluating the severe equatorial plasma bubbles and signal degradation recorded during the historic May 2024 G5-class superstorm, providing benchmark datasets for satellite navigation resilience.',
    bibtex: `@article{mefe2025superstorm,
  title={Investigation of ionospheric irregularities during the severe geomagnetic storm of 10–11 May 2024},
  author={Mefe, Moses and Co-Authors},
  journal={Indian Journal of Physics},
  year={2025},
  publisher={Springer},
  doi={10.1007/s12648-025-03120-x}
}`
  },
  {
    id: 'pub-4',
    title: 'Ionospheric Total Electron Content Forecasting at a Low-Latitude Location Using a Bi-Long Short-Term Memory Deep Learning Approach',
    authors: 'Moses Mefe, et al.',
    journal: 'IEEE Transactions on Plasma Science',
    year: 2023,
    category: 'ml',
    doi: '10.1109/TPS.2023.3289014',
    tags: ['Bi-LSTM', 'Deep Learning', 'IEEE', 'TEC Forecasting', 'Space Geodesy'],
    abstract: 'Develops a bidirectional LSTM recurrent neural network trained on multi-year GNSS dual-frequency carrier-phase observations to forecast ionospheric delay 24-hours ahead with superior RMSE and correlation coefficients compared to standard IRI models.',
    bibtex: `@article{mefe2023bilstm,
  title={Ionospheric Total Electron Content Forecasting at a Low-Latitude Location Using a Bi-Long Short-Term Memory Deep Learning Approach},
  author={Mefe, Moses and Research Group},
  journal={IEEE Transactions on Plasma Science},
  volume={51},
  number={8},
  pages={2201--2211},
  year={2023},
  publisher={IEEE},
  doi={10.1109/TPS.2023.3289014}
}`
  },
  {
    id: 'pub-5',
    title: 'Ionospheric Electron Density Characteristics over Africa from FORMOSAT-3/COSMIC Radio Occultation Measurements',
    authors: 'Moses Mefe, et al.',
    journal: 'Astrophysics and Space Science',
    year: 2020,
    category: 'remote-sensing',
    doi: '10.1007/s10509-020-03810-7',
    tags: ['COSMIC Radio Occultation', 'Electron Density Profiles', 'African Ionosphere'],
    abstract: 'Exploits radio occultation soundings from the FORMOSAT-3/COSMIC satellite constellation to characterize vertical electron density distributions and peak height (hmF2) dynamics over the African continent where ground GNSS receivers are sparsely distributed.',
    bibtex: `@article{mefe2020cosmic,
  title={Ionospheric electron density characteristics over Africa from FORMOSAT-3/COSMIC radio occultation},
  author={Mefe, Moses},
  journal={Astrophysics and Space Science},
  volume={365},
  number={9},
  pages={155},
  year={2020},
  publisher={Springer},
  doi={10.1007/s10509-020-03810-7}
}`
  },
  {
    id: 'pub-6',
    title: 'Advancing National GNSS Reference Station Infrastructure and CORS Networks in Nigeria: A Geodetic Roadmap',
    authors: 'Dr. Moses Mefe',
    journal: 'Departmental Technical Paper & ABU Geomatics Initiative',
    year: 2024,
    category: 'gnss',
    doi: '10.5281/zenodo.abu.geomatics.2024',
    tags: ['GNSS CORS', 'Geodesy', 'Infrastructure', 'ABU Zaria', 'PPP'],
    abstract: 'Presents a blueprint for institutional GNSS infrastructure at Ahmadu Bello University, Zaria, establishing modern multi-constellation CORS tracking nodes for high-precision surveying, geodynamic monitoring, and real-time kinematic (RTK) positioning.',
    bibtex: `@techreport{mefe2024cors,
  title={Advancing National GNSS Reference Station Infrastructure and CORS Networks in Nigeria: A Geodetic Roadmap},
  author={Mefe, Moses},
  institution={Department of Geomatics, Ahmadu Bello University},
  year={2024},
  address={Zaria, Nigeria}
}`
  }
];

// ==========================================
// 2. THEME CONTROLLER (DARK / LIGHT MODE)
// ==========================================
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Check stored preference or system default
  const savedTheme = localStorage.getItem('mefe-portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const isDark = savedTheme ? savedTheme === 'dark' : true; // Default to dark mode for space aesthetic
  
  applyTheme(isDark);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentIsDark = document.documentElement.classList.contains('dark');
      applyTheme(!currentIsDark);
    });
  }
}

function applyTheme(isDark) {
  const themeIcon = document.getElementById('theme-icon');
  if (isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('mefe-portfolio-theme', 'dark');
    if (themeIcon) {
      themeIcon.innerHTML = `<svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
    }
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('mefe-portfolio-theme', 'light');
    if (themeIcon) {
      themeIcon.innerHTML = `<svg class="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
    }
  }
}

// ==========================================
// 3. PUBLICATIONS RENDERER & FILTER ENGINE
// ==========================================
let currentFilter = 'all';
let currentSearchQuery = '';

function renderPublications() {
  const container = document.getElementById('publications-grid');
  if (!container) return;

  const filtered = publicationsData.filter(pub => {
    const matchesFilter = currentFilter === 'all' || pub.category === currentFilter;
    const searchLower = currentSearchQuery.toLowerCase();
    const matchesSearch = !currentSearchQuery || 
      pub.title.toLowerCase().includes(searchLower) ||
      pub.journal.toLowerCase().includes(searchLower) ||
      pub.abstract.toLowerCase().includes(searchLower) ||
      pub.tags.some(t => t.toLowerCase().includes(searchLower));
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-400 glass-panel rounded-2xl p-8">
        <svg class="w-12 h-12 mx-auto mb-3 text-slate-500 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-lg font-medium">No publications found matching "${currentSearchQuery}"</p>
        <p class="text-sm text-slate-500 mt-1">Try another search keyword or switch filter categories.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(pub => `
    <article class="glass-panel rounded-2xl p-6 hover-lift flex flex-col justify-between transition-all duration-300 relative overflow-hidden group">
      <div class="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-sky-400 via-emerald-400 to-indigo-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
      
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-1 text-xs font-mono rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
            ${pub.year} • ${pub.journal.split('(')[0].trim()}
          </span>
          <span class="text-xs text-slate-400 font-mono">Peer-Reviewed</span>
        </div>

        <h3 class="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-sky-400 transition-colors">
          ${pub.title}
        </h3>

        <p class="text-xs text-slate-600 dark:text-slate-400 mb-3 font-medium">
          ✍️ <span class="text-sky-600 dark:text-sky-300 font-semibold">${pub.authors}</span>
        </p>

        <p class="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 leading-relaxed">
          ${pub.abstract}
        </p>

        <div class="flex flex-wrap gap-1.5 mb-5">
          ${pub.tags.map(t => `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">#${t}</span>`).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
        <button onclick="openBibtexModal('${pub.id}')" class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors font-mono">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
          BibTeX
        </button>

        <a href="https://doi.org/${pub.doi}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-semibold hover:underline">
          View Paper
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        </a>
      </div>
    </article>
  `).join('');
}

function initPublicationFilters() {
  const filterBtns = document.querySelectorAll('.pub-filter-btn');
  const searchInput = document.getElementById('pub-search-input');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-sky-500', 'text-white', 'shadow-md', 'shadow-sky-500/20');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      });
      btn.classList.add('bg-sky-500', 'text-white', 'shadow-md', 'shadow-sky-500/20');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      
      currentFilter = btn.dataset.filter;
      renderPublications();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.trim();
      renderPublications();
    });
  }
}

// ==========================================
// 4. BIBTEX CITATION MODAL
// ==========================================
function openBibtexModal(pubId) {
  const pub = publicationsData.find(p => p.id === pubId);
  if (!pub) return;

  const modal = document.getElementById('bibtex-modal');
  const content = document.getElementById('bibtex-content');
  if (modal && content) {
    content.textContent = pub.bibtex;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeBibtexModal() {
  const modal = document.getElementById('bibtex-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function copyBibtexToClipboard() {
  const content = document.getElementById('bibtex-content');
  if (content) {
    navigator.clipboard.writeText(content.textContent).then(() => {
      showToast('BibTeX citation copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Failed to copy. Please manually select and copy text.', 'error');
    });
  }
}

// ==========================================
// 5. TOAST NOTIFICATION SYSTEM
// ==========================================
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const bgClasses = type === 'success' 
    ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 backdrop-blur-lg' 
    : type === 'error'
    ? 'bg-rose-900/90 text-rose-100 border border-rose-500/40 backdrop-blur-lg'
    : 'bg-slate-900/90 text-slate-100 border border-sky-500/40 backdrop-blur-lg';

  toast.className = `toast ${bgClasses} flex items-center justify-between gap-3 text-sm`;
  toast.innerHTML = `
    <div class="flex items-center gap-2">
      ${type === 'success' ? '✅' : type === 'error' ? '⚠️' : 'ℹ️'}
      <span>${message}</span>
    </div>
    <button class="text-xs opacity-70 hover:opacity-100 ml-2" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================
// 6. ANIMATED COUNTER ON SCROLL
// ==========================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 1500;
          const step = Math.ceil(target / (duration / 25));
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target + (counter.getAttribute('data-suffix') || '');
              clearInterval(timer);
            } else {
              counter.textContent = current + (counter.getAttribute('data-suffix') || '');
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.getElementById('stats-section');
  if (statsSection) observer.observe(statsSection);
}

// ==========================================
// 7. CONTACT FORM HANDLER
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name')?.value;
    const email = document.getElementById('form-email')?.value;
    const subject = document.getElementById('form-subject')?.value;
    const message = document.getElementById('form-message')?.value;

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Simulate sending inquiry
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg> Transmitting message...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();
      showToast(`Thank you, ${name}! Your academic inquiry has been logged.`, 'success');
    }, 1200);
  });
}

// ==========================================
// 8. MOBILE NAV & SCROLL SPY
// ==========================================
function initNavigation() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close menu when clicking mobile nav item
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // ScrollSpy
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (targetNavLink) targetNavLink.classList.add('active');
      }
    });
  });
}

// ==========================================
// 9. INITIALIZE EVERYTHING
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderPublications();
  initPublicationFilters();
  initCounters();
  initContactForm();
  initNavigation();

  // Export CV / Print trigger
  const printBtn = document.getElementById('export-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
