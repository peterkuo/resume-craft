'use strict';

(() => {
  const APP_ID = 'resume-craft';
  const LANG_KEY = 'resume-craft.language';
  const STATE_KEY = 'resume-craft.state.v1';
  const PRINT_TIP_KEY = 'resume-craft.skipPrintTip';
  const SCHEMA_VERSION = 1;
  const A4_PX_W = 793.7007874;   // 210mm @ 96dpi
  const A4_PX_H = 1122.519685;   // 297mm @ 96dpi

  const ACCENTS = {
    slate: { hex: '#1f2933', tint: '#f1f3f5', rule: '#d2d6da' },
    pine: { hex: '#244c3d', tint: '#f1f5f3', rule: '#d0dad5' },
    navy: { hex: '#1e3a5f', tint: '#f0f4f9', rule: '#cbd5e1' },
    burgundy: { hex: '#6e2b32', tint: '#f7f1f1', rule: '#dfd0d1' }
  };

  const SECTION_KEYS = ['summary', 'experience', 'projects', 'education', 'skills'];
  const SECTION_LABEL_KEY = {
    summary: 'secSummary',
    experience: 'secExperience',
    projects: 'secProjects',
    education: 'secEducation',
    skills: 'secSkills'
  };

  const el = id => document.getElementById(id);
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);

  function sampleData(lang) {
    if (lang === 'zh-TW') {
      return {
        basics: {
          name: '林雨婷',
          title: '資深產品設計師 · 設計系統與 B2B SaaS',
          email: 'yuting.lin@example.com',
          phone: '0912-345-678',
          location: '台北市',
          website: 'yutinglin.design',
          profile: 'linkedin.com/in/yutinglin-demo'
        },
        summary: '擁有 6 年以上 SaaS 與行動端產品設計經驗，專注於將複雜工作流程轉化為直覺介面。曾主導跨平台設計系統建置與結帳轉換率優化，擅長與工程及數據團隊緊密協作，以量化結果驅動體驗決策。',
        experience: [
          {
            id: 'exp-1',
            company: '雲帆科技 CloudSail',
            role: '資深產品設計師',
            location: '台北',
            date: '2022/03 – 現在',
            bullets: '主導跨 Web 與 iOS 的企業設計系統（Design System），元件重用率提升至 82%，UI 交付週期縮短 35%。\n重新設計報表匯出與篩選流程，將新用戶首次完成任務時間由 9 分鐘降至 3.5 分鐘。\n與產品經理及 8 位工程師共同推進季度指標，年度留存率提升 11%。'
          },
          {
            id: 'exp-2',
            company: '光點數位 Spark Labs',
            role: '產品設計師',
            location: '台北',
            date: '2019/08 – 2022/02',
            bullets: '負責電商結帳與會員中心改版，透過 12 次 A/B 測試使行動端結帳轉換率提升 18%。\n建立每雙週用戶訪談與易用性測試機制，累積超過 120 份質化洞見並轉化為產品路線圖。'
          }
        ],
        projects: [
          {
            id: 'proj-1',
            name: 'FlowNote 離線知識筆記',
            role: '獨立設計與前端原型',
            date: '2024',
            link: 'flownote.example.com',
            tech: 'Figma, HTML/CSS, JavaScript',
            bullets: '打造零註冊、支援鍵盤快捷鍵與本地儲存的極簡筆記工具，上線後獲得 4,200+ 月活躍用戶與 4.9 星回饋。'
          },
          {
            id: 'proj-2',
            name: '設計交付無障礙稽核清單',
            role: '開源維護者',
            date: '2023',
            link: 'github.com/yuting-demo/a11y-kit',
            tech: 'WCAG AA, Storybook, Tokens',
            bullets: '整理對比度、焦點外框與鍵盤操作 32 項檢查規範，已被 18 個台灣設計與前端團隊採用。'
          }
        ],
        education: [
          {
            id: 'edu-1',
            school: '國立臺灣科技大學',
            degree: '設計系 碩士（人機互動組）',
            date: '2017 – 2019',
            notes: 'GPA 3.92 / 4.0 · 畢業研究獲年度優良論文'
          }
        ],
        skills: [
          { id: 'sk-1', category: '設計能力', items: '產品設計, 設計系統, 資訊架構, 互動原型, 易用性測試, WCAG AA' },
          { id: 'sk-2', category: '工具與前端', items: 'Figma, HTML/CSS, JavaScript, Storybook, Git, GA4' },
          { id: 'sk-3', category: '語言能力', items: '中文（母語）, 英文（流利 / TOEIC 935）' }
        ]
      };
    }

    return {
      basics: {
        name: 'Lin Yu-Ting',
        title: 'Senior Product Designer · Design Systems & B2B SaaS',
        email: 'yuting.lin@example.com',
        phone: '+886 912-345-678',
        location: 'Taipei, Taiwan',
        website: 'yutinglin.design',
        profile: 'linkedin.com/in/yutinglin-demo'
      },
      summary: 'Product designer with 6+ years of experience simplifying complex SaaS workflows across web and mobile. Led multi-platform design systems and data-driven checkout redesigns, partnering closely with engineering teams to ship measurable outcomes.',
      experience: [
        {
          id: 'exp-1',
          company: 'CloudSail Technologies',
          role: 'Senior Product Designer',
          location: 'Taipei',
          date: 'Mar 2022 – Present',
          bullets: 'Architected a unified Web & iOS design system reaching 82% component adoption and cutting UI handoff cycles by 35%.\nRedesigned reporting filters and PDF exports, lowering new-user time-to-first-value from 9 min to 3.5 min.\nPartnered with PMs and 8 engineers on activation experiments, lifting annual retention by 11%.'
        },
        {
          id: 'exp-2',
          company: 'Spark Labs',
          role: 'Product Designer',
          location: 'Taipei',
          date: 'Aug 2019 – Feb 2022',
          bullets: 'Led mobile checkout and account center redesigns; 12 A/B experiments boosted checkout conversion by 18%.\nEstablished bi-weekly usability testing, turning 120+ user sessions into prioritized roadmap improvements.'
        }
      ],
      projects: [
        {
          id: 'proj-1',
          name: 'FlowNote Offline Scratchpad',
          role: 'Creator & UI Engineer',
          date: '2024',
          link: 'flownote.example.com',
          tech: 'Figma, HTML/CSS, JavaScript',
          bullets: 'Built a zero-signup, keyboard-first offline note tool serving 4,200+ monthly active users with zero ads.'
        },
        {
          id: 'proj-2',
          name: 'Design Handoff A11y Kit',
          role: 'Open-Source Maintainer',
          date: '2023',
          link: 'github.com/yuting-demo/a11y-kit',
          tech: 'WCAG AA, Storybook, Tokens',
          bullets: 'Published a 32-point contrast, focus, and keyboard checklist adopted by 18 product teams.'
        }
      ],
      education: [
        {
          id: 'edu-1',
          school: 'National Taiwan University of Science and Technology',
          degree: 'M.S. in Design (Human-Computer Interaction)',
          date: '2017 – 2019',
          notes: 'GPA 3.92 / 4.0 · Outstanding Thesis Award'
        }
      ],
      skills: [
        { id: 'sk-1', category: 'Design', items: 'Product Design, Design Systems, Information Architecture, Prototyping, Usability Testing' },
        { id: 'sk-2', category: 'Tools & Code', items: 'Figma, HTML/CSS, JavaScript, Storybook, Git, GA4' },
        { id: 'sk-3', category: 'Languages', items: 'Mandarin (Native), English (Fluent / TOEIC 935)' }
      ]
    };
  }

  function blankData() {
    return {
      basics: { name: '', title: '', email: '', phone: '', location: '', website: '', profile: '' },
      summary: '',
      experience: [],
      projects: [],
      education: [],
      skills: []
    };
  }

  function defaultState(lang) {
    return {
      schemaVersion: SCHEMA_VERSION,
      app: APP_ID,
      template: 'classic',
      accent: 'pine',
      density: 'normal',
      sectionOrder: [...SECTION_KEYS],
      sectionVisible: { summary: true, experience: true, projects: true, education: true, skills: true },
      data: sampleData(lang)
    };
  }

  function str(v) { return typeof v === 'string' ? v : ''; }

  function sanitizeState(raw, fallbackLang) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaultState(fallbackLang);
    const d = raw.data && typeof raw.data === 'object' ? raw.data : raw;
    const basicsIn = d.basics && typeof d.basics === 'object' ? d.basics : {};
    const template = ['classic', 'modern', 'tech'].includes(raw.template) ? raw.template : 'classic';
    const accent = Object.hasOwn(ACCENTS, raw.accent) ? raw.accent : 'pine';
    const density = ['comfortable', 'normal', 'compact'].includes(raw.density) ? raw.density : 'normal';

    const orderIn = Array.isArray(raw.sectionOrder) ? raw.sectionOrder.filter(k => SECTION_KEYS.includes(k)) : [];
    const sectionOrder = [...new Set([...orderIn, ...SECTION_KEYS])];

    const visIn = raw.sectionVisible && typeof raw.sectionVisible === 'object' ? raw.sectionVisible : {};
    const sectionVisible = {};
    for (const k of SECTION_KEYS) sectionVisible[k] = visIn[k] !== false;

    const cleanList = (arr, mapper) => Array.isArray(arr) ? arr.slice(0, 60).map(item => mapper(item && typeof item === 'object' ? item : {})) : [];

    return {
      schemaVersion: SCHEMA_VERSION,
      app: APP_ID,
      template,
      accent,
      density,
      sectionOrder,
      sectionVisible,
      data: {
        basics: {
          name: str(basicsIn.name),
          title: str(basicsIn.title),
          email: str(basicsIn.email),
          phone: str(basicsIn.phone),
          location: str(basicsIn.location),
          website: str(basicsIn.website),
          profile: str(basicsIn.profile)
        },
        summary: str(d.summary),
        experience: cleanList(d.experience, it => ({
          id: str(it.id) || uid(),
          company: str(it.company),
          role: str(it.role),
          location: str(it.location),
          date: str(it.date),
          bullets: str(it.bullets)
        })),
        projects: cleanList(d.projects, it => ({
          id: str(it.id) || uid(),
          name: str(it.name),
          role: str(it.role),
          date: str(it.date),
          link: str(it.link),
          tech: str(it.tech),
          bullets: str(it.bullets)
        })),
        education: cleanList(d.education, it => ({
          id: str(it.id) || uid(),
          school: str(it.school),
          degree: str(it.degree),
          date: str(it.date),
          notes: str(it.notes)
        })),
        skills: cleanList(d.skills, it => ({
          id: str(it.id) || uid(),
          category: str(it.category),
          items: str(it.items)
        }))
      }
    };
  }

  // Language state
  const language = el('language');
  const dialog = document.querySelector('dialog');
  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}
  const activeLang = () => choice || detectLanguage(navigator.languages, navigator.language);
  const tr = key => {
    const code = activeLang();
    return messages[code]?.[key] ?? messages.en[key] ?? key;
  };

  // App state
  let state;
  let dirtyEditing = false;
  let undoSnapshot = null;
  let toastTimer = null;
  let undoTimer = null;
  const collapsed = new Set();
  let dragContext = null;

  const SAMPLE_SIGNATURES = new Set([
    JSON.stringify(sampleData('en')),
    JSON.stringify(sampleData('zh-TW'))
  ]);

  function isDefaultSampleData(data) {
    try { return SAMPLE_SIGNATURES.has(JSON.stringify(data)); } catch { return false; }
  }

  window.isEditingActive = () => dirtyEditing;

  try {
    const saved = localStorage.getItem(STATE_KEY);
    state = saved ? sanitizeState(JSON.parse(saved), activeLang()) : defaultState(activeLang());
  } catch {
    state = defaultState(activeLang());
  }

  function persistState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {}
  }

  function cloneState() {
    return JSON.parse(JSON.stringify(state));
  }

  function saveUndo() {
    undoSnapshot = cloneState();
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => {
      undoSnapshot = null;
      const undoBtn = el('toastUndo');
      if (undoBtn) undoBtn.hidden = true;
    }, 8000);
  }

  function hideToast() {
    const toast = el('toast');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    toast.hidden = true;
  }

  // Toast helper (Top Layer popover + preserves active undo snapshot across informational toasts)
  function showToast(msg, withUndo = false) {
    const toast = el('toast');
    const msgNode = el('toastMsg');
    const undoBtn = el('toastUndo');
    msgNode.textContent = msg;
    undoBtn.textContent = tr('undo');
    const keepUndo = Boolean(undoSnapshot) && (withUndo || !undoBtn.hidden);
    undoBtn.hidden = !keepUndo;
    toast.hidden = false;
    if (typeof toast.showPopover === 'function') {
      try { if (!toast.matches(':popover-open')) toast.showPopover(); } catch {}
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hideToast();
    }, keepUndo ? 8000 : 2600);
  }

  el('toastUndo').onclick = () => {
    if (!undoSnapshot) return;
    clearTimeout(undoTimer);
    state = undoSnapshot;
    undoSnapshot = null;
    persistState();
    renderAll();
    el('toastUndo').hidden = true;
    showToast(tr('undoneMsg'), false);
  };

  // Safe rich text for Help (**bold** -> <strong>)
  function fillRichText(node, text) {
    node.textContent = '';
    const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        node.append(make('strong', '', part.slice(2, -2)));
      } else if (part) {
        node.append(document.createTextNode(part));
      }
    }
  }

  // Populate language dropdown
  el('version').textContent = RELEASE;
  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

  // R042 bottom link (created via DOM so offline single-file HTML passes strict static scan)
  function renderMoreAppsLink() {
    const slot = el('moreAppsSlot');
    if (!slot) return;
    slot.textContent = '';
    const link = make('a', 'more-apps-link', tr('moreApps'));
    link.setAttribute('href', 'https://peterkuo.github.io/webApps/');
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    link.setAttribute('aria-label', tr('moreAppsAria'));
    slot.append(link);
  }

  function translate() {
    const code = activeLang();
    const t = messages[code] || messages.en;
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.title = t.appTitle || 'Resume Craft';
    el('appTitle').textContent = t.appTitle || 'Resume Craft';
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    el('language').setAttribute('aria-label', t.language);
    el('help').setAttribute('aria-label', t.help);
    el('close').setAttribute('aria-label', t.close);
    el('printClose')?.setAttribute('aria-label', t.close);
    el('shareBtn').setAttribute('aria-label', t.share);

    document.querySelector('.toolbar')?.setAttribute('aria-label', t.toolbarLabel);
    el('templateGroup')?.setAttribute('aria-label', t.templateLabel);
    el('accentGroup')?.setAttribute('aria-label', t.accentLabel);
    el('densityGroup')?.setAttribute('aria-label', t.densityLabel);
    document.querySelector('.mobile-tabs')?.setAttribute('aria-label', t.viewModeLabel);

    for (const [k, labelKey] of [['slate','accentSlate'],['pine','accentPine'],['navy','accentNavy'],['burgundy','accentBurgundy']]) {
      document.querySelector(`.swatch-btn[data-accent="${k}"]`)?.setAttribute('aria-label', tr(labelKey));
    }

    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (['helpPdfBody', 'helpEditBody', 'helpPrivacyBody', 'printStep1', 'printStep2', 'printStep3'].includes(key)) {
        fillRichText(node, tr(key));
      } else {
        node.textContent = tr(key);
      }
    }
    renderMoreAppsLink();
  }

  function syncSampleLanguageIfPristine() {
    if (!dirtyEditing && isDefaultSampleData(state.data)) {
      state.data = sampleData(activeLang());
      persistState();
    }
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    try {
      if (choice) localStorage.setItem(LANG_KEY, choice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    syncSampleLanguageIfPristine();
    translate();
    renderAll();
  };
  window.addEventListener('languagechange', () => {
    if (!choice) {
      syncSampleLanguageIfPristine();
      translate();
      renderAll();
    }
  });

  // Help dialog & data menu dismiss
  const dataMenu = el('dataMenu');
  const printDialog = el('printDialog');
  el('help').onclick = () => dialog.showModal();
  el('close').onclick = () => dialog.close();
  document.addEventListener('click', e => {
    if (dataMenu?.open && !dataMenu.contains(e.target)) dataMenu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dataMenu?.open) {
      dataMenu.open = false;
      dataMenu.querySelector('summary')?.focus();
      return;
    }
    if (e.key === '?' && !dialog.open && !printDialog?.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      dialog.showModal();
    }
  });

  // Share button (clean app URL only — never resume data)
  el('shareBtn').onclick = async () => {
    const shareUrl = location.origin.startsWith('http')
      ? location.origin + location.pathname
      : 'https://peterkuo.github.io/resume-craft/';
    if (navigator.share) {
      try {
        await navigator.share({ title: tr('appTitle'), url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(tr('shareCopied'));
    } catch {
      showToast(tr('shareFailed'));
    }
  };

  // Segmented controls
  function syncToolbar() {
    for (const btn of document.querySelectorAll('#templateGroup .seg-btn')) {
      btn.setAttribute('aria-checked', String(btn.dataset.template === state.template));
    }
    for (const btn of document.querySelectorAll('#accentGroup .swatch-btn')) {
      btn.setAttribute('aria-checked', String(btn.dataset.accent === state.accent));
    }
    for (const btn of document.querySelectorAll('#densityGroup .seg-btn')) {
      btn.setAttribute('aria-checked', String(btn.dataset.density === state.density));
    }
  }

  for (const btn of document.querySelectorAll('#templateGroup .seg-btn')) {
    btn.onclick = () => {
      state.template = btn.dataset.template;
      persistState();
      syncToolbar();
      renderPreview();
    };
  }
  for (const btn of document.querySelectorAll('#accentGroup .swatch-btn')) {
    btn.onclick = () => {
      state.accent = btn.dataset.accent;
      persistState();
      syncToolbar();
      renderPreview();
    };
  }
  for (const btn of document.querySelectorAll('#densityGroup .seg-btn')) {
    btn.onclick = () => {
      state.density = btn.dataset.density;
      persistState();
      syncToolbar();
      renderPreview();
    };
  }

  // Mobile tabs
  function setMobileView(view) {
    const shell = document.querySelector('.app-shell');
    if (shell) shell.dataset.mobileView = view;
    el('workspace').dataset.mobileView = view;
    el('tabEdit').setAttribute('aria-selected', String(view === 'edit'));
    el('tabPreview').setAttribute('aria-selected', String(view === 'preview'));
    if (view === 'preview') requestAnimationFrame(() => { updateFitMeter(); updateScale(); });
  }
  el('tabEdit').onclick = () => setMobileView('edit');
  el('tabPreview').onclick = () => setMobileView('preview');

  // Sample & Clear
  el('sampleBtn').onclick = () => {
    if (dataMenu) dataMenu.open = false;
    saveUndo();
    dirtyEditing = false;
    const prev = { template: state.template, accent: state.accent, density: state.density };
    state = defaultState(activeLang());
    state.template = prev.template;
    state.accent = prev.accent;
    state.density = prev.density;
    collapsed.clear();
    persistState();
    renderAll();
    showToast(tr('sampleLoaded'), true);
  };
  el('clearBtn').onclick = () => {
    if (dataMenu) dataMenu.open = false;
    saveUndo();
    dirtyEditing = true;
    state.data = blankData();
    collapsed.clear();
    persistState();
    renderAll();
    showToast(tr('clearedMsg'), true);
  };

  // JSON Export / Import
  el('exportBtn').onclick = () => {
    if (dataMenu) dataMenu.open = false;
    const payload = { ...state, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = (state.data.basics.name || 'resume').trim().replace(/[\\/:*?"<>|\s]+/g, '-').slice(0, 40) || 'resume';
    link.setAttribute('href', url);
    link.setAttribute('download', slug + '-resume-craft.json');
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(tr('exportedMsg'));
  };

  el('importBtn').onclick = () => {
    if (dataMenu) dataMenu.open = false;
    el('importFile').click();
  };
  el('importFile').onchange = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw Error('bad');
      const d = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!d.basics && !d.experience && !d.education && !d.skills && !d.projects && typeof d.summary !== 'string') {
        throw Error('missing fields');
      }
      saveUndo();
      dirtyEditing = true;
      state = sanitizeState(parsed, activeLang());
      collapsed.clear();
      persistState();
      renderAll();
      showToast(tr('importedMsg'), true);
    } catch {
      showToast(tr('importError'));
    }
  };

  // PDF Export (pre-print checklist dialog so users actually see A4 / header-footer / background-graphics tips)
  function executePrint() {
    const originalTitle = document.title;
    const person = (state.data.basics.name || 'Resume').trim();
    const docName = activeLang() === 'zh-TW' ? `${person} - 履歷` : `${person} - Resume`;
    document.title = docName;
    const restore = () => {
      document.title = originalTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    setTimeout(restore, 4000);
  }

  function shouldSkipPrintTip() {
    try { return localStorage.getItem(PRINT_TIP_KEY) === '1'; } catch { return false; }
  }

  el('printBtn').onclick = () => {
    if (shouldSkipPrintTip() || !printDialog) {
      showToast(tr('printTip'));
      setTimeout(executePrint, 60);
      return;
    }
    el('printStepModern')?.classList.toggle('is-highlight', state.template === 'modern');
    const skipBox = el('skipPrintTip');
    if (skipBox) skipBox.checked = false;
    printDialog.showModal();
  };

  el('printCancelBtn').onclick = () => printDialog?.close();
  el('printConfirmBtn').onclick = () => {
    const skipBox = el('skipPrintTip');
    if (skipBox?.checked) {
      try { localStorage.setItem(PRINT_TIP_KEY, '1'); } catch {}
    }
    printDialog?.close();
    requestAnimationFrame(() => executePrint());
  };

  // Error banner recovery
  el('errorReload').onclick = () => history.go(0);
  el('errorReset').onclick = () => {
    try { localStorage.removeItem(STATE_KEY); } catch {}
    state = defaultState(activeLang());
    collapsed.clear();
    dirtyEditing = false;
    el('errorBanner').hidden = true;
    renderAll();
    showToast(tr('sampleLoaded'));
  };
  window.addEventListener('error', () => { el('errorBanner').hidden = false; });
  window.addEventListener('unhandledrejection', () => { el('errorBanner').hidden = false; });

  // Safe URL formatter (no literal href assignment anywhere)
  function safeUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return null;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return 'mailto:' + s;
    const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(s) ? s : 'https://' + s;
    try {
      const u = new URL(withScheme);
      if (['https:', 'http:', 'mailto:'].includes(u.protocol)) return u.href;
    } catch {}
    return null;
  }

  function makeLinkOrText(value, cls) {
    const targetUrl = safeUrl(value);
    if (!targetUrl) return make('span', cls, value);
    const a = make('a', (cls ? cls + ' ' : '') + 'cv-link', value);
    a.setAttribute('href', targetUrl);
    if (!targetUrl.startsWith('mailto:')) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
    return a;
  }

  function splitLines(text) {
    return String(text || '')
      .split(/\r?\n/)
      .map(line => line.replace(/^\s*(?:[-*•·▪▸–—]+|\d+[.)])\s*/, '').trim())
      .filter(Boolean);
  }

  function splitComma(text) {
    return String(text || '')
      .split(/[,，、]+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function moveInArray(arr, from, to) {
    if (from === to || from < 0 || to < 0 || from >= arr.length || to >= arr.length) return;
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
  }

  // Render Section Order Manager
  function renderOrderList(focusTarget = null) {
    const list = el('sectionOrderList');
    list.textContent = '';
    state.sectionOrder.forEach((key, idx) => {
      const row = make('li', 'order-row');
      row.setAttribute('draggable', 'true');
      row.dataset.index = String(idx);
      row.dataset.sectionKey = key;

      const grip = make('span', 'drag-grip', '⋮⋮');
      grip.setAttribute('title', tr('dragHandle'));
      grip.setAttribute('aria-hidden', 'true');

      const label = make('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = state.sectionVisible[key] !== false;
      cb.setAttribute('aria-label', tr('toggleSection') + ' ' + tr(SECTION_LABEL_KEY[key]));
      cb.onchange = () => {
        state.sectionVisible[key] = cb.checked;
        persistState();
        renderPreview();
      };
      label.append(cb, make('span', '', tr(SECTION_LABEL_KEY[key])));

      const up = make('button', 'mini-btn', '↑');
      up.type = 'button';
      up.dataset.act = 'up';
      up.disabled = idx === 0;
      up.setAttribute('aria-label', tr('moveUp'));
      up.onclick = () => {
        moveInArray(state.sectionOrder, idx, idx - 1);
        persistState();
        renderOrderList({ key, act: 'up' });
        renderEditor();
        renderPreview();
      };

      const down = make('button', 'mini-btn', '↓');
      down.type = 'button';
      down.dataset.act = 'down';
      down.disabled = idx === state.sectionOrder.length - 1;
      down.setAttribute('aria-label', tr('moveDown'));
      down.onclick = () => {
        moveInArray(state.sectionOrder, idx, idx + 1);
        persistState();
        renderOrderList({ key, act: 'down' });
        renderEditor();
        renderPreview();
      };

      row.addEventListener('dragstart', e => {
        dragContext = { kind: 'section', index: idx };
        row.classList.add('is-dragging');
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', key); } catch {}
      });
      row.addEventListener('dragend', () => {
        dragContext = null;
        row.classList.remove('is-dragging');
        list.querySelectorAll('.is-drop-target').forEach(n => n.classList.remove('is-drop-target'));
      });
      row.addEventListener('dragover', e => {
        if (dragContext?.kind !== 'section') return;
        e.preventDefault();
        row.classList.add('is-drop-target');
      });
      row.addEventListener('dragleave', () => row.classList.remove('is-drop-target'));
      row.addEventListener('drop', e => {
        if (dragContext?.kind !== 'section') return;
        e.preventDefault();
        row.classList.remove('is-drop-target');
        const from = dragContext.index;
        dragContext = null;
        if (from !== idx) {
          moveInArray(state.sectionOrder, from, idx);
          persistState();
          renderOrderList();
          renderEditor();
          renderPreview();
        }
      });

      row.append(grip, label, up, down);
      list.append(row);
    });

    if (focusTarget) {
      const targetRow = list.querySelector(`.order-row[data-section-key="${focusTarget.key}"]`);
      const pref = targetRow?.querySelector(`button[data-act="${focusTarget.act}"]:not(:disabled)`);
      const fallback = targetRow?.querySelector('button.mini-btn:not(:disabled)');
      (pref || fallback)?.focus();
    }
  }

  // Editor field helper
  function fieldControl({ label, value, id, type = 'text', placeholder = '', multiline = false, bullets = false, spanFull = false, onInput }) {
    const wrap = make('div', spanFull ? 'field span-full' : 'field');
    const lbl = make('label', '', label);
    lbl.setAttribute('for', id);
    const input = document.createElement(multiline ? 'textarea' : 'input');
    input.id = id;
    if (!multiline) input.type = type;
    if (bullets) input.className = 'bullets-input';
    input.value = value || '';
    if (placeholder) input.placeholder = placeholder;
    input.oninput = () => {
      dirtyEditing = true;
      onInput(input.value);
      persistState();
      renderPreview();
    };
    wrap.append(lbl, input);
    return wrap;
  }

  function itemSummary(kind, item) {
    if (kind === 'experience') return [item.role, item.company].filter(Boolean).join(' @ ') || tr('untitledItem');
    if (kind === 'projects') return item.name || tr('untitledItem');
    if (kind === 'education') return [item.school, item.degree].filter(Boolean).join(' · ') || tr('untitledItem');
    if (kind === 'skills') return item.category || tr('untitledItem');
    return tr('untitledItem');
  }

  function makeNewItem(kind) {
    if (kind === 'experience') return { id: uid(), company: '', role: '', location: '', date: '', bullets: '' };
    if (kind === 'projects') return { id: uid(), name: '', role: '', date: '', link: '', tech: '', bullets: '' };
    if (kind === 'education') return { id: uid(), school: '', degree: '', date: '', notes: '' };
    return { id: uid(), category: '', items: '' };
  }

  function renderListCard(kind, titleKey, addKey, fieldBuilder) {
    const card = make('section', 'editor-card');
    card.dataset.section = kind;
    const head = make('div', 'editor-card-head');
    head.append(make('h2', '', tr(titleKey)));
    card.append(head);

    const listWrap = make('div', 'item-list');
    const arr = state.data[kind];

    arr.forEach((item, idx) => {
      const box = make('div', 'item-card' + (collapsed.has(item.id) ? ' is-collapsed' : ''));
      box.setAttribute('draggable', 'true');
      box.dataset.itemId = item.id;

      const iHead = make('div', 'item-head');
      const grip = make('span', 'drag-grip', '⋮⋮');
      grip.setAttribute('title', tr('dragHandle'));
      grip.setAttribute('aria-hidden', 'true');

      const titleBtn = make('button', 'item-title-btn', itemSummary(kind, item));
      titleBtn.type = 'button';
      titleBtn.setAttribute('aria-expanded', String(!collapsed.has(item.id)));
      titleBtn.setAttribute('aria-label', collapsed.has(item.id) ? tr('expandCard') : tr('collapseCard'));
      titleBtn.onclick = () => {
        if (collapsed.has(item.id)) collapsed.delete(item.id);
        else collapsed.add(item.id);
        box.classList.toggle('is-collapsed', collapsed.has(item.id));
        titleBtn.setAttribute('aria-expanded', String(!collapsed.has(item.id)));
      };

      const up = make('button', 'mini-btn', '↑');
      up.type = 'button';
      up.dataset.act = 'up';
      up.disabled = idx === 0;
      up.setAttribute('aria-label', tr('moveUp'));
      up.onclick = () => {
        moveInArray(arr, idx, idx - 1);
        persistState();
        renderEditor({ itemId: item.id, act: 'up' });
        renderPreview();
      };

      const down = make('button', 'mini-btn', '↓');
      down.type = 'button';
      down.dataset.act = 'down';
      down.disabled = idx === arr.length - 1;
      down.setAttribute('aria-label', tr('moveDown'));
      down.onclick = () => {
        moveInArray(arr, idx, idx + 1);
        persistState();
        renderEditor({ itemId: item.id, act: 'down' });
        renderPreview();
      };

      const del = make('button', 'mini-btn danger', '×');
      del.type = 'button';
      del.setAttribute('aria-label', tr('removeItem'));
      del.onclick = () => {
        saveUndo();
        dirtyEditing = true;
        arr.splice(idx, 1);
        collapsed.delete(item.id);
        persistState();
        renderEditor();
        renderPreview();
        showToast(tr('removedMsg'), true);
      };

      box.addEventListener('dragstart', e => {
        if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) { e.preventDefault(); return; }
        dragContext = { kind, index: idx };
        box.classList.add('is-dragging');
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', item.id); } catch {}
      });
      box.addEventListener('dragend', () => {
        dragContext = null;
        box.classList.remove('is-dragging');
        listWrap.querySelectorAll('.is-drop-target').forEach(n => n.classList.remove('is-drop-target'));
      });
      box.addEventListener('dragover', e => {
        if (dragContext?.kind !== kind) return;
        e.preventDefault();
        box.classList.add('is-drop-target');
      });
      box.addEventListener('dragleave', () => box.classList.remove('is-drop-target'));
      box.addEventListener('drop', e => {
        if (dragContext?.kind !== kind) return;
        e.preventDefault();
        box.classList.remove('is-drop-target');
        const from = dragContext.index;
        dragContext = null;
        if (from !== idx) {
          moveInArray(arr, from, idx);
          persistState();
          renderEditor();
          renderPreview();
        }
      });

      iHead.append(grip, titleBtn, up, down, del);
      const body = make('div', 'item-body');
      const refreshTitle = () => { titleBtn.textContent = itemSummary(kind, item); };
      body.append(fieldBuilder(item, idx, refreshTitle));
      box.append(iHead, body);
      listWrap.append(box);
    });

    const addBtn = make('button', 'btn-add', tr(addKey));
    addBtn.type = 'button';
    addBtn.onclick = () => {
      dirtyEditing = true;
      const added = makeNewItem(kind);
      arr.push(added);
      persistState();
      renderEditor({ itemId: added.id, focusInput: true });
      renderPreview();
    };

    card.append(listWrap, addBtn);
    return card;
  }

  function renderEditor(focusTarget = null) {
    const root = el('editorSections');
    root.textContent = '';

    // Always put Basics first
    const basicsCard = make('section', 'editor-card');
    basicsCard.dataset.section = 'basics';
    const bHead = make('div', 'editor-card-head');
    bHead.append(make('h2', '', tr('secBasics')));
    const bGrid = make('div', 'field-grid two-col');
    const b = state.data.basics;
    bGrid.append(
      fieldControl({ id: 'f-name', label: tr('fldName'), value: b.name, onInput: v => { b.name = v; } }),
      fieldControl({ id: 'f-location', label: tr('fldLocation'), value: b.location, onInput: v => { b.location = v; } }),
      fieldControl({ id: 'f-title', label: tr('fldTitle'), value: b.title, spanFull: true, onInput: v => { b.title = v; } }),
      fieldControl({ id: 'f-email', label: tr('fldEmail'), type: 'email', value: b.email, onInput: v => { b.email = v; } }),
      fieldControl({ id: 'f-phone', label: tr('fldPhone'), type: 'tel', value: b.phone, onInput: v => { b.phone = v; } }),
      fieldControl({ id: 'f-website', label: tr('fldWebsite'), value: b.website, onInput: v => { b.website = v; } }),
      fieldControl({ id: 'f-profile', label: tr('fldProfile'), value: b.profile, onInput: v => { b.profile = v; } })
    );
    basicsCard.append(bHead, bGrid);
    root.append(basicsCard);

    // Body sections following user's chosen order
    for (const sec of state.sectionOrder) {
      if (state.sectionVisible[sec] === false) continue;

      if (sec === 'summary') {
        const card = make('section', 'editor-card');
        card.dataset.section = 'summary';
        const head = make('div', 'editor-card-head');
        head.append(make('h2', '', tr('secSummary')));
        card.append(head, fieldControl({
          id: 'f-summary',
          label: tr('fldSummary'),
          value: state.data.summary,
          placeholder: tr('phSummary'),
          multiline: true,
          onInput: v => { state.data.summary = v; }
        }));
        root.append(card);
      } else if (sec === 'experience') {
        root.append(renderListCard('experience', 'secExperience', 'addExp', (item, i, refreshTitle) => {
          const g = make('div', 'field-grid two-col');
          g.append(
            fieldControl({ id: `exp-${i}-role`, label: tr('fldRole'), value: item.role, onInput: v => { item.role = v; refreshTitle(); } }),
            fieldControl({ id: `exp-${i}-company`, label: tr('fldCompany'), value: item.company, onInput: v => { item.company = v; refreshTitle(); } }),
            fieldControl({ id: `exp-${i}-date`, label: tr('fldDate'), value: item.date, onInput: v => { item.date = v; } }),
            fieldControl({ id: `exp-${i}-loc`, label: tr('fldLocation'), value: item.location, onInput: v => { item.location = v; } })
          );
          const wrap = make('div', 'field-grid');
          wrap.append(g, fieldControl({
            id: `exp-${i}-bullets`,
            label: tr('fldBullets'),
            value: item.bullets,
            placeholder: tr('phBullets'),
            multiline: true,
            bullets: true,
            onInput: v => { item.bullets = v; }
          }));
          return wrap;
        }));
      } else if (sec === 'projects') {
        root.append(renderListCard('projects', 'secProjects', 'addProj', (item, i, refreshTitle) => {
          const g = make('div', 'field-grid two-col');
          g.append(
            fieldControl({ id: `proj-${i}-name`, label: tr('fldProjectName'), value: item.name, onInput: v => { item.name = v; refreshTitle(); } }),
            fieldControl({ id: `proj-${i}-role`, label: tr('fldProjectRole'), value: item.role, onInput: v => { item.role = v; } }),
            fieldControl({ id: `proj-${i}-date`, label: tr('fldDate'), value: item.date, onInput: v => { item.date = v; } }),
            fieldControl({ id: `proj-${i}-link`, label: tr('fldLink'), value: item.link, onInput: v => { item.link = v; } })
          );
          const wrap = make('div', 'field-grid');
          wrap.append(
            g,
            fieldControl({ id: `proj-${i}-tech`, label: tr('fldTech'), value: item.tech, onInput: v => { item.tech = v; } }),
            fieldControl({ id: `proj-${i}-bullets`, label: tr('fldBullets'), value: item.bullets, placeholder: tr('phBullets'), multiline: true, bullets: true, onInput: v => { item.bullets = v; } })
          );
          return wrap;
        }));
      } else if (sec === 'education') {
        root.append(renderListCard('education', 'secEducation', 'addEdu', (item, i, refreshTitle) => {
          const g = make('div', 'field-grid two-col');
          g.append(
            fieldControl({ id: `edu-${i}-school`, label: tr('fldSchool'), value: item.school, onInput: v => { item.school = v; refreshTitle(); } }),
            fieldControl({ id: `edu-${i}-degree`, label: tr('fldDegree'), value: item.degree, onInput: v => { item.degree = v; refreshTitle(); } }),
            fieldControl({ id: `edu-${i}-date`, label: tr('fldDate'), value: item.date, onInput: v => { item.date = v; } }),
            fieldControl({ id: `edu-${i}-notes`, label: tr('fldEduNotes'), value: item.notes, onInput: v => { item.notes = v; } })
          );
          return g;
        }));
      } else if (sec === 'skills') {
        root.append(renderListCard('skills', 'secSkills', 'addSkill', (item, i, refreshTitle) => {
          const g = make('div', 'field-grid');
          g.append(
            fieldControl({ id: `sk-${i}-cat`, label: tr('fldSkillCat'), value: item.category, onInput: v => { item.category = v; refreshTitle(); } }),
            fieldControl({ id: `sk-${i}-items`, label: tr('fldSkillItems'), value: item.items, placeholder: tr('phSkillItems'), onInput: v => { item.items = v; } })
          );
          return g;
        }));
      }
    }

    if (focusTarget?.itemId) {
      const targetBox = [...root.querySelectorAll('.item-card')].find(n => n.dataset.itemId === focusTarget.itemId);
      if (targetBox) {
        if (focusTarget.focusInput) {
          targetBox.querySelector('input, textarea')?.focus();
        } else if (focusTarget.act) {
          const pref = targetBox.querySelector(`button[data-act="${focusTarget.act}"]:not(:disabled)`);
          const fallback = targetBox.querySelector('button.mini-btn:not(:disabled)');
          (pref || fallback)?.focus();
        }
      }
    }
  }

  // Build CV sections cleanly via createElement/textContent
  function buildHeaderBlock() {
    const b = state.data.basics;
    const head = make('header', 'cv-header');
    const main = make('div', 'cv-header-main');
    if (b.name.trim()) main.append(make('h1', 'cv-name', b.name.trim()));
    if (b.title.trim()) main.append(make('p', 'cv-headline', b.title.trim()));

    const contact = make('div', 'cv-contact');
    for (const val of [b.email, b.phone, b.location, b.website, b.profile]) {
      const cleaned = val.trim();
      if (!cleaned) continue;
      contact.append(makeLinkOrText(cleaned, 'cv-contact-item'));
    }

    if (state.template === 'tech') {
      head.append(main);
      if (contact.childElementCount) head.append(contact);
    } else {
      head.append(main);
      if (contact.childElementCount) main.append(contact);
    }
    return head;
  }

  function buildSectionNode(key) {
    if (state.sectionVisible[key] === false) return null;
    const d = state.data;

    if (key === 'summary') {
      if (!d.summary.trim()) return null;
      const sec = make('section', 'cv-section');
      sec.append(make('h2', 'cv-section-title', tr('secSummary')));
      sec.append(make('p', 'cv-summary', d.summary.trim()));
      return sec;
    }

    if (key === 'experience') {
      const items = d.experience.filter(it => it.company.trim() || it.role.trim() || it.bullets.trim());
      if (!items.length) return null;
      const sec = make('section', 'cv-section');
      sec.append(make('h2', 'cv-section-title', tr('secExperience')));
      for (const it of items) {
        const box = make('div', 'cv-item');
        const top = make('div', 'cv-item-top');
        const left = make('div', '');
        const heading = it.role.trim() || it.company.trim();
        if (heading) left.append(make('div', 'cv-item-title', heading));
        const subParts = [];
        if (it.role.trim() && it.company.trim()) subParts.push(it.company.trim());
        if (it.location.trim()) subParts.push(it.location.trim());
        if (subParts.length) left.append(make('div', 'cv-item-sub', subParts.join(' · ')));
        top.append(left);
        if (it.date.trim()) top.append(make('span', 'cv-item-date', it.date.trim()));
        box.append(top);
        const bullets = splitLines(it.bullets);
        if (bullets.length) {
          const ul = make('ul', 'cv-bullets');
          for (const b of bullets) ul.append(make('li', '', b));
          box.append(ul);
        }
        sec.append(box);
      }
      return sec;
    }

    if (key === 'projects') {
      const items = d.projects.filter(it => it.name.trim() || it.bullets.trim());
      if (!items.length) return null;
      const sec = make('section', 'cv-section');
      sec.append(make('h2', 'cv-section-title', tr('secProjects')));
      for (const it of items) {
        const box = make('div', 'cv-item');
        const top = make('div', 'cv-item-top');
        const left = make('div', '');
        const titleRow = make('div', 'cv-item-title', it.name.trim());
        left.append(titleRow);
        const sub = [it.role.trim(), it.link.trim()].filter(Boolean);
        if (sub.length) {
          const subEl = make('div', 'cv-item-sub');
          if (it.role.trim()) subEl.append(document.createTextNode(it.role.trim()));
          if (it.role.trim() && it.link.trim()) subEl.append(document.createTextNode(' · '));
          if (it.link.trim()) subEl.append(makeLinkOrText(it.link.trim(), ''));
          left.append(subEl);
        }
        top.append(left);
        if (it.date.trim()) top.append(make('span', 'cv-item-date', it.date.trim()));
        box.append(top);
        const tech = splitComma(it.tech);
        if (tech.length) {
          const row = make('div', 'cv-tech-row');
          for (const tag of tech) row.append(make('span', 'cv-chip', tag));
          box.append(row);
        }
        const bullets = splitLines(it.bullets);
        if (bullets.length) {
          const ul = make('ul', 'cv-bullets');
          for (const b of bullets) ul.append(make('li', '', b));
          box.append(ul);
        }
        sec.append(box);
      }
      return sec;
    }

    if (key === 'education') {
      const items = d.education.filter(it => it.school.trim() || it.degree.trim());
      if (!items.length) return null;
      const sec = make('section', 'cv-section');
      sec.append(make('h2', 'cv-section-title', tr('secEducation')));
      for (const it of items) {
        const box = make('div', 'cv-item');
        const top = make('div', 'cv-item-top');
        const left = make('div', '');
        if (it.school.trim()) left.append(make('div', 'cv-item-title', it.school.trim()));
        if (it.degree.trim()) left.append(make('div', 'cv-item-sub', it.degree.trim()));
        top.append(left);
        if (it.date.trim()) top.append(make('span', 'cv-item-date', it.date.trim()));
        box.append(top);
        if (it.notes.trim()) box.append(make('div', 'cv-item-sub', it.notes.trim()));
        sec.append(box);
      }
      return sec;
    }

    if (key === 'skills') {
      const items = d.skills.filter(it => it.category.trim() || it.items.trim());
      if (!items.length) return null;
      const sec = make('section', 'cv-section');
      sec.append(make('h2', 'cv-section-title', tr('secSkills')));
      for (const it of items) {
        const grp = make('div', 'cv-skill-group');
        grp.append(make('div', 'cv-skill-cat', it.category.trim()));
        grp.append(make('div', 'cv-skill-val', it.items.trim()));
        sec.append(grp);
      }
      return sec;
    }
    return null;
  }

  function renderPreview() {
    const sheet = el('resumeSheet');
    const acc = ACCENTS[state.accent] || ACCENTS.pine;
    sheet.className = `a4-sheet tpl-${state.template} density-${state.density}`;
    sheet.style.setProperty('--cv-accent', acc.hex);
    sheet.style.setProperty('--cv-tint', acc.tint);
    sheet.style.setProperty('--cv-rule', acc.rule);
    sheet.textContent = '';

    const hasBasics = Object.values(state.data.basics).some(v => v.trim());
    const sectionNodes = state.sectionOrder.map(k => ({ key: k, node: buildSectionNode(k) })).filter(x => x.node);

    if (!hasBasics && !sectionNodes.length) {
      sheet.append(make('div', 'cv-empty', tr('emptySheet')));
    } else if (state.template === 'modern') {
      const side = make('aside', 'cv-sidebar');
      const main = make('div', 'cv-main');
      side.append(buildHeaderBlock());
      for (const { key, node } of sectionNodes) {
        if (key === 'skills' || key === 'education') side.append(node);
        else main.append(node);
      }
      sheet.append(side, main);
    } else {
      sheet.append(buildHeaderBlock());
      for (const { node } of sectionNodes) sheet.append(node);
    }

    updateFitMeter();
    updateScale();
  }

  function updateFitMeter() {
    const sheet = el('resumeSheet');
    const meter = el('fitMeter');
    const label = el('fitLabel');
    const overflowNote = el('previewOverflowNote');
    const breakLine = el('pageBreakLine');

    // Measure natural unscaled height of content vs A4 page height
    const prevMin = sheet.style.minHeight;
    sheet.style.minHeight = '0px';
    const rawH = sheet.scrollHeight;
    sheet.style.minHeight = prevMin;

    if (rawH <= 0) {
      meter.classList.remove('is-over', 'is-near');
      label.textContent = tr('previewA4Badge');
      overflowNote.hidden = true;
      breakLine.hidden = true;
      return;
    }

    const pct = Math.max(0, Math.round((rawH / A4_PX_H) * 100));
    const isOver = rawH > A4_PX_H + 2;
    const isNear = !isOver && pct >= 90;

    meter.classList.toggle('is-over', isOver);
    meter.classList.toggle('is-near', isNear);
    const tplStr = isOver ? tr('fitOver') : isNear ? tr('fitNear') : tr('fitOk');
    label.textContent = tplStr.replace('{pct}', String(pct));
    overflowNote.hidden = !isOver;
    breakLine.hidden = !isOver;
  }

  function updateScale() {
    const stage = el('previewStage');
    const box = el('a4ScaleBox');
    const sheet = el('resumeSheet');
    if (!stage || !box || !sheet) return;
    const availW = stage.clientWidth;
    if (availW <= 0) return;
    const scale = Math.min(1, availW / A4_PX_W);
    box.style.width = `${A4_PX_W}px`;
    box.style.transform = scale < 0.999 ? `scale(${scale})` : 'none';
    const naturalH = Math.max(A4_PX_H, sheet.scrollHeight);
    box.style.height = `${naturalH}px`;
    stage.style.height = `${Math.ceil(naturalH * scale)}px`;
  }

  function renderAll() {
    syncToolbar();
    renderOrderList();
    renderEditor();
    renderPreview();
  }

  // Responsive scale observer
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => updateScale());
    ro.observe(el('previewStage'));
  }
  window.addEventListener('resize', updateScale);

  // Initial boot
  translate();
  renderAll();
})();
