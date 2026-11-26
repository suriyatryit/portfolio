/**
 * Suriya A — Developer Portfolio Vanilla JavaScript
 * Features: Typewriter Rotator, Project Filter, Copy Email Toast (suriyatryit@gmail.com),
 *           macOS Code Terminal Simulator, Interactive Project Modals,
 *           Quick Command Palette (Ctrl+K), Web Audio FX, Spotlight Hover,
 *           Live Clock, Scroll Progress, Quick Message Composer & Back-to-Top.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. Web Audio API Micro-Interactions (Zero external sound dependencies)
  // =========================================================================
  let audioContext = null;
  let soundEnabled = true;

  function initAudio() {
    if (!audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioContext = new AudioCtx();
      }
    }
  }

  function playUiBeep(freq = 600, duration = 0.05, type = 'sine') {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioContext) return;
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }

      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioContext.currentTime);

      gain.gain.setValueAtTime(0.04, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.start();
      osc.stop(audioContext.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  const soundToggle = document.getElementById('sound-toggle');
  if (soundToggle) {
    const iconOn = soundToggle.querySelector('.sound-icon-on');
    const iconOff = soundToggle.querySelector('.sound-icon-off');

    soundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) {
        soundToggle.classList.remove('muted');
        iconOn.classList.remove('hidden');
        iconOff.classList.add('hidden');
        playUiBeep(750, 0.06);
        showToast('Sound effects enabled');
      } else {
        soundToggle.classList.add('muted');
        iconOn.classList.add('hidden');
        iconOff.classList.remove('hidden');
        showToast('Sound effects muted');
      }
    });
  }

  // =========================================================================
  // 2. Live Clock in Navbar (Local Developer Time)
  // =========================================================================
  const liveTimeEl = document.getElementById('live-time');
  function updateLiveClock() {
    if (!liveTimeEl) return;
    const now = new Date();
    liveTimeEl.textContent = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // =========================================================================
  // 3. Dynamic Typewriter Rotator
  // =========================================================================
  const typewriterElement = document.getElementById('typewriter');
  const phrases = [
    'AI & Data Science Engineer',
    'MERN Full-Stack Developer',
    'Applied LLM & XAI Builder'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 90;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 45;
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingDelay = 1800; // Pause at completion
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingDelay = 350; // Pause before new phrase
    }

    setTimeout(typeEffect, typingDelay);
  }

  typeEffect();

  // =========================================================================
  // 4. macOS Terminal Simulator (Run Code Feature)
  // =========================================================================
  const runTerminalBtn = document.getElementById('run-terminal-btn');
  const terminalOutput = document.getElementById('terminal-output-text');

  if (runTerminalBtn && terminalOutput) {
    runTerminalBtn.addEventListener('click', () => {
      playUiBeep(880, 0.08);
      terminalOutput.innerHTML = `
        <span style="color: #c084fc;">&gt; python suriya_engineer.py</span><br>
        <span style="color: #94a3b8;">[1/3] Parsing ML pipelines &amp; MERN architecture...</span><br>
        <span style="color: #34d399;">[2/3] Verified: B.Tech AI &amp; DS (Anna Univ, CGPA 7.95)</span><br>
        <span style="color: #c084fc;">[3/3] Active: Technical Intern &bull; Capstone XAI Research</span><br>
        <span style="color: #fbbf24; font-weight: bold;">[SUCCESS] Status: Open to 6-Month Internships (Chennai / Remote)</span>
      `;
    });
  }

  // =========================================================================
  // 5. Interactive Project Filter Tabs
  // =========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      playUiBeep(520, 0.04);
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // =========================================================================
  // 6. Interactive Project Details Modal System
  // =========================================================================
  const projectDetails = {
    'anomaly-xai': {
      title: 'Financial Anomaly Detection & Fraud Intelligence',
      category: 'AI & Machine Learning',
      badge: 'Final-Year Capstone • In Progress',
      badgeClass: 'badge-violet',
      desc: 'Hybrid supervised and unsupervised machine learning architecture combined with Explainable AI (XAI) to detect anomalous financial transactions and generate transparent risk explanations.',
      highlights: [
        'Combines Isolation Forests and Deep Autoencoders for unsupervised outlier scoring with minimal false-positive rates.',
        'Integrates SHAP (SHapley Additive exPlanations) and LIME to generate human-interpretable feature contribution waterfall plots.',
        'Designed to flag suspicious multi-million transaction streams in under 50ms with comprehensive risk explanation vectors.'
      ],
      tags: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy', 'Explainable AI (XAI)', 'SHAP'],
      link: 'https://github.com/suriyatryit',
      linkText: 'View GitHub Repository'
    },
    'kec-digital': {
      title: 'KEC Digital Campus (college_app)',
      category: 'MERN & Full-Stack',
      badge: 'Deployed Full-Stack App',
      badgeClass: 'badge-emerald',
      desc: 'End-to-end campus communication, periodic student attendance tracking, and classroom management platform built for Kingston Engineering College.',
      highlights: [
        'Engineered responsive web client using React, Vite, and Tailwind CSS for rapid mobile-friendly faculty & student workflows.',
        'Built secure RESTful backend APIs with Node.js and Express.js backed by MongoDB for granular role-based access control.',
        'Facilitates periodic classroom attendance logging, announcement broadcasts, and multi-department administrative records.'
      ],
      tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Vite', 'JWT Auth'],
      link: 'https://github.com/suriyatryit/KEC-DIGITAL-CAMPUS',
      linkText: 'Explore GitHub Repository'
    },
    'salon-3d': {
      title: '3D Animated Luxury Salon Web Experience',
      category: 'MERN & Full-Stack',
      badge: 'Live Production',
      badgeClass: 'badge-amber',
      desc: 'Interactive 3D web platform featuring custom generative background videos, responsive glassmorphism UI, and cloud CI/CD deployment.',
      highlights: [
        'Built modern high-performance web experience with Next.js, React, and modular responsive Tailwind CSS design.',
        'Engineered smooth video hero transitions, glassmorphic card overlays, and dynamic interactive service menus.',
        'Configured automated continuous deployment and asset optimization via AWS Amplify and Hostinger infrastructure.'
      ],
      tags: ['Next.js', 'React', 'Tailwind CSS', 'AWS Amplify', 'Hostinger'],
      link: 'https://lawngreen-hummingbird-301364.hostingersite.com',
      linkText: 'Open Live Production Site'
    },
    'gst-generator': {
      title: 'GST Invoice Generator',
      category: 'MERN & Full-Stack',
      badge: 'Open Source Utility',
      badgeClass: 'badge-purple',
      desc: 'Automated tax invoice and billing calculator designed for sole proprietors and small businesses with instant GST computation and clean print formatting.',
      highlights: [
        'Instant multi-item tax breakdown supporting CGST, SGST, and IGST rate matrices with zero latency.',
        'Clean client-side PDF and print-ready formatting with professional commercial invoice layout standards.',
        'Engineered with pure vanilla JavaScript (ES6+), HTML5 semantic markup, and responsive modern CSS.'
      ],
      tags: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Local Storage', 'Print CSS'],
      link: 'https://github.com/suriyatryit',
      linkText: 'View GitHub Repository'
    },
    'axisprime-archive': {
      title: 'AxisPrime Digital Solutions Archive',
      category: 'MERN & Full-Stack',
      badge: 'Entrepreneurial Initiative',
      badgeClass: 'badge-violet',
      desc: 'Architected and delivered custom full-stack websites, SVG branding, and digital presence setups for commercial clients.',
      highlights: [
        'Delivered scalable web presences, client landing pages, and interactive product catalogs.',
        'Crafted custom geometric vector brand identities and optimized SVGs for ultra-fast load times.',
        'Integrated responsive contact funnels, cloud hosting setups, and search engine optimization foundations.'
      ],
      tags: ['React', 'Next.js', 'HTML5', 'CSS3', 'JavaScript', 'Vector Graphics'],
      link: 'https://github.com/suriyatryit',
      linkText: 'View Project Archive'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalBadge = document.getElementById('modal-badge');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActionBtn = document.getElementById('modal-action-btn');

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !projectModal) return;

    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalBadge.textContent = data.badge;
    modalBadge.className = `project-badge ${data.badgeClass}`;
    modalDesc.textContent = data.desc;

    modalHighlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
    modalTags.innerHTML = data.tags.map(t => `<span class="tech-tag">${t}</span>`).join('');

    modalActionBtn.href = data.link;
    modalActionBtn.querySelector('span').textContent = data.linkText;

    projectModal.classList.add('show');
    projectModal.setAttribute('aria-hidden', 'false');
    playUiBeep(640, 0.05);
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('show');
    projectModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.modal-info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pId = btn.getAttribute('data-modal');
      openProjectModal(pId);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // =========================================================================
  // 7. Spotlight Card Hover Physics
  // =========================================================================
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // =========================================================================
  // 8. One-Click Copy Email to Clipboard (suriyatryit@gmail.com)
  // =========================================================================
  const copyBtn = document.getElementById('copy-email-btn');
  const emailToCopy = 'suriyatryit@gmail.com';

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      playUiBeep(720, 0.05);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailToCopy).then(() => {
          showToast(`Email copied: ${emailToCopy}`);
        }).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  function fallbackCopy() {
    const tempInput = document.createElement('input');
    tempInput.value = emailToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast(`Email copied: ${emailToCopy}`);
    } catch (err) {
      console.error('Failed to copy', err);
    }
    document.body.removeChild(tempInput);
  }

  // Toast Notification Manager
  const toast = document.getElementById('toast-notice');
  const toastMsg = document.getElementById('toast-message');
  let toastTimeout;

  function showToast(message = 'Email copied to clipboard!') {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // Quick Message Form Composer
  const quickForm = document.getElementById('quick-email-form');
  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value;
      const subject = document.getElementById('sender-subject').value;
      const message = document.getElementById('sender-message').value;

      const mailtoUrl = `mailto:${emailToCopy}?subject=${encodeURIComponent(`[Portfolio Inquiry] ${subject}`)}&body=${encodeURIComponent(`Hi Suriya,\n\nName: ${name}\n\nMessage:\n${message}\n`)}`;
      window.open(mailtoUrl, '_blank');
      showToast('Opening your email client...');
      playUiBeep(800, 0.06);
    });
  }

  // =========================================================================
  // 9. Quick Command Palette (Ctrl+K / Cmd+K)
  // =========================================================================
  const cmdPalette = document.getElementById('cmd-palette');
  const cmdTrigger = document.getElementById('cmd-palette-trigger');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');

  function openCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.add('show');
    cmdPalette.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
    }
    filterCmdItems('');
    playUiBeep(700, 0.05);
  }

  function closeCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.remove('show');
    cmdPalette.setAttribute('aria-hidden', 'true');
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);

  document.addEventListener('keydown', (e) => {
    // Open on Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette && cmdPalette.classList.contains('show')) {
        closeCmdPalette();
      } else {
        openCmdPalette();
      }
    }
    // Close on Escape
    if (e.key === 'Escape') {
      closeCmdPalette();
      closeProjectModal();
    }
  });

  if (cmdPalette) {
    cmdPalette.addEventListener('click', (e) => {
      if (e.target === cmdPalette) closeCmdPalette();
    });
  }

  // Command items filtering
  function filterCmdItems(query) {
    if (!cmdList) return;
    const items = cmdList.querySelectorAll('.cmd-item');
    const q = query.toLowerCase().trim();
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (!q || text.includes(q)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => {
      filterCmdItems(e.target.value);
    });
  }

  // Command item execution
  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const item = e.target.closest('.cmd-item');
      if (!item) return;

      const action = item.getAttribute('data-action');
      const target = item.getAttribute('data-target');

      if (action === 'nav' && target) {
        closeCmdPalette();
        const targetEl = document.querySelector(target);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'copy-email') {
        closeCmdPalette();
        if (copyBtn) copyBtn.click();
      } else if (action === 'external' && target) {
        closeCmdPalette();
        window.open(target, '_blank');
      }
    });
  }

  // =========================================================================
  // 10. Scroll Progress Bar & Floating Back to Top
  // =========================================================================
  const scrollProgressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrolled}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      playUiBeep(600, 0.05);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 11. Mobile Navigation Menu Toggle & Active Scroll Spy
  // =========================================================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      playUiBeep(500, 0.04);
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    const links = navLinks.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // Active Navbar Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
});
