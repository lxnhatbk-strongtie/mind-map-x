(() => {
  'use strict';

  const LEGACY_STORAGE_KEY = 'xmind_web_mvp_v2';
  const STORAGE_KEY = 'xmind_web_maps_v3';
  const MD_SETTINGS_KEY = 'xmind_web_md_settings_v1';
  const MD_DRAFTS_KEY = 'xmind_web_md_drafts_v1';
  const FS_IDB_NAME = 'xmind_web_fs_v1';

  const PALETTES = {
    xmind: ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#6366f1', '#ec4899'],
    pastel: ['#fb7185', '#fbbf24', '#34d399', '#38bdf8', '#a78bfa', '#f472b6'],
    business: ['#1d4ed8', '#0f766e', '#b45309', '#4338ca', '#be123c', '#334155'],
    vivid: ['#ff4d4f', '#fa8c16', '#52c41a', '#1677ff', '#722ed1', '#eb2f96']
  };

  const THEME_BG = {
    dark: '#0b0f19',
    classic: '#fafafa',
    warm: '#fbf7f0',
    ocean: '#f2f7fd'
  };

  const THEME_ACCENT = {
    dark: '#f97316',
    classic: '#2563eb',
    warm: '#d97706',
    ocean: '#0284c7'
  };

  const REMOVED_FONTS_RE = /(Merriweather|Playfair Display|JetBrains Mono)/i;

  const QUICK_BG_SWATCHES = [
    { label: 'Mặc định', value: '' },
    { label: 'Đỏ dịu', value: '#fef2f2', text: '#991b1b' },
    { label: 'Vàng ấm', value: '#fffbeb', text: '#92400e' },
    { label: 'Xanh lá', value: '#f0fdf4', text: '#166534' },
    { label: 'Xanh dương', value: '#eff6ff', text: '#1e40af' },
    { label: 'Tím dịu', value: '#f5f3ff', text: '#5b21b6' },
    { label: 'Xám than', value: '#18181b', text: '#ffffff' }
  ];

  const ICONS = {
    check: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    link: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    note: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    plus: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    branch: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4v11"/><circle cx="18" cy="7" r="2.8"/><circle cx="6" cy="18" r="2.8"/><path d="M18 9.8a8.2 8.2 0 0 1-8.2 8.2H8.8"/></svg>',
    edit: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    sliders: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    task: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><polyline points="9 12 11 14 15 10"/></svg>',
    copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    cut: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    paste: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
    up: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    down: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
    fold: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    expand: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    reset: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
    trashLg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><line x1="10" y1="11" x2="10" y2="16"/><line x1="14" y1="11" x2="14" y2="16"/></svg>',
    resetLg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    fit: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>'
  };

  const MARKERS = [
    '1️⃣', '2️⃣', '3️⃣', '🔥', '⭐', '🎯',
    '✅', '⏳', '⚠️', '💡', '🚀', '📌'
  ];

  const uid = () => 'n_' + Math.random().toString(36).slice(2, 9);
  const mapUid = () => 'map_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);

  function defaultSettings() {
    return {
      layout: 'balanced',
      nodeShape: 'rounded',
      theme: 'dark',
      globalFont: "'Roboto', sans-serif",
      fontScale: 100,
      connector: 'bezier',
      rainbow: true,
      palette: 'xmind',
      bgPattern: 'solid',
      accentColor: '#f97316',
      canvasBg: '#0b0f19',
      uiRadius: 10,
      glass: true,
      hGap: 64,
      vGap: 18
    };
  }

  function makeNode(text, opts = {}) {
    return {
      id: opts.id || uid(),
      text,
      markers: opts.markers || [],
      note: opts.note || '',
      link: opts.link || '',
      task: opts.task || 'none', // 'none' | 'todo' | 'done'
      style: opts.style || {},
      collapsed: !!opts.collapsed,
      children: opts.children || []
    };
  }

  function createTemplateMap(templateKey = 'launch') {
    const base = {
      id: mapUid(),
      updatedAt: Date.now(),
      settings: defaultSettings()
    };

    if (templateKey === 'blank') {
      return Object.assign(base, {
        title: 'Sơ đồ mới',
        root: makeNode('Chủ đề trung tâm', {
          id: 'root',
          children: [
            makeNode('Ý tưởng chính 1'),
            makeNode('Ý tưởng chính 2'),
            makeNode('Ý tưởng chính 3')
          ]
        })
      });
    }

    if (templateKey === 'study') {
      return Object.assign(base, {
        title: 'Ghi chú Học tập',
        root: makeNode('Môn học / Chủ đề ôn tập', {
          id: 'root',
          markers: ['📚'],
          children: [
            makeNode('Kiến thức cốt lõi', {
              markers: ['💡'],
              children: [
                makeNode('Khái niệm nền tảng', { task: 'done' }),
                makeNode('Công thức & Định lý quan trọng', { task: 'todo' }),
                makeNode('Ví dụ minh họa thực tế', { task: 'todo' })
              ]
            }),
            makeNode('Bài tập thực hành', {
              markers: ['🎯'],
              children: [
                makeNode('Dạng bài cơ bản', { task: 'done' }),
                makeNode('Dạng bài nâng cao', { task: 'todo' }),
                makeNode('Lỗi sai thường gặp cần tránh', { markers: ['⚠️'] })
              ]
            }),
            makeNode('Tài liệu tham khảo', {
              markers: ['📌'],
              children: [
                makeNode('Slide bài giảng & Sách giáo trình'),
                makeNode('Video tóm tắt & Đề thi các năm trước')
              ]
            })
          ]
        })
      });
    }

    if (templateKey === 'swot') {
      return Object.assign(base, {
        title: 'Phân tích SWOT',
        root: makeNode('Phân tích SWOT', {
          id: 'root',
          markers: ['🎯'],
          children: [
            makeNode('Điểm mạnh (Strengths)', {
              markers: ['⭐'],
              children: [
                makeNode('Lợi thế sản phẩm / đội ngũ'),
                makeNode('Tài nguyên & năng lực cốt lõi')
              ]
            }),
            makeNode('Điểm yếu (Weaknesses)', {
              markers: ['⚠️'],
              children: [
                makeNode('Hạn chế về nguồn lực / chi phí'),
                makeNode('Khoảng trống kỹ năng cần bổ sung')
              ]
            }),
            makeNode('Cơ hội (Opportunities)', {
              markers: ['🚀'],
              children: [
                makeNode('Xu hướng thị trường tăng trưởng'),
                makeNode('Nhu cầu chưa được đáp ứng')
              ]
            }),
            makeNode('Thách thức (Threats)', {
              markers: ['🔥'],
              children: [
                makeNode('Đối thủ cạnh tranh mới'),
                makeNode('Thay đổi công nghệ / chính sách')
              ]
            })
          ]
        })
      });
    }

    if (templateKey === 'brainstorm') {
      return Object.assign(base, {
        title: 'Brainstorm Ý tưởng',
        root: makeNode('Vấn đề cần giải quyết', {
          id: 'root',
          markers: ['💡'],
          children: [
            makeNode('Hướng tiếp cận 1', {
              children: [makeNode('Ý tưởng A'), makeNode('Ý tưởng B')]
            }),
            makeNode('Hướng tiếp cận 2', {
              children: [makeNode('Ý tưởng C'), makeNode('Ý tưởng D')]
            }),
            makeNode('Tiêu chí đánh giá', {
              children: [makeNode('Tính khả thi'), makeNode('Tác động & Chi phí')]
            }),
            makeNode('Hành động tiếp theo', {
              children: [makeNode('Chọn top 2 ý tưởng thử nghiệm', { task: 'todo' })]
            })
          ]
        })
      });
    }

    // Default: 'launch'
    return Object.assign(base, {
      title: 'Kế hoạch Ra mắt Sản phẩm',
      root: makeNode('Ra mắt Sản phẩm 2026', {
        id: 'root',
        markers: ['🚀'],
        note: 'Kế hoạch tổng thể từ nghiên cứu đến phát hành chính thức.',
        children: [
          makeNode('1. Nghiên cứu & Định vị', {
            markers: ['🎯'],
            children: [
              makeNode('Phỏng vấn khách hàng mục tiêu', { task: 'done' }),
              makeNode('Phân tích đối thủ cạnh tranh', { task: 'done' }),
              makeNode('Chốt thông điệp cốt lõi (USP)', { markers: ['💡'], task: 'todo' })
            ]
          }),
          makeNode('2. Phát triển Sản phẩm', {
            markers: ['1️⃣'],
            children: [
              makeNode('Hoàn thiện UI/UX & Prototype', { markers: ['⭐'], task: 'done' }),
              makeNode('Kiểm thử Beta với 50 người dùng', { markers: ['⏳'], task: 'todo' }),
              makeNode('Tối ưu hiệu năng & Bảo mật', { task: 'todo' })
            ]
          }),
          makeNode('3. Chiến dịch Marketing', {
            markers: ['🔥'],
            children: [
              makeNode('Landing Page & Video giới thiệu', { task: 'todo' }),
              makeNode('Chuỗi bài đăng Social & KOLs', { task: 'todo' }),
              makeNode('Email đếm ngược ngày ra mắt', { task: 'todo' })
            ]
          }),
          makeNode('4. Vận hành & Hỗ trợ', {
            markers: ['📌'],
            children: [
              makeNode('Tài liệu hướng dẫn (Docs/FAQ)', { task: 'todo' }),
              makeNode('Kênh phản hồi & Ticket 24/7', { task: 'todo' })
            ]
          })
        ]
      })
    });
  }

  function normalizeNode(node) {
    if (!node || typeof node !== 'object') return makeNode('Chủ đề mới');
    node.id = node.id || uid();
    node.text = typeof node.text === 'string' ? node.text : 'Chủ đề mới';
    node.markers = Array.isArray(node.markers) ? node.markers : [];
    node.note = typeof node.note === 'string' ? node.note : '';
    node.link = typeof node.link === 'string' ? node.link : '';
    node.task = ['none', 'todo', 'done'].includes(node.task) ? node.task : 'none';
    node.style = node.style && typeof node.style === 'object' ? node.style : {};
    if (node.style.fontFamily && REMOVED_FONTS_RE.test(node.style.fontFamily)) {
      delete node.style.fontFamily;
    }
    node.collapsed = !!node.collapsed;
    node.children = Array.isArray(node.children) ? node.children.map(normalizeNode) : [];
    return node;
  }

  function normalizeMap(mapObj) {
    const def = createTemplateMap('launch');
    const settings = Object.assign(defaultSettings(), mapObj.settings || {});
    if (!THEME_BG[settings.theme]) {
      settings.theme = 'dark';
      settings.canvasBg = THEME_BG.dark;
    }
    if (settings.globalFont && REMOVED_FONTS_RE.test(settings.globalFont)) {
      settings.globalFont = "'Roboto', sans-serif";
    }
    return {
      id: mapObj.id || mapUid(),
      title: mapObj.title || 'Sơ đồ tư duy',
      updatedAt: mapObj.updatedAt || Date.now(),
      settings,
      root: mapObj.root ? normalizeNode(mapObj.root) : def.root
    };
  }

  // Multi-map store
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.maps) && parsed.maps.length > 0) {
          parsed.maps = parsed.maps.map(normalizeMap);
          // One-time migration to latest defaults (Dark, Roboto, Solid bg, Orange accent)
          if (!parsed.migratedPrefsV2) {
            parsed.maps.forEach(m => {
              if (m.settings.theme === 'classic' && ['#fafafa', '#f8fafc'].includes(m.settings.canvasBg)) {
                m.settings.theme = 'dark';
                m.settings.canvasBg = THEME_BG.dark;
              }
              if (m.settings.globalFont === "'Be Vietnam Pro', sans-serif") {
                m.settings.globalFont = "'Roboto', sans-serif";
              }
              if (m.settings.bgPattern === 'dots') {
                m.settings.bgPattern = 'solid';
              }
              if (['#2563eb', '#38bdf8'].includes(m.settings.accentColor)) {
                m.settings.accentColor = '#f97316';
              }
            });
            parsed.migratedDefaultDark = true;
            parsed.migratedPrefsV2 = true;
          }
          if (!parsed.activeMapId || (!parsed.activeMapId.startsWith('md:') && !parsed.maps.some(m => m.id === parsed.activeMapId))) {
            parsed.activeMapId = parsed.maps[0].id;
          }
          return parsed;
        }
      }
      // Migrate legacy v2 single-map data if present
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (legacy && legacy.root) {
          const migrated = normalizeMap(legacy);
          migrated.settings.theme = 'dark';
          migrated.settings.canvasBg = THEME_BG.dark;
          migrated.settings.globalFont = "'Roboto', sans-serif";
          migrated.settings.bgPattern = 'solid';
          migrated.settings.accentColor = '#f97316';
          return { activeMapId: migrated.id, migratedDefaultDark: true, migratedPrefsV2: true, maps: [migrated] };
        }
      }
    } catch (e) {
      console.warn('Không thể tải dữ liệu lưu trữ:', e);
    }
    const sample = createTemplateMap('launch');
    return { activeMapId: sample.id, migratedDefaultDark: true, migratedPrefsV2: true, maps: [sample] };
  }

  let store = loadStore();
  let state = store.maps.find(m => m.id === store.activeMapId) || store.maps[0];
  let selectedId = state.root.id;
  let editingId = null;
  let history = [];
  let historyIndex = -1;
  let view = { x: 0, y: 0, scale: 1 };
  let layoutMap = new Map(); // id -> { x, y, w, h, side, level, branchColor }
  let clipboardNode = null;
  let dragNodeId = null;
  let dropInfo = null; // { targetId, mode: 'inside' | 'before' | 'after' }
  let searchMatches = [];
  let searchIndex = -1;
  let minimapVisible = false;
  let notePopoverNodeId = null;
  let saveBadgeTimer = null;

  // Project maps/ Folder State (supports: 'server' | 'fsapi' | 'static' | 'none')
  let folderMode = 'none';
  let linkedDirHandle = null;
  let pendingDirHandle = null;
  let folderMaps = [];
  let folderSaveTimer = null;

  function readJsonStorage(key, fallback = {}) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  let mdSettingsCache = readJsonStorage(MD_SETTINGS_KEY, {});
  let mdDraftsCache = readJsonStorage(MD_DRAFTS_KEY, {});

  // Tiny IndexedDB helper for persisting linked local directory handle across reloads
  function openFsDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(FS_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('handles')) {
          req.result.createObjectStore('handles');
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveStoredDirHandle(handle) {
    try {
      const db = await openFsDb();
      const tx = db.transaction('handles', 'readwrite');
      tx.objectStore('handles').put(handle, 'mapsDir');
      await new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    } catch {
      // ignore if unsupported
    }
  }

  async function loadStoredDirHandle() {
    try {
      const db = await openFsDb();
      const tx = db.transaction('handles', 'readonly');
      const req = tx.objectStore('handles').get('mapsDir');
      return await new Promise((res, rej) => { req.onsuccess = () => res(req.result || null); req.onerror = () => rej(req.error); });
    } catch {
      return null;
    }
  }

  function slugifyMdName(title) {
    const base = (title || 'so-do-moi')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'so-do-moi';
    const existing = new Set(folderMaps.map(m => (m.fileName || '').toLowerCase()));
    if (!existing.has(`${base}.md`)) return `${base}.md`;
    let idx = 2;
    while (existing.has(`${base}-${idx}.md`)) idx++;
    return `${base}-${idx}.md`;
  }

  function buildFolderMapObject(fileName, mdText, updatedAt) {
    const cleanName = fileName.replace(/\.md$/i, '');
    const draft = folderMode === 'static' ? mdDraftsCache[fileName] : null;
    const effectiveMd = (draft && draft.updatedAt > (updatedAt || 0)) ? draft.content : mdText;
    const parsedRoot = markdownToTree(effectiveMd) || makeNode(cleanName, { id: 'root' });
    const savedSettings = mdSettingsCache[fileName] || {};
    const merged = normalizeMap({
      id: `md:${fileName}`,
      title: parsedRoot.text || cleanName,
      updatedAt: (draft && draft.updatedAt > (updatedAt || 0)) ? draft.updatedAt : (updatedAt || Date.now()),
      settings: savedSettings,
      root: parsedRoot
    });
    merged.source = 'folder';
    merged.fileName = fileName;
    return merged;
  }

  function updateFolderSyncUI() {
    const statusEl = document.getElementById('folderSyncStatus');
    const linkBtn = document.getElementById('btnLinkFolder');
    if (!statusEl || !linkBtn) return;

    if (folderMode === 'server') {
      statusEl.innerHTML = `<span class="folder-sync-dot connected"></span>Thư mục maps/ (${folderMaps.length} .md)`;
      linkBtn.hidden = true;
    } else if (folderMode === 'fsapi' && linkedDirHandle) {
      statusEl.innerHTML = `<span class="folder-sync-dot connected"></span>${escapeXml(linkedDirHandle.name)}/ (${folderMaps.length} .md)`;
      linkBtn.textContent = 'Đổi thư mục';
      linkBtn.hidden = false;
    } else if (pendingDirHandle) {
      statusEl.innerHTML = `<span class="folder-sync-dot"></span>Thư mục ${escapeXml(pendingDirHandle.name)}/`;
      linkBtn.textContent = 'Mở quyền đọc';
      linkBtn.hidden = false;
    } else if (folderMode === 'static') {
      statusEl.innerHTML = `<span class="folder-sync-dot connected"></span>maps/ (${folderMaps.length} .md)`;
      linkBtn.textContent = window.showDirectoryPicker ? 'Liên kết trực tiếp' : '';
      linkBtn.hidden = !window.showDirectoryPicker;
    } else {
      statusEl.innerHTML = `<span class="folder-sync-dot"></span>Thư mục maps/`;
      if (window.showDirectoryPicker) {
        linkBtn.textContent = 'Liên kết thư mục';
        linkBtn.hidden = false;
      } else {
        linkBtn.textContent = 'Chạy start.bat';
        linkBtn.hidden = false;
      }
    }
  }

  async function writeMdToFolder(fileName, content) {
    if (folderMode === 'server') {
      const res = await fetch(`/api/maps/${encodeURIComponent(fileName)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      });
      if (!res.ok) throw new Error('Lưu file thất bại');
      return true;
    }
    if (folderMode === 'fsapi' && linkedDirHandle) {
      const fh = await linkedDirHandle.getFileHandle(fileName, { create: true });
      const writable = await fh.createWritable();
      await writable.write(content);
      await writable.close();
      return true;
    }
    if (folderMode === 'static') {
      mdDraftsCache[fileName] = { content, updatedAt: Date.now() };
      writeJsonStorage(MD_DRAFTS_KEY, mdDraftsCache);
      return true;
    }
    return false;
  }

  async function deleteMdFromFolder(fileName) {
    if (folderMode === 'server') {
      const res = await fetch(`/api/maps/${encodeURIComponent(fileName)}`, { method: 'DELETE' });
      return res.ok;
    }
    if (folderMode === 'fsapi' && linkedDirHandle) {
      await linkedDirHandle.removeEntry(fileName);
      return true;
    }
    return false;
  }

  function scheduleFolderFileSave(mapObj) {
    if (!mapObj || mapObj.source !== 'folder' || !mapObj.fileName) return;
    mdSettingsCache[mapObj.fileName] = mapObj.settings;
    writeJsonStorage(MD_SETTINGS_KEY, mdSettingsCache);

    clearTimeout(folderSaveTimer);
    const targetFile = mapObj.fileName;
    const mdContent = treeToMarkdown(mapObj.root);
    folderSaveTimer = setTimeout(async () => {
      try {
        await writeMdToFolder(targetFile, mdContent);
      } catch (err) {
        console.warn('Không thể ghi file .md:', err);
        showToast(`Không thể lưu ${targetFile}`);
      }
    }, 450);
  }

  async function loadFromLinkedDirectory(dirHandle) {
    const loaded = [];
    for await (const [name, handle] of dirHandle.entries()) {
      if (handle.kind === 'file' && /\.md$/i.test(name)) {
        const file = await handle.getFile();
        const text = await file.text();
        loaded.push(buildFolderMapObject(name, text, file.lastModified));
      }
    }
    loaded.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    folderMaps = loaded;
    folderMode = 'fsapi';
    linkedDirHandle = dirHandle;
    pendingDirHandle = null;
    updateFolderSyncUI();
    renderMapsList();
  }

  async function loadFolderMaps(showFeedback = false) {
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';

    // 1. Try local Node auto-sync server API (/api/maps)
    if (isHttp) {
      try {
        const res = await fetch('/api/maps', { cache: 'no-store' });
        if (res.ok) {
          const ct = res.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            const data = await res.json();
            if (Array.isArray(data.files)) {
              folderMode = 'server';
              folderMaps = data.files.map(f => buildFolderMapObject(f.fileName, f.content, f.updatedAt));
              updateFolderSyncUI();
              renderMapsList();
              if (showFeedback) showToast(`Đã tải ${folderMaps.length} file .md từ thư mục maps/`);
              return true;
            }
          }
        }
      } catch {
        // Not running server.js — continue to fallback modes
      }
    }

    // 2. If already linked via File System Access API
    if (linkedDirHandle) {
      try {
        await loadFromLinkedDirectory(linkedDirHandle);
        if (showFeedback) showToast(`Đã tải ${folderMaps.length} file .md từ ${linkedDirHandle.name}/`);
        return true;
      } catch {
        linkedDirHandle = null;
      }
    }

    // 3. Check IndexedDB for a previously linked folder handle
    if (window.showDirectoryPicker) {
      const storedHandle = await loadStoredDirHandle();
      if (storedHandle) {
        try {
          const perm = await storedHandle.queryPermission({ mode: 'readwrite' });
          if (perm === 'granted') {
            await loadFromLinkedDirectory(storedHandle);
            if (showFeedback) showToast(`Đã tải ${folderMaps.length} file .md từ ${storedHandle.name}/`);
            return true;
          } else {
            pendingDirHandle = storedHandle;
          }
        } catch {
          pendingDirHandle = null;
        }
      }
    }

    // 4. Static HTTP fallback (VS Code Live Server / GitHub Pages): read maps/index.json
    if (isHttp) {
      try {
        const res = await fetch('maps/index.json', { cache: 'no-store' });
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list)) {
            folderMode = 'static';
            const loaded = [];
            for (const fileName of list) {
              if (typeof fileName !== 'string' || !/\.md$/i.test(fileName)) continue;
              try {
                const fRes = await fetch(`maps/${encodeURIComponent(fileName)}`, { cache: 'no-store' });
                if (fRes.ok) {
                  const text = await fRes.text();
                  loaded.push(buildFolderMapObject(fileName, text, Date.now()));
                }
              } catch {
                // skip missing file
              }
            }
            folderMaps = loaded;
            updateFolderSyncUI();
            renderMapsList();
            if (showFeedback) showToast(`Đã tải ${folderMaps.length} file .md từ maps/`);
            return true;
          }
        }
      } catch {
        // ignore
      }
    }

    updateFolderSyncUI();
    renderMapsList();
    if (showFeedback) {
      showToast(window.showDirectoryPicker
        ? 'Nhấn "Liên kết thư mục" hoặc chạy start.bat để đọc tự động thư mục maps/'
        : 'Chạy file start.bat trong dự án để tự động đọc/lưu thư mục maps/');
    }
    return false;
  }

  async function linkLocalFolder() {
    if (!window.showDirectoryPicker) {
      showToast('Hãy mở ứng dụng bằng file start.bat (hoặc trình duyệt Chrome/Edge) để đồng bộ thư mục maps/');
      return;
    }
    try {
      let handle = pendingDirHandle;
      if (handle) {
        const perm = await handle.requestPermission({ mode: 'readwrite' });
        if (perm !== 'granted') handle = null;
      }
      if (!handle) {
        handle = await window.showDirectoryPicker({ id: 'xmind-maps-folder', mode: 'readwrite' });
      }
      await saveStoredDirHandle(handle);
      await loadFromLinkedDirectory(handle);
      showToast(`Đã liên kết thư mục "${handle.name}" (${folderMaps.length} file .md)`);
    } catch (err) {
      if (err && err.name !== 'AbortError') {
        showToast('Không thể liên kết thư mục');
      }
    }
  }

  // DOM Refs
  const workspace = document.getElementById('workspace');
  const viewport = document.getElementById('viewport');
  const edgesLayer = document.getElementById('edgesLayer');
  const nodesLayer = document.getElementById('nodesLayer');
  const inspector = document.getElementById('inspector');
  const mapsDrawer = document.getElementById('mapsDrawer');
  const mapsList = document.getElementById('mapsList');
  const mapTitleInput = document.getElementById('mapTitleInput');
  const saveBadge = document.getElementById('saveBadge');
  const zoomLabel = document.getElementById('zoomLabel');
  const nodeStatBadge = document.getElementById('nodeStatBadge');
  const toastEl = document.getElementById('toast');
  const contextMenu = document.getElementById('contextMenu');
  const notePopover = document.getElementById('notePopover');
  const notePopoverTextarea = document.getElementById('notePopoverTextarea');
  const searchBar = document.getElementById('searchBar');
  const searchInput = document.getElementById('searchInput');
  const searchCount = document.getElementById('searchCount');
  const minimapWrap = document.getElementById('minimapWrap');
  const minimapCanvas = document.getElementById('minimapCanvas');
  const fileDropdown = document.getElementById('fileDropdown');

  function syncActiveMapToStore() {
    state.updatedAt = Date.now();
    if (state.source === 'folder') {
      const fIdx = folderMaps.findIndex(m => m.id === state.id);
      if (fIdx >= 0) folderMaps[fIdx] = state;
      store.activeMapId = state.id;
      scheduleFolderFileSave(state);
      return;
    }
    const idx = store.maps.findIndex(m => m.id === state.id);
    if (idx >= 0) store.maps[idx] = state;
    else store.maps.unshift(state);
    store.activeMapId = state.id;
  }

  function saveState(silent = false) {
    try {
      syncActiveMapToStore();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      if (!silent) {
        saveBadge.title = 'Đang lưu...';
        saveBadge.classList.add('saving');
        clearTimeout(saveBadgeTimer);
        saveBadgeTimer = setTimeout(() => {
          saveBadge.title = 'Đã tự động lưu trên trình duyệt';
          saveBadge.classList.remove('saving');
        }, 350);
      }
      renderMapsList();
    } catch (e) {
      console.warn('Không thể lưu localStorage:', e);
      showToast('Không thể lưu dữ liệu (bộ nhớ trình duyệt đầy)');
    }
  }

  function pushHistory() {
    const snap = JSON.stringify({ title: state.title, settings: state.settings, root: state.root });
    if (history[historyIndex] === snap) {
      saveState();
      updateToolbarStates();
      return;
    }
    history = history.slice(0, historyIndex + 1);
    history.push(snap);
    if (history.length > 60) history.shift();
    historyIndex = history.length - 1;
    saveState();
    updateToolbarStates();
  }

  function restoreSnapshot(snapStr) {
    const parsed = JSON.parse(snapStr);
    state.title = parsed.title;
    state.settings = parsed.settings;
    state.root = parsed.root;
    if (!findNode(state.root, selectedId)) selectedId = state.root.id;
    saveState();
    applyGlobalSettings();
    render();
    updateToolbarStates();
  }

  function undo() {
    if (historyIndex <= 0) return showToast('Không còn bước để hoàn tác');
    historyIndex--;
    restoreSnapshot(history[historyIndex]);
    showToast('Đã hoàn tác');
  }

  function redo() {
    if (historyIndex >= history.length - 1) return showToast('Không còn bước để làm lại');
    historyIndex++;
    restoreSnapshot(history[historyIndex]);
    showToast('Đã làm lại');
  }

  function updateToolbarStates() {
    document.getElementById('btnUndo').disabled = historyIndex <= 0;
    document.getElementById('btnRedo').disabled = historyIndex >= history.length - 1;
    document.getElementById('btnDeleteNode').disabled = !selectedId || selectedId === state.root.id;
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }

  // Custom Minimal Confirm Dialog (replaces native browser confirm())
  let confirmResolver = null;
  const confirmModal = document.getElementById('confirmModal');
  const confirmIcon = document.getElementById('confirmIcon');
  const confirmTitle = document.getElementById('confirmTitle');
  const confirmMessage = document.getElementById('confirmMessage');
  const btnConfirmCancel = document.getElementById('btnConfirmCancel');
  const btnConfirmOk = document.getElementById('btnConfirmOk');

  function closeConfirmDialog(result) {
    confirmModal.hidden = true;
    const resolve = confirmResolver;
    confirmResolver = null;
    if (resolve) resolve(result);
  }

  function showConfirmDialog({ title, message, confirmText = 'Xác nhận', cancelText = 'Hủy', danger = false, icon = null }) {
    if (confirmResolver) closeConfirmDialog(false);
    confirmTitle.textContent = title || 'Xác nhận';
    confirmMessage.textContent = message || '';
    btnConfirmCancel.textContent = cancelText;
    btnConfirmOk.textContent = confirmText;
    btnConfirmOk.className = danger ? 'btn-danger' : 'btn-primary';
    confirmIcon.className = `confirm-icon${danger ? ' danger' : ''}`;
    confirmIcon.innerHTML = icon || (danger ? ICONS.trashLg : ICONS.resetLg);
    confirmModal.hidden = false;
    requestAnimationFrame(() => btnConfirmOk.focus());
    return new Promise(resolve => {
      confirmResolver = resolve;
    });
  }

  // Tree Helpers
  function findNode(node, id) {
    if (!node) return null;
    if (node.id === id) return node;
    for (const child of node.children || []) {
      const found = findNode(child, id);
      if (found) return found;
    }
    return null;
  }

  function findParent(node, id, parent = null) {
    if (!node) return null;
    if (node.id === id) return parent;
    for (const child of node.children || []) {
      const found = findParent(child, id, node);
      if (found) return found;
    }
    return null;
  }

  function getAncestors(root, targetId, path = []) {
    if (!root) return null;
    if (root.id === targetId) return path;
    for (const child of root.children || []) {
      const res = getAncestors(child, targetId, path.concat(root));
      if (res) return res;
    }
    return null;
  }

  function isDescendant(ancestor, targetId) {
    if (!ancestor) return false;
    if (ancestor.id === targetId) return true;
    return (ancestor.children || []).some(c => isDescendant(c, targetId));
  }

  function countDescendants(node) {
    let count = 0;
    for (const c of node.children || []) {
      count += 1 + countDescendants(c);
    }
    return count;
  }

  function countAllNodes(node) {
    return 1 + countDescendants(node);
  }

  function getSubtreeTaskProgress(node) {
    let total = 0;
    let done = 0;
    function walk(n) {
      for (const c of n.children || []) {
        if (c.task === 'todo' || c.task === 'done') {
          total++;
          if (c.task === 'done') done++;
        }
        walk(c);
      }
    }
    walk(node);
    return { done, total };
  }

  function cloneSubtreeWithNewIds(node) {
    const copy = JSON.parse(JSON.stringify(node));
    function assignIds(n) {
      n.id = uid();
      (n.children || []).forEach(assignIds);
    }
    assignIds(copy);
    return copy;
  }

  function sanitizeUrl(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return 'https://' + trimmed;
    return '';
  }

  // Apply Global UI & Theme Settings
  function applyGlobalSettings() {
    const s = state.settings;
    if (document.activeElement !== mapTitleInput) {
      mapTitleInput.value = state.title || 'Sơ đồ tư duy';
    }
    document.title = `${state.title || 'Sơ đồ tư duy'} — XMind Web`;

    document.body.className = `theme-${s.theme} ${s.glass ? 'ui-glass' : 'ui-solid'} bg-${s.bgPattern}`;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--font-global', s.globalFont);
    rootStyle.setProperty('--font-scale', (s.fontScale / 100).toString());
    rootStyle.setProperty('--accent', s.accentColor);
    rootStyle.setProperty('--accent-soft', hexToRgba(s.accentColor, 0.14));
    rootStyle.setProperty('--accent-border', hexToRgba(s.accentColor, 0.38));
    rootStyle.setProperty('--bg-canvas', s.canvasBg || THEME_BG[s.theme] || '#f8fafc');
    rootStyle.setProperty('--radius', `${s.uiRadius}px`);

    syncStyleInspectorUI();
    updateWorkspaceBackground();
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#2563eb').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const bigint = parseInt(full, 16);
    if (Number.isNaN(bigint)) return `rgba(37, 99, 235, ${alpha})`;
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Measure node dimensions using an offscreen DOM clone
  const measureBox = document.createElement('div');
  measureBox.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;left:-9999px;top:0;width:2000px;';
  document.body.appendChild(measureBox);

  function createNodeContentDOM(node, level, branchColor, forMeasure = false) {
    const el = document.createElement('div');
    const st = node.style || {};
    const shape = st.shape || state.settings.nodeShape || 'rounded';
    el.className = `mm-node ${level === 0 ? 'level-0' : level === 1 ? 'level-1' : 'level-sub'} shape-${shape}`;
    if (node.task === 'done') el.classList.add('task-done');

    if (!forMeasure) {
      if (node.id === selectedId) el.classList.add('selected');
      if (searchMatches.includes(node.id)) {
        el.classList.add('search-match');
        if (searchMatches[searchIndex] === node.id) el.classList.add('search-active');
      }
    }

    if (st.bgColor) el.style.background = st.bgColor;
    if (st.textColor) el.style.color = st.textColor;
    if (st.fontFamily) el.style.fontFamily = st.fontFamily;
    if (st.fontSize) el.style.fontSize = `${st.fontSize}px`;
    if (st.bold) el.style.fontWeight = '700';
    if (st.italic) el.style.fontStyle = 'italic';

    const decos = [];
    if (st.underline) decos.push('underline');
    if (st.strike) decos.push('line-through');
    if (decos.length) el.style.textDecoration = decos.join(' ');
    if (st.align) el.style.textAlign = st.align;

    const borderWidth = st.borderWidth !== undefined ? st.borderWidth : (level === 1 ? 1.5 : level > 1 ? 1 : 0);
    const borderStyle = st.borderStyle || 'solid';
    const borderColor = st.borderColor || (level === 1 ? branchColor : level > 1 ? hexToRgba(branchColor, 0.45) : 'transparent');

    if (shape === 'underline') {
      el.style.borderBottom = `${Math.max(1.5, borderWidth)}px ${borderStyle} ${st.borderColor || branchColor}`;
    } else if (borderWidth > 0) {
      el.style.border = `${borderWidth}px ${borderStyle} ${borderColor}`;
    } else {
      el.style.border = 'none';
    }

    // Task Checkbox
    if (node.task === 'todo' || node.task === 'done') {
      const cb = document.createElement('span');
      cb.className = `node-checkbox${node.task === 'done' ? ' checked' : ''}`;
      cb.innerHTML = node.task === 'done' ? ICONS.check : '';
      cb.title = node.task === 'done' ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành';
      if (!forMeasure) {
        cb.addEventListener('mousedown', e => e.stopPropagation());
        cb.addEventListener('click', e => {
          e.stopPropagation();
          node.task = node.task === 'done' ? 'todo' : 'done';
          pushHistory();
          render();
        });
      }
      el.appendChild(cb);
    }

    // Markers
    if (node.markers && node.markers.length) {
      const mWrap = document.createElement('span');
      mWrap.className = 'node-markers';
      mWrap.textContent = node.markers.join('');
      el.appendChild(mWrap);
    }

    // Text
    const txt = document.createElement('div');
    txt.className = 'node-text';
    txt.textContent = node.text || 'Chủ đề mới';
    el.appendChild(txt);

    // Child Task Progress Pill
    const prog = getSubtreeTaskProgress(node);
    if (prog.total > 0) {
      const pill = document.createElement('span');
      pill.className = `node-progress${prog.done === prog.total ? ' complete' : ''}`;
      pill.textContent = `${prog.done}/${prog.total}`;
      pill.title = `Tiến độ công việc con: ${prog.done}/${prog.total}`;
      el.appendChild(pill);
    }

    // Link Badge
    const safeLink = sanitizeUrl(node.link);
    if (safeLink) {
      const linkEl = document.createElement('a');
      linkEl.className = 'node-link-badge';
      linkEl.href = safeLink;
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
      linkEl.title = safeLink;
      linkEl.innerHTML = ICONS.link;
      if (!forMeasure) {
        linkEl.addEventListener('mousedown', e => e.stopPropagation());
        linkEl.addEventListener('click', e => e.stopPropagation());
      }
      el.appendChild(linkEl);
    }

    // Note Badge
    if (node.note && node.note.trim()) {
      const noteBadge = document.createElement('span');
      noteBadge.className = 'node-note-badge';
      noteBadge.title = node.note;
      noteBadge.innerHTML = ICONS.note;
      if (!forMeasure) {
        noteBadge.addEventListener('mousedown', e => e.stopPropagation());
        noteBadge.addEventListener('click', e => {
          e.stopPropagation();
          selectNode(node.id);
          openNotePopover(node.id, noteBadge.getBoundingClientRect());
        });
      }
      el.appendChild(noteBadge);
    }

    return { el, txt };
  }

  function measureAllNodes(node, level, branchColor, sizeMap) {
    const { el } = createNodeContentDOM(node, level, branchColor, true);
    el.style.position = 'relative';
    measureBox.innerHTML = '';
    measureBox.appendChild(el);
    const rect = el.getBoundingClientRect();
    sizeMap.set(node.id, { w: Math.ceil(rect.width) + 2, h: Math.ceil(rect.height) });

    if (!node.collapsed && node.children) {
      const palette = PALETTES[state.settings.palette] || PALETTES.xmind;
      node.children.forEach((child, idx) => {
        const nextColor = level === 0
          ? (state.settings.rainbow ? palette[idx % palette.length] : state.settings.accentColor)
          : branchColor;
        measureAllNodes(child, level + 1, nextColor, sizeMap);
      });
    }
  }

  // Auto-Layout Engine (Balanced, Logic Right, Org Chart)
  function computeLayout() {
    layoutMap.clear();
    const s = state.settings;
    const hGap = s.hGap;
    const vGap = s.vGap;
    const palette = PALETTES[s.palette] || PALETTES.xmind;
    const sizeMap = new Map();

    measureAllNodes(state.root, 0, s.accentColor, sizeMap);
    const rootSize = sizeMap.get(state.root.id);

    if (s.layout === 'org') {
      function subtreeWidth(node) {
        const sz = sizeMap.get(node.id);
        if (node.collapsed || !node.children || node.children.length === 0) return sz.w;
        const childrenW = node.children.reduce((acc, c) => acc + subtreeWidth(c), 0) + (node.children.length - 1) * vGap;
        return Math.max(sz.w, childrenW);
      }

      function placeOrg(node, centerX, topY, level, branchColor) {
        const sz = sizeMap.get(node.id);
        layoutMap.set(node.id, { x: centerX - sz.w / 2, y: topY, w: sz.w, h: sz.h, side: 'down', level, branchColor });
        if (node.collapsed || !node.children || !node.children.length) return;

        const widths = node.children.map(c => subtreeWidth(c));
        const totalW = widths.reduce((a, b) => a + b, 0) + (node.children.length - 1) * vGap;
        let curX = centerX - totalW / 2;
        const nextY = topY + sz.h + hGap;

        node.children.forEach((child, idx) => {
          const cColor = level === 0 ? (s.rainbow ? palette[idx % palette.length] : s.accentColor) : branchColor;
          placeOrg(child, curX + widths[idx] / 2, nextY, level + 1, cColor);
          curX += widths[idx] + vGap;
        });
      }

      placeOrg(state.root, 0, 0, 0, s.accentColor);
      return;
    }

    function subtreeHeight(node) {
      const sz = sizeMap.get(node.id);
      if (node.collapsed || !node.children || node.children.length === 0) return sz.h;
      const sum = node.children.reduce((acc, c) => acc + subtreeHeight(c), 0) + (node.children.length - 1) * vGap;
      return Math.max(sz.h, sum);
    }

    function placeHorizontal(node, x, centerY, side, level, branchColor) {
      const sz = sizeMap.get(node.id);
      const nodeX = side === 'right' ? x : x - sz.w;
      layoutMap.set(node.id, { x: nodeX, y: centerY - sz.h / 2, w: sz.w, h: sz.h, side, level, branchColor });

      if (node.collapsed || !node.children || !node.children.length) return;
      const heights = node.children.map(c => subtreeHeight(c));
      const totalH = heights.reduce((a, b) => a + b, 0) + (node.children.length - 1) * vGap;
      let curY = centerY - totalH / 2;
      const nextX = side === 'right' ? nodeX + sz.w + hGap : nodeX - hGap;

      node.children.forEach((child, idx) => {
        placeHorizontal(child, nextX, curY + heights[idx] / 2, side, level + 1, branchColor);
        curY += heights[idx] + vGap;
      });
    }

    layoutMap.set(state.root.id, {
      x: -rootSize.w / 2,
      y: -rootSize.h / 2,
      w: rootSize.w,
      h: rootSize.h,
      side: 'center',
      level: 0,
      branchColor: s.accentColor
    });

    if (state.root.collapsed || !state.root.children || !state.root.children.length) return;

    const rightChildren = [];
    const leftChildren = [];

    state.root.children.forEach((child, idx) => {
      const cColor = s.rainbow ? palette[idx % palette.length] : s.accentColor;
      if (s.layout === 'logic' || idx % 2 === 0) {
        rightChildren.push({ node: child, color: cColor });
      } else {
        leftChildren.push({ node: child, color: cColor });
      }
    });

    const layoutSide = (list, side) => {
      if (!list.length) return;
      const heights = list.map(item => subtreeHeight(item.node));
      const totalH = heights.reduce((a, b) => a + b, 0) + (list.length - 1) * (vGap * 1.4);
      let curY = -totalH / 2;
      const startX = side === 'right' ? rootSize.w / 2 + hGap : -rootSize.w / 2 - hGap;

      list.forEach((item, idx) => {
        placeHorizontal(item.node, startX, curY + heights[idx] / 2, side, 1, item.color);
        curY += heights[idx] + vGap * 1.4;
      });
    };

    layoutSide(rightChildren, 'right');
    layoutSide(leftChildren, 'left');
  }

  // Edge Paths
  function buildEdgePath(parentBox, childBox, connType) {
    let x1, y1, x2, y2;

    if (childBox.side === 'down') {
      x1 = parentBox.x + parentBox.w / 2;
      y1 = parentBox.y + parentBox.h;
      x2 = childBox.x + childBox.w / 2;
      y2 = childBox.y;
      if (connType === 'straight') return `M ${x1} ${y1} L ${x2} ${y2}`;
      const midY = (y1 + y2) / 2;
      if (connType === 'orthogonal') return `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;
      return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    }

    if (childBox.side === 'right') {
      x1 = parentBox.x + parentBox.w;
      y1 = parentBox.y + parentBox.h / 2;
      x2 = childBox.x;
      y2 = childBox.y + childBox.h / 2;
    } else {
      x1 = parentBox.x;
      y1 = parentBox.y + parentBox.h / 2;
      x2 = childBox.x + childBox.w;
      y2 = childBox.y + childBox.h / 2;
    }

    if (connType === 'straight') return `M ${x1} ${y1} L ${x2} ${y2}`;
    const midX = (x1 + x2) / 2;
    if (connType === 'orthogonal') return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  }

  function clearDropIndicators() {
    document.querySelectorAll('.drop-target, .drop-before, .drop-after').forEach(n => {
      n.classList.remove('drop-target', 'drop-before', 'drop-after');
    });
  }

  function render() {
    computeLayout();
    edgesLayer.innerHTML = '';
    nodesLayer.innerHTML = '';

    const connType = state.settings.connector;

    function drawTree(node) {
      const box = layoutMap.get(node.id);
      if (!box) return;

      if (!node.collapsed && node.children) {
        node.children.forEach(child => {
          const cBox = layoutMap.get(child.id);
          if (!cBox) return;
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', buildEdgePath(box, cBox, connType));
          path.setAttribute('fill', 'none');
          path.setAttribute('stroke', cBox.branchColor);
          path.setAttribute('stroke-opacity', '0.82');
          path.setAttribute('stroke-width', cBox.level === 1 ? '2.2' : '1.5');
          path.setAttribute('stroke-linecap', 'round');
          edgesLayer.appendChild(path);
          drawTree(child);
        });
      }

      const { el } = createNodeContentDOM(node, box.level, box.branchColor, false);
      el.dataset.id = node.id;
      el.style.left = `${box.x}px`;
      el.style.top = `${box.y}px`;
      el.style.width = `${box.w}px`;
      el.draggable = node.id !== state.root.id;

      const hasCollapse = node.children && node.children.length > 0 && node.id !== state.root.id;

      // Collapse/Expand button
      if (hasCollapse) {
        const btn = document.createElement('button');
        btn.className = 'collapse-btn';
        btn.textContent = node.collapsed ? countDescendants(node) : '−';
        btn.title = node.collapsed ? 'Mở rộng nhánh (/)' : 'Thu gọn nhánh (/)';

        if (box.side === 'down') {
          btn.style.left = `${box.w / 2 - 10}px`;
          btn.style.bottom = '-11px';
        } else if (box.side === 'right') {
          btn.style.right = '-11px';
          btn.style.top = `${box.h / 2 - 10}px`;
        } else {
          btn.style.left = '-11px';
          btn.style.top = `${box.h / 2 - 10}px`;
        }

        btn.addEventListener('mousedown', e => e.stopPropagation());
        btn.addEventListener('click', e => {
          e.stopPropagation();
          node.collapsed = !node.collapsed;
          pushHistory();
          render();
        });
        el.appendChild(btn);
      }

      // Quick Add Child "+" button
      const quickAdd = document.createElement('button');
      quickAdd.className = 'quick-add-btn';
      quickAdd.textContent = '+';
      quickAdd.title = 'Thêm nhánh con (Tab)';
      if (box.side === 'down') {
        quickAdd.style.left = `${box.w / 2 - 11}px`;
        quickAdd.style.bottom = hasCollapse ? '-35px' : '-13px';
      } else if (box.side === 'left') {
        quickAdd.style.left = hasCollapse ? '-35px' : '-13px';
        quickAdd.style.top = `${box.h / 2 - 11}px`;
      } else {
        quickAdd.style.right = hasCollapse ? '-35px' : '-13px';
        quickAdd.style.top = `${box.h / 2 - 11}px`;
      }
      quickAdd.addEventListener('mousedown', e => e.stopPropagation());
      quickAdd.addEventListener('click', e => {
        e.stopPropagation();
        addChild(node.id);
      });
      el.appendChild(quickAdd);

      // Click, Double-Click, Right-Click
      el.addEventListener('mousedown', e => {
        if (editingId === node.id) return;
        e.stopPropagation();
        closeContextMenu();
        closeFileDropdown();
        selectNode(node.id);
      });

      el.addEventListener('dblclick', e => {
        e.stopPropagation();
        startEditing(node.id);
      });

      el.addEventListener('contextmenu', e => {
        e.preventDefault();
        e.stopPropagation();
        selectNode(node.id);
        openNodeContextMenu(node.id, e.clientX, e.clientY);
      });

      // 3-Zone Drag & Drop (Before / Inside / After)
      el.addEventListener('dragstart', e => {
        if (editingId) { e.preventDefault(); return; }
        dragNodeId = node.id;
        el.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', node.id);
      });

      el.addEventListener('dragend', () => {
        el.classList.remove('dragging');
        clearDropIndicators();
        dragNodeId = null;
        dropInfo = null;
      });

      el.addEventListener('dragover', e => {
        if (!dragNodeId || dragNodeId === node.id) return;
        const dragged = findNode(state.root, dragNodeId);
        if (!dragged || isDescendant(dragged, node.id)) return;
        e.preventDefault();

        let mode = 'inside';
        if (node.id !== state.root.id) {
          const rect = el.getBoundingClientRect();
          const ratio = state.settings.layout === 'org'
            ? (e.clientX - rect.left) / Math.max(1, rect.width)
            : (e.clientY - rect.top) / Math.max(1, rect.height);
          if (ratio < 0.26) mode = 'before';
          else if (ratio > 0.74) mode = 'after';
        }

        if (!dropInfo || dropInfo.targetId !== node.id || dropInfo.mode !== mode) {
          clearDropIndicators();
          dropInfo = { targetId: node.id, mode };
          el.classList.add(mode === 'inside' ? 'drop-target' : mode === 'before' ? 'drop-before' : 'drop-after');
        }
      });

      el.addEventListener('dragleave', e => {
        if (!el.contains(e.relatedTarget) && dropInfo && dropInfo.targetId === node.id) {
          clearDropIndicators();
          dropInfo = null;
        }
      });

      el.addEventListener('drop', e => {
        e.preventDefault();
        const mode = (dropInfo && dropInfo.targetId === node.id) ? dropInfo.mode : 'inside';
        clearDropIndicators();
        if (!dragNodeId || dragNodeId === node.id) return;
        moveNodeRelative(dragNodeId, node.id, mode);
        dragNodeId = null;
        dropInfo = null;
      });

      nodesLayer.appendChild(el);
    }

    drawTree(state.root);
    nodeStatBadge.textContent = `${countAllNodes(state.root)} chủ đề`;
    updateViewportTransform();
    syncTopicInspectorUI();
    updateToolbarStates();
  }

  function updateWorkspaceBackground() {
    const s = state.settings;
    if (s.bgPattern === 'solid') {
      workspace.style.backgroundSize = '';
      workspace.style.backgroundPosition = '';
      return;
    }
    const baseSize = s.bgPattern === 'grid' ? 28 : 24;
    const scaled = Math.max(10, baseSize * view.scale);
    workspace.style.backgroundSize = `${scaled}px ${scaled}px`;
    workspace.style.backgroundPosition = `${view.x}px ${view.y}px`;
  }

  function updateViewportTransform() {
    viewport.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
    zoomLabel.textContent = `${Math.round(view.scale * 100)}%`;
    updateWorkspaceBackground();
    renderMinimap();
  }

  function getVisibleCanvasRect() {
    const leftMargin = !mapsDrawer.classList.contains('collapsed') ? 294 : 20;
    const rightMargin = !inspector.classList.contains('collapsed') ? 302 : 20;
    const topMargin = 64;
    const bottomMargin = 58;
    const w = Math.max(240, window.innerWidth - leftMargin - rightMargin);
    const h = Math.max(200, window.innerHeight - topMargin - bottomMargin);
    return {
      left: leftMargin,
      top: topMargin,
      width: w,
      height: h,
      centerX: leftMargin + w / 2,
      centerY: topMargin + h / 2
    };
  }

  function zoomAt(factor, clientX, clientY) {
    const nextScale = Math.min(2.5, Math.max(0.25, view.scale * factor));
    const ratio = nextScale / view.scale;
    view.x = clientX - (clientX - view.x) * ratio;
    view.y = clientY - (clientY - view.y) * ratio;
    view.scale = nextScale;
    updateViewportTransform();
  }

  function fitToScreen() {
    if (!layoutMap.size) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    layoutMap.forEach(b => {
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.w);
      maxY = Math.max(maxY, b.y + b.h);
    });

    const rect = getVisibleCanvasRect();
    const contentW = Math.max(120, maxX - minX + 90);
    const contentH = Math.max(120, maxY - minY + 90);

    view.scale = Math.min(1.15, Math.max(0.3, Math.min(rect.width / contentW, rect.height / contentH)));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    view.x = rect.centerX - centerX * view.scale;
    view.y = rect.centerY - centerY * view.scale;
    updateViewportTransform();
  }

  function centerOnNode(id, ensureVisibleOnly = false) {
    const box = layoutMap.get(id);
    if (!box) return;
    const rect = getVisibleCanvasRect();
    const screenX = view.x + (box.x + box.w / 2) * view.scale;
    const screenY = view.y + (box.y + box.h / 2) * view.scale;

    if (ensureVisibleOnly) {
      const pad = 48;
      const inView =
        screenX >= rect.left + pad &&
        screenX <= rect.left + rect.width - pad &&
        screenY >= rect.top + pad &&
        screenY <= rect.top + rect.height - pad;
      if (inView) return;
    }

    view.x = rect.centerX - (box.x + box.w / 2) * view.scale;
    view.y = rect.centerY - (box.y + box.h / 2) * view.scale;
    updateViewportTransform();
  }

  // Minimap
  let minimapBounds = null;

  function renderMinimap() {
    if (!minimapVisible || !layoutMap.size) return;
    const dpr = window.devicePixelRatio || 1;
    const cssW = 176;
    const cssH = 114;
    if (minimapCanvas.width !== cssW * dpr || minimapCanvas.height !== cssH * dpr) {
      minimapCanvas.width = cssW * dpr;
      minimapCanvas.height = cssH * dpr;
      minimapCanvas.style.width = `${cssW}px`;
      minimapCanvas.style.height = `${cssH}px`;
    }
    const ctx = minimapCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const isDark = state.settings.theme === 'dark';
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(241, 245, 249, 0.85)';
    ctx.fillRect(0, 0, cssW, cssH);

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    layoutMap.forEach(b => {
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.w);
      maxY = Math.max(maxY, b.y + b.h);
    });

    const pad = 40;
    minX -= pad; minY -= pad; maxX += pad; maxY += pad;
    const treeW = Math.max(200, maxX - minX);
    const treeH = Math.max(140, maxY - minY);
    const scale = Math.min((cssW - 14) / treeW, (cssH - 14) / treeH);
    const offX = (cssW - treeW * scale) / 2 - minX * scale;
    const offY = (cssH - treeH * scale) / 2 - minY * scale;

    minimapBounds = { scale, offX, offY };

    // Edges
    ctx.lineWidth = 1;
    function drawMiniEdges(node) {
      const p = layoutMap.get(node.id);
      if (!p || node.collapsed) return;
      (node.children || []).forEach(c => {
        const cb = layoutMap.get(c.id);
        if (!cb) return;
        ctx.strokeStyle = cb.branchColor;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.moveTo((p.x + p.w / 2) * scale + offX, (p.y + p.h / 2) * scale + offY);
        ctx.lineTo((cb.x + cb.w / 2) * scale + offX, (cb.y + cb.h / 2) * scale + offY);
        ctx.stroke();
        drawMiniEdges(c);
      });
    }
    drawMiniEdges(state.root);
    ctx.globalAlpha = 1;

    // Nodes
    layoutMap.forEach((b, id) => {
      const rx = b.x * scale + offX;
      const ry = b.y * scale + offY;
      const rw = Math.max(4, b.w * scale);
      const rh = Math.max(3, b.h * scale);
      ctx.fillStyle = id === selectedId
        ? state.settings.accentColor
        : b.level === 0
          ? (isDark ? '#38bdf8' : '#1e293b')
          : b.branchColor;
      ctx.fillRect(rx, ry, rw, rh);
    });

    // Current viewport rect
    const vx = (-view.x / view.scale) * scale + offX;
    const vy = (-view.y / view.scale) * scale + offY;
    const vw = (window.innerWidth / view.scale) * scale;
    const vh = (window.innerHeight / view.scale) * scale;

    ctx.strokeStyle = state.settings.accentColor;
    ctx.fillStyle = hexToRgba(state.settings.accentColor, 0.12);
    ctx.lineWidth = 1.4;
    ctx.fillRect(vx, vy, vw, vh);
    ctx.strokeRect(vx, vy, vw, vh);
  }

  // Node Actions
  function selectNode(id) {
    if (editingId && editingId !== id) finishEditing();
    selectedId = id;
    document.querySelectorAll('.mm-node.selected').forEach(el => el.classList.remove('selected'));
    const el = nodesLayer.querySelector(`.mm-node[data-id="${id}"]`);
    if (el) el.classList.add('selected');
    syncTopicInspectorUI();
    updateToolbarStates();
    renderMinimap();
  }

  function startEditing(id, replaceWithChar = null) {
    selectNode(id);
    const el = nodesLayer.querySelector(`.mm-node[data-id="${id}"]`);
    if (!el) return;
    const txt = el.querySelector('.node-text');
    editingId = id;
    el.draggable = false;
    el.style.width = '';
    txt.contentEditable = 'true';
    txt.focus();

    if (replaceWithChar !== null) {
      txt.textContent = replaceWithChar;
      const range = document.createRange();
      range.selectNodeContents(txt);
      range.collapse(false);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } else {
      const range = document.createRange();
      range.selectNodeContents(txt);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }

    let triggerAddChildAfter = false;

    const cleanup = () => {
      txt.removeEventListener('blur', onBlur);
      txt.removeEventListener('keydown', onKey);
    };

    const onBlur = () => {
      cleanup();
      const finishedId = editingId;
      finishEditing();
      if (triggerAddChildAfter && finishedId) {
        addChild(finishedId);
      }
    };

    const onKey = e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        txt.blur();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        triggerAddChildAfter = true;
        txt.blur();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        const node = findNode(state.root, id);
        if (node) txt.textContent = node.text;
        txt.blur();
      }
    };

    txt.addEventListener('blur', onBlur);
    txt.addEventListener('keydown', onKey);
  }

  function finishEditing() {
    if (!editingId) return;
    const id = editingId;
    editingId = null;
    const el = nodesLayer.querySelector(`.mm-node[data-id="${id}"]`);
    const node = findNode(state.root, id);
    if (el && node) {
      const txt = el.querySelector('.node-text');
      txt.contentEditable = 'false';
      const newVal = txt.textContent.trim() || 'Chủ đề mới';
      if (newVal !== node.text) {
        node.text = newVal;
        pushHistory();
      }
    }
    render();
  }

  function addChild(parentId) {
    const parent = findNode(state.root, parentId || selectedId);
    if (!parent) return;
    parent.collapsed = false;
    const newNode = makeNode('Nhánh con mới');
    parent.children.push(newNode);
    selectedId = newNode.id;
    pushHistory();
    render();
    centerOnNode(newNode.id, true);
    startEditing(newNode.id);
  }

  function addSibling(nodeId) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return addChild(id);
    const parent = findParent(state.root, id);
    if (!parent) return;
    const idx = parent.children.findIndex(c => c.id === id);
    const newNode = makeNode('Chủ đề mới');
    parent.children.splice(idx + 1, 0, newNode);
    selectedId = newNode.id;
    pushHistory();
    render();
    centerOnNode(newNode.id, true);
    startEditing(newNode.id);
  }

  function deleteNode(nodeId) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return showToast('Không thể xóa Chủ đề trung tâm');
    const parent = findParent(state.root, id);
    if (!parent) return;
    const idx = parent.children.findIndex(c => c.id === id);
    parent.children.splice(idx, 1);
    selectedId = parent.children[idx]?.id || parent.children[idx - 1]?.id || parent.id;
    closeNotePopover();
    pushHistory();
    render();
  }

  function moveNodeRelative(nodeId, targetId, mode = 'inside') {
    const node = findNode(state.root, nodeId);
    const oldParent = findParent(state.root, nodeId);
    const target = findNode(state.root, targetId);
    if (!node || !oldParent || !target || nodeId === targetId || isDescendant(node, targetId)) return;

    if (mode === 'inside' || targetId === state.root.id) {
      oldParent.children = oldParent.children.filter(c => c.id !== nodeId);
      target.collapsed = false;
      target.children.push(node);
      selectedId = node.id;
      pushHistory();
      render();
      showToast('Đã chuyển nhánh vào mục mới');
      return;
    }

    const targetParent = findParent(state.root, targetId);
    if (!targetParent) return;
    oldParent.children = oldParent.children.filter(c => c.id !== nodeId);
    const targetIdx = targetParent.children.findIndex(c => c.id === targetId);
    const insertIdx = mode === 'before' ? targetIdx : targetIdx + 1;
    targetParent.children.splice(Math.max(0, insertIdx), 0, node);
    selectedId = node.id;
    pushHistory();
    render();
    showToast('Đã sắp xếp lại vị trí nhánh');
  }

  function reorderSibling(nodeId, delta) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return;
    const parent = findParent(state.root, id);
    if (!parent || parent.children.length < 2) return;
    const idx = parent.children.findIndex(c => c.id === id);
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= parent.children.length) return;
    const [item] = parent.children.splice(idx, 1);
    parent.children.splice(nextIdx, 0, item);
    pushHistory();
    render();
  }

  function copyNode(nodeId) {
    const node = findNode(state.root, nodeId || selectedId);
    if (!node) return;
    clipboardNode = JSON.parse(JSON.stringify(node));
    showToast(`Đã sao chép "${node.text}"`);
  }

  function cutNode(nodeId) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return showToast('Không thể cắt Chủ đề trung tâm');
    copyNode(id);
    deleteNode(id);
    showToast('Đã cắt nhánh');
  }

  function pasteNode(targetId) {
    if (!clipboardNode) return showToast('Chưa có nhánh nào trong bộ nhớ tạm');
    const parent = findNode(state.root, targetId || selectedId);
    if (!parent) return;
    const cloned = cloneSubtreeWithNewIds(clipboardNode);
    parent.collapsed = false;
    parent.children.push(cloned);
    selectedId = cloned.id;
    pushHistory();
    render();
    centerOnNode(cloned.id, true);
    showToast('Đã dán nhánh');
  }

  function duplicateNode(nodeId) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return showToast('Không thể nhân bản Chủ đề trung tâm');
    const node = findNode(state.root, id);
    const parent = findParent(state.root, id);
    if (!node || !parent) return;
    const cloned = cloneSubtreeWithNewIds(node);
    const idx = parent.children.findIndex(c => c.id === id);
    parent.children.splice(idx + 1, 0, cloned);
    selectedId = cloned.id;
    pushHistory();
    render();
    showToast('Đã nhân bản nhánh');
  }

  function toggleCollapseNode(nodeId) {
    const id = nodeId || selectedId;
    if (id === state.root.id) return;
    const node = findNode(state.root, id);
    if (!node || !node.children || !node.children.length) return;
    node.collapsed = !node.collapsed;
    pushHistory();
    render();
  }

  function hasCollapsedInSubtree(node) {
    if (!node) return false;
    if (node.id !== state.root.id && node.children && node.children.length > 0 && node.collapsed) {
      return true;
    }
    return (node.children || []).some(c => hasCollapsedInSubtree(c));
  }

  function hasNestedBranches(node) {
    return (node?.children || []).some(c => c.children && c.children.length > 0);
  }

  function toggleSubtreeCollapse(nodeId) {
    const node = findNode(state.root, nodeId || selectedId);
    if (!node || !node.children || !node.children.length) return;
    const shouldExpand = hasCollapsedInSubtree(node);
    const targetCollapsed = !shouldExpand;

    function walk(n, isTargetRoot) {
      if (n.children && n.children.length > 0) {
        if (!(isTargetRoot && n.id === state.root.id)) {
          n.collapsed = targetCollapsed;
        }
        n.children.forEach(c => walk(c, false));
      }
    }

    walk(node, true);
    if (targetCollapsed && isDescendant(node, selectedId)) {
      selectedId = node.id;
    }
    pushHistory();
    render();
    showToast(shouldExpand ? 'Đã mở rộng tất cả nhánh con' : 'Đã thu gọn tất cả nhánh con');
  }

  function setAllCollapsed(collapsed) {
    function walk(node, depth) {
      if (depth >= 1 && node.children && node.children.length) {
        node.collapsed = collapsed;
      }
      (node.children || []).forEach(c => walk(c, depth + 1));
    }
    walk(state.root, 0);
    if (collapsed && !layoutMap.has(selectedId)) selectedId = state.root.id;
    pushHistory();
    render();
    fitToScreen();
    showToast(collapsed ? 'Đã thu gọn tất cả nhánh' : 'Đã mở rộng tất cả nhánh');
  }

  // Context Menus
  function closeContextMenu() {
    contextMenu.hidden = true;
  }

  function setInspectorOpen(open, tabName = null) {
    inspector.classList.toggle('collapsed', !open);
    document.getElementById('btnToggleInspector').classList.toggle('active', open);
    minimapWrap.classList.toggle('shifted-right', open);
    if (tabName) {
      document.querySelectorAll('.inspector-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
      document.getElementById('tabTopic').hidden = tabName !== 'topic';
      document.getElementById('tabStyle').hidden = tabName === 'topic';
    }
  }

  function showContextMenuItems(items, clientX, clientY) {
    contextMenu.innerHTML = '';
    items.forEach(item => {
      if (item.sep) {
        const sep = document.createElement('div');
        sep.className = 'ctx-sep';
        contextMenu.appendChild(sep);
        return;
      }
      const btn = document.createElement('button');
      btn.className = `ctx-item${item.danger ? ' danger' : ''}`;
      btn.disabled = !!item.disabled;

      const left = document.createElement('span');
      left.className = 'ctx-left';
      if (item.icon) {
        const ic = document.createElement('span');
        ic.innerHTML = item.icon;
        left.appendChild(ic.firstElementChild);
      }
      const labelSpan = document.createElement('span');
      labelSpan.textContent = item.label;
      left.appendChild(labelSpan);
      btn.appendChild(left);

      if (item.shortcut) {
        const sc = document.createElement('span');
        sc.className = 'ctx-shortcut';
        sc.textContent = item.shortcut;
        btn.appendChild(sc);
      }
      btn.addEventListener('click', e => {
        e.stopPropagation();
        closeContextMenu();
        item.action();
      });
      contextMenu.appendChild(btn);
    });

    contextMenu.hidden = false;
    const rect = contextMenu.getBoundingClientRect();
    const x = Math.min(clientX, window.innerWidth - rect.width - 10);
    const y = Math.min(clientY, window.innerHeight - rect.height - 10);
    contextMenu.style.left = `${Math.max(8, x)}px`;
    contextMenu.style.top = `${Math.max(8, y)}px`;
  }

  function openNodeContextMenu(nodeId, clientX, clientY) {
    const node = findNode(state.root, nodeId);
    if (!node) return;
    const isRoot = nodeId === state.root.id;
    const parent = findParent(state.root, nodeId);
    const siblingIdx = parent ? parent.children.findIndex(c => c.id === nodeId) : -1;
    const hasChildren = node.children && node.children.length > 0;
    const nested = hasNestedBranches(node);
    const anyCollapsed = hasCollapsedInSubtree(node);
    const canToggleAll = isRoot ? nested : hasChildren;

    const collapseItems = (!isRoot && nested)
      ? [
          { icon: node.collapsed ? ICONS.expand : ICONS.fold, label: node.collapsed ? 'Mở rộng nhánh này' : 'Thu gọn nhánh này', shortcut: '/', action: () => toggleCollapseNode(nodeId) },
          { icon: anyCollapsed ? ICONS.expand : ICONS.fold, label: anyCollapsed ? 'Mở rộng tất cả nhánh con' : 'Thu gọn tất cả nhánh con', action: () => toggleSubtreeCollapse(nodeId) }
        ]
      : [
          { icon: anyCollapsed ? ICONS.expand : ICONS.fold, label: anyCollapsed ? 'Mở rộng tất cả nhánh con' : 'Thu gọn tất cả nhánh con', shortcut: isRoot ? '' : '/', disabled: !canToggleAll, action: () => toggleSubtreeCollapse(nodeId) }
        ];

    showContextMenuItems([
      { icon: ICONS.branch, label: 'Thêm nhánh con', shortcut: 'Tab', action: () => addChild(nodeId) },
      { icon: ICONS.plus, label: 'Thêm nhánh cùng cấp', shortcut: 'Enter', disabled: isRoot, action: () => addSibling(nodeId) },
      { icon: ICONS.edit, label: 'Sửa nội dung', shortcut: 'F2', action: () => startEditing(nodeId) },
      { icon: ICONS.sliders, label: 'Định dạng chủ đề...', shortcut: 'Ctrl+.', action: () => setInspectorOpen(true, 'topic') },
      { sep: true },
      {
        icon: ICONS.task,
        label: node.task === 'none' ? 'Bật ô công việc' : node.task === 'todo' ? 'Đánh dấu hoàn thành' : 'Bỏ ô công việc',
        action: () => {
          node.task = node.task === 'none' ? 'todo' : node.task === 'todo' ? 'done' : 'none';
          pushHistory();
          render();
        }
      },
      {
        icon: ICONS.note,
        label: 'Ghi chú',
        action: () => {
          const el = nodesLayer.querySelector(`.mm-node[data-id="${nodeId}"]`);
          openNotePopover(nodeId, el ? el.getBoundingClientRect() : { left: clientX, bottom: clientY, right: clientX });
        }
      },
      { sep: true },
      { icon: ICONS.copy, label: 'Sao chép nhánh', shortcut: 'Ctrl+C', action: () => copyNode(nodeId) },
      { icon: ICONS.cut, label: 'Cắt nhánh', shortcut: 'Ctrl+X', disabled: isRoot, action: () => cutNode(nodeId) },
      { icon: ICONS.paste, label: 'Dán vào đây', shortcut: 'Ctrl+V', disabled: !clipboardNode, action: () => pasteNode(nodeId) },
      { icon: ICONS.copy, label: 'Nhân bản nhánh', shortcut: 'Ctrl+D', disabled: isRoot, action: () => duplicateNode(nodeId) },
      { sep: true },
      { icon: ICONS.up, label: 'Đưa lên trên', shortcut: 'Alt+↑', disabled: isRoot || siblingIdx <= 0, action: () => reorderSibling(nodeId, -1) },
      { icon: ICONS.down, label: 'Đưa xuống dưới', shortcut: 'Alt+↓', disabled: isRoot || !parent || siblingIdx >= parent.children.length - 1, action: () => reorderSibling(nodeId, 1) },
      ...collapseItems,
      {
        icon: ICONS.reset,
        label: 'Đặt lại kiểu mặc định',
        action: () => {
          node.style = {};
          pushHistory();
          render();
          showToast('Đã đặt lại kiểu mặc định');
        }
      },
      { sep: true },
      { icon: ICONS.trash, label: 'Xóa nhánh', shortcut: 'Del', danger: true, disabled: isRoot, action: () => deleteNode(nodeId) }
    ], clientX, clientY);
  }

  function openCanvasContextMenu(clientX, clientY) {
    showContextMenuItems([
      { icon: ICONS.branch, label: 'Thêm nhánh vào trung tâm', action: () => addChild(state.root.id) },
      { icon: ICONS.paste, label: 'Dán vào trung tâm', disabled: !clipboardNode, action: () => pasteNode(state.root.id) },
      { sep: true },
      { icon: ICONS.expand, label: 'Mở rộng tất cả nhánh', action: () => setAllCollapsed(false) },
      { icon: ICONS.fold, label: 'Thu gọn tất cả nhánh', action: () => setAllCollapsed(true) },
      { icon: ICONS.fit, label: 'Vừa màn hình', shortcut: 'Ctrl+0', action: fitToScreen },
      { sep: true },
      { icon: ICONS.sliders, label: 'Tùy chỉnh giao diện bản đồ...', action: () => setInspectorOpen(true, 'style') }
    ], clientX, clientY);
  }

  // Note Popover
  function openNotePopover(nodeId, anchorRect) {
    const node = findNode(state.root, nodeId);
    if (!node) return;
    notePopoverNodeId = nodeId;
    const titleEl = document.getElementById('notePopoverTitle');
    if (titleEl) titleEl.textContent = `Ghi chú — ${node.text || 'Chủ đề'}`;
    notePopoverTextarea.value = node.note || '';
    notePopover.hidden = false;

    const popRect = notePopover.getBoundingClientRect();
    const x = Math.min(Math.max(12, anchorRect.left), window.innerWidth - popRect.width - 12);
    const y = Math.min(Math.max(72, anchorRect.bottom + 8), window.innerHeight - popRect.height - 70);
    notePopover.style.left = `${x}px`;
    notePopover.style.top = `${y}px`;
    requestAnimationFrame(() => notePopoverTextarea.focus());
  }

  function closeNotePopover() {
    if (!notePopover.hidden && notePopoverNodeId) {
      pushHistory();
    }
    notePopover.hidden = true;
    notePopoverNodeId = null;
  }

  // Search
  function normalizeForSearch(str) {
    return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function openSearchBar() {
    searchBar.hidden = false;
    searchInput.focus();
    searchInput.select();
    runSearch(searchInput.value);
  }

  function closeSearchBar() {
    searchBar.hidden = true;
    searchMatches = [];
    searchIndex = -1;
    searchCount.textContent = '0/0';
    render();
  }

  function runSearch(query) {
    const q = normalizeForSearch(query.trim());
    searchMatches = [];
    searchIndex = -1;
    if (!q) {
      searchCount.textContent = '0/0';
      render();
      return;
    }

    function walk(node) {
      const hay = normalizeForSearch(`${node.text} ${node.note || ''}`);
      if (hay.includes(q)) searchMatches.push(node.id);
      (node.children || []).forEach(walk);
    }
    walk(state.root);

    if (searchMatches.length > 0) {
      searchIndex = 0;
      jumpToSearchMatch(0);
    } else {
      searchCount.textContent = '0/0';
      render();
    }
  }

  function jumpToSearchMatch(idx) {
    if (!searchMatches.length) return;
    searchIndex = ((idx % searchMatches.length) + searchMatches.length) % searchMatches.length;
    const matchId = searchMatches[searchIndex];

    // Auto-expand collapsed ancestors
    const ancestors = getAncestors(state.root, matchId) || [];
    let changed = false;
    ancestors.forEach(a => {
      if (a.collapsed) {
        a.collapsed = false;
        changed = true;
      }
    });
    if (changed) saveState(true);

    selectedId = matchId;
    searchCount.textContent = `${searchIndex + 1}/${searchMatches.length}`;
    render();
    centerOnNode(matchId, false);
  }

  // Multi-map Manager Drawer
  function formatMapTime(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }) + ' ' +
        d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  function findAnyMapById(mapId) {
    return folderMaps.find(m => m.id === mapId) || store.maps.find(m => m.id === mapId) || null;
  }

  function switchToMap(mapId) {
    const target = findAnyMapById(mapId);
    if (!target) return;
    if (editingId) finishEditing();
    closeNotePopover();
    closeSearchBar();
    state = target;
    store.activeMapId = state.id;
    selectedId = state.root.id;
    history = [];
    historyIndex = -1;
    applyGlobalSettings();
    pushHistory();
    render();
    fitToScreen();
    renderMapsList();
  }

  async function createAndOpenMap(templateKey) {
    const newMap = createTemplateMap(templateKey);
    if (folderMode === 'server' || folderMode === 'fsapi') {
      const fileName = slugifyMdName(newMap.title);
      try {
        await writeMdToFolder(fileName, treeToMarkdown(newMap.root));
        newMap.id = `md:${fileName}`;
        newMap.source = 'folder';
        newMap.fileName = fileName;
        folderMaps.unshift(newMap);
        updateFolderSyncUI();
        switchToMap(newMap.id);
        showToast(`Đã tạo file maps/${fileName}`);
        return;
      } catch (err) {
        console.warn('Không thể tạo file .md:', err);
      }
    }
    store.maps.unshift(newMap);
    switchToMap(newMap.id);
    showToast(`Đã tạo "${newMap.title}"`);
  }

  async function duplicateMapById(mapId) {
    const orig = findAnyMapById(mapId);
    if (!orig) return;
    const copy = normalizeMap(JSON.parse(JSON.stringify(orig)));
    copy.title = `${orig.title} (Bản sao)`;
    copy.updatedAt = Date.now();

    if (orig.source === 'folder' && (folderMode === 'server' || folderMode === 'fsapi')) {
      const fileName = slugifyMdName(copy.title);
      try {
        await writeMdToFolder(fileName, treeToMarkdown(copy.root));
        copy.id = `md:${fileName}`;
        copy.source = 'folder';
        copy.fileName = fileName;
        folderMaps.unshift(copy);
        updateFolderSyncUI();
        switchToMap(copy.id);
        showToast(`Đã nhân bản thành ${fileName}`);
        return;
      } catch (err) {
        console.warn('Không thể nhân bản file .md:', err);
      }
    }

    copy.id = mapUid();
    delete copy.source;
    delete copy.fileName;
    store.maps.unshift(copy);
    switchToMap(copy.id);
    showToast('Đã nhân bản sơ đồ');
  }

  async function deleteMapById(mapId) {
    const target = findAnyMapById(mapId);
    if (!target) return;

    if (target.source === 'folder') {
      if (folderMode === 'static') {
        showToast('Chế độ xem tĩnh không xóa được file gốc — hãy chạy start.bat hoặc liên kết thư mục');
        return;
      }
      const ok = await showConfirmDialog({
        title: `Xóa file "${target.fileName}"?`,
        message: 'File Markdown này sẽ bị xóa khỏi thư mục maps/ trên máy tính và không thể hoàn tác.',
        confirmText: 'Xóa file',
        danger: true,
        icon: ICONS.trashLg
      });
      if (!ok) return;
      try {
        await deleteMdFromFolder(target.fileName);
        folderMaps = folderMaps.filter(m => m.id !== mapId);
        updateFolderSyncUI();
        if (state.id === mapId) {
          const next = folderMaps[0] || store.maps[0];
          if (next) switchToMap(next.id);
        } else {
          renderMapsList();
        }
        showToast(`Đã xóa ${target.fileName}`);
      } catch {
        showToast(`Không thể xóa ${target.fileName}`);
      }
      return;
    }

    if (store.maps.length <= 1 && folderMaps.length === 0) {
      const ok = await showConfirmDialog({
        title: 'Tạo lại sơ đồ trống?',
        message: 'Đây là sơ đồ cuối cùng. Xóa sơ đồ hiện tại và tạo một sơ đồ trống mới?',
        confirmText: 'Xóa & tạo mới',
        danger: true,
        icon: ICONS.trashLg
      });
      if (!ok) return;
      const fresh = createTemplateMap('blank');
      store.maps = [fresh];
      switchToMap(fresh.id);
      showToast('Đã tạo sơ đồ trống mới');
      return;
    }
    const ok = await showConfirmDialog({
      title: `Xóa "${target.title}"?`,
      message: 'Sơ đồ này sẽ bị xóa vĩnh viễn khỏi trình duyệt và không thể hoàn tác.',
      confirmText: 'Xóa sơ đồ',
      danger: true,
      icon: ICONS.trashLg
    });
    if (!ok) return;
    store.maps = store.maps.filter(m => m.id !== mapId);
    if (state.id === mapId) {
      const next = folderMaps[0] || store.maps[0];
      if (next) switchToMap(next.id);
    } else {
      saveState(true);
    }
    showToast('Đã xóa sơ đồ');
  }

  function createMapCardDOM(m) {
    const card = document.createElement('div');
    card.className = `map-card${m.id === state.id ? ' active' : ''}`;

    const top = document.createElement('div');
    top.className = 'map-card-top';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'map-card-title-wrap';

    const title = document.createElement('div');
    title.className = 'map-card-title';
    title.textContent = m.title || m.fileName || 'Không tên';
    title.title = m.fileName ? `maps/${m.fileName}` : (m.title || '');
    titleWrap.appendChild(title);

    if (m.source === 'folder') {
      const badge = document.createElement('span');
      badge.className = 'md-badge';
      badge.textContent = '.md';
      titleWrap.appendChild(badge);
    }
    top.appendChild(titleWrap);

    const actions = document.createElement('div');
    actions.className = 'map-card-actions';

    const btnDup = document.createElement('button');
    btnDup.className = 'mini-icon-btn';
    btnDup.title = 'Nhân bản sơ đồ';
    btnDup.innerHTML = ICONS.copy;
    btnDup.addEventListener('click', e => {
      e.stopPropagation();
      duplicateMapById(m.id);
    });

    const btnDel = document.createElement('button');
    btnDel.className = 'mini-icon-btn danger';
    btnDel.title = m.source === 'folder' ? 'Xóa file .md' : 'Xóa sơ đồ';
    btnDel.innerHTML = ICONS.trash;
    btnDel.addEventListener('click', e => {
      e.stopPropagation();
      deleteMapById(m.id);
    });

    actions.appendChild(btnDup);
    actions.appendChild(btnDel);
    top.appendChild(actions);

    const meta = document.createElement('div');
    meta.className = 'map-card-meta';
    const subLabel = m.source === 'folder' ? m.fileName : `${countAllNodes(m.root)} chủ đề`;
    meta.innerHTML = `<span>${escapeXml(subLabel)}</span><span>${formatMapTime(m.updatedAt)}</span>`;

    card.appendChild(top);
    card.appendChild(meta);
    card.addEventListener('click', () => {
      if (m.id !== state.id) switchToMap(m.id);
    });
    return card;
  }

  function renderMapsList() {
    mapsList.innerHTML = '';

    if (folderMaps.length > 0) {
      const lbl = document.createElement('div');
      lbl.className = 'maps-group-label';
      lbl.textContent = `Thư mục maps/ (${folderMaps.length})`;
      mapsList.appendChild(lbl);

      const sortedFolder = [...folderMaps].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      sortedFolder.forEach(m => mapsList.appendChild(createMapCardDOM(m)));
    }

    if (store.maps.length > 0) {
      if (folderMaps.length > 0) {
        const lbl = document.createElement('div');
        lbl.className = 'maps-group-label';
        lbl.textContent = `Lưu trên trình duyệt (${store.maps.length})`;
        mapsList.appendChild(lbl);
      }
      const sortedLocal = [...store.maps].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      sortedLocal.forEach(m => mapsList.appendChild(createMapCardDOM(m)));
    }
  }

  // Pan, Zoom & Touch
  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let pinchState = null;

  workspace.addEventListener('mousedown', e => {
    const isMiddle = e.button === 1;
    const isBlankLeft = e.button === 0 && (e.target === workspace || e.target === viewport || e.target === edgesLayer);
    if (!isMiddle && !isBlankLeft) return;
    if (isMiddle) e.preventDefault();
    if (editingId) finishEditing();
    closeContextMenu();
    closeFileDropdown();
    isPanning = true;
    panStart = { x: e.clientX - view.x, y: e.clientY - view.y };
    workspace.classList.add('panning');
  });

  workspace.addEventListener('contextmenu', e => {
    if (e.target !== workspace && e.target !== viewport && e.target !== edgesLayer) return;
    e.preventDefault();
    closeFileDropdown();
    openCanvasContextMenu(e.clientX, e.clientY);
  });

  window.addEventListener('mousemove', e => {
    if (!isPanning) return;
    view.x = e.clientX - panStart.x;
    view.y = e.clientY - panStart.y;
    updateViewportTransform();
  });

  window.addEventListener('mouseup', () => {
    isPanning = false;
    workspace.classList.remove('panning');
  });

  workspace.addEventListener('wheel', e => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.09 : 0.92;
    zoomAt(zoomFactor, e.clientX, e.clientY);
  }, { passive: false });

  // Basic Touch Pan & Pinch-to-Zoom
  workspace.addEventListener('touchstart', e => {
    if (e.touches.length === 1 && (e.target === workspace || e.target === viewport || e.target === edgesLayer)) {
      isPanning = true;
      panStart = { x: e.touches[0].clientX - view.x, y: e.touches[0].clientY - view.y };
    } else if (e.touches.length === 2) {
      isPanning = false;
      const [t1, t2] = e.touches;
      pinchState = {
        dist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
        cx: (t1.clientX + t2.clientX) / 2,
        cy: (t1.clientY + t2.clientY) / 2
      };
    }
  }, { passive: true });

  workspace.addEventListener('touchmove', e => {
    if (e.touches.length === 1 && isPanning) {
      view.x = e.touches[0].clientX - panStart.x;
      view.y = e.touches[0].clientY - panStart.y;
      updateViewportTransform();
    } else if (e.touches.length === 2 && pinchState) {
      e.preventDefault();
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const cx = (t1.clientX + t2.clientX) / 2;
      const cy = (t1.clientY + t2.clientY) / 2;
      if (pinchState.dist > 0) {
        zoomAt(dist / pinchState.dist, cx, cy);
      }
      pinchState = { dist, cx, cy };
    }
  }, { passive: false });

  workspace.addEventListener('touchend', () => {
    isPanning = false;
    pinchState = null;
  });

  // Minimap Click & Drag Pan
  let isDraggingMinimap = false;
  function panFromMinimapEvent(e) {
    if (!minimapBounds) return;
    const rect = minimapCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const worldX = (mx - minimapBounds.offX) / minimapBounds.scale;
    const worldY = (my - minimapBounds.offY) / minimapBounds.scale;
    const vis = getVisibleCanvasRect();
    view.x = vis.centerX - worldX * view.scale;
    view.y = vis.centerY - worldY * view.scale;
    updateViewportTransform();
  }

  minimapCanvas.addEventListener('mousedown', e => {
    e.stopPropagation();
    isDraggingMinimap = true;
    panFromMinimapEvent(e);
  });
  window.addEventListener('mousemove', e => {
    if (isDraggingMinimap) panFromMinimapEvent(e);
  });
  window.addEventListener('mouseup', () => {
    isDraggingMinimap = false;
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName;
    const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      return openSearchBar();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveState();
      showToast('Đã lưu sơ đồ trên trình duyệt');
      return;
    }

    if (e.key === 'Escape') {
      if (!confirmModal.hidden) {
        closeConfirmDialog(false);
        return;
      }
      if (!document.getElementById('markdownModal').hidden) {
        document.getElementById('markdownModal').hidden = true;
        return;
      }
      if (!document.getElementById('helpModal').hidden) {
        document.getElementById('helpModal').hidden = true;
        return;
      }
      if (!notePopover.hidden) {
        closeNotePopover();
        return;
      }
      if (!contextMenu.hidden) {
        closeContextMenu();
        return;
      }
      if (!fileDropdown.hidden) {
        closeFileDropdown();
        return;
      }
      if (!searchBar.hidden) {
        closeSearchBar();
        return;
      }
    }

    const modalOpen =
      !confirmModal.hidden ||
      !document.getElementById('markdownModal').hidden ||
      !document.getElementById('helpModal').hidden;
    if (editingId || inInput || modalOpen) return;

    const mod = e.ctrlKey || e.metaKey;
    const lower = e.key.toLowerCase();

    if (mod && lower === 'z') {
      e.preventDefault();
      return e.shiftKey ? redo() : undo();
    }
    if (mod && lower === 'y') {
      e.preventDefault();
      return redo();
    }
    if (mod && lower === 'c') {
      e.preventDefault();
      return copyNode(selectedId);
    }
    if (mod && lower === 'x') {
      e.preventDefault();
      return cutNode(selectedId);
    }
    if (mod && lower === 'v') {
      e.preventDefault();
      return pasteNode(selectedId);
    }
    if (mod && lower === 'd') {
      e.preventDefault();
      return duplicateNode(selectedId);
    }
    if (mod && e.key === '.') {
      e.preventDefault();
      return setInspectorOpen(inspector.classList.contains('collapsed'));
    }
    if (mod && e.key === '0') {
      e.preventDefault();
      return fitToScreen();
    }
    if ((mod && (e.key === '=' || e.key === '+')) || (!mod && e.key === '+')) {
      e.preventDefault();
      const vis = getVisibleCanvasRect();
      return zoomAt(1.14, vis.centerX, vis.centerY);
    }
    if ((mod && e.key === '-') || (!mod && e.key === '-')) {
      e.preventDefault();
      const vis = getVisibleCanvasRect();
      return zoomAt(0.88, vis.centerX, vis.centerY);
    }

    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      return reorderSibling(selectedId, e.key === 'ArrowUp' ? -1 : 1);
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      addChild(selectedId);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      addSibling(selectedId);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      deleteNode(selectedId);
    } else if (e.key === 'F2' || e.key === ' ') {
      e.preventDefault();
      startEditing(selectedId);
    } else if (e.key === '/') {
      e.preventDefault();
      toggleCollapseNode(selectedId);
    } else if (e.key === '?') {
      e.preventDefault();
      const modal = document.getElementById('helpModal');
      modal.hidden = !modal.hidden;
    } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      navigateByArrow(e.key);
    }
  });

  function navigateByArrow(key) {
    const cur = layoutMap.get(selectedId);
    if (!cur) return;
    const cx = cur.x + cur.w / 2;
    const cy = cur.y + cur.h / 2;
    let bestId = null;
    let bestScore = Infinity;

    layoutMap.forEach((box, id) => {
      if (id === selectedId) return;
      const dx = (box.x + box.w / 2) - cx;
      const dy = (box.y + box.h / 2) - cy;
      if (key === 'ArrowRight' && dx <= 15) return;
      if (key === 'ArrowLeft' && dx >= -15) return;
      if (key === 'ArrowDown' && dy <= 10) return;
      if (key === 'ArrowUp' && dy >= -10) return;

      const primary = (key === 'ArrowLeft' || key === 'ArrowRight') ? Math.abs(dx) : Math.abs(dy);
      const secondary = (key === 'ArrowLeft' || key === 'ArrowRight') ? Math.abs(dy) : Math.abs(dx);
      const score = primary + secondary * 2.2;
      if (score < bestScore) {
        bestScore = score;
        bestId = id;
      }
    });

    if (bestId) {
      selectNode(bestId);
      centerOnNode(bestId, true);
    }
  }

  // Inspector UI Sync & Bindings
  function initStaticInspectorControls() {
    const swatchRow = document.getElementById('quickBgSwatches');
    QUICK_BG_SWATCHES.forEach(sw => {
      const btn = document.createElement('button');
      btn.className = 'quick-swatch';
      btn.title = sw.label;
      if (sw.value) {
        btn.style.background = sw.value;
      } else {
        btn.textContent = '↺';
      }
      btn.addEventListener('click', () => {
        if (!sw.value) {
          const node = findNode(state.root, selectedId);
          if (!node) return;
          if (node.style) {
            delete node.style.bgColor;
            delete node.style.textColor;
          }
          pushHistory();
          render();
        } else {
          updateSelectedNodeStyle({ bgColor: sw.value, textColor: sw.text }, true);
        }
      });
      swatchRow.appendChild(btn);
    });

    const markerGrid = document.getElementById('markerGrid');
    MARKERS.forEach(m => {
      const btn = document.createElement('button');
      btn.className = 'marker-btn';
      btn.textContent = m;
      btn.dataset.marker = m;
      btn.addEventListener('click', () => {
        const node = findNode(state.root, selectedId);
        if (!node) return;
        node.markers = node.markers || [];
        if (node.markers.includes(m)) {
          node.markers = node.markers.filter(x => x !== m);
        } else {
          node.markers.push(m);
        }
        pushHistory();
        render();
      });
      markerGrid.appendChild(btn);
    });

    const palettePicker = document.getElementById('palettePicker');
    Object.entries(PALETTES).forEach(([key, colors]) => {
      const btn = document.createElement('button');
      btn.className = 'palette-btn';
      btn.dataset.palette = key;
      btn.title = key;
      colors.slice(0, 5).forEach(c => {
        const dot = document.createElement('span');
        dot.className = 'palette-dot';
        dot.style.background = c;
        btn.appendChild(dot);
      });
      btn.addEventListener('click', () => {
        state.settings.palette = key;
        pushHistory();
        applyGlobalSettings();
        render();
      });
      palettePicker.appendChild(btn);
    });
  }

  function syncTopicInspectorUI() {
    const node = findNode(state.root, selectedId);
    const emptyHint = document.getElementById('emptySelectionHint');
    const controls = document.getElementById('topicControls');
    if (!node) {
      emptyHint.hidden = false;
      controls.hidden = true;
      return;
    }
    emptyHint.hidden = true;
    controls.hidden = false;

    const st = node.style || {};
    const shape = st.shape || state.settings.nodeShape || 'rounded';
    const ctxEl = document.getElementById('selectionContext');
    if (ctxEl) {
      ctxEl.innerHTML = '';
      ctxEl.append('Chỉ áp dụng cho ô: ');
      const strong = document.createElement('strong');
      strong.textContent = node.text || 'Chủ đề';
      ctxEl.appendChild(strong);
    }
    document.querySelectorAll('#shapePicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.shape === shape));

    const bstyle = st.borderStyle || 'solid';
    document.querySelectorAll('#borderStylePicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.bstyle === bstyle));

    document.getElementById('nodeBgColor').value = st.bgColor || '#ffffff';
    document.getElementById('nodeTextColor').value = st.textColor || '#0f172a';
    document.getElementById('nodeBorderColor').value = st.borderColor || '#2563eb';

    const bw = st.borderWidth !== undefined ? st.borderWidth : 2;
    document.getElementById('nodeBorderWidth').value = bw;
    document.getElementById('nodeBorderWidthVal').textContent = `${bw}px`;

    document.getElementById('nodeFontFamily').value = st.fontFamily || '';
    document.getElementById('nodeFontSize').value = st.fontSize || 14;
    document.getElementById('nodeFontSizeVal').textContent = st.fontSize ? `${st.fontSize}px` : 'Auto';

    document.getElementById('btnBold').classList.toggle('active', !!st.bold);
    document.getElementById('btnItalic').classList.toggle('active', !!st.italic);
    document.getElementById('btnUnderline').classList.toggle('active', !!st.underline);
    document.getElementById('btnStrike').classList.toggle('active', !!st.strike);

    const align = st.align || 'left';
    document.querySelectorAll('.fmt-btn[data-align]').forEach(b => b.classList.toggle('active', b.dataset.align === align));

    const taskState = node.task || 'none';
    document.querySelectorAll('#taskPicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.task === taskState));

    document.querySelectorAll('#markerGrid .marker-btn').forEach(b => {
      b.classList.toggle('active', (node.markers || []).includes(b.dataset.marker));
    });

    const linkInput = document.getElementById('nodeLinkInput');
    if (document.activeElement !== linkInput) {
      linkInput.value = node.link || '';
    }

    const noteInput = document.getElementById('nodeNoteInput');
    if (document.activeElement !== noteInput) {
      noteInput.value = node.note || '';
    }
  }

  function syncStyleInspectorUI() {
    const s = state.settings;
    const globalShape = s.nodeShape || 'rounded';
    document.querySelectorAll('#layoutPicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.layout === s.layout));
    document.querySelectorAll('#globalShapePicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.shape === globalShape));
    document.querySelectorAll('#themePicker .theme-card').forEach(b => b.classList.toggle('active', b.dataset.theme === s.theme));
    document.querySelectorAll('#connectorPicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.conn === s.connector));
    document.querySelectorAll('#bgPatternPicker .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.bg === s.bgPattern));
    document.querySelectorAll('#palettePicker .palette-btn').forEach(b => b.classList.toggle('active', b.dataset.palette === s.palette));

    document.getElementById('globalFontFamily').value = s.globalFont;
    document.getElementById('globalFontScale').value = s.fontScale;
    document.getElementById('globalFontScaleVal').textContent = `${s.fontScale}%`;
    document.getElementById('rainbowToggle').checked = s.rainbow;
    document.getElementById('uiAccentColor').value = s.accentColor;
    document.getElementById('canvasBgColor').value = s.canvasBg || THEME_BG[s.theme];
    document.getElementById('uiRadiusRange').value = s.uiRadius;
    document.getElementById('uiRadiusVal').textContent = `${s.uiRadius}px`;
    document.getElementById('glassToggle').checked = s.glass;
    document.getElementById('hGapRange').value = s.hGap;
    document.getElementById('hGapVal').textContent = `${s.hGap}px`;
    document.getElementById('vGapRange').value = s.vGap;
    document.getElementById('vGapVal').textContent = `${s.vGap}px`;
  }

  function applyShapeToAllNodes(shape) {
    state.settings.nodeShape = shape;
    function clearShapeOverrides(n) {
      if (n.style && n.style.shape) delete n.style.shape;
      (n.children || []).forEach(clearShapeOverrides);
    }
    clearShapeOverrides(state.root);
    pushHistory();
    applyGlobalSettings();
    render();
    showToast('Đã áp dụng khung cho toàn bộ ô');
  }

  function updateSelectedNodeStyle(patch, commitHistory = true) {
    const node = findNode(state.root, selectedId);
    if (!node) return;
    node.style = Object.assign({}, node.style || {}, patch);
    if (commitHistory) pushHistory();
    else saveState(true);
    render();
  }

  // Bidirectional Markdown (Supports #, ##, -, *, +, tabs, 2/4 spaces, [ ]/[x], [text](url), and > notes)
  function treeToMarkdown(node, depth = 0) {
    const indent = '  '.repeat(depth);
    const taskPrefix = node.task === 'done' ? '[x] ' : node.task === 'todo' ? '[ ] ' : '';
    const cleanText = (node.text || '').replace(/\r?\n/g, ' ');
    const safeLink = sanitizeUrl(node.link);
    const titlePart = safeLink ? `[${cleanText}](${safeLink})` : cleanText;
    let md = `${indent}- ${taskPrefix}${titlePart}\n`;

    if (node.note && node.note.trim()) {
      const noteLines = node.note.replace(/\r\n/g, '\n').split('\n');
      noteLines.forEach(line => {
        md += `${indent}  > ${line}\n`;
      });
    }

    for (const child of node.children || []) {
      md += treeToMarkdown(child, depth + 1);
    }
    return md;
  }

  function extractMdLink(rawText) {
    const m = (rawText || '').match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (m) return { text: m[1].trim() || 'Chủ đề', link: m[2].trim() };
    return { text: (rawText || '').trim() || 'Chủ đề', link: '' };
  }

  function markdownToTree(mdText) {
    const rawLines = (mdText || '').split(/\r?\n/).filter(l => l.trim().length > 0);
    if (!rawLines.length) return null;

    // Detect base space indentation for list items
    let minSpaceIndent = Infinity;
    rawLines.forEach(line => {
      const m = line.match(/^( +)[-*+]\s+/);
      if (m && m[1].length < minSpaceIndent) minSpaceIndent = m[1].length;
    });
    const indentUnit = minSpaceIndent === Infinity ? 2 : Math.max(1, minSpaceIndent);

    const parsed = [];
    let lastHeadingDepth = -1;

    rawLines.forEach(line => {
      // Blockquote line "> ..." attaches as a note line to the immediately preceding node
      const noteMatch = line.match(/^\s*>\s?(.*)$/);
      if (noteMatch && parsed.length > 0) {
        parsed[parsed.length - 1].noteLines.push(noteMatch[1]);
        return;
      }

      const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch) {
        const depth = headingMatch[1].length - 1;
        lastHeadingDepth = depth;
        const { text, link } = extractMdLink(headingMatch[2].trim());
        parsed.push({ depth, text, link, task: 'none', noteLines: [] });
        return;
      }

      const listMatch = line.match(/^([\t ]*)[-*+]\s+(.*)$/);
      if (listMatch) {
        const ws = listMatch[1];
        const tabCount = (ws.match(/\t/g) || []).length;
        const spaceCount = ws.replace(/\t/g, '').length;
        let depth = tabCount + Math.floor(spaceCount / indentUnit);
        if (lastHeadingDepth >= 0) depth += lastHeadingDepth + 1;

        let rawItem = listMatch[2].trim();
        let task = 'none';
        const cbMatch = rawItem.match(/^\[([ xX])\]\s+(.*)$/);
        if (cbMatch) {
          task = cbMatch[1].toLowerCase() === 'x' ? 'done' : 'todo';
          rawItem = cbMatch[2].trim();
        }
        const { text, link } = extractMdLink(rawItem);
        parsed.push({ depth, text, link, task, noteLines: [] });
        return;
      }

      // Plain line fallback
      const { text, link } = extractMdLink(line.trim());
      parsed.push({ depth: parsed.length === 0 ? 0 : 1, text, link, task: 'none', noteLines: [] });
    });

    if (!parsed.length) return null;

    const minDepth = Math.min(...parsed.map(p => p.depth));
    parsed.forEach(p => { p.depth -= minDepth; });

    const topLevelCount = parsed.filter(p => p.depth === 0).length;
    let root;
    const stack = [];

    if (topLevelCount > 1) {
      root = makeNode(state.title || 'Chủ đề trung tâm', { id: 'root' });
      stack.push({ depth: -1, node: root });
    }

    parsed.forEach(item => {
      const node = makeNode(item.text, {
        id: !root ? 'root' : uid(),
        task: item.task,
        link: item.link,
        note: item.noteLines.join('\n')
      });

      if (!root) {
        root = node;
        stack.push({ depth: item.depth, node });
      } else {
        while (stack.length > 1 && stack[stack.length - 1].depth >= item.depth) {
          stack.pop();
        }
        stack[stack.length - 1].node.children.push(node);
        stack.push({ depth: item.depth, node });
      }
    });

    return root;
  }

  // Export Helpers (Pixel-accurate DOM-matched PNG 3x HD + Vector SVG)
  function getExportBounds(pad = 72) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    layoutMap.forEach((b, id) => {
      const el = nodesLayer.querySelector(`.mm-node[data-id="${id}"]`);
      const w = el ? el.offsetWidth : b.w;
      const h = el ? el.offsetHeight : b.h;
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + w);
      maxY = Math.max(maxY, b.y + h);
    });
    return {
      minX,
      minY,
      maxX,
      maxY,
      pad,
      width: Math.ceil(maxX - minX + pad * 2),
      height: Math.ceil(maxY - minY + pad * 2)
    };
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const paragraphs = (text || '').split('\n');
    const lines = [];
    paragraphs.forEach(para => {
      if (!para) {
        lines.push('');
        return;
      }
      const words = para.split(/\s+/);
      let current = '';
      words.forEach(word => {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else if (!current) {
          // Break an overly long single word cleanly
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          lines.push(current);
          current = word;
        }
      });
      if (current) lines.push(current);
    });
    return lines.length ? lines : [''];
  }

  function getSafeFilename(ext) {
    const safeName = (state.title || 'mindmap').replace(/[^a-z0-9\u00C0-\u1EF9_-]/gi, '_');
    return `${safeName}.${ext}`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function getNodeRenderSnapshot(node) {
    const box = layoutMap.get(node.id);
    if (!box) return null;
    const el = nodesLayer.querySelector(`.mm-node[data-id="${node.id}"]`);
    if (!el) return null;

    const cs = getComputedStyle(el);
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const bt = parseFloat(cs.borderTopWidth) || 0;
    const bw = el.offsetWidth;
    const bh = el.offsetHeight;
    const st = node.style || {};
    const shape = st.shape || state.settings.nodeShape || 'rounded';

    const childRect = sel => {
      const c = el.querySelector(sel);
      if (!c) return null;
      const cCs = getComputedStyle(c);
      return {
        x: box.x + bl + c.offsetLeft,
        y: box.y + bt + c.offsetTop,
        w: c.offsetWidth,
        h: c.offsetHeight,
        cs: cCs,
        text: c.textContent || ''
      };
    };

    const collapseEl = node.collapsed ? el.querySelector('.collapse-btn') : null;
    const collapseRect = collapseEl ? {
      x: box.x + bl + collapseEl.offsetLeft,
      y: box.y + bt + collapseEl.offsetTop,
      w: collapseEl.offsetWidth,
      h: collapseEl.offsetHeight,
      cs: getComputedStyle(collapseEl),
      text: collapseEl.textContent || ''
    } : null;

    return {
      node,
      box: { ...box, w: bw, h: bh },
      shape,
      cs,
      borderWidth: parseFloat(cs.borderTopWidth) || 0,
      borderBottomWidth: parseFloat(cs.borderBottomWidth) || 0,
      borderColor: cs.borderTopColor,
      borderBottomColor: cs.borderBottomColor,
      borderStyle: st.borderStyle || cs.borderTopStyle || 'solid',
      radius: Math.min(parseFloat(cs.borderTopLeftRadius) || 0, bw / 2, bh / 2),
      bgColor: cs.backgroundColor,
      color: cs.color,
      checkbox: childRect('.node-checkbox'),
      markers: childRect('.node-markers'),
      textBox: childRect('.node-text'),
      progress: childRect('.node-progress'),
      linkBadge: childRect('.node-link-badge'),
      noteBadge: childRect('.node-note-badge'),
      collapseBadge: collapseRect
    };
  }

  function drawCanvasLinkIcon(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(new Path2D('M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'));
    ctx.stroke(new Path2D('M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'));
    ctx.restore();
  }

  function drawCanvasNoteIcon(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(new Path2D('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'));
    ctx.stroke(new Path2D('M14 2v6h6'));
    ctx.stroke(new Path2D('M8 13h8M8 17h5'));
    ctx.restore();
  }

  async function exportPNG() {
    if (!layoutMap.size) return;
    if (editingId) finishEditing();
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const { minX, minY, pad, width, height } = getExportBounds(72);
    // 3x ultra-crisp retina scale, clamped safely for very large maps
    const maxDim = Math.max(width, height);
    const scale = maxDim * 3 <= 8192 ? 3 : maxDim * 2 <= 8192 ? 2 : 1.5;

    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    const s = state.settings;
    const bodyCs = getComputedStyle(document.body);
    const bg = s.canvasBg || bodyCs.getPropertyValue('--bg-canvas').trim() || THEME_BG[s.theme] || '#0b0f19';
    const dotColor = bodyCs.getPropertyValue('--dot-color').trim() || 'rgba(148, 163, 184, 0.2)';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    if (s.bgPattern === 'dots') {
      ctx.fillStyle = dotColor;
      for (let x = 12; x < width; x += 24) {
        for (let y = 12; y < height; y += 24) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (s.bgPattern === 'grid') {
      ctx.strokeStyle = dotColor;
      ctx.lineWidth = 1;
      for (let x = 0.5; x < width; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
      }
      for (let y = 0.5; y < height; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }
    }

    ctx.translate(-minX + pad, -minY + pad);

    // Draw edges matching live SVG
    function drawEdgesCanvas(node) {
      const pBox = layoutMap.get(node.id);
      if (!pBox || node.collapsed) return;
      (node.children || []).forEach(child => {
        const cBox = layoutMap.get(child.id);
        if (!cBox) return;
        ctx.save();
        ctx.globalAlpha = 0.82;
        ctx.strokeStyle = cBox.branchColor;
        ctx.lineWidth = cBox.level === 1 ? 2.2 : 1.5;
        ctx.lineCap = 'round';
        ctx.stroke(new Path2D(buildEdgePath(pBox, cBox, s.connector)));
        ctx.restore();
        drawEdgesCanvas(child);
      });
    }
    drawEdgesCanvas(state.root);

    function roundRectPath(x, y, w, h, r) {
      const radius = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function drawNodesCanvas(node) {
      const snap = getNodeRenderSnapshot(node);
      if (!snap) return;
      const { box, shape, radius, bgColor, borderWidth, borderColor, borderStyle, borderBottomWidth, borderBottomColor } = snap;
      const st = node.style || {};

      // 1. Node Background & Border (box-sizing: border-box exact inset)
      ctx.save();
      if (shape === 'underline') {
        const bw = Math.max(1.5, borderBottomWidth);
        ctx.strokeStyle = borderBottomColor;
        ctx.lineWidth = bw;
        if (borderStyle === 'dashed') ctx.setLineDash([6, 4]);
        else if (borderStyle === 'dotted') ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(box.x, box.y + box.h - bw / 2);
        ctx.lineTo(box.x + box.w, box.y + box.h - bw / 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.save();
        ctx.shadowColor = s.theme === 'dark' ? 'rgba(0, 0, 0, 0.45)' : 'rgba(15, 23, 42, 0.1)';
        ctx.shadowBlur = box.level === 0 ? 18 : 10;
        ctx.shadowOffsetY = box.level === 0 ? 5 : 2.5;
        roundRectPath(box.x, box.y, box.w, box.h, radius);
        ctx.fillStyle = bgColor;
        ctx.fill();
        ctx.restore();

        if (borderWidth > 0 && borderColor && borderColor !== 'rgba(0, 0, 0, 0)' && borderColor !== 'transparent') {
          const inset = borderWidth / 2;
          roundRectPath(box.x + inset, box.y + inset, box.w - borderWidth, box.h - borderWidth, Math.max(0, radius - inset));
          if (borderStyle === 'dashed') ctx.setLineDash([6, 4]);
          else if (borderStyle === 'dotted') ctx.setLineDash([2, 3]);
          ctx.strokeStyle = borderColor;
          ctx.lineWidth = borderWidth;
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.restore();

      // 2. Checkbox (exact vector square + checkmark)
      if (snap.checkbox) {
        const cb = snap.checkbox;
        const checked = node.task === 'done';
        ctx.save();
        if (checked) {
          roundRectPath(cb.x, cb.y, cb.w, cb.h, 4);
          ctx.fillStyle = '#16a34a';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(cb.x + cb.w * 0.24, cb.y + cb.h * 0.52);
          ctx.lineTo(cb.x + cb.w * 0.44, cb.y + cb.h * 0.72);
          ctx.lineTo(cb.x + cb.w * 0.78, cb.y + cb.h * 0.30);
          ctx.stroke();
        } else {
          ctx.globalAlpha = 0.65;
          roundRectPath(cb.x + 0.8, cb.y + 0.8, cb.w - 1.6, cb.h - 1.6, 3.5);
          ctx.strokeStyle = snap.color;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Markers (exact position)
      if (snap.markers) {
        const m = snap.markers;
        ctx.save();
        ctx.font = `${m.cs.fontSize} ${m.cs.fontFamily}`;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.fillText(m.text, m.x, m.y + m.h / 2 + 0.5);
        ctx.restore();
      }

      // 4. Node Text (exact computed font with quotes preserved, exact slot & alignment)
      if (snap.textBox) {
        const tb = snap.textBox;
        const tCs = tb.cs;
        const fontSize = parseFloat(tCs.fontSize) || 13.5;
        const lineH = parseFloat(tCs.lineHeight) || fontSize * 1.45;
        const align = st.align || tCs.textAlign || 'left';

        ctx.save();
        ctx.font = `${tCs.fontStyle} ${tCs.fontWeight} ${tCs.fontSize} ${tCs.fontFamily}`;
        ctx.fillStyle = tCs.color;
        ctx.textBaseline = 'middle';
        if (node.task === 'done') ctx.globalAlpha = 0.58;

        const lines = wrapCanvasLines(ctx, node.text || '', Math.max(24, tb.w + 2));
        const totalTextH = lines.length * lineH;
        const firstCenterY = tb.y + (tb.h - totalTextH) / 2 + lineH / 2;

        ctx.textAlign = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
        const textX = align === 'center'
          ? tb.x + tb.w / 2
          : align === 'right'
            ? tb.x + tb.w
            : tb.x;

        lines.forEach((line, idx) => {
          const ly = firstCenterY + idx * lineH;
          ctx.fillText(line, textX, ly);

          const lw = ctx.measureText(line).width;
          const lineLeft = align === 'center' ? textX - lw / 2 : align === 'right' ? textX - lw : textX;

          if (st.underline) {
            ctx.beginPath();
            ctx.strokeStyle = tCs.color;
            ctx.lineWidth = Math.max(1, fontSize * 0.08);
            ctx.moveTo(lineLeft, ly + fontSize * 0.48);
            ctx.lineTo(lineLeft + lw, ly + fontSize * 0.48);
            ctx.stroke();
          }
          if (st.strike || node.task === 'done') {
            ctx.beginPath();
            ctx.strokeStyle = tCs.color;
            ctx.lineWidth = Math.max(1, fontSize * 0.08);
            ctx.moveTo(lineLeft, ly);
            ctx.lineTo(lineLeft + lw, ly);
            ctx.stroke();
          }
        });
        ctx.restore();
      }

      // 5. Progress Pill (exact rounded badge)
      if (snap.progress) {
        const p = snap.progress;
        ctx.save();
        roundRectPath(p.x, p.y, p.w, p.h, p.h / 2);
        ctx.fillStyle = p.cs.backgroundColor;
        ctx.fill();
        ctx.font = `${p.cs.fontWeight} ${p.cs.fontSize} ${p.cs.fontFamily}`;
        ctx.fillStyle = p.cs.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.text, p.x + p.w / 2, p.y + p.h / 2 + 0.5);
        ctx.restore();
      }

      // 6. Monochrome Vector Link & Note Icons
      if (snap.linkBadge) {
        const lb = snap.linkBadge;
        ctx.save();
        ctx.globalAlpha = 0.58;
        drawCanvasLinkIcon(ctx, lb.x + (lb.w - 12) / 2, lb.y + (lb.h - 12) / 2, 12, snap.color);
        ctx.restore();
      }
      if (snap.noteBadge) {
        const nb = snap.noteBadge;
        ctx.save();
        ctx.globalAlpha = 0.58;
        drawCanvasNoteIcon(ctx, nb.x + (nb.w - 12) / 2, nb.y + (nb.h - 12) / 2, 12, snap.color);
        ctx.restore();
      }

      // 7. Collapsed Descendant Count Badge
      if (snap.collapseBadge) {
        const cb = snap.collapseBadge;
        ctx.save();
        roundRectPath(cb.x, cb.y, cb.w, cb.h, cb.h / 2);
        ctx.fillStyle = cb.cs.backgroundColor;
        ctx.fill();
        ctx.strokeStyle = cb.cs.borderTopColor;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = `${cb.cs.fontWeight} ${cb.cs.fontSize} ${cb.cs.fontFamily}`;
        ctx.fillStyle = cb.cs.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cb.text, cb.x + cb.w / 2, cb.y + cb.h / 2 + 0.5);
        ctx.restore();
      }

      if (!node.collapsed && node.children) {
        node.children.forEach(drawNodesCanvas);
      }
    }
    drawNodesCanvas(state.root);

    canvas.toBlob(blob => {
      if (blob) {
        downloadBlob(blob, getSafeFilename('png'));
      } else {
        const link = document.createElement('a');
        link.download = getSafeFilename('png');
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
      showToast(`Đã xuất ảnh PNG (${scale}x sắc nét)`);
    }, 'image/png');
  }

  function escapeXml(str) {
    return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function svgFontFamily(str) {
    return escapeXml((str || '').replace(/"/g, "'"));
  }

  function exportSVG() {
    if (!layoutMap.size) return;
    if (editingId) finishEditing();

    const { minX, minY, pad, width, height } = getExportBounds(72);
    const s = state.settings;
    const bodyCs = getComputedStyle(document.body);
    const bg = s.canvasBg || bodyCs.getPropertyValue('--bg-canvas').trim() || THEME_BG[s.theme] || '#0b0f19';
    const dotColor = bodyCs.getPropertyValue('--dot-color').trim() || 'rgba(148, 163, 184, 0.2)';

    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');

    const edgesSvg = [];
    const nodesSvg = [];

    function collectEdges(node) {
      const pBox = layoutMap.get(node.id);
      if (!pBox || node.collapsed) return;
      (node.children || []).forEach(child => {
        const cBox = layoutMap.get(child.id);
        if (!cBox) return;
        const d = buildEdgePath(pBox, cBox, s.connector);
        edgesSvg.push(`<path d="${d}" fill="none" stroke="${cBox.branchColor}" stroke-opacity="0.82" stroke-width="${cBox.level === 1 ? 2.2 : 1.5}" stroke-linecap="round" />`);
        collectEdges(child);
      });
    }
    collectEdges(state.root);

    function collectNodes(node) {
      const snap = getNodeRenderSnapshot(node);
      if (!snap) return;
      const { box, shape, radius, bgColor, borderWidth, borderColor, borderStyle, borderBottomWidth, borderBottomColor } = snap;
      const st = node.style || {};
      const dash = borderStyle === 'dashed' ? ' stroke-dasharray="6,4"' : borderStyle === 'dotted' ? ' stroke-dasharray="2,3"' : '';

      // 1. Box
      if (shape === 'underline') {
        const bw = Math.max(1.5, borderBottomWidth);
        nodesSvg.push(`<line x1="${box.x}" y1="${box.y + box.h - bw / 2}" x2="${box.x + box.w}" y2="${box.y + box.h - bw / 2}" stroke="${escapeXml(borderBottomColor)}" stroke-width="${bw}"${dash} />`);
      } else {
        const hasStroke = borderWidth > 0 && borderColor && borderColor !== 'rgba(0, 0, 0, 0)' && borderColor !== 'transparent';
        const inset = hasStroke ? borderWidth / 2 : 0;
        const strokeAttr = hasStroke ? ` stroke="${escapeXml(borderColor)}" stroke-width="${borderWidth}"${dash}` : '';
        const filterAttr = box.level === 0 ? ' filter="url(#rootShadow)"' : ' filter="url(#nodeShadow)"';
        nodesSvg.push(`<rect x="${box.x + inset}" y="${box.y + inset}" width="${box.w - inset * 2}" height="${box.h - inset * 2}" rx="${Math.max(0, radius - inset)}" fill="${escapeXml(bgColor)}"${strokeAttr}${filterAttr} />`);
      }

      // 2. Checkbox
      if (snap.checkbox) {
        const cb = snap.checkbox;
        if (node.task === 'done') {
          nodesSvg.push(`<rect x="${cb.x}" y="${cb.y}" width="${cb.w}" height="${cb.h}" rx="4" fill="#16a34a" />`);
          nodesSvg.push(`<path d="M${cb.x + cb.w * 0.24} ${cb.y + cb.h * 0.52} L${cb.x + cb.w * 0.44} ${cb.y + cb.h * 0.72} L${cb.x + cb.w * 0.78} ${cb.y + cb.h * 0.30}" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />`);
        } else {
          nodesSvg.push(`<rect x="${cb.x + 0.8}" y="${cb.y + 0.8}" width="${cb.w - 1.6}" height="${cb.h - 1.6}" rx="3.5" fill="none" stroke="${escapeXml(snap.color)}" stroke-opacity="0.65" stroke-width="1.6" />`);
        }
      }

      // 3. Markers
      if (snap.markers) {
        const m = snap.markers;
        nodesSvg.push(`<text x="${m.x}" y="${m.y + m.h / 2}" font-size="${escapeXml(m.cs.fontSize)}" dominant-baseline="central">${escapeXml(m.text)}</text>`);
      }

      // 4. Text
      if (snap.textBox) {
        const tb = snap.textBox;
        const tCs = tb.cs;
        const fontSize = parseFloat(tCs.fontSize) || 13.5;
        const lineH = parseFloat(tCs.lineHeight) || fontSize * 1.45;
        const align = st.align || tCs.textAlign || 'left';
        mCtx.font = `${tCs.fontStyle} ${tCs.fontWeight} ${tCs.fontSize} ${tCs.fontFamily}`;

        const lines = wrapCanvasLines(mCtx, node.text || '', Math.max(24, tb.w + 2));
        const totalTextH = lines.length * lineH;
        const firstCenterY = tb.y + (tb.h - totalTextH) / 2 + lineH / 2;
        const anchor = align === 'center' ? 'middle' : align === 'right' ? 'end' : 'start';
        const textX = align === 'center' ? tb.x + tb.w / 2 : align === 'right' ? tb.x + tb.w : tb.x;

        const decos = [];
        if (st.underline) decos.push('underline');
        if (st.strike || node.task === 'done') decos.push('line-through');
        const decoAttr = decos.length ? ` text-decoration="${decos.join(' ')}"` : '';
        const opAttr = node.task === 'done' ? ' fill-opacity="0.58"' : '';

        const tspans = lines.map((l, i) => `<tspan x="${textX}" y="${firstCenterY + i * lineH}">${escapeXml(l)}</tspan>`).join('');
        nodesSvg.push(`<text font-family="${svgFontFamily(tCs.fontFamily)}" font-size="${fontSize}" font-weight="${tCs.fontWeight}" font-style="${tCs.fontStyle}" fill="${escapeXml(tCs.color)}"${opAttr} text-anchor="${anchor}" dominant-baseline="central"${decoAttr}>${tspans}</text>`);
      }

      // 5. Progress Pill
      if (snap.progress) {
        const p = snap.progress;
        nodesSvg.push(`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.h / 2}" fill="${escapeXml(p.cs.backgroundColor)}" />`);
        nodesSvg.push(`<text x="${p.x + p.w / 2}" y="${p.y + p.h / 2}" font-family="${svgFontFamily(p.cs.fontFamily)}" font-size="${escapeXml(p.cs.fontSize)}" font-weight="${p.cs.fontWeight}" fill="${escapeXml(p.cs.color)}" text-anchor="middle" dominant-baseline="central">${escapeXml(p.text)}</text>`);
      }

      // 6. Link & Note Vector Icons
      if (snap.linkBadge) {
        const lb = snap.linkBadge;
        const ix = lb.x + (lb.w - 12) / 2;
        const iy = lb.y + (lb.h - 12) / 2;
        nodesSvg.push(`<g transform="translate(${ix}, ${iy}) scale(0.5)" fill="none" stroke="${escapeXml(snap.color)}" stroke-opacity="0.58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>`);
      }
      if (snap.noteBadge) {
        const nb = snap.noteBadge;
        const ix = nb.x + (nb.w - 12) / 2;
        const iy = nb.y + (nb.h - 12) / 2;
        nodesSvg.push(`<g transform="translate(${ix}, ${iy}) scale(0.5)" fill="none" stroke="${escapeXml(snap.color)}" stroke-opacity="0.58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></g>`);
      }

      // 7. Collapsed Descendant Count Badge
      if (snap.collapseBadge) {
        const cb = snap.collapseBadge;
        nodesSvg.push(`<rect x="${cb.x}" y="${cb.y}" width="${cb.w}" height="${cb.h}" rx="${cb.h / 2}" fill="${escapeXml(cb.cs.backgroundColor)}" stroke="${escapeXml(cb.cs.borderTopColor)}" stroke-width="1" />`);
        nodesSvg.push(`<text x="${cb.x + cb.w / 2}" y="${cb.y + cb.h / 2}" font-family="${svgFontFamily(cb.cs.fontFamily)}" font-size="${escapeXml(cb.cs.fontSize)}" font-weight="${cb.cs.fontWeight}" fill="${escapeXml(cb.cs.color)}" text-anchor="middle" dominant-baseline="central">${escapeXml(cb.text)}</text>`);
      }

      if (!node.collapsed && node.children) {
        node.children.forEach(collectNodes);
      }
    }
    collectNodes(state.root);

    let bgPatternDef = '';
    let bgPatternRect = '';
    if (s.bgPattern === 'dots') {
      bgPatternDef = `<pattern id="bgPat" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.2" fill="${escapeXml(dotColor)}" /></pattern>`;
      bgPatternRect = `<rect width="100%" height="100%" fill="url(#bgPat)" />`;
    } else if (s.bgPattern === 'grid') {
      bgPatternDef = `<pattern id="bgPat" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="${escapeXml(dotColor)}" stroke-width="1" /></pattern>`;
      bgPatternRect = `<rect width="100%" height="100%" fill="url(#bgPat)" />`;
    }

    const shadowOpacity = s.theme === 'dark' ? '0.45' : '0.12';
    const svgStr = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    ${bgPatternDef}
    <filter id="nodeShadow" x="-15%" y="-20%" width="130%" height="155%">
      <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000000" flood-opacity="${shadowOpacity}" />
    </filter>
    <filter id="rootShadow" x="-15%" y="-20%" width="130%" height="155%">
      <feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#000000" flood-opacity="${shadowOpacity}" />
    </filter>
  </defs>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&amp;family=Inter:wght@400;500;600;700&amp;family=Patrick+Hand&amp;family=Plus+Jakarta+Sans:wght@400;600;700&amp;family=Quicksand:wght@500;600;700&amp;family=Roboto:wght@400;500;700&amp;display=swap');
  </style>
  <rect width="100%" height="100%" fill="${escapeXml(bg)}" />
  ${bgPatternRect}
  <g transform="translate(${-minX + pad}, ${-minY + pad})">
    ${edgesSvg.join('\n    ')}
    ${nodesSvg.join('\n    ')}
  </g>
</svg>`;

    downloadBlob(new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }), getSafeFilename('svg'));
    showToast('Đã xuất file vector SVG sắc nét');
  }

  function closeFileDropdown() {
    fileDropdown.hidden = true;
  }

  // Event Wiring
  function bindEvents() {
    // Global click-outside handler
    document.addEventListener('click', e => {
      if (!contextMenu.hidden && !contextMenu.contains(e.target)) closeContextMenu();
      if (!fileDropdown.hidden && !document.getElementById('fileDropdownWrap').contains(e.target)) closeFileDropdown();
      if (!notePopover.hidden && !notePopover.contains(e.target) && !e.target.closest('.node-note-badge')) {
        closeNotePopover();
      }
    });

    // Title
    mapTitleInput.addEventListener('input', () => {
      state.title = mapTitleInput.value.trim() || 'Sơ đồ tư duy';
      document.title = `${state.title} — XMind Web`;
    });
    mapTitleInput.addEventListener('change', () => {
      state.title = mapTitleInput.value.trim() || 'Sơ đồ tư duy';
      pushHistory();
    });

    // Toolbar buttons
    document.getElementById('btnToggleMaps').addEventListener('click', e => {
      mapsDrawer.classList.toggle('collapsed');
      const open = !mapsDrawer.classList.contains('collapsed');
      e.currentTarget.classList.toggle('active', open);
    });
    document.getElementById('btnCloseMaps').addEventListener('click', () => {
      mapsDrawer.classList.add('collapsed');
      document.getElementById('btnToggleMaps').classList.remove('active');
    });
    document.getElementById('btnRefreshMaps').addEventListener('click', () => {
      loadFolderMaps(true);
    });
    document.getElementById('btnLinkFolder').addEventListener('click', linkLocalFolder);

    document.getElementById('btnNewMap').addEventListener('click', () => createAndOpenMap('blank'));
    document.getElementById('templateSelect').addEventListener('change', e => {
      if (!e.target.value) return;
      createAndOpenMap(e.target.value);
      e.target.value = '';
    });

    document.getElementById('btnAddChild').addEventListener('click', () => addChild(selectedId));
    document.getElementById('btnAddSibling').addEventListener('click', () => addSibling(selectedId));
    document.getElementById('btnDeleteNode').addEventListener('click', () => deleteNode(selectedId));
    document.getElementById('btnUndo').addEventListener('click', undo);
    document.getElementById('btnRedo').addEventListener('click', redo);
    document.getElementById('btnSearch').addEventListener('click', openSearchBar);

    document.getElementById('btnFileMenu').addEventListener('click', e => {
      e.stopPropagation();
      fileDropdown.hidden = !fileDropdown.hidden;
    });

    document.getElementById('btnToggleInspector').addEventListener('click', () => {
      setInspectorOpen(inspector.classList.contains('collapsed'));
    });
    document.getElementById('btnCloseInspector').addEventListener('click', () => {
      setInspectorOpen(false);
    });

    // Confirm Modal Events
    btnConfirmCancel.addEventListener('click', () => closeConfirmDialog(false));
    btnConfirmOk.addEventListener('click', () => closeConfirmDialog(true));
    confirmModal.addEventListener('click', e => {
      if (e.target === confirmModal) closeConfirmDialog(false);
    });

    // Help Modal
    const helpModal = document.getElementById('helpModal');
    document.getElementById('btnHelp').addEventListener('click', () => { helpModal.hidden = false; });
    document.getElementById('btnCloseHelp').addEventListener('click', () => { helpModal.hidden = true; });
    document.getElementById('btnOkHelp').addEventListener('click', () => { helpModal.hidden = true; });
    helpModal.addEventListener('click', e => { if (e.target === helpModal) helpModal.hidden = true; });

    // Search Bar Events
    searchInput.addEventListener('input', e => runSearch(e.target.value));
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        jumpToSearchMatch(searchIndex + (e.shiftKey ? -1 : 1));
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeSearchBar();
      }
    });
    document.getElementById('btnSearchNext').addEventListener('click', () => jumpToSearchMatch(searchIndex + 1));
    document.getElementById('btnSearchPrev').addEventListener('click', () => jumpToSearchMatch(searchIndex - 1));
    document.getElementById('btnCloseSearch').addEventListener('click', closeSearchBar);

    // Note Popover Events
    document.getElementById('btnCloseNotePopover').addEventListener('click', closeNotePopover);
    document.getElementById('btnDoneNotePopover').addEventListener('click', closeNotePopover);
    notePopover.addEventListener('click', e => e.stopPropagation());
    notePopover.addEventListener('mousedown', e => e.stopPropagation());
    notePopoverTextarea.addEventListener('input', e => {
      const node = findNode(state.root, notePopoverNodeId);
      if (!node) return;
      node.note = e.target.value;
      if (selectedId === notePopoverNodeId) {
        document.getElementById('nodeNoteInput').value = node.note;
      }
      saveState(true);
      render();
    });

    // Inspector Tabs
    document.querySelectorAll('.inspector-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.inspector-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const isTopic = tab.dataset.tab === 'topic';
        document.getElementById('tabTopic').hidden = !isTopic;
        document.getElementById('tabStyle').hidden = isTopic;
      });
    });

    // Topic Inspector Events (live preview on input, commit history on change!)
    document.querySelectorAll('#shapePicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => updateSelectedNodeStyle({ shape: btn.dataset.shape }, true));
    });
    document.querySelectorAll('#borderStylePicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => updateSelectedNodeStyle({ borderStyle: btn.dataset.bstyle }, true));
    });

    document.getElementById('nodeBgColor').addEventListener('input', e => updateSelectedNodeStyle({ bgColor: e.target.value }, false));
    document.getElementById('nodeBgColor').addEventListener('change', () => pushHistory());

    document.getElementById('nodeTextColor').addEventListener('input', e => updateSelectedNodeStyle({ textColor: e.target.value }, false));
    document.getElementById('nodeTextColor').addEventListener('change', () => pushHistory());

    document.getElementById('nodeBorderColor').addEventListener('input', e => updateSelectedNodeStyle({ borderColor: e.target.value }, false));
    document.getElementById('nodeBorderColor').addEventListener('change', () => pushHistory());

    document.getElementById('nodeBorderWidth').addEventListener('input', e => updateSelectedNodeStyle({ borderWidth: Number(e.target.value) }, false));
    document.getElementById('nodeBorderWidth').addEventListener('change', () => pushHistory());

    document.getElementById('nodeFontFamily').addEventListener('change', e => updateSelectedNodeStyle({ fontFamily: e.target.value }, true));

    document.getElementById('nodeFontSize').addEventListener('input', e => updateSelectedNodeStyle({ fontSize: Number(e.target.value) }, false));
    document.getElementById('nodeFontSize').addEventListener('change', () => pushHistory());

    document.getElementById('btnBold').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (node) updateSelectedNodeStyle({ bold: !node.style?.bold }, true);
    });
    document.getElementById('btnItalic').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (node) updateSelectedNodeStyle({ italic: !node.style?.italic }, true);
    });
    document.getElementById('btnUnderline').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (node) updateSelectedNodeStyle({ underline: !node.style?.underline }, true);
    });
    document.getElementById('btnStrike').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (node) updateSelectedNodeStyle({ strike: !node.style?.strike }, true);
    });
    document.querySelectorAll('.fmt-btn[data-align]').forEach(btn => {
      btn.addEventListener('click', () => updateSelectedNodeStyle({ align: btn.dataset.align }, true));
    });

    document.querySelectorAll('#taskPicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const node = findNode(state.root, selectedId);
        if (!node) return;
        node.task = btn.dataset.task;
        pushHistory();
        render();
      });
    });

    document.getElementById('btnApplyShapeAll').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      const shape = node?.style?.shape || state.settings.nodeShape || 'rounded';
      applyShapeToAllNodes(shape);
    });
    document.getElementById('btnResetNodeStyle').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (!node) return;
      node.style = {};
      pushHistory();
      render();
      showToast('Đã đặt lại kiểu mặc định');
    });
    document.getElementById('btnClearMarkers').addEventListener('click', () => {
      const node = findNode(state.root, selectedId);
      if (!node) return;
      node.markers = [];
      pushHistory();
      render();
    });

    const nodeLinkInput = document.getElementById('nodeLinkInput');
    nodeLinkInput.addEventListener('input', e => {
      const node = findNode(state.root, selectedId);
      if (!node) return;
      node.link = e.target.value.trim();
      saveState(true);
      render();
    });
    nodeLinkInput.addEventListener('change', () => pushHistory());

    const nodeNoteInput = document.getElementById('nodeNoteInput');
    nodeNoteInput.addEventListener('input', e => {
      const node = findNode(state.root, selectedId);
      if (!node) return;
      node.note = e.target.value;
      saveState(true);
      render();
    });
    nodeNoteInput.addEventListener('change', () => pushHistory());

    // Global Style Inspector Events
    document.querySelectorAll('#layoutPicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.settings.layout = btn.dataset.layout;
        pushHistory();
        applyGlobalSettings();
        render();
        fitToScreen();
      });
    });

    document.querySelectorAll('#globalShapePicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => applyShapeToAllNodes(btn.dataset.shape));
    });

    document.querySelectorAll('#themePicker .theme-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        state.settings.theme = theme;
        state.settings.canvasBg = THEME_BG[theme];
        if (THEME_ACCENT[theme]) state.settings.accentColor = THEME_ACCENT[theme];
        pushHistory();
        applyGlobalSettings();
        render();
      });
    });

    document.getElementById('globalFontFamily').addEventListener('change', e => {
      state.settings.globalFont = e.target.value;
      pushHistory();
      applyGlobalSettings();
      render();
    });

    document.getElementById('globalFontScale').addEventListener('input', e => {
      state.settings.fontScale = Number(e.target.value);
      applyGlobalSettings();
      render();
      saveState(true);
    });
    document.getElementById('globalFontScale').addEventListener('change', () => pushHistory());

    document.querySelectorAll('#connectorPicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.settings.connector = btn.dataset.conn;
        pushHistory();
        applyGlobalSettings();
        render();
      });
    });

    document.getElementById('rainbowToggle').addEventListener('change', e => {
      state.settings.rainbow = e.target.checked;
      pushHistory();
      render();
    });

    document.querySelectorAll('#bgPatternPicker .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.settings.bgPattern = btn.dataset.bg;
        pushHistory();
        applyGlobalSettings();
      });
    });

    document.getElementById('uiAccentColor').addEventListener('input', e => {
      state.settings.accentColor = e.target.value;
      applyGlobalSettings();
      render();
      saveState(true);
    });
    document.getElementById('uiAccentColor').addEventListener('change', () => pushHistory());

    document.getElementById('canvasBgColor').addEventListener('input', e => {
      state.settings.canvasBg = e.target.value;
      applyGlobalSettings();
      saveState(true);
    });
    document.getElementById('canvasBgColor').addEventListener('change', () => pushHistory());

    document.getElementById('uiRadiusRange').addEventListener('input', e => {
      state.settings.uiRadius = Number(e.target.value);
      applyGlobalSettings();
      saveState(true);
    });
    document.getElementById('uiRadiusRange').addEventListener('change', () => pushHistory());

    document.getElementById('glassToggle').addEventListener('change', e => {
      state.settings.glass = e.target.checked;
      pushHistory();
      applyGlobalSettings();
    });

    document.getElementById('hGapRange').addEventListener('input', e => {
      state.settings.hGap = Number(e.target.value);
      syncStyleInspectorUI();
      render();
      saveState(true);
    });
    document.getElementById('hGapRange').addEventListener('change', () => pushHistory());

    document.getElementById('vGapRange').addEventListener('input', e => {
      state.settings.vGap = Number(e.target.value);
      syncStyleInspectorUI();
      render();
      saveState(true);
    });
    document.getElementById('vGapRange').addEventListener('change', () => pushHistory());

    document.getElementById('btnResetSample').addEventListener('click', async () => {
      const ok = await showConfirmDialog({
        title: 'Khôi phục sơ đồ mẫu?',
        message: 'Nội dung và định dạng của sơ đồ hiện tại sẽ được đặt lại về mẫu ban đầu.',
        confirmText: 'Khôi phục',
        danger: true,
        icon: ICONS.resetLg
      });
      if (!ok) return;
      const sample = createTemplateMap('launch');
      state.title = sample.title;
      state.settings = sample.settings;
      state.root = sample.root;
      selectedId = state.root.id;
      pushHistory();
      applyGlobalSettings();
      render();
      fitToScreen();
      showToast('Đã khôi phục sơ đồ mẫu');
    });

    // Zoom & Navigation Controls (zoom centered on visible canvas!)
    const btnToggleMinimap = document.getElementById('btnToggleMinimap');
    btnToggleMinimap.addEventListener('click', () => {
      minimapVisible = !minimapVisible;
      minimapWrap.classList.toggle('hidden', !minimapVisible);
      btnToggleMinimap.classList.toggle('active', minimapVisible);
      if (minimapVisible) renderMinimap();
    });

    document.getElementById('btnCenterSelected').addEventListener('click', () => {
      centerOnNode(selectedId, false);
    });

    document.getElementById('btnZoomIn').addEventListener('click', () => {
      const vis = getVisibleCanvasRect();
      zoomAt(1.15, vis.centerX, vis.centerY);
    });
    document.getElementById('btnZoomOut').addEventListener('click', () => {
      const vis = getVisibleCanvasRect();
      zoomAt(0.87, vis.centerX, vis.centerY);
    });
    document.getElementById('btnFitScreen').addEventListener('click', fitToScreen);

    // Export / Import Actions
    document.getElementById('btnExportPng').addEventListener('click', () => {
      closeFileDropdown();
      exportPNG();
    });
    document.getElementById('btnExportSvg').addEventListener('click', () => {
      closeFileDropdown();
      exportSVG();
    });
    document.getElementById('btnExportMd').addEventListener('click', () => {
      closeFileDropdown();
      const md = treeToMarkdown(state.root);
      downloadBlob(new Blob([md], { type: 'text/markdown;charset=utf-8' }), getSafeFilename('md'));
      showToast('Đã xuất file Markdown');
    });
    document.getElementById('btnExportJson').addEventListener('click', () => {
      closeFileDropdown();
      const payload = { title: state.title, settings: state.settings, root: state.root };
      downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), getSafeFilename('json'));
      showToast('Đã lưu file JSON');
    });

    const fileInput = document.getElementById('fileInputImport');
    document.getElementById('btnImportJson').addEventListener('click', () => {
      closeFileDropdown();
      fileInput.click();
    });
    fileInput.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        if (/\.json$/i.test(file.name)) {
          try {
            const parsed = JSON.parse(text);
            if (!parsed.root) throw new Error('Invalid JSON');
            const imported = normalizeMap(parsed);
            imported.id = mapUid();
            store.maps.unshift(imported);
            switchToMap(imported.id);
            showToast(`Đã mở "${imported.title}"`);
          } catch {
            showToast('File JSON không hợp lệ');
          }
        } else {
          const parsedRoot = markdownToTree(text);
          if (!parsedRoot) return showToast('Không thể đọc nội dung Markdown');
          const imported = createTemplateMap('blank');
          imported.title = file.name.replace(/\.(md|markdown|txt)$/i, '') || parsedRoot.text;
          imported.root = parsedRoot;
          store.maps.unshift(imported);
          switchToMap(imported.id);
          showToast(`Đã nhập Markdown "${imported.title}"`);
        }
      };
      reader.readAsText(file);
      fileInput.value = '';
    });

    // Markdown Modal
    const mdModal = document.getElementById('markdownModal');
    const mdText = document.getElementById('markdownTextarea');
    const closeMd = () => { mdModal.hidden = true; };

    document.getElementById('btnMarkdown').addEventListener('click', () => {
      mdText.value = treeToMarkdown(state.root);
      mdModal.hidden = false;
      mdText.focus();
    });
    document.getElementById('btnCloseMarkdown').addEventListener('click', closeMd);
    document.getElementById('btnCancelMarkdown').addEventListener('click', closeMd);
    mdModal.addEventListener('click', e => { if (e.target === mdModal) closeMd(); });

    document.getElementById('btnCopyMarkdown').addEventListener('click', () => {
      navigator.clipboard?.writeText(mdText.value);
      showToast('Đã sao chép Markdown');
    });
    document.getElementById('btnDownloadMarkdown').addEventListener('click', () => {
      downloadBlob(new Blob([mdText.value], { type: 'text/markdown;charset=utf-8' }), getSafeFilename('md'));
      showToast('Đã tải xuống file .md');
    });
    document.getElementById('btnApplyMarkdown').addEventListener('click', () => {
      const parsedRoot = markdownToTree(mdText.value);
      if (!parsedRoot) return showToast('Nội dung Markdown chưa đúng định dạng');
      state.root = parsedRoot;
      selectedId = state.root.id;
      pushHistory();
      render();
      fitToScreen();
      closeMd();
      showToast('Đã cập nhật sơ đồ từ Markdown');
    });

    // Window resize updates minimap viewport rect
    window.addEventListener('resize', () => {
      renderMinimap();
    });
  }

  // Bootstrap
  initStaticInspectorControls();
  bindEvents();
  applyGlobalSettings();
  pushHistory();
  render();
  renderMapsList();
  requestAnimationFrame(fitToScreen);

  // Load .md files from project maps/ folder on startup
  loadFolderMaps(false).then(() => {
    if (store.activeMapId && store.activeMapId.startsWith('md:')) {
      const match = folderMaps.find(m => m.id === store.activeMapId);
      if (match && state.id !== match.id) {
        switchToMap(match.id);
      }
    }
  });

  // Re-measure layout once custom Google Fonts finish loading so boxes & edges never misalign
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      render();
      fitToScreen();
    });
  }
})();
