document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  /* ==================== 1. EDITORIAL PRELOADER ==================== */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const preloaderType = document.getElementById('preloaderType');
  const bootText = 'INITIALIZING B.TECH PORTFOLIO_';
  let progress = 0;

  const loaderTimer = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 10;
    const shownChars = Math.min(bootText.length, Math.floor((progress / 100) * bootText.length));
    if (preloaderType) preloaderType.textContent = bootText.slice(0, shownChars);

    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderTimer);
      preloaderBar.style.width = '100%';
      preloaderPercent.textContent = '100%';
      setTimeout(() => {
        preloader.classList.add('is-done');
        body.classList.remove('is-loading');
        body.classList.add('is-ready');
        startHeroTypewriter();
      }, 240);
    } else {
      preloaderBar.style.width = `${progress}%`;
      preloaderPercent.textContent = `${String(progress).padStart(3, '0')}%`;
    }
  }, 48);

  /* ==================== 2. SELF-WRITING HERO TYPEWRITER ==================== */
  function startHeroTypewriter() {
    const el = document.getElementById('heroTypewriter');
    if (!el) return;
    const phrases = [
      'B.Tech Computer Engineering @ VPKBIET Baramati',
      'C, C++ & Python Developer',
      'Modern Web & Motion UI Builder',
      'Open Source Explorer — github.com/Vishalbansude'
    ];
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 44);
      } else {
        cIdx--;
        el.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 24);
      }
    };
    tick();
  }

  /* ==================== 3. CUSTOM CURSOR + MOUSE-TRACKING ARROWS ==================== */
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');
  const cursorHud = document.getElementById('cursorHud');
  const hudCoords = document.getElementById('hudCoords');
  const spotlightLayer = document.getElementById('spotlightLayer');
  const portraitStage = document.getElementById('portraitStage');
  const cursorBtns = document.querySelectorAll('.cursor-btn');
  const trackArrows = document.querySelectorAll('.track-arrow');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let cursorMode = 'magnetic';
  let cursorVisible = false;

  const setCursorMode = (mode) => {
    cursorMode = mode;
    body.classList.remove('cursor-mode-magnetic', 'cursor-mode-trail', 'cursor-mode-spotlight', 'cursor-mode-hud');
    body.classList.add(`cursor-mode-${mode}`);
    cursorBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === mode));
  };

  cursorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setCursorMode(btn.dataset.mode);
      showToast(`Cursor: ${btn.textContent}`);
    });
  });

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === '1') setCursorMode('magnetic');
    if (e.key === '2') setCursorMode('trail');
    if (e.key === '3') setCursorMode('spotlight');
    if (e.key === '4') setCursorMode('hud');
  });

  const trailCanvas = document.getElementById('trailCanvas');
  const tCtx = trailCanvas.getContext('2d');
  const bgCanvas = document.getElementById('bgCanvas');
  const bCtx = bgCanvas.getContext('2d');
  const trailParticles = [];

  const resizeCanvases = () => {
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  };
  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  const spawnTrail = (x, y, count = 2, burst = false) => {
    const colors = ['#e2b659', '#f5f2eb', '#b88732'];
    for (let i = 0; i < count; i++) {
      const speed = burst ? (Math.random() * 3.2 + 1.1) : (Math.random() * 1.4 + 0.3);
      const angle = Math.random() * Math.PI * 2;
      trailParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: burst ? Math.random() * 3 + 1.5 : Math.random() * 3.4 + 1.4,
        alpha: 0.9,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  };

  const updateTrackingArrows = () => {
    trackArrows.forEach((arrow) => {
      const rect = arrow.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const deg = (Math.atan2(mouseY - cy, mouseX - cx) * 180) / Math.PI;
      arrow.style.transform = `rotate(${deg}deg)`;
    });
  };

  if (!isTouch) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!cursorVisible) {
        cursorVisible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        cursorHud.style.opacity = '1';
      }

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      cursorHud.style.left = `${mouseX}px`;
      cursorHud.style.top = `${mouseY}px`;
      hudCoords.textContent = `${String(Math.round(mouseX)).padStart(3, '0')}, ${String(Math.round(mouseY)).padStart(3, '0')}`;

      spotlightLayer.style.setProperty('--sx', `${mouseX}px`);
      spotlightLayer.style.setProperty('--sy', `${mouseY}px`);

      if (portraitStage) {
        const px = (mouseX / window.innerWidth - 0.5) * 14;
        const py = (mouseY / window.innerHeight - 0.5) * 14;
        portraitStage.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }

      updateTrackingArrows();

      if (cursorMode === 'trail') {
        spawnTrail(mouseX, mouseY, 2, false);
      }
    });

    window.addEventListener('mousedown', (e) => {
      cursorRing.classList.add('is-down');
      spawnTrail(e.clientX, e.clientY, 10, true);
    });

    window.addEventListener('mouseup', () => cursorRing.classList.remove('is-down'));

    const animateCursorLoop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.028;
        p.size *= 0.96;
        if (p.alpha <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }
        tCtx.save();
        tCtx.globalAlpha = p.alpha;
        tCtx.fillStyle = p.color;
        tCtx.shadowColor = p.color;
        tCtx.shadowBlur = 10;
        tCtx.beginPath();
        tCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.restore();
      }
      requestAnimationFrame(animateCursorLoop);
    };
    requestAnimationFrame(animateCursorLoop);
  }

  const bindInteractiveCursor = () => {
    document.querySelectorAll('[data-cursor], a, button').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = 'true';

      el.addEventListener('mouseenter', () => {
        cursorRing.classList.add('is-hover');
        cursorHud.classList.add('is-hover');
        cursorLabel.textContent = el.dataset.cursor || 'VIEW';
      });

      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('is-hover');
        cursorHud.classList.remove('is-hover');
        cursorLabel.textContent = '';
        if (el.classList.contains('magnetic')) el.style.transform = '';
      });

      if (el.classList.contains('magnetic') && !isTouch) {
        el.addEventListener('mousemove', (e) => {
          if (cursorMode !== 'magnetic') return;
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          el.style.transform = `translate(${dx}px, ${dy}px)`;
        });
      }
    });
  };

  /* ==================== 4. CONSTELLATION BACKGROUND ==================== */
  const nodeCount = Math.min(44, Math.floor(window.innerWidth / 30));
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.3 + 0.5
  }));

  const drawBg = () => {
    bCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > bgCanvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > bgCanvas.height) n.vy *= -1;

      bCtx.fillStyle = 'rgba(226, 182, 89, 0.35)';
      bCtx.beginPath();
      bCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      bCtx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 130) {
          bCtx.strokeStyle = `rgba(226, 182, 89, ${(1 - dist / 130) * 0.14})`;
          bCtx.lineWidth = 0.8;
          bCtx.beginPath();
          bCtx.moveTo(n.x, n.y);
          bCtx.lineTo(m.x, m.y);
          bCtx.stroke();
        }
      }
    }
    requestAnimationFrame(drawBg);
  };
  requestAnimationFrame(drawBg);

  /* ==================== 5. 3D TILT & BENTO SPOTLIGHT ==================== */
  if (!isTouch) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -7;
        const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 7;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  document.querySelectorAll('.bento-card, .skill-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ==================== 6. WORD-BY-WORD & SCROLL-TYPEWRITER REVEALS ==================== */
  document.querySelectorAll('.word-reveal').forEach((p) => {
    const walkAndWrap = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'word-span';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(walkAndWrap);
      }
    };
    Array.from(p.childNodes).forEach(walkAndWrap);
  });

  const typeTitleOnScroll = (el) => {
    if (el.dataset.typed) return;
    el.dataset.typed = 'true';
    const fullText = el.dataset.type || el.textContent.trim();
    el.textContent = '';
    el.classList.add('is-typing');
    let idx = 0;
    const iv = setInterval(() => {
      idx++;
      el.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(iv);
        setTimeout(() => el.classList.remove('is-typing'), 900);
      }
    }, 34);
  };

  /* ==================== 7. TERMINAL SELF-WRITING & COMMANDS ==================== */
  const termAutoLine = document.getElementById('termAutoLine');
  const startTerminalType = () => {
    if (!termAutoLine || termAutoLine.dataset.typed) return;
    termAutoLine.dataset.typed = 'true';
    const msg = 'Vishal Bansude — B.Tech Computer Engineering @ VPKBIET Baramati';
    let i = 0;
    const iv = setInterval(() => {
      i++;
      termAutoLine.textContent = msg.slice(0, i);
      if (i >= msg.length) clearInterval(iv);
    }, 24);
  };

  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${docH > 0 ? (window.scrollY / docH) * 100 : 0}%`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');

      if (entry.target.classList.contains('type-on-scroll')) {
        typeTitleOnScroll(entry.target);
      }

      if (entry.target.classList.contains('about-bio')) {
        entry.target.querySelectorAll('.word-span').forEach((w, idx) => {
          setTimeout(() => w.classList.add('lit'), idx * 22);
        });
      }

      if (entry.target.classList.contains('bento-terminal')) {
        startTerminalType();
      }

      entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
        bar.style.width = bar.dataset.width;
      });

      entry.target.querySelectorAll('.stat-num').forEach((num) => {
        if (num.dataset.counted) return;
        num.dataset.counted = 'true';
        const target = Number(num.dataset.target);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 26));
        const iv = setInterval(() => {
          cur += step;
          if (cur >= target) {
            num.textContent = target;
            clearInterval(iv);
          } else {
            num.textContent = cur;
          }
        }, 28);
      });
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal-up, .reveal-scale, .type-on-scroll, .bento-stats, .skill-card, .bento-terminal, .about-bio').forEach((el) => observer.observe(el));

  const terminalBody = document.getElementById('terminalBody');
  const cmdResponses = {
    education: 'B.Tech Computer Engineering (1st Year) — VPKBIET, Baramati.',
    skills: 'C, C++, Python, HTML5, Modern CSS, JavaScript (ES6+), Git & GitHub.',
    github: 'https://github.com/Vishalbansude',
    contact: 'Gmail: bansudevishal31@gmail.com | WA & TG: +91 98908 02740 | IG: @v.shal.bansude45',
    clear: ''
  };

  document.querySelectorAll('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.dataset.cmd;
      if (cmd === 'clear') {
        terminalBody.innerHTML = '<div class="term-line"><span class="prompt">$</span> ready...</div>';
        return;
      }
      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = `<span class="prompt">$</span> ${cmd}`;
      const out = document.createElement('div');
      out.className = 'term-out';
      terminalBody.append(line, out);

      const text = cmdResponses[cmd] || 'Done.';
      let idx = 0;
      const iv = setInterval(() => {
        idx++;
        out.textContent = text.slice(0, idx);
        terminalBody.scrollTop = terminalBody.scrollHeight;
        if (idx >= text.length) clearInterval(iv);
      }, 14);
    });
  });

  /* ==================== 8. MILESTONES + LIVE GITHUB SYNC ==================== */
  const defaultShowcase = [
    {
      type: 'Education',
      title: 'B.Tech Computer Engineering — VPKBIET',
      desc: 'Pursuing Bachelor of Technology (B.Tech) in Computer Engineering at VPKBIET, Baramati with a focus on core CS & software engineering.',
      tags: ['VPKBIET Baramati', 'B.Tech CSE', '1st Year']
    },
    {
      type: 'Project',
      title: 'Editorial Kinetic Portfolio',
      desc: 'Engineered a luxury carbon-gold portfolio featuring mouse-tracking corner arrows, auto-typing reveals, 4 custom cursors, and blended portraiture.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas']
    },
    {
      type: 'Code',
      title: 'GitHub — Open Source & Practice',
      desc: 'Publishing coursework, C/C++ logic programs, Python scripts, and frontend experiments at github.com/Vishalbansude.',
      tags: ['GitHub', 'C / C++', 'Python'],
      url: 'https://github.com/Vishalbansude'
    }
  ];

  const STORAGE_KEY = 'vishal_portfolio_milestones_v3';
  const loadItems = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [...defaultShowcase];
    } catch {
      return [...defaultShowcase];
    }
  };

  let showcaseItems = loadItems();
  const showcaseGrid = document.getElementById('showcaseGrid');
  const detailModal = document.getElementById('detailModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTechs = document.getElementById('modalTechs');

  const renderShowcase = () => {
    showcaseGrid.innerHTML = '';
    showcaseItems.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'showcase-card arrow-slide reveal-up is-visible';
      card.dataset.cursor = 'OPEN';

      const top = document.createElement('div');
      top.className = 'showcase-top';
      const badge = document.createElement('span');
      badge.className = 'showcase-type';
      badge.textContent = item.type;
      const arrow = document.createElement('span');
      arrow.className = 'arrow-box showcase-arrow';
      arrow.innerHTML = '<svg class="a1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg><svg class="a2" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>';
      top.append(badge, arrow);

      const h3 = document.createElement('h3');
      h3.textContent = item.title;

      const p = document.createElement('p');
      p.textContent = item.desc;

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'showcase-tags';
      (item.tags || []).forEach((t) => {
        const sp = document.createElement('span');
        sp.className = 'showcase-tag';
        sp.textContent = t;
        tagsWrap.appendChild(sp);
      });

      card.append(top, h3, p, tagsWrap);
      card.addEventListener('click', () => {
        modalTag.textContent = item.type.toUpperCase();
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.desc;
        modalTechs.innerHTML = '';
        (item.tags || []).forEach((t) => {
          const sp = document.createElement('span');
          sp.className = 'showcase-tag';
          sp.textContent = t;
          modalTechs.appendChild(sp);
        });
        if (item.url) {
          const link = document.createElement('a');
          link.href = item.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.className = 'showcase-tag';
          link.style.color = '#e2b659';
          link.textContent = 'Visit Link ↗';
          modalTechs.appendChild(link);
        }
        detailModal.classList.add('open');
      });

      showcaseGrid.appendChild(card);
    });
    bindInteractiveCursor();
  };
  renderShowcase();

  /* Auto-fetch public GitHub repos if available */
  fetch('https://api.github.com/users/Vishalbansude/repos?sort=updated&per_page=3')
    .then((res) => (res.ok ? res.json() : []))
    .then((repos) => {
      if (!Array.isArray(repos) || repos.length === 0) return;
      const existingTitles = new Set(showcaseItems.map((i) => i.title));
      const newOnes = repos
        .filter((r) => !existingTitles.has(r.name))
        .map((r) => ({
          type: 'GitHub Repo',
          title: r.name,
          desc: r.description || 'Public repository from github.com/Vishalbansude.',
          tags: [r.language || 'Code', `★ ${r.stargazers_count}`],
          url: r.html_url
        }));
      if (newOnes.length > 0) {
        showcaseItems = [...newOnes, ...showcaseItems];
        renderShowcase();
      }
    })
    .catch(() => {});

  document.getElementById('closeDetailModal').addEventListener('click', () => detailModal.classList.remove('open'));
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) detailModal.classList.remove('open');
  });

  const addModal = document.getElementById('addModal');
  document.getElementById('openAddModalBtn').addEventListener('click', () => addModal.classList.add('open'));
  document.getElementById('closeAddModal').addEventListener('click', () => addModal.classList.remove('open'));
  addModal.addEventListener('click', (e) => {
    if (e.target === addModal) addModal.classList.remove('open');
  });

  document.getElementById('addItemForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('itemType').value;
    const title = document.getElementById('itemTitle').value.trim();
    const desc = document.getElementById('itemDesc').value.trim();
    const tagsRaw = document.getElementById('itemTags').value.trim();
    const tags = tagsRaw ? tagsRaw.split(',').map((s) => s.trim()).filter(Boolean) : [type, 'VPKBIET'];

    showcaseItems.unshift({ type, title, desc, tags });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(showcaseItems)); } catch {}
    renderShowcase();
    e.target.reset();
    addModal.classList.remove('open');
    showToast('Added to portfolio');
  });

  /* ==================== 9. DRAWER, COPY & WHATSAPP ==================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
  });

  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.getElementById('copyPhoneBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('9890802740');
      showToast('Copied +91 98908 02740');
    } catch {
      showToast('Phone: +91 98908 02740');
    }
  });

  document.getElementById('copyEmailBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('bansudevishal31@gmail.com');
      showToast('Copied bansudevishal31@gmail.com');
    } catch {
      showToast('Email: bansudevishal31@gmail.com');
    }
  });

  document.getElementById('whatsappForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const topic = document.getElementById('senderTopic').value.trim();
    const msg = document.getElementById('senderMsg').value.trim();
    const text = encodeURIComponent(`Hello Vishal, I'm ${name}.\nSubject: ${topic}\n\n${msg}`);
    window.open(`https://wa.me/919890802740?text=${text}`, '_blank', 'noopener,noreferrer');
  });

  bindInteractiveCursor();
});
