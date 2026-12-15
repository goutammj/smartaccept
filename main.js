/**
 * Smart Auto Accept — Main Website Script
 * Update the placeholders in APP_CONFIG below before deploying to GitHub Pages.
 */

const APP_CONFIG = {
  appName: 'smartaaccept',
  version: '2.4',
  apkDownloadUrl: 'https://example.com/downloads/smartaaccept-v2.4.apk', // Placeholder APK URL
  telegramUrl: 'https://t.me/smartautoaccept',
  whatsappNumber: '919999999999', // Placeholder WhatsApp number (country code + digits, no +)
  supportEmail: 'support@smartautoaccept.example' // Placeholder support email
};

const LEGAL_CONTENT = {
  about: {
    title: 'About smartaaccept',
    body: `
      <p><strong>smartaaccept</strong> is an Android productivity tool built specifically for ride-hailing and delivery partners using apps like Rapido and Porter.</p>
      <p>Our goal is to help drivers work smarter by automatically accepting ride requests that match their preferred pickup distance and minimum fare rules—without constant screen tapping.</p>
    `
  },
  privacy: {
    title: 'Privacy Policy',
    body: `
      <p>smartaaccept respects your privacy. All ride filtering and rule matching runs locally on your Android device.</p>
      <p><strong>Accessibility Service Usage:</strong> Android Accessibility permissions are used solely to read incoming ride request parameters (distance and fare) on supported apps and tap Accept when your rules match.</p>
      <p>We do not sell, rent, or share your personal data, ride history, or earnings information with third parties.</p>
    `
  },
  terms: {
    title: 'Terms and Conditions',
    body: `
      <p>By downloading or using smartaaccept, you agree to use the application responsibly and in accordance with local traffic and road safety laws.</p>
      <p>smartaaccept is an independent utility and is not affiliated with, endorsed by, or officially connected to Rapido or Porter.</p>
    `
  }
};

document.addEventListener('DOMContentLoaded', () => {
  applyConfigPlaceholders();
  initNavbar();
  initPhoneMockupToggle();
  initFaqAccordion();
  initModals();
  initCopyEmail();
  initScrollReveal();
});

/**
 * Populate configurable placeholders across the page.
 */
function applyConfigPlaceholders() {
  document.querySelectorAll('.js-apk-download-link').forEach((link) => {
    link.href = APP_CONFIG.apkDownloadUrl;
    link.addEventListener('click', (e) => {
      if (APP_CONFIG.apkDownloadUrl.includes('example.com')) {
        e.preventDefault();
        showToast('Placeholder APK link clicked. Replace apkDownloadUrl in main.js with your real APK file URL.');
      } else {
        showToast('Starting APK download...');
      }
    });
  });

  document.querySelectorAll('.js-telegram-link').forEach((link) => {
    link.href = APP_CONFIG.telegramUrl;
  });

  const waMessage = encodeURIComponent(
    `Hello! I would like support / information about ${APP_CONFIG.appName}.`
  );
  document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
    link.href = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${waMessage}`;
  });

  document.querySelectorAll('.js-email-link').forEach((link) => {
    link.textContent = APP_CONFIG.supportEmail;
    link.href = `mailto:${APP_CONFIG.supportEmail}?subject=${encodeURIComponent(APP_CONFIG.appName + ' Support')}`;
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Sticky navbar scroll state.
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }
  });
}

/**
 * Interactive Start/Stop toggle inside the hero Android phone mockup.
 */
function initPhoneMockupToggle() {
  const toggleBtn = document.getElementById('mockupToggleBtn');
  const statusText = document.getElementById('mockupStatusText');
  const rideCard = document.getElementById('mockupRideCard');
  const rideBadge = document.getElementById('mockupRideBadge');

  if (!toggleBtn || !statusText || !rideCard || !rideBadge) return;

  toggleBtn.addEventListener('click', () => {
    const isActive = toggleBtn.classList.toggle('active');
    statusText.textContent = isActive ? 'Automation Active' : 'Automation Paused';
    statusText.classList.toggle('paused', !isActive);
    rideCard.classList.toggle('paused', !isActive);
    rideBadge.textContent = isActive ? 'AUTO-ACCEPTED • 0.2s' : 'PAUSED';
    showToast(isActive ? 'Preview: Auto Accept enabled' : 'Preview: Auto Accept paused');
  });
}

/**
 * FAQ accordion behavior.
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

/**
 * Modal management for Download APK and Legal info.
 */
function initModals() {
  const downloadModal = document.getElementById('downloadModal');
  const legalModal = document.getElementById('legalModal');
  const legalTitle = document.getElementById('legalModalTitle');
  const legalBody = document.getElementById('legalModalBody');

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal-backdrop.open').forEach((modal) => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.js-open-download').forEach((btn) => {
    btn.addEventListener('click', () => openModal(downloadModal));
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-legal');
      const entry = LEGAL_CONTENT[key];
      if (!entry || !legalTitle || !legalBody) return;
      legalTitle.textContent = entry.title;
      legalBody.innerHTML = entry.body;
      openModal(legalModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

/**
 * Copy support email to clipboard.
 */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(APP_CONFIG.supportEmail);
      showToast('Support email copied to clipboard!');
    } catch {
      showToast(`Support email: ${APP_CONFIG.supportEmail}`);
    }
  });
}

/**
 * IntersectionObserver for smooth scroll-reveal animations.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Lightweight toast notification helper.
 */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3400);
}
