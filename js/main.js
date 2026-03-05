// ══════════════════════════════
// NAV — active link + hamburger
// ══════════════════════════════
document.addEventListener('DOMContentLoaded', () => {

  // Highlight active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ══════════════════════════════
  // SCROLL FADE-UP OBSERVER
  // ══════════════════════════════
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ══════════════════════════════
  // CONTACT FORM
  // ══════════════════════════════
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const name    = document.getElementById('cName')?.value.trim();
      const email   = document.getElementById('cEmail')?.value.trim();
      const subject = document.getElementById('cSubject')?.value.trim();
      const message = document.getElementById('cMessage')?.value.trim();

      if (!name || !email || !message) {
        sendBtn.textContent = '⚠ Fill in all fields!';
        sendBtn.style.background = '#c0392b';
        setTimeout(() => { sendBtn.textContent = 'Send Message →'; sendBtn.style.background = ''; }, 2500);
        return;
      }
      sendBtn.textContent = '✓ Message Sent!';
      sendBtn.style.background = '#2a8f5f';
      sendBtn.style.color = 'white';
      setTimeout(() => {
        sendBtn.textContent = 'Send Message →';
        sendBtn.style.background = '';
        sendBtn.style.color = '';
        ['cName','cEmail','cSubject','cMessage'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
      }, 3000);
    });
  }

  // ══════════════════════════════
  // SKILL BAR ANIMATION (skills page)
  // ══════════════════════════════
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.skill-bar-fill');
        if (bar) {
          const width = bar.getAttribute('data-width');
          setTimeout(() => { bar.style.width = width; }, 200);
        }
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-bar-wrap').forEach(el => barObserver.observe(el));

  // ══════════════════════════════
  // TYPING EFFECT (home hero only)
  // ══════════════════════════════
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    const words = ['Data Scientist', 'ML Engineer', 'Data Analyst', 'AI Enthusiast'];
    let wordIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
      const current = words[wordIndex];
      if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(type, 400); return; }
      } else {
        typingEl.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) { isDeleting = true; setTimeout(type, 1800); return; }
      }
      setTimeout(type, isDeleting ? 60 : 100);
    }
    type();
  }

});
