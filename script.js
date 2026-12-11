/**
 * TETSUUXD Personal Site
 * - EN/TR language switch (default EN)
 * - Scroll reveal animations
 * - Expandable game cards
 * - Discord copy-to-clipboard
 * - Mobile nav
 * - Ambient particles
 */

(() => {
  'use strict';

  // ---------------------------
  // Translations (EN default)
  // ---------------------------
  const translations = {
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.games': 'Games',
      'nav.contact': 'Contact',

      'hero.eyebrow': "tetsuuxd's page",
      'hero.subtitle': 'Amateur Software Developer & Gamer',
      'hero.desc': "I like coding, learning new things, and building stuff for fun. I'm still improving, but I enjoy the process a lot.",
      'hero.btnProjects': 'Projects',
      'hero.btnGames': 'Games',
      'hero.copy': 'Copy',
      'hero.copied': 'Copied!',
      'hero.slimeSub': 'developer • gamer',
      'hero.scroll': 'Scroll',

      'about.kicker': 'About me',
      'about.title': 'About Me',
      'about.desc': "A bit about me and what I'm learning.",
      'about.whoTitle': 'Who I am',
      'about.whoText': "I'm tetsuuxd, an amateur software developer. I really like software and I enjoy learning by trying things myself.",
      'about.whoText2': "I also play a lot of games, mostly MMORPG and RPG games.",
      'about.skillsTitle': 'Skills & Learning',
      'about.skillsText': "I have beginner-level knowledge in these, and I'm working to get better:",
      'about.level': 'Beginner',
      'about.learning': "Still learning and getting better.",

      'projects.kicker': 'Projects',
      'projects.title': 'Projects',
      'projects.desc': "I don't have a big project to show yet. I'll add my projects here later.",
      'projects.soonBadge': 'Cooking',
      'projects.soonTitle': 'Cooking something up',
      'projects.soonText': "I'm cooking up some projects. When they're ready, I'll drop them here.",
      'projects.slot': 'Empty slot for later',

      'games.kicker': 'Games',
      'games.title': 'Games',
      'games.desc': "I play all kinds of games, especially MMORPG and RPG games. I also like Genshin Impact, Chess, and Mobile Legends.",
      'games.galleryTitle': 'Screenshots',
      'games.robloxSummary': 'My favorite game + dev/tester experience',
      'games.featured': 'Featured',
      'games.favorite': 'Favorite',
      'games.robloxIntro': "Roblox is my favorite. I like playing it, but I also enjoy the dev side. I know how games are made, and I'm mainly good at scripting. I also have some experience with animation, modeling, and VFX.",
      'games.robloxFeatured': 'Known games I worked on',
      'games.robloxOther': 'Other games I test',
      'games.testerRole': 'Tester',
      'games.active': 'Active Tester',
      'games.activeShort': 'Active',
      'games.completed': 'Completed',
      'games.photoNote': 'I can add photos/screenshots here later.',
      'games.mcSummary': "A game I've played since I was a kid",
      'games.mcIntro': "I've been playing Minecraft since I was little. It's still one of my favorites.",
      'games.mcModes': 'What I like playing',
      'games.alsoPlay': 'I also play:',
      'games.mmorpgs': 'MMORPGs',
      'games.rpgs': 'RPGs',

      'contact.kicker': 'Contact',
      'contact.title': 'Socials',
      'contact.desc': "Here are my accounts.",
      'contact.copy': 'Copy',
      'contact.copied': 'Copied!',

      'footer.made': 'Made by tetsuuxd.'
    },
    tr: {
      'nav.home': 'Ana Sayfa',
      'nav.about': 'Hakkımda',
      'nav.projects': 'Projeler',
      'nav.games': 'Oyunlar',
      'nav.contact': 'İletişim',

      'hero.eyebrow': 'tetsuuxd\'in sayfası',
      'hero.subtitle': 'Amatör Yazılım Geliştirici & Oyuncu',
      'hero.desc': 'Kod yazmayı, yeni şeyler öğrenmeyi ve bir şeyler yapmayı seviyorum. Hâlâ kendimi geliştiriyorum ama bu işi gerçekten seviyorum.',
      'hero.btnProjects': 'Projeler',
      'hero.btnGames': 'Oyunlar',
      'hero.copy': 'Kopyala',
      'hero.copied': 'Kopyalandı!',
      'hero.slimeSub': 'developer • gamer',
      'hero.scroll': 'Kaydır',

      'about.kicker': 'Hakkımda',
      'about.title': 'Hakkımda',
      'about.desc': 'Benimle ilgili kısa bir özet.',
      'about.whoTitle': 'Ben kimim?',
      'about.whoText': 'Ben tetsuuxd, amatör bir yazılım geliştiricisiyim. Yazılımı gerçekten seviyorum ve deneye deneye öğrenmeyi tercih ediyorum.',
      'about.whoText2': 'Ayrıca çok oyun oynarım. En çok MMORPG ve RPG türlerini severim.',
      'about.skillsTitle': 'Bildiğim şeyler',
      'about.skillsText': 'Bu alanlarda başlangıç seviyesindeyim ve kendimi geliştirmeye çalışıyorum:',
      'about.level': 'Başlangıç',
      'about.learning': 'Öğrenmeye devam ediyorum.',

      'projects.kicker': 'Projeler',
      'projects.title': 'Projeler',
      'projects.desc': 'Şu an gösterecek büyük bir projem yok. İleride projelerimi buraya ekleyeceğim.',
      'projects.soonBadge': 'Pişiyor',
      'projects.soonTitle': 'Bir şeyler pişiyor',
      'projects.soonText': 'Şu an birkaç proje pişiriyorum. Hazır olunca buraya ekleyeceğim.',
      'projects.slot': 'Sonrası için boş alan',

      'games.kicker': 'Oyunlar',
      'games.title': 'Oyunlar',
      'games.desc': 'Her tür oyunu oynuyorum, özellikle MMORPG ve RPG oyunlarını seviyorum. Genshin Impact, Satranç ve Mobile Legends da oynuyorum.',
      'games.galleryTitle': 'Ekran Görüntüleri',
      'games.robloxSummary': 'Favori oyunum + developer/tester deneyimi',
      'games.featured': 'Öne Çıkan',
      'games.favorite': 'Favorim',
      'games.robloxIntro': 'Roblox favori oyunum. Oynamayı sevdiğim gibi geliştirme tarafıyla da ilgileniyorum. Oyunların nasıl yapıldığını biliyorum. En çok scripting tarafında iyiyim, ama animasyon, modelleme ve VFX konularında da deneyimim var.',
      'games.robloxFeatured': 'Çalıştığım bilinen oyunlar',
      'games.robloxOther': 'Test ettiğim diğer oyunlar',
      'games.testerRole': 'Tester',
      'games.active': 'Aktif Tester',
      'games.activeShort': 'Aktif',
      'games.completed': 'Bitti',
      'games.photoNote': 'Fotoğraf veya ekran görüntülerini sonradan ekleyebilirim.',
      'games.mcSummary': 'Küçüklüğümden beri oynadığım oyun',
      'games.mcIntro': 'Minecraft\'ı küçüklüğümden beri oynuyorum. Hâlâ en sevdiğim oyunlardan biri.',
      'games.mcModes': 'Sevdiğim modlar',
      'games.alsoPlay': 'Bunları da oynuyorum:',
      'games.mmorpgs': 'MMORPG\'ler',
      'games.rpgs': 'RPG\'ler',

      'contact.kicker': 'İletişim',
      'contact.title': 'Sosyal Medya',
      'contact.desc': 'Hesaplarım burada.',
      'contact.copy': 'Kopyala',
      'contact.copied': 'Kopyalandı!',

      'footer.made': 'tetsuuxd tarafından yapıldı.'
    }
  };

  // Site always starts in English on load
  let currentLang = 'en';

  // ---------------------------
  // Language
  // ---------------------------
  const langButtons = Array.from(document.querySelectorAll('.lang-btn[data-lang]'));
  const i18nNodes = Array.from(document.querySelectorAll('[data-i18n]'));

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'en';
    document.documentElement.lang = currentLang;

    i18nNodes.forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const value = translations[currentLang][key];
      if (typeof value === 'string') {
        node.textContent = value;
      }
    });

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Update discord tooltip if not in copied state
    const tooltip = document.getElementById('discordTooltip');
    if (tooltip && !tooltip.classList.contains('is-copied')) {
      tooltip.textContent = translations[currentLang]['hero.copy'];
    }
    const copyIndicator = document.getElementById('discordCopyIndicator');
    if (copyIndicator && !copyIndicator.classList.contains('is-copied')) {
      copyIndicator.textContent = translations[currentLang]['contact.copy'];
    }

    // Update page title
    document.title = currentLang === 'tr'
      ? 'tetsuuxd — geliştirici & oyuncu'
      : 'tetsuuxd — developer & gamer';
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // ---------------------------
  // Header scroll state
  // ---------------------------
  const header = document.querySelector('.site-header');
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ---------------------------
  // Mobile nav
  // ---------------------------
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setNav(open) {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle('open', open);
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      setNav(!isOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setNav(false));
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu || !navToggle) return;
    const isOpen = navMenu.classList.contains('open');
    if (!isOpen) return;
    if (navMenu.contains(e.target) || navToggle.contains(e.target)) return;
    setNav(false);
  });

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setNav(false);
  });

  // ---------------------------
  // Smooth anchor offset for fixed header
  // ---------------------------
  function getHeaderOffset() {
    return header ? header.offsetHeight + 20 : 80;
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.pushState(null, '', targetId);
    });
  });

  // ---------------------------
  // Reveal on scroll
  // ---------------------------
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach((el) => revealObserver.observe(el));

  // ---------------------------
  // Expandable game cards
  // ---------------------------
  const gameToggles = Array.from(document.querySelectorAll('.game-card-toggle'));

  function setPanelHeight(panel, open) {
    if (!panel) return;

    if (open) {
      if (panel._openEnd) {
        panel.removeEventListener('transitionend', panel._openEnd);
        panel._openEnd = null;
      }
      // Ölçüm için önce doğal yüksekliği ölç
      panel.style.maxHeight = 'none';
      const fullHeight = panel.scrollHeight;

      // Animasyonu 0'dan başlat
      panel.style.maxHeight = '0px';
      void panel.offsetHeight;
      panel.style.maxHeight = fullHeight + 'px';

      // Animasyon bitince kırpmayı tamamen kaldır.
      // Böylece görseller animasyon sırasında/sonrasında yüklenirse içerik kesilmez.
      const onEnd = (e) => {
        if (e.propertyName !== 'max-height') return;
        panel.style.maxHeight = 'none';
        panel.removeEventListener('transitionend', onEnd);
        panel._openEnd = null;
      };
      panel._openEnd = onEnd;
      panel.addEventListener('transitionend', onEnd);
    } else {
      if (panel._openEnd) {
        panel.removeEventListener('transitionend', panel._openEnd);
        panel._openEnd = null;
      }
      // Mevcut yükseklikten 0'a yumuşak kapanış
      panel.style.maxHeight = panel.scrollHeight + 'px';
      void panel.offsetHeight;
      panel.style.maxHeight = '0px';
    }
  }

  function closeOtherCards(currentCard) {
    document.querySelectorAll('.game-card.open').forEach((card) => {
      if (card === currentCard) return;
      const btn = card.querySelector('.game-card-toggle');
      const panel = card.querySelector('.game-panel');
      card.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (panel) setPanelHeight(panel, false);
    });
  }

  gameToggles.forEach((btn) => {
    const card = btn.closest('.game-card');
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    btn.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');
      // Close others for a clean accordion feel
      closeOtherCards(card);

      card.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));

      // Kart açılırken içindeki tembel (lazy) görselleri hemen yükle.
      // Böylece fotoğraflar aşağıda kalsa bile boş kutu olarak görünmez.
      if (!isOpen && panel) {
        panel.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = 'eager';
        });
      }

      setPanelHeight(panel, !isOpen);
    });

    // Keep height in sync (e.g. when fonts load / window resizes)
    window.addEventListener('resize', () => {
      if (card.classList.contains('open') && panel) panel.style.maxHeight = 'none';
    });
  });

  // ---------------------------
  // Discord copy buttons
  // ---------------------------
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  function showCopiedState() {
    const tooltip = document.getElementById('discordTooltip');
    const discordBtn = document.getElementById('discordBtn');
    const copyIndicator = document.getElementById('discordCopyIndicator');
    const cardBtn = document.getElementById('discordCardBtn');

    const copiedLabel = translations[currentLang]['hero.copied'] || 'Copied!';
    const copyLabel = translations[currentLang]['hero.copy'] || 'Copy';
    const contactCopied = translations[currentLang]['contact.copied'] || 'Copied!';
    const contactCopy = translations[currentLang]['contact.copy'] || 'Copy';

    if (tooltip) { tooltip.textContent = copiedLabel; tooltip.classList.add('is-copied'); }
    if (discordBtn) discordBtn.classList.add('copied');
    if (copyIndicator) { copyIndicator.textContent = contactCopied; copyIndicator.classList.add('is-copied'); }
    if (cardBtn) cardBtn.classList.add('copied');

    clearTimeout(showCopiedState._t);
    showCopiedState._t = setTimeout(() => {
      if (tooltip) { tooltip.textContent = copyLabel; tooltip.classList.remove('is-copied'); }
      if (discordBtn) discordBtn.classList.remove('copied');
      if (copyIndicator) { copyIndicator.textContent = contactCopy; copyIndicator.classList.remove('is-copied'); }
      if (cardBtn) cardBtn.classList.remove('copied');
    }, 1600);
  }

  function bindCopyButton(el) {
    if (!el) return;
    el.addEventListener('click', async (e) => {
      e.preventDefault();
      const text = el.getAttribute('data-copy') || 'tetsuuxd';
      try {
        await copyText(text);
        showCopiedState();
      } catch (_) {
        // As a last resort, show the username
        showCopiedState();
      }
    });
  }

  bindCopyButton(document.getElementById('discordBtn'));
  bindCopyButton(document.getElementById('discordCardBtn'));

  // ---------------------------
  // Ambient particles
  // ---------------------------
  function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const count = Math.min(28, Math.floor(window.innerWidth / 50));
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = 2 + Math.random() * 4;
      const left = Math.random() * 100;
      const duration = 10 + Math.random() * 16;
      const delay = Math.random() * 18;
      const drift = (Math.random() - 0.5) * 40;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = left + '%';
      p.style.bottom = (-10 - Math.random() * 20) + 'px';
      p.style.animationDuration = duration + 's';
      p.style.animationDelay = delay + 's';
      p.style.setProperty('--drift', drift + 'px');
      // slight horizontal drift via inline animation override
      p.style.marginLeft = drift + 'px';
      container.appendChild(p);
    }
  }

  // ---------------------------
  // Active nav link on scroll
  // ---------------------------
  const sections = Array.from(document.querySelectorAll('section[id]'));
  function updateActiveLink() {
    const offset = getHeaderOffset() + 80;
    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + currentId);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ---------------------------
  // Scroll progress + back to top
  // ---------------------------
  const progressEl = document.getElementById('scrollProgress');
  const toTopBtn = document.getElementById('toTop');

  function updateScrollUI() {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progressEl) progressEl.style.transform = 'scaleX(' + ratio + ')';
    if (toTopBtn) toTopBtn.classList.toggle('show', window.scrollY > 500);
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // ---------------------------
  // Init
  // ---------------------------
  applyLanguage(currentLang);
  createParticles();
  updateActiveLink();
  updateScrollUI();

  // Set footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // If page loads with a hash, adjust for fixed header
  window.addEventListener('load', () => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
        window.scrollTo({ top: Math.max(top, 0), behavior: 'instant' });
      }
    }
    // Recalculate open panels after fonts load
    document.querySelectorAll('.game-card.open .game-panel').forEach((panel) => {
      panel.style.maxHeight = 'none';
    });
  });

})();
