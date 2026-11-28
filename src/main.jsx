import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';

// Scroll reveal observer for smooth entrance on scroll
function setupScrollReveal() {
  if (typeof window === 'undefined') return;

  const selector = [
    '.trust-strip',
    '.intro',
    '.program-section',
    '.course-card',
    '.results-image',
    '.results-copy',
    '.faculty-section',
    '.faculty-card',
    '.testimonial-inner',
    '.faq-section',
    '.enquiry-copy',
    '.enquiry-form',
    '.kpi-card',
    '.dashboard-grid',
    '.recent-panel',
    '.student-card'
  ].join(',');

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll(selector).forEach(el => el.classList.add('scroll-reveal', 'in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  });

  let scheduled = false;
  function scan() {
    scheduled = false;
    document.querySelectorAll(selector).forEach(el => {
      if (!el.classList.contains('scroll-reveal')) {
        el.classList.add('scroll-reveal');
        observer.observe(el);
      }
    });
  }

  function scheduleScan() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(scan);
    }
  }

  scheduleScan();
  const mutationObserver = new MutationObserver(scheduleScan);
  mutationObserver.observe(document.body, { childList: true, subtree: true });
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupScrollReveal);
} else {
  setupScrollReveal();
}
