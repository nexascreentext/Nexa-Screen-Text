(() => {
  if (document.getElementById('eyy-control-panel')) return;

  const MAX_LAYERS = 50;
  const MAX_HIDE_COLORS = MAX_LAYERS;
  const STORAGE_KEY = `eyy_saved_state_${location.origin}${location.pathname}`;
  const LANG_STORAGE_KEY = 'eyy_lang';
  let currentLang = (localStorage.getItem(LANG_STORAGE_KEY) === 'tr') ? 'tr' : 'en';

  const BUG_REPORT_URL = 'https://forms.gle/3s41dpvA1gJsD5Ly6';
  const LOGO_REMOTE = 'https://i.hizliresim.com/irfcfkc7.png';
  const SUPPORT_WALLETS = {
    BTC: 'bc1q5r7vnup8232c0l54hce7wnpa68xlerflz6chc5',
    ETH: '0x9e215DCf3460bE6805463c3875024D21Eea39687',
    SOL: 'HDK6xvLFrdAk6cP5uAsGxkU2RwE94tJ1GY1pKDR8iCgk'
  };
  const SUPPORT_EMAIL = 'nexascreentext@gmail.com';

  const I18N = {
    en: {
      panelTitle: 'Nexa: Screen Text',
      closeTitle: 'Close (Insert)',
      tabLayers: 'LAYERS',
      tabSettings: 'SETTINGS',
      addText: 'Add Text',
      addLogo: 'Add Logo',
      openHide: 'Hide Color',
      openReplace: 'Replace Color',
      hideOn: 'ON',
      hideOff: 'OFF',
      replaceOn: 'ON',
      replaceOff: 'OFF',
      activeLayers: 'Active Layers (select to edit)',
      textContent: 'Text Content',
      textPlaceholder: 'Text to display on screen...',
      font: 'Font',
      size: 'Size (px)',
      textStyle: 'Text Style',
      shadow: 'Shadow',
      textColor: 'Text Color',
      bg: 'Background',
      bgOpacity: 'Background Opacity',
      selectLogo: 'Select Logo from PC',
      fileLabel: '📁 Choose Image from Computer (PNG, JPG, GIF)',
      logoUrl: 'Image or Site Link (e.g. youtube.com)',
      logoWidth: 'Logo Width (px)',
      centerLogo: '🎯 Move to Screen Center',
      opacity: 'Opacity',
      radius: 'Corner Radius',
      borderWidth: 'Border Width',
      borderColor: 'Border Color',
      clearAll: 'Clear All Layers',
      outline: 'Selection Outline',
      outlineOn: 'Outline: On',
      outlineOff: 'Outline: Off',
      rgbPicker: 'RGB Picker (F10)',
      rgbToggleOff: '🎯 RGB Picker: Off (F10 to toggle)',
      rgbToggleOn: '🎯 RGB Picker: On (F10 to close)',
      lastColor: 'Last Color:',
      rgbPlaceholder: 'Press F10 to pick color',
      rgbHint: 'Press F10 to copy the color under the cursor to clipboard and show it on screen.',
      jsonBackup: 'JSON Backup',
      exportJson: '📤 Export JSON',
      importJson: '📥 Import JSON',
      language: 'Language',
      hideCount: 'Hide Color',
      replaceCount: 'Replace Color',
      addColor: '+ Add Color',
      pasteAdd: '📋 Paste from Clipboard',
      editSelected: 'Edit Selected Color',
      colorToReplace: 'Color to Replace',
      newColor: 'New Color',
      paste: '📋 Paste from Clipboard',
      tolerance: 'Tolerance',
      hintSelect: 'Select a color from Active Layers to edit.',
      hintEmpty: 'No colors yet. Add with "+ Add Color".',
      layerText: 'Text',
      layerLogo: 'Logo',
      delete: 'Delete',
      show: 'Show',
      hide: 'Hide',
      maxLayers: 'Max {n} layers allowed (text + logo + color)',
      colorAdded: '✅ Color added: {c}',
      colorExists: 'ℹ️ Color already in list: {c}',
      colorNotFound: '⚠️ No valid RGB/HEX found in clipboard',
      clipboardEmpty: '⚠️ Clipboard empty or inaccessible',
      copied: '✅ Copied: {c}',
      clipboardCopied: '📋 Copied: {c}',
      newColorToast: '✅ New color: {c}',
      enterColor: 'Enter color',
      red: 'Red (R)',
      green: 'Green (G)',
      blue: 'Blue (B)',
      pickColor: 'Pick Color',
      newColorTitle: 'New Color',
      rgbPickerName: 'RGB Picker',
      invalidJson: 'Invalid JSON format.',
      jsonReadError: 'Could not read JSON file: {e}',
      hideThis: 'Temporarily stop this color',
      showThis: 'Re-apply this color',
      layerPlaceholder: '(Empty Text)',
      bugReport: 'Bug Report',
      supportNexa: 'Support Nexa',
      supportTitle: 'Support Nexa',
      supportWallets: 'Crypto Wallets',
      supportEmail: 'Email',
      copyAddress: 'Copy',
      copiedAddress: '📋 Copied: {c}',
      undo: 'Undo (Ctrl+Z)',
      redo: 'Redo (Ctrl+Y)',
      undoToast: '↶ Undone',
      redoToast: '↷ Redone',
      duplicate: '⧉ Duplicate',
      secText: 'Text',
      secFont: 'Font & Spacing',
      secColors: 'Colors',
      secEffects: 'Effects',
      secBorder: 'Border',
      secImage: 'Image',
      letterSpacing: 'Letter Spacing',
      blur: 'Background Blur',
      uploadFont: '📁 Upload Font (.ttf / .otf)',
      removeFont: '🗑 Remove',
      fontLoaded: '✅ Font loaded: {n}',
      fontError: '⚠️ Could not load the font file',
      fontTooBig: '⚠️ Font file is too large (max 8 MB)',
      fontGroupSystem: 'System Fonts',
      fontGroupCustom: 'Custom Fonts',
      resizeHint: 'Tip: drag the corner handles on the screen to resize the selected layer.',
      emptyList: 'No layers yet. Add some text or a logo to get started.',
      pickToEdit: 'Select a layer on the left to edit it here.',
      shortcuts: 'Shortcuts',
      shortcutToggle: 'Open / close panel',
      shortcutUndo: 'Undo',
      shortcutRedo: 'Redo',
      shortcutPicker: 'RGB picker'
    },
    tr: {
      panelTitle: 'Nexa: Ekran Yazısı',
      closeTitle: 'Kapat (Insert)',
      tabLayers: 'KATMANLAR',
      tabSettings: 'AYARLAR',
      addText: 'Yazı Ekle',
      addLogo: 'Logo Ekle',
      openHide: 'Renk Gizle',
      openReplace: 'Renk Değiştir',
      hideOn: 'AÇIK',
      hideOff: 'KAPALI',
      replaceOn: 'AÇIK',
      replaceOff: 'KAPALI',
      activeLayers: 'Aktif Katmanlar (Düzenlemek için seç)',
      textContent: 'Metin İçeriği',
      textPlaceholder: 'Ekrana yazılacak metin...',
      font: 'Yazı Tipi (Font)',
      size: 'Boyut (px)',
      textStyle: 'Metin Stili',
      shadow: 'Gölge',
      textColor: 'Yazı Rengi',
      bg: 'Arka Plan',
      bgOpacity: 'Arka Plan Opaklık',
      selectLogo: "PC'den Logo Seç",
      fileLabel: '📁 Bilgisayardan Görsel Seç (PNG, JPG, GIF)',
      logoUrl: 'Görsel veya Site Linki (Örn: youtube.com)',
      logoWidth: 'Logo Genişliği (px)',
      centerLogo: '🎯 Ekranın Ortasına Taşı',
      opacity: 'Genel Opaklık',
      radius: 'Köşe Yuvarlaklık',
      borderWidth: 'Çerçeve Kalınlık',
      borderColor: 'Çerçeve Rengi',
      clearAll: 'Tüm Katmanları Temizle',
      outline: 'Seçim Çerçevesi',
      outlineOn: 'Çerçeve: Açık',
      outlineOff: 'Çerçeve: Kapalı',
      rgbPicker: 'RGB Bulucu (F10)',
      rgbToggleOff: '🎯 RGB Bulucu: Kapalı (F10 ile Aç/Kapat)',
      rgbToggleOn: '🎯 RGB Bulucu: Açık (F10 ile Kapat)',
      lastColor: 'Son Renk:',
      rgbPlaceholder: 'F10 ile renk al',
      rgbHint: 'F10 basınca mouse imlecinin altındaki renk panoya kopyalanır ve ekranda gösterilir.',
      jsonBackup: 'JSON Yedekleme',
      exportJson: '📤 JSON Dışa Aktar',
      importJson: '📥 JSON İçe Aktar',
      language: 'Dil',
      hideCount: 'Renk Gizle',
      replaceCount: 'Renk Değiştir',
      addColor: '+ Renk Ekle',
      pasteAdd: '📋 Panodan Ekle',
      editSelected: 'Seçili Rengi Düzenle',
      colorToReplace: 'Değiştirilecek Renk',
      newColor: 'Çevrilecek Yeni Renk',
      paste: '📋 Panodan Yapıştır',
      tolerance: 'Tolerans',
      hintSelect: 'Düzenlemek için Aktif Katmanlar listesinden bir renk seç.',
      hintEmpty: 'Henüz renk yok. "+ Renk Ekle" ile ekle.',
      layerText: 'Yazı',
      layerLogo: 'Logo',
      delete: 'Sil',
      show: 'Göster',
      hide: 'Gizle',
      maxLayers: 'En fazla {n} katman eklenebilir (yazı + logo + renk)',
      colorAdded: '✅ Renk eklendi: {c}',
      colorExists: 'ℹ️ Bu renk zaten listede: {c}',
      colorNotFound: '⚠️ Panoda geçerli RGB/HEX bulunamadı',
      clipboardEmpty: '⚠️ Pano boş veya erişilemedi',
      copied: '✅ Kopyalandı: {c}',
      clipboardCopied: '📋 Kopyalandı: {c}',
      newColorToast: '✅ Yeni renk: {c}',
      enterColor: 'Renk Seç',
      red: 'Kırmızı (R)',
      green: 'Yeşil (G)',
      blue: 'Mavi (B)',
      pickColor: 'Renk Seç',
      newColorTitle: 'Yeni Renk',
      rgbPickerName: 'RGB Bulucu',
      invalidJson: 'Geçersiz JSON formatı.',
      jsonReadError: 'JSON dosyası okunamadı: {e}',
      hideThis: 'Bu rengi geçici olarak durdur',
      showThis: 'Bu rengi tekrar uygula',
      layerPlaceholder: '(Boş Yazı)',
      bugReport: 'Hata Bildir',
      supportNexa: 'Nexa\'yı Destekle',
      supportTitle: 'Nexa\'yı Destekle',
      supportWallets: 'Kripto Cüzdanlar',
      supportEmail: 'E-posta',
      copyAddress: 'Kopyala',
      copiedAddress: '📋 Kopyalandı: {c}',
      undo: 'Geri Al (Ctrl+Z)',
      redo: 'Yinele (Ctrl+Y)',
      undoToast: '↶ Geri alındı',
      redoToast: '↷ Yinelendi',
      duplicate: '⧉ Çoğalt',
      secText: 'Metin',
      secFont: 'Yazı Tipi ve Aralık',
      secColors: 'Renkler',
      secEffects: 'Efektler',
      secBorder: 'Çerçeve',
      secImage: 'Görsel',
      letterSpacing: 'Karakter Aralığı',
      blur: 'Arka Plan Bulanıklığı',
      uploadFont: '📁 Font Yükle (.ttf / .otf)',
      removeFont: '🗑 Sil',
      fontLoaded: '✅ Font yüklendi: {n}',
      fontError: '⚠️ Font dosyası yüklenemedi',
      fontTooBig: '⚠️ Font dosyası çok büyük (en fazla 8 MB)',
      fontGroupSystem: 'Sistem Fontları',
      fontGroupCustom: 'Özel Fontlar',
      resizeHint: 'İpucu: seçili katmanı yeniden boyutlandırmak için ekrandaki köşe tutamaçlarını sürükle.',
      emptyList: 'Henüz katman yok. Başlamak için yazı veya logo ekle.',
      pickToEdit: 'Düzenlemek için soldan bir katman seç.',
      shortcuts: 'Kısayollar',
      shortcutToggle: 'Paneli aç / kapat',
      shortcutUndo: 'Geri al',
      shortcutRedo: 'Yinele',
      shortcutPicker: 'RGB bulucu'
    }
  };

  function t(key, vars) {
    let str = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return str;
  }

  let layers = [];
  let selectedId = null;
  let idCounter = 1;
  let showOutline = true;
  let isRestoring = false;
  let activePanel = null;

  // ----- Geri al / Yinele durumu -----
  const HISTORY_LIMIT = 80;
  let historyStack = [];
  let historyIndex = -1;
  let historyTimer = null;
  let historyLock = false;
  const srcRegistry = new Map();
  const srcById = [];

  // ----- Köşe tutamaçları -----
  let handlesEl = null;
  let handlesRaf = 0;
  let resizeState = null;

  // ----- Fontlar -----
  const FONT_STORAGE_KEY = 'eyy_custom_fonts';
  const MAX_FONT_BYTES = 8 * 1024 * 1024;
  const BASE_FONTS = [
    ['Arial, sans-serif', 'Arial'],
    ["'Segoe UI', sans-serif", 'Segoe UI'],
    ['Tahoma, sans-serif', 'Tahoma'],
    ["'Trebuchet MS', sans-serif", 'Trebuchet MS'],
    ['Verdana, sans-serif', 'Verdana'],
    ['Impact, sans-serif', 'Impact'],
    ["'Courier New', monospace", 'Courier New (Monospace)'],
    ["'Times New Roman', serif", 'Times New Roman'],
    ['Georgia, serif', 'Georgia'],
    ["'Comic Sans MS', cursive", 'Comic Sans']
  ];
  let customFonts = [];
  const loadedFontFaces = new Map();

  let colorHideConfig = {
    enabled: false,
    replaceEnabled: false,
    colors: [],
    selectedId: null
  };
  let hideColorIdCounter = 1;

  function getTotalLayerCount() {
    return layers.length + colorHideConfig.colors.length;
  }

  let screenScanTimer = null;
  const processedScreenImgs = new WeakSet();
  const modifiedScreenEls = new Map();

  let rgbPickerActive = false;
  let rgbPickerOverlay = null;
  let rgbPickerTooltip = null;
  let rgbPickerHandlers = null;

  function svgDataUrl(svgString) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgString.trim());
  }

  const DEFAULT_LOGO = svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <rect width="120" height="120" rx="20" fill="#3b82f6"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial" font-size="22" font-weight="bold">LOGO</text>
    </svg>
  `);

  const PLATFORM_LOGOS = {
    youtube: { label: 'YouTube Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112"><rect width="160" height="112" rx="26" fill="#FF0000"/><polygon points="64,32 114,56 64,80" fill="#FFFFFF"/></svg>`) },
    twitch: { label: 'Twitch Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#9146FF"/><path fill="#FFFFFF" d="M30 22h66v44L78 84H62l-12 12H38V84H24V34l6-12zm8 8v44h16v10l10-10h24V30H38zm22 12h8v20h-8V42zm18 0h8v20h-8V42z"/></svg>`) },
    kick: { label: 'Kick Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#0b0e11"/><path fill="#53FC18" d="M28 24h22v24l18-24h25L71 54l23 42H69L55 70l-5 6v20H28V24z"/></svg>`) },
    discord: { label: 'Discord Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#5865F2"/><circle cx="46" cy="58" r="7" fill="#FFFFFF"/><circle cx="74" cy="58" r="7" fill="#FFFFFF"/><path d="M32 76 Q60 90 88 76" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`) },
    github: { label: 'GitHub Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#181717"/><circle cx="60" cy="60" r="32" fill="#FFFFFF"/><circle cx="48" cy="54" r="5" fill="#181717"/><circle cx="72" cy="54" r="5" fill="#181717"/><path d="M44 72 Q60 84 76 72" stroke="#181717" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`) },
    x: { label: 'X Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#000000"/><path d="M32 30 L88 90 M88 30 L32 90" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/></svg>`) },
    instagram: { label: 'Instagram Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#E1306C"/><rect x="28" y="28" width="64" height="64" rx="18" stroke="#FFFFFF" stroke-width="6" fill="none"/><circle cx="60" cy="60" r="14" stroke="#FFFFFF" stroke-width="6" fill="none"/><circle cx="79" cy="41" r="4" fill="#FFFFFF"/></svg>`) },
    tiktok: { label: 'TikTok Logo', src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="24" fill="#010101"/><path d="M66 28 V72 A14 14 0 1 1 52 58" stroke="#FE2C55" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M66 28 Q74 42 90 44" stroke="#25F4EE" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`) }
  };

  const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.bmp', '.ico', '.avif'];

  function clampRgb(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(255, Math.round(n)));
  }

  function rgbToHex(r, g, b) {
    const toHex = (c) => clampRgb(c).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function hexToRgb(hex) {
    const clean = (hex || '#000000').replace('#', '');
    if (clean.length !== 6) return { r: 0, g: 255, b: 0 };
    return { r: clampRgb(parseInt(clean.slice(0, 2), 16)), g: clampRgb(parseInt(clean.slice(2, 4), 16)), b: clampRgb(parseInt(clean.slice(4, 6), 16)) };
  }

  function parseRgbaString(str) {
    if (!str || str === 'transparent' || str === 'none') return null;
    const match = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!match) return null;
    const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
    if (alpha <= 0.02) return null;
    return { r: clampRgb(parseFloat(match[1])), g: clampRgb(parseFloat(match[2])), b: clampRgb(parseFloat(match[3])) };
  }

  function parseColorFromText(text) {
    if (!text) return null;
    const str = String(text).trim();
    const rgbMatch = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
    if (rgbMatch) {
      return { r: clampRgb(parseFloat(rgbMatch[1])), g: clampRgb(parseFloat(rgbMatch[2])), b: clampRgb(parseFloat(rgbMatch[3])) };
    }
    const hexMatch = str.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);
    if (hexMatch) {
      let hex = hexMatch[1];
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      return hexToRgb('#' + hex);
    }
    return null;
  }

  function findHideMatch(r, g, b) {
    const list = colorHideConfig.colors;
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (c.active === false) continue;
      if (c.replace ? !colorHideConfig.replaceEnabled : !colorHideConfig.enabled) continue;
      const tol = Math.max(0, Math.min(120, Number(c.tolerance) || 0));
      if (Math.abs(r - c.r) <= tol && Math.abs(g - c.g) <= tol && Math.abs(b - c.b) <= tol) return c;
    }
    return null;
  }

  function isColorEffectOn() {
    return !!(colorHideConfig.enabled || colorHideConfig.replaceEnabled);
  }

  function hideTargetHex(c) {
    return rgbToHex(c.tr, c.tg, c.tb);
  }

  function normalizeColorHideConfig(raw) {
    const cfg = { enabled: false, replaceEnabled: false, colors: [], selectedId: null };
    let nextId = 1;
    if (raw && typeof raw === 'object') {
      cfg.enabled = !!raw.enabled;
      cfg.replaceEnabled = raw.replaceEnabled !== undefined ? !!raw.replaceEnabled : !!raw.enabled;
      let source = [];
      if (Array.isArray(raw.colors)) {
        source = raw.colors;
      } else if (raw.r !== undefined || raw.g !== undefined || raw.b !== undefined) {
        source = [{ r: raw.r, g: raw.g, b: raw.b, tolerance: raw.tolerance }];
      }
      source.slice(0, MAX_HIDE_COLORS).forEach((item) => {
        if (!item || typeof item !== 'object') return;
        cfg.colors.push({
          id: nextId++,
          r: clampRgb(item.r ?? 0),
          g: clampRgb(item.g ?? 255),
          b: clampRgb(item.b ?? 0),
          tolerance: Math.max(0, Math.min(120, Number(item.tolerance ?? 25) || 0)),
          active: item.active !== false,
          replace: !!item.replace,
          tr: clampRgb(item.tr ?? 255),
          tg: clampRgb(item.tg ?? 255),
          tb: clampRgb(item.tb ?? 255)
        });
      });
    }
    cfg.selectedId = cfg.colors.length ? cfg.colors[0].id : null;
    hideColorIdCounter = nextId;
    return cfg;
  }

  function hasImageExtension(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const pathname = (parsed.pathname || '').toLowerCase();
      return IMAGE_EXTENSIONS.some((ext) => pathname.endsWith(ext));
    } catch {
      const clean = rawUrl.split('?')[0].split('#')[0].toLowerCase();
      return IMAGE_EXTENSIONS.some((ext) => clean.endsWith(ext));
    }
  }

  function resolveLogoFromUrl(rawUrl, fallbackId = 1) {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return { src: DEFAULT_LOGO, name: `Logo #${fallbackId}` };
    if (trimmed.startsWith('data:image/') || hasImageExtension(trimmed)) {
      return { src: trimmed, name: `Logo #${fallbackId}` };
    }
    try {
      const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
      const host = parsed.hostname.toLowerCase();
      if (host.includes('youtube.com') || host.includes('youtu.be')) return { src: PLATFORM_LOGOS.youtube.src, name: PLATFORM_LOGOS.youtube.label };
      if (host.includes('twitch.tv')) return { src: PLATFORM_LOGOS.twitch.src, name: PLATFORM_LOGOS.twitch.label };
      if (host.includes('kick.com')) return { src: PLATFORM_LOGOS.kick.src, name: PLATFORM_LOGOS.kick.label };
      if (host.includes('discord.com') || host.includes('discord.gg')) return { src: PLATFORM_LOGOS.discord.src, name: PLATFORM_LOGOS.discord.label };
      if (host.includes('github.com')) return { src: PLATFORM_LOGOS.github.src, name: PLATFORM_LOGOS.github.label };
      if (host.includes('x.com') || host.includes('twitter.com')) return { src: PLATFORM_LOGOS.x.src, name: PLATFORM_LOGOS.x.label };
      if (host.includes('instagram.com')) return { src: PLATFORM_LOGOS.instagram.src, name: PLATFORM_LOGOS.instagram.label };
      if (host.includes('tiktok.com')) return { src: PLATFORM_LOGOS.tiktok.src, name: PLATFORM_LOGOS.tiktok.label };
      return { src: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`, name: `${host} Logo` };
    } catch {
      return { src: DEFAULT_LOGO, name: `Logo #${fallbackId}` };
    }
  }

  function getViewportSize() {
    return {
      width: document.documentElement.clientWidth || window.innerWidth,
      height: document.documentElement.clientHeight || window.innerHeight
    };
  }

  function isMenuOpen() {
    return panel.style.display === 'flex';
  }

  function syncMenuInteractiveState() {
    const open = isMenuOpen();
    layers.forEach((layer) => {
      layer.el.classList.toggle('eyy-draggable-active', open);
      if (open && showOutline && layer.id === selectedId) {
        layer.el.classList.add('eyy-active-outline');
      } else {
        layer.el.classList.remove('eyy-active-outline');
      }
    });
    scheduleHandlesUpdate();
  }

  function buildStatePayload(opts = {}) {
    const vp = getViewportSize();
    return {
      version: 10,
      viewportWidth: vp.width,
      viewportHeight: vp.height,
      showOutline,
      lang: currentLang,
      customFonts: opts.includeFonts
        ? customFonts
            .filter((f) => layers.some((l) => l.type === 'text' && l.font === fontCssValue(f.family)))
            .map((f) => ({ family: f.family, label: f.label, b64: f.b64 }))
        : undefined,
      colorHide: {
        enabled: colorHideConfig.enabled,
        replaceEnabled: colorHideConfig.replaceEnabled,
        colors: colorHideConfig.colors.map((c) => ({
          r: c.r, g: c.g, b: c.b,
          tolerance: c.tolerance,
          active: c.active !== false,
          replace: !!c.replace,
          tr: c.tr, tg: c.tg, tb: c.tb
        }))
      },
      layers: layers.map((l) => {
        const rect = l.el.getBoundingClientRect();
        const exactLeft = Number.isFinite(l.left) ? Math.round(l.left) : Math.round(rect.left);
        const exactTop = Number.isFinite(l.top) ? Math.round(l.top) : Math.round(rect.top);
        const base = {
          type: l.type,
          left: exactLeft,
          top: exactTop,
          viewportWidth: vp.width,
          viewportHeight: vp.height,
          leftPercent: Number(((exactLeft / vp.width) * 100).toFixed(4)),
          topPercent: Number(((exactTop / vp.height) * 100).toFixed(4)),
          opacity: l.opacity,
          hidden: !!l.hidden,
          radius: l.radius,
          borderWidth: l.borderWidth,
          borderColor: l.borderColor,
          blur: l.blur || 0
        };
        if (l.type === 'text') {
          return { ...base, text: l.text, font: l.font, size: l.size, color: l.color, bgColor: l.bgColor, bgAlpha: l.bgAlpha, bold: l.bold, italic: l.italic, underline: l.underline, shadow: l.shadow, letterSpacing: l.letterSpacing || 0 };
        } else {
          return { ...base, name: l.name, src: l.src, urlInput: l.urlInput, width: l.width };
        }
      })
    };
  }

  function saveStateToStorage() {
    if (isRestoring) return;
    scheduleHistoryPush();
    try {
      const payload = buildStatePayload();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('EYY localStorage kayıt uyarısı:', err);
    }
  }

  function colorPanelHtml(p, isReplace) {
    const targetBox = isReplace ? `
        <div style="display:flex; flex-direction:column; gap:6px; border-top:1px dashed #334155; padding-top:6px;">
          <span class="eyy-label" data-i18n="newColor">${t('newColor')}</span>
          <div class="eyy-row-inline" style="align-items:center; gap:6px;">
            <input type="color" id="eyy-${p}-target-picker" class="eyy-color-picker" value="#ffffff" title="${t('newColor')}" style="width:34px; height:28px; padding:0; flex-shrink:0;">
            <input type="number" id="eyy-${p}-tr" class="eyy-input" min="0" max="255" value="255" placeholder="R" title="${t('red')}" style="flex:1; min-width:0; padding:5px;">
            <input type="number" id="eyy-${p}-tg" class="eyy-input" min="0" max="255" value="255" placeholder="G" title="${t('green')}" style="flex:1; min-width:0; padding:5px;">
            <input type="number" id="eyy-${p}-tb" class="eyy-input" min="0" max="255" value="255" placeholder="B" title="${t('blue')}" style="flex:1; min-width:0; padding:5px;">
          </div>
          <button type="button" id="eyy-${p}-target-paste-btn" class="eyy-toggle-btn" style="padding:6px 8px; flex:none;">${t('paste')}</button>
        </div>` : '';

    return `
        <div id="eyy-${p}-panel" style="display:none; flex-direction:column; gap:6px; border:1px solid #334155; background:rgba(15,23,42,0.75); border-radius:8px; padding:8px;">
          <span class="eyy-label"><span data-i18n="${isReplace ? 'replaceCount' : 'hideCount'}">${t(isReplace ? 'replaceCount' : 'hideCount')}</span> (<span id="eyy-${p}-count">0</span>)</span>
          <span id="eyy-${p}-hint" class="eyy-label" style="text-transform:none; opacity:0.8;"></span>
          <div class="eyy-row-inline" style="gap:6px;">
            <button type="button" id="eyy-${p}-add-btn" class="eyy-btn eyy-btn-secondary" style="flex:1;">${t('addColor')}</button>
            <button type="button" id="eyy-${p}-paste-btn" class="eyy-toggle-btn" style="flex:1; padding:8px;">${t('pasteAdd')}</button>
          </div>
          <div id="eyy-${p}-editor" style="display:none; flex-direction:column; gap:6px; border-top:1px solid #334155; padding-top:8px;">
            <span class="eyy-label" data-i18n="${isReplace ? 'colorToReplace' : 'editSelected'}">${t(isReplace ? 'colorToReplace' : 'editSelected')}</span>
            <div class="eyy-row-inline" style="align-items:center; gap:6px;">
              <input type="color" id="eyy-${p}-picker" class="eyy-color-picker" value="#00ff00" title="${t('pickColor')}" style="width:34px; height:28px; padding:0; flex-shrink:0;">
              <input type="number" id="eyy-${p}-r" class="eyy-input" min="0" max="255" value="0" placeholder="R" title="${t('red')}" style="flex:1; min-width:0; padding:5px;">
              <input type="number" id="eyy-${p}-g" class="eyy-input" min="0" max="255" value="255" placeholder="G" title="${t('green')}" style="flex:1; min-width:0; padding:5px;">
              <input type="number" id="eyy-${p}-b" class="eyy-input" min="0" max="255" value="0" placeholder="B" title="${t('blue')}" style="flex:1; min-width:0; padding:5px;">
            </div>
            <div class="eyy-row-inline" style="align-items:center; gap:8px;">
              <span class="eyy-label" style="margin:0; white-space:nowrap;"><span data-i18n="tolerance">${t('tolerance')}</span>: <span id="eyy-${p}-tol-val">25</span></span>
              <input type="range" id="eyy-${p}-tol" class="eyy-range" data-fmt="" min="0" max="120" step="1" value="25" style="flex:1; margin:0;">
            </div>${targetBox}
          </div>
        </div>`;
  }

  function sliderHtml(id, key, min, max, step, value, fmt) {
    return `
        <div class="eyy-row eyy-slider-row">
          <div class="eyy-slider-head">
            <span class="eyy-label" data-i18n="${key}">${t(key)}</span>
            <output class="eyy-out" id="${id}-out"></output>
          </div>
          <input type="range" id="${id}" class="eyy-range" min="${min}" max="${max}" step="${step}" value="${value}" data-fmt="${fmt}">
        </div>`;
  }

  const panel = document.createElement('div');
  panel.id = 'eyy-control-panel';
  panel.innerHTML = `
    <div id="eyy-header">
      <div class="eyy-title">
        <img id="eyy-logo-img" class="eyy-brand-logo" alt="Nexa" draggable="false">
        <span class="eyy-title-text" data-i18n="panelTitle">${t('panelTitle')}</span>
        <span class="eyy-badge"><span id="eyy-count">0</span>/${MAX_LAYERS}</span>
      </div>
      <div class="eyy-header-actions">
        <button type="button" id="eyy-undo-btn" class="eyy-icon-btn" title="${t('undo')}" disabled>↶</button>
        <button type="button" id="eyy-redo-btn" class="eyy-icon-btn" title="${t('redo')}" disabled>↷</button>
        <button type="button" id="eyy-close-btn" class="eyy-icon-btn" title="${t('closeTitle')}">✕</button>
      </div>
    </div>

    <div class="eyy-tabs">
      <button type="button" id="eyy-tab-layers" class="eyy-tab-btn active" data-i18n="tabLayers">${t('tabLayers')}</button>
      <button type="button" id="eyy-tab-settings" class="eyy-tab-btn" data-i18n="tabSettings">${t('tabSettings')}</button>
    </div>

    <div class="eyy-body">
      <div id="eyy-tab-content-layers" class="eyy-tab-content">
        <div class="eyy-cols">
        <div class="eyy-col-left">
        <div class="eyy-tiles" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;">
          <button type="button" id="eyy-add-text-btn" class="eyy-tile" style="--c:59,130,246">
            <span class="eyy-tile-ico"><svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg></span>
            <span class="eyy-tile-lbl" data-i18n="addText">${t('addText')}</span>
          </button>
          <button type="button" id="eyy-add-logo-btn" class="eyy-tile" style="--c:16,185,129">
            <span class="eyy-tile-ico"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/></svg></span>
            <span class="eyy-tile-lbl" data-i18n="addLogo">${t('addLogo')}</span>
          </button>
          <div class="eyy-tile-wrap" style="position:relative;display:flex;min-width:0;">
            <button type="button" id="eyy-open-hide-btn" class="eyy-tile" style="--c:168,85,247">
              <span class="eyy-tile-ico"><svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4 9.5 6-.4.8-1.1 1.8-2 2.8M6.5 7.6C4.5 9 3.2 10.9 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.4 4-.9"/></svg></span>
              <span class="eyy-tile-lbl" data-i18n="openHide">${t('openHide')}</span>
            </button>
            <button type="button" id="eyy-color-hide-toggle" class="eyy-switch">${t('hideOff')}</button>
          </div>
          <div class="eyy-tile-wrap" style="position:relative;display:flex;min-width:0;">
            <button type="button" id="eyy-open-replace-btn" class="eyy-tile" style="--c:245,158,11">
              <span class="eyy-tile-ico"><svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg></span>
              <span class="eyy-tile-lbl" data-i18n="openReplace">${t('openReplace')}</span>
            </button>
            <button type="button" id="eyy-color-replace-toggle" class="eyy-switch">${t('replaceOff')}</button>
          </div>
        </div>

        <div class="eyy-row">
          <span class="eyy-label" data-i18n="activeLayers">${t('activeLayers')}</span>
          <div id="eyy-layers-list"></div>
        </div>

        <button type="button" id="eyy-clear-all-btn" class="eyy-btn eyy-btn-danger" data-i18n="clearAll">${t('clearAll')}</button>
        </div>
        <div class="eyy-col-right">
        <div id="eyy-right-hint" class="eyy-empty eyy-right-hint" data-i18n="pickToEdit">${t('pickToEdit')}</div>
        <div id="eyy-text-editor" class="eyy-editor" style="display:none;">
          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secText">${t('secText')}</div>
            <textarea id="eyy-text-input" class="eyy-textarea" placeholder="${t('textPlaceholder')}"></textarea>
          </div>

          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secFont">${t('secFont')}</div>
            <div class="eyy-split">
              <div class="eyy-field eyy-grow2">
                <span class="eyy-label" data-i18n="font">${t('font')}</span>
                <select id="eyy-font-select" class="eyy-select"></select>
              </div>
              <div class="eyy-field eyy-grow">
                <span class="eyy-label" data-i18n="size">${t('size')}</span>
                <input type="number" id="eyy-size-input" class="eyy-input" min="8" max="400" value="24">
              </div>
            </div>
            <div class="eyy-split">
              <label for="eyy-font-file" class="eyy-file-label eyy-grow" data-i18n="uploadFont">${t('uploadFont')}</label>
              <input type="file" id="eyy-font-file" accept=".ttf,.otf,.woff,.woff2" style="display:none;">
              <button type="button" id="eyy-font-remove-btn" class="eyy-btn eyy-btn-danger eyy-btn-sm" style="display:none;" data-i18n="removeFont">${t('removeFont')}</button>
            </div>
            ${sliderHtml('eyy-letter-spacing', 'letterSpacing', -5, 30, 0.5, 0, 'px')}
            <div class="eyy-field">
              <span class="eyy-label" data-i18n="textStyle">${t('textStyle')}</span>
              <div class="eyy-style-toggles">
                <button type="button" id="eyy-bold-btn" class="eyy-toggle-btn"><b>B</b></button>
                <button type="button" id="eyy-italic-btn" class="eyy-toggle-btn"><i>I</i></button>
                <button type="button" id="eyy-underline-btn" class="eyy-toggle-btn"><u>U</u></button>
                <button type="button" id="eyy-shadow-btn" class="eyy-toggle-btn" data-i18n="shadow">${t('shadow')}</button>
              </div>
            </div>
          </div>

          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secColors">${t('secColors')}</div>
            <div class="eyy-split">
              <div class="eyy-field eyy-color-field">
                <span class="eyy-label" data-i18n="textColor">${t('textColor')}</span>
                <input type="color" id="eyy-color-input" class="eyy-color-picker" value="#ffffff">
              </div>
              <div class="eyy-field eyy-color-field">
                <span class="eyy-label" data-i18n="bg">${t('bg')}</span>
                <input type="color" id="eyy-bg-input" class="eyy-color-picker" value="#000000">
              </div>
            </div>
            ${sliderHtml('eyy-bg-alpha', 'bgOpacity', 0, 1, 0.05, 0.6, 'pct')}
          </div>
        </div>

        <div id="eyy-logo-editor" class="eyy-editor" style="display:none;">
          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secImage">${t('secImage')}</div>
            <div class="eyy-row">
              <span class="eyy-label" data-i18n="selectLogo">${t('selectLogo')}</span>
              <label for="eyy-logo-file" class="eyy-file-label" data-i18n="fileLabel">${t('fileLabel')}</label>
              <input type="file" id="eyy-logo-file" accept="image/*" style="display:none;">
            </div>
            <div class="eyy-row">
              <span class="eyy-label" data-i18n="logoUrl">${t('logoUrl')}</span>
              <input type="text" id="eyy-logo-url" class="eyy-input" placeholder="https://www.youtube.com  /  .../logo.png">
            </div>
            <div class="eyy-row">
              <span class="eyy-label" data-i18n="logoWidth">${t('logoWidth')}</span>
              <input type="number" id="eyy-logo-width" class="eyy-input" min="20" max="2000" value="120">
            </div>
            <button type="button" id="eyy-center-logo-btn" class="eyy-btn eyy-btn-ghost" data-i18n="centerLogo">${t('centerLogo')}</button>
          </div>
        </div>

        <div id="eyy-common-editor" class="eyy-editor" style="display:none;">
          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secEffects">${t('secEffects')}</div>
            ${sliderHtml('eyy-opacity-input', 'opacity', 0.1, 1, 0.05, 1, 'pct')}
            ${sliderHtml('eyy-radius-input', 'radius', 0, 100, 1, 6, 'px')}
            ${sliderHtml('eyy-blur-input', 'blur', 0, 30, 1, 0, 'px')}
          </div>

          <div class="eyy-section">
            <div class="eyy-section-title" data-i18n="secBorder">${t('secBorder')}</div>
            <div class="eyy-split">
              <div class="eyy-field eyy-grow">
                <span class="eyy-label" data-i18n="borderWidth">${t('borderWidth')}</span>
                <input type="number" id="eyy-border-width" class="eyy-input" min="0" max="15" value="0">
              </div>
              <div class="eyy-field" style="width:84px;">
                <span class="eyy-label" data-i18n="borderColor">${t('borderColor')}</span>
                <input type="color" id="eyy-border-color" class="eyy-color-picker" value="#3b82f6">
              </div>
            </div>
          </div>

          <button type="button" id="eyy-duplicate-btn" class="eyy-btn eyy-btn-ghost" data-i18n="duplicate">${t('duplicate')}</button>
          <span class="eyy-hint" data-i18n="resizeHint">${t('resizeHint')}</span>
        </div>

        ${colorPanelHtml('hide', false)}
        ${colorPanelHtml('replace', true)}

        </div>
        </div>
      </div>

      <div id="eyy-tab-content-settings" class="eyy-tab-content" style="display:none;">
        <div class="eyy-section">
          <div class="eyy-section-title" data-i18n="language">${t('language')}</div>
          <select id="eyy-lang-select" class="eyy-select">
            <option value="en">English (EN)</option>
            <option value="tr">Türkçe (TR)</option>
          </select>
        </div>

        <div class="eyy-section">
          <div class="eyy-section-title" data-i18n="outline">${t('outline')}</div>
          <button type="button" id="eyy-outline-toggle" class="eyy-toggle-btn active eyy-wide">${t('outlineOn')}</button>
        </div>

        <div class="eyy-section">
          <div class="eyy-section-title" data-i18n="rgbPicker">${t('rgbPicker')}</div>
          <button type="button" id="eyy-rgb-picker-toggle" class="eyy-toggle-btn eyy-wide">${t('rgbToggleOff')}</button>
          <div class="eyy-picker-row">
            <input type="color" id="eyy-rgb-picker-preview" class="eyy-color-picker" value="#000000" disabled>
            <input type="text" id="eyy-rgb-picker-value" class="eyy-input eyy-mono" readonly value="" placeholder="${t('rgbPlaceholder')}">
            <button type="button" id="eyy-rgb-picker-copy" class="eyy-toggle-btn eyy-sm" title="Copy">📋</button>
          </div>
          <span class="eyy-hint" data-i18n="rgbHint">${t('rgbHint')}</span>
        </div>

        <div class="eyy-section">
          <div class="eyy-section-title" data-i18n="jsonBackup">${t('jsonBackup')}</div>
          <div class="eyy-split" style="align-items:stretch;">
            <button type="button" id="eyy-export-btn" class="eyy-toggle-btn eyy-grow" data-i18n="exportJson">${t('exportJson')}</button>
            <label for="eyy-import-file" class="eyy-toggle-btn eyy-grow eyy-label-btn" data-i18n="importJson">${t('importJson')}</label>
            <input type="file" id="eyy-import-file" accept=".json,application/json" style="display:none;">
          </div>
        </div>

        <div class="eyy-section">
          <div class="eyy-section-title" data-i18n="shortcuts">${t('shortcuts')}</div>
          <div class="eyy-kbd-list">
            <div class="eyy-kbd-row"><span data-i18n="shortcutToggle">${t('shortcutToggle')}</span><span class="eyy-kbd">Insert</span></div>
            <div class="eyy-kbd-row"><span data-i18n="shortcutUndo">${t('shortcutUndo')}</span><span class="eyy-kbd">Ctrl + Z</span></div>
            <div class="eyy-kbd-row"><span data-i18n="shortcutRedo">${t('shortcutRedo')}</span><span class="eyy-kbd">Ctrl + Y</span></div>
            <div class="eyy-kbd-row"><span data-i18n="shortcutPicker">${t('shortcutPicker')}</span><span class="eyy-kbd">F10</span></div>
          </div>
        </div>
      </div>
    </div>

    <div id="eyy-footer">
      <button type="button" id="eyy-support-btn" class="eyy-footer-btn eyy-footer-left"></button>
      <button type="button" id="eyy-bug-report-btn" class="eyy-footer-btn eyy-footer-right"></button>
    </div>
  `;
  document.body.appendChild(panel);

  // ----- Marka logosu (önce eklentideki yerel dosya, olmazsa uzak link) -----
  const brandImg = document.getElementById('eyy-logo-img');
  let localLogo = '';
  try { localLogo = chrome.runtime.getURL('icons/logo.png'); } catch { /* yoksay */ }
  brandImg.onerror = () => {
    brandImg.onerror = () => { brandImg.style.display = 'none'; };
    if (brandImg.src !== LOGO_REMOTE) brandImg.src = LOGO_REMOTE;
  };
  brandImg.src = localLogo || LOGO_REMOTE;

  rebuildFontOptions();

  function applyLanguage() {
    panel.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    const hideToggle = document.getElementById('eyy-color-hide-toggle');
    if (hideToggle) hideToggle.textContent = colorHideConfig.enabled ? t('hideOn') : t('hideOff');
    const replaceToggle = document.getElementById('eyy-color-replace-toggle');
    if (replaceToggle) replaceToggle.textContent = colorHideConfig.replaceEnabled ? t('replaceOn') : t('replaceOff');
    const outlineBtn = document.getElementById('eyy-outline-toggle');
    if (outlineBtn) outlineBtn.textContent = showOutline ? t('outlineOn') : t('outlineOff');
    const rgbBtn = document.getElementById('eyy-rgb-picker-toggle');
    if (rgbBtn) rgbBtn.textContent = rgbPickerActive ? t('rgbToggleOn') : t('rgbToggleOff');
    const valueInput = document.getElementById('eyy-rgb-picker-value');
    if (valueInput && !valueInput.value) valueInput.placeholder = t('rgbPlaceholder');
    const closeBtn = document.getElementById('eyy-close-btn');
    if (closeBtn) closeBtn.title = t('closeTitle');
    const undoBtnEl = document.getElementById('eyy-undo-btn');
    if (undoBtnEl) undoBtnEl.title = t('undo');
    const redoBtnEl = document.getElementById('eyy-redo-btn');
    if (redoBtnEl) redoBtnEl.title = t('redo');
    rebuildFontOptions();
    const langSelect = document.getElementById('eyy-lang-select');
    if (langSelect) langSelect.value = currentLang;
    const bugBtn = document.getElementById('eyy-bug-report-btn');
    if (bugBtn) bugBtn.textContent = '🐞 ' + t('bugReport');
    const supportBtn = document.getElementById('eyy-support-btn');
    if (supportBtn) supportBtn.textContent = '💖 ' + t('supportNexa');
    syncColorHideControls();
    renderLayersList();
    updatePanelVisibility();
  }

  document.getElementById('eyy-lang-select').addEventListener('change', (e) => {
    currentLang = e.target.value === 'tr' ? 'tr' : 'en';
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    applyLanguage();
    saveStateToStorage();
  });

  // --- BUG REPORT / SUPPORT ---
  document.getElementById('eyy-bug-report-btn').addEventListener('click', () => {
    window.open(BUG_REPORT_URL, '_blank', 'noopener,noreferrer');
  });

  function buildSupportModal() {
    const modal = document.createElement('div');
    modal.id = 'eyy-support-modal';
    modal.innerHTML = `
      <div id="eyy-support-modal-backdrop"></div>
      <div id="eyy-support-modal-box">
        <div id="eyy-support-modal-header">
          <span>${t('supportTitle')}</span>
          <button id="eyy-support-modal-close" title="${t('closeTitle')}">✕</button>
        </div>
        <div id="eyy-support-modal-body">
          ${Object.entries(SUPPORT_WALLETS).map(([label, addr]) => `
            <div class="eyy-wallet-row">
              <div class="eyy-wallet-label">${label}</div>
              <div class="eyy-wallet-addr" title="${addr}">${addr}</div>
              <button type="button" class="eyy-toggle-btn eyy-wallet-copy" data-addr="${addr}">${t('copyAddress')}</button>
            </div>
          `).join('')}
          <div class="eyy-wallet-row">
            <div class="eyy-wallet-label">${t('supportEmail')}</div>
            <div class="eyy-wallet-addr">${SUPPORT_EMAIL}</div>
            <button type="button" class="eyy-toggle-btn eyy-wallet-copy" data-addr="${SUPPORT_EMAIL}">${t('copyAddress')}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  let supportModal = null;

  document.getElementById('eyy-support-btn').addEventListener('click', () => {
    if (!supportModal) supportModal = buildSupportModal();
    supportModal.style.display = 'flex';

    supportModal.querySelectorAll('.eyy-wallet-copy').forEach((btn) => {
      btn.onclick = () => {
        const addr = btn.getAttribute('data-addr');
        copyToClipboard(addr);
        showRgbToast(t('copiedAddress', { c: addr }));
      };
    });
    supportModal.querySelector('#eyy-support-modal-close').onclick = () => {
      supportModal.style.display = 'none';
    };
    supportModal.querySelector('#eyy-support-modal-backdrop').onclick = () => {
      supportModal.style.display = 'none';
    };
  });

  // --- rgb bulucu alanı ---
  function getEffectiveBackgroundColor(el) {
    let node = el;
    while (node && node !== document.documentElement) {
      const cs = window.getComputedStyle(node);
      const bg = parseRgbaString(cs.backgroundColor);
      if (bg) return bg;
      node = node.parentElement;
    }
    const bodyBg = parseRgbaString(window.getComputedStyle(document.body).backgroundColor);
    if (bodyBg) return bodyBg;
    const htmlBg = parseRgbaString(window.getComputedStyle(document.documentElement).backgroundColor);
    if (htmlBg) return htmlBg;
    return { r: 255, g: 255, b: 255 };
  }

  function readPixelFromMedia(el, x, y) {
    try {
      if (!el || !el.tagName) return null;
      const tag = el.tagName;
      if (tag !== 'IMG' && tag !== 'CANVAS' && tag !== 'VIDEO') return null;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const naturalW = el.naturalWidth || el.videoWidth || el.width || rect.width;
      const naturalH = el.naturalHeight || el.videoHeight || el.height || rect.height;
      const px = Math.round((x - rect.left) * (naturalW / rect.width));
      const py = Math.round((y - rect.top) * (naturalH / rect.height));
      if (px < 0 || py < 0 || px >= naturalW || py >= naturalH) return null;
      const canvas = document.createElement('canvas');
      canvas.width = naturalW;
      canvas.height = naturalH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(el, 0, 0, naturalW, naturalH);
      const pixel = ctx.getImageData(px, py, 1, 1).data;
      if (pixel[3] === 0) return null;
      return { r: pixel[0], g: pixel[1], b: pixel[2] };
    } catch {
      return null;
    }
  }

  function pickColorAtPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return { r: 255, g: 255, b: 255 };
    const mediaRgb = readPixelFromMedia(el, x, y);
    if (mediaRgb) return mediaRgb;
    let parent = el.parentElement;
    let depth = 0;
    while (parent && depth < 5) {
      const pRgb = readPixelFromMedia(parent, x, y);
      if (pRgb) return pRgb;
      parent = parent.parentElement;
      depth++;
    }
    return getEffectiveBackgroundColor(el);
  }

  function createRgbPickerUI() {
    if (rgbPickerOverlay) return;
    rgbPickerOverlay = document.createElement('div');
    rgbPickerOverlay.id = 'eyy-rgb-picker-overlay';
    rgbPickerOverlay.style.cssText = `position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; background: transparent; pointer-events: none;`;
    rgbPickerTooltip = document.createElement('div');
    rgbPickerTooltip.id = 'eyy-rgb-picker-tooltip';
    rgbPickerTooltip.style.cssText = `position: fixed; z-index: 2147483647; pointer-events: none; background: rgba(15,23,42,0.95); color: #fff; border: 1px solid #3b82f6; border-radius: 6px; padding: 6px 10px; font-family: monospace; font-size: 12px; line-height: 1.4; white-space: nowrap; box-shadow: 0 4px 12px rgba(0,0,0,0.4); display: none;`;
    document.body.appendChild(rgbPickerOverlay);
    document.body.appendChild(rgbPickerTooltip);
  }

  function updateRgbPickerTooltip(x, y) {
    if (!rgbPickerTooltip) return;
    const { r, g, b } = pickColorAtPoint(x, y);
    const hex = rgbToHex(r, g, b);
    rgbPickerTooltip.innerHTML = `<div style="display:flex; align-items:center; gap:8px;"><span style="display:inline-block; width:14px; height:14px; border-radius:3px; border:1px solid #fff; background:${hex};"></span><span>${hex.toUpperCase()}</span><span style="color:#94a3b8;">rgb(${r}, ${g}, ${b})</span></div>`;
    rgbPickerTooltip.style.display = 'block';
    const offset = 16;
    let left = x + offset;
    let top = y + offset;
    const rect = rgbPickerTooltip.getBoundingClientRect();
    if (left + rect.width > window.innerWidth) left = x - rect.width - offset;
    if (top + rect.height > window.innerHeight) top = y - rect.height - offset;
    rgbPickerTooltip.style.left = `${left}px`;
    rgbPickerTooltip.style.top = `${top}px`;
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => { fallbackCopy(text); });
    }
    fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { console.warn('Panoya kopyalama başarısız:', e); }
    document.body.removeChild(ta);
  }

  async function readClipboardText() {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) return await navigator.clipboard.readText();
    } catch (e) { console.warn('Pano okunamadı:', e); }
    return '';
  }

  function showRgbToast(text) {
    let toast = document.getElementById('eyy-rgb-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'eyy-rgb-toast';
      toast.style.cssText = `position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 2147483647; background: rgba(15,23,42,0.95); color: #fff; border: 1px solid #3b82f6; border-radius: 8px; padding: 10px 18px; font-family: monospace; font-size: 14px; box-shadow: 0 4px 16px rgba(0,0,0,0.5); transition: opacity 0.3s ease; pointer-events: none; opacity: 0;`;
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.opacity = '1';
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2200);
  }

  function applyPickedColor(r, g, b) {
    const hex = rgbToHex(r, g, b);
    const rgbText = `rgb(${r}, ${g}, ${b})`;
    const hexText = hex.toUpperCase();
    const copyText = `${hexText} | ${rgbText}`;
    copyToClipboard(copyText);
    showRgbToast(t('copied', { c: copyText }));
    const preview = document.getElementById('eyy-rgb-picker-preview');
    const valueInput = document.getElementById('eyy-rgb-picker-value');
    if (preview) preview.value = hex;
    if (valueInput) valueInput.value = copyText;
  }

  function tryEyeDropper() {
    if (typeof window.EyeDropper !== 'function') return false;
    try {
      const dropper = new window.EyeDropper();
      dropper.open().then((result) => {
        const hex = result.sRGBHex || '#000000';
        const rgb = hexToRgb(hex);
        applyPickedColor(rgb.r, rgb.g, rgb.b);
        deactivateRgbPicker();
      }).catch(() => { deactivateRgbPicker(); });
      return true;
    } catch { return false; }
  }

  function activateRgbPicker() {
    if (rgbPickerActive) return;
    if (tryEyeDropper()) {
      rgbPickerActive = true;
      const toggleBtn = document.getElementById('eyy-rgb-picker-toggle');
      if (toggleBtn) { toggleBtn.classList.add('active'); toggleBtn.textContent = t('rgbToggleOn'); }
      return;
    }
    rgbPickerActive = true;
    createRgbPickerUI();
    rgbPickerOverlay.style.display = 'block';
    const toggleBtn = document.getElementById('eyy-rgb-picker-toggle');
    if (toggleBtn) { toggleBtn.classList.add('active'); toggleBtn.textContent = t('rgbToggleOn'); }
    const panelWasOpen = isMenuOpen();
    if (panelWasOpen) panel.style.display = 'none';
    const onMouseMove = (e) => { if (rgbPickerActive) updateRgbPickerTooltip(e.clientX, e.clientY); };
    const onClick = (e) => {
      if (!rgbPickerActive) return;
      e.preventDefault();
      e.stopPropagation();
      const { r, g, b } = pickColorAtPoint(e.clientX, e.clientY);
      applyPickedColor(r, g, b);
      deactivateRgbPicker();
      if (panelWasOpen) { panel.style.display = 'flex'; syncMenuInteractiveState(); }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        deactivateRgbPicker();
        if (panelWasOpen) { panel.style.display = 'flex'; syncMenuInteractiveState(); }
      }
    };
    rgbPickerHandlers = { onMouseMove, onClick, onKeyDown };
    document.addEventListener('mousemove', onMouseMove, true);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown, true);
    if (rgbPickerTooltip) rgbPickerTooltip.style.display = 'none';
  }

  function deactivateRgbPicker() {
    if (!rgbPickerActive) return;
    rgbPickerActive = false;
    if (rgbPickerOverlay) rgbPickerOverlay.style.display = 'none';
    if (rgbPickerTooltip) rgbPickerTooltip.style.display = 'none';
    if (rgbPickerHandlers) {
      document.removeEventListener('mousemove', rgbPickerHandlers.onMouseMove, true);
      document.removeEventListener('click', rgbPickerHandlers.onClick, true);
      document.removeEventListener('keydown', rgbPickerHandlers.onKeyDown, true);
    }
    rgbPickerHandlers = null;
    const toggleBtn = document.getElementById('eyy-rgb-picker-toggle');
    if (toggleBtn) { toggleBtn.classList.remove('active'); toggleBtn.textContent = t('rgbToggleOff'); }
  }

  function toggleRgbPicker() {
    if (rgbPickerActive) deactivateRgbPicker();
    else activateRgbPicker();
  }

  document.getElementById('eyy-rgb-picker-toggle').addEventListener('click', () => { toggleRgbPicker(); });

  document.getElementById('eyy-rgb-picker-copy').addEventListener('click', () => {
    const valueInput = document.getElementById('eyy-rgb-picker-value');
    if (valueInput && valueInput.value) {
      copyToClipboard(valueInput.value);
      showRgbToast(t('clipboardCopied', { c: valueInput.value }));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'F10') {
      e.preventDefault();
      e.stopPropagation();
      toggleRgbPicker();
    }
  }, true);

  function keyOutImageDataUrl(src, callback) {
    if (!isColorEffectOn() || !src) { callback(src); return; }
    const tempImg = new Image();
    tempImg.crossOrigin = 'anonymous';
    tempImg.onload = () => {
      try {
        const w = tempImg.naturalWidth || tempImg.width || 120;
        const h = tempImg.naturalHeight || tempImg.height || 120;
        if (!w || !h || w > 1600 || h > 1600) { callback(src); return; }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(tempImg, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        let changed = false;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] === 0) continue;
          const m = findHideMatch(data[i], data[i + 1], data[i + 2]);
          if (!m) continue;
          if (m.replace) { data[i] = m.tr; data[i + 1] = m.tg; data[i + 2] = m.tb; }
          else { data[i + 3] = 0; }
          changed = true;
        }
        if (!changed) { callback(src); return; }
        ctx.putImageData(imgData, 0, 0);
        callback(canvas.toDataURL('image/png'));
      } catch { callback(src); }
    };
    tempImg.onerror = () => callback(src);
    tempImg.src = src;
  }

  function restoreScreenElements() {
    modifiedScreenEls.forEach((saved, el) => {
      if (saved.color !== undefined) el.style.color = saved.color;
      if (saved.backgroundColor !== undefined) el.style.backgroundColor = saved.backgroundColor;
      if (saved.borderColor !== undefined) el.style.borderColor = saved.borderColor;
    });
    modifiedScreenEls.clear();
  }

  function applyColorHideToScreen() {
    restoreScreenElements();
    if (!isColorEffectOn()) return;
    const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_ELEMENT);
    let node = walker.nextNode();
    let count = 0;
    while (node && count < 1500) {
      count++;
      if (panel.contains(node) || node.classList?.contains('eyy-floating-item')) {
        node = walker.nextNode();
        continue;
      }
      const cs = window.getComputedStyle(node);
      const record = {};
      let touched = false;
      const textRgb = parseRgbaString(cs.color);
      const textMatch = textRgb ? findHideMatch(textRgb.r, textRgb.g, textRgb.b) : null;
      if (textMatch) {
        record.color = node.style.color;
        node.style.color = textMatch.replace ? hideTargetHex(textMatch) : 'transparent';
        touched = true;
      }
      const bgRgb = parseRgbaString(cs.backgroundColor);
      const bgMatch = bgRgb ? findHideMatch(bgRgb.r, bgRgb.g, bgRgb.b) : null;
      if (bgMatch) {
        record.backgroundColor = node.style.backgroundColor;
        node.style.backgroundColor = bgMatch.replace ? hideTargetHex(bgMatch) : 'transparent';
        touched = true;
      }
      const borderRgb = parseRgbaString(cs.borderColor);
      const borderMatch = borderRgb ? findHideMatch(borderRgb.r, borderRgb.g, borderRgb.b) : null;
      if (borderMatch) {
        record.borderColor = node.style.borderColor;
        node.style.borderColor = borderMatch.replace ? hideTargetHex(borderMatch) : 'transparent';
        touched = true;
      }
      if (touched) modifiedScreenEls.set(node, record);
      if (node.tagName === 'IMG' && node.complete && node.naturalWidth > 0 && !processedScreenImgs.has(node)) {
        const imgEl = node;
        const origSrc = imgEl.currentSrc || imgEl.src;
        if (origSrc && !origSrc.startsWith('data:image/png;base64,')) {
          processedScreenImgs.add(imgEl);
          keyOutImageDataUrl(origSrc, (keyedUrl) => {
            if (keyedUrl && keyedUrl !== origSrc && isColorEffectOn()) imgEl.src = keyedUrl;
          });
        }
      }
      node = walker.nextNode();
    }
  }

  function refreshAllColorHide() {
    layers.forEach((layer) => applyStyles(layer));
    applyColorHideToScreen();
  }

  const COLOR_PANELS = ['hide', 'replace'];

  function getSelectedHideColor() {
    return colorHideConfig.colors.find((c) => c.id === colorHideConfig.selectedId) || null;
  }

  function updatePanelVisibility() {
    const layer = layers.find((l) => l.id === selectedId);
    const showLayer = activePanel === 'layer' && !!layer;
    const setShow = (id, show) => {
      const el = document.getElementById(id);
      if (el) el.style.display = show ? 'flex' : 'none';
    };
    setShow('eyy-text-editor', showLayer && layer.type === 'text');
    setShow('eyy-logo-editor', showLayer && layer.type === 'logo');
    setShow('eyy-common-editor', showLayer);
    setShow('eyy-hide-panel', activePanel === 'hide');
    setShow('eyy-replace-panel', activePanel === 'replace');
    setShow('eyy-right-hint', !showLayer && activePanel !== 'hide' && activePanel !== 'replace');
    document.getElementById('eyy-open-hide-btn').classList.toggle('active', activePanel === 'hide');
    document.getElementById('eyy-open-replace-btn').classList.toggle('active', activePanel === 'replace');
    scheduleHandlesUpdate();
  }

  function setActivePanel(name) {
    activePanel = name;
    if (name === 'hide' || name === 'replace') {
      const isReplace = name === 'replace';
      const sel = getSelectedHideColor();
      if (!sel || !!sel.replace !== isReplace) {
        const first = colorHideConfig.colors.find((c) => !!c.replace === isReplace);
        colorHideConfig.selectedId = first ? first.id : null;
      }
      syncColorHideControls();
    }
    updatePanelVisibility();
    renderLayersList();
  }

  function renderColorRows(list) {
    colorHideConfig.colors.forEach((c) => {
      const isSelected = c.id === colorHideConfig.selectedId && activePanel === (c.replace ? 'replace' : 'hide');
      const item = document.createElement('div');
      item.className = `eyy-layer-item ${isSelected ? 'selected' : ''}`;
      item.style.gap = '6px';
      item.style.opacity = c.active === false ? '0.5' : '1';
      item.onclick = () => {
        colorHideConfig.selectedId = c.id;
        setActivePanel(c.replace ? 'replace' : 'hide');
      };
      const hex = rgbToHex(c.r, c.g, c.b);
      const swatch = document.createElement('span');
      swatch.style.cssText = `display:inline-block; width:14px; height:14px; border-radius:3px; border:1px solid #fff; flex-shrink:0; background:${hex};`;
      const title = document.createElement('span');
      title.className = 'eyy-layer-title';
      title.style.flex = '1';
      title.style.minWidth = '0';
      title.style.maxWidth = 'none';
      title.textContent = `${c.replace ? '🔄 ' + t('replaceCount') : '🎨 ' + t('hideCount')}  ${hex.toUpperCase()}${c.replace ? ' →' : ''}`;
      const eyeBtn = document.createElement('button');
      eyeBtn.className = 'eyy-layer-del';
      eyeBtn.style.color = '#cbd5e1';
      eyeBtn.title = c.active === false ? t('showThis') : t('hideThis');
      eyeBtn.textContent = c.active === false ? '🚫' : '👁';
      eyeBtn.onclick = (e) => {
        e.stopPropagation();
        c.active = c.active === false;
        syncColorHideControls();
        refreshAllColorHide();
        saveStateToStorage();
      };
      const delBtn = document.createElement('button');
      delBtn.className = 'eyy-layer-del';
      delBtn.textContent = t('delete');
      delBtn.onclick = (e) => { e.stopPropagation(); deleteHideColor(c.id); };
      item.appendChild(swatch);
      item.appendChild(title);
      if (c.replace) {
        const targetSwatch = document.createElement('span');
        targetSwatch.style.cssText = `display:inline-block; width:14px; height:14px; border-radius:3px; border:1px solid #fff; flex-shrink:0; background:${hideTargetHex(c)};`;
        targetSwatch.title = hideTargetHex(c).toUpperCase();
        item.appendChild(targetSwatch);
      }
      item.appendChild(eyeBtn);
      item.appendChild(delBtn);
      list.appendChild(item);
    });
  }

  function syncColorPanel(p) {
    const isReplace = p === 'replace';
    const items = colorHideConfig.colors.filter((c) => !!c.replace === isReplace);
    const $ = (suffix) => document.getElementById(`eyy-${p}-${suffix}`);
    if (!$('count')) return;
    $('count').textContent = items.length;
    $('add-btn').disabled = getTotalLayerCount() >= MAX_LAYERS;
    let sel = getSelectedHideColor();
    if (sel && !!sel.replace !== isReplace) sel = null;
    $('editor').style.display = sel ? 'flex' : 'none';
    $('hint').style.display = sel ? 'none' : 'block';
    $('hint').textContent = items.length ? t('hintSelect') : t('hintEmpty');
    if (!sel) return;
    $('picker').value = rgbToHex(sel.r, sel.g, sel.b);
    $('r').value = sel.r; $('g').value = sel.g; $('b').value = sel.b;
    $('tol').value = sel.tolerance;
    $('tol-val').textContent = sel.tolerance;
    updateRangeOutput($('tol'));
    if (isReplace) {
      $('target-picker').value = hideTargetHex(sel);
      $('tr').value = sel.tr; $('tg').value = sel.tg; $('tb').value = sel.tb;
    }
  }

  function syncColorHideControls() {
    const hideToggle = document.getElementById('eyy-color-hide-toggle');
    hideToggle.classList.toggle('active', colorHideConfig.enabled);
    hideToggle.textContent = colorHideConfig.enabled ? t('hideOn') : t('hideOff');
    const replaceToggle = document.getElementById('eyy-color-replace-toggle');
    replaceToggle.classList.toggle('active', colorHideConfig.replaceEnabled);
    replaceToggle.textContent = colorHideConfig.replaceEnabled ? t('replaceOn') : t('replaceOff');
    COLOR_PANELS.forEach(syncColorPanel);
    renderLayersList();
  }

  function addHideColor(rgb, isReplace, tolerance = 25) {
    if (getTotalLayerCount() >= MAX_LAYERS) {
      showRgbToast(t('maxLayers', { n: MAX_LAYERS }));
      return null;
    }
    const color = {
      id: hideColorIdCounter++,
      r: clampRgb(rgb.r), g: clampRgb(rgb.g), b: clampRgb(rgb.b),
      tolerance, active: true, replace: !!isReplace,
      tr: 255, tg: 255, tb: 255
    };
    colorHideConfig.colors.push(color);
    colorHideConfig.selectedId = color.id;
    return color;
  }

  function deleteHideColor(id) {
    const target = colorHideConfig.colors.find((c) => c.id === id);
    if (!target) return;
    const mode = !!target.replace;
    colorHideConfig.colors = colorHideConfig.colors.filter((c) => c.id !== id);
    if (colorHideConfig.selectedId === id) {
      const next = colorHideConfig.colors.find((c) => !!c.replace === mode);
      colorHideConfig.selectedId = next ? next.id : null;
    }
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
  }

  function updateSelectedHideColor(mutator) {
    const sel = getSelectedHideColor();
    if (!sel) return;
    mutator(sel);
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
  }

  function applyColorHideFromText(text, isReplace) {
    const rgb = parseColorFromText(text);
    if (!rgb) { showRgbToast(t('colorNotFound')); return false; }
    const label = `${rgbToHex(rgb.r, rgb.g, rgb.b).toUpperCase()} | rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    const existing = colorHideConfig.colors.find((c) => c.r === rgb.r && c.g === rgb.g && c.b === rgb.b && !!c.replace === !!isReplace);
    if (existing) {
      existing.active = true;
      colorHideConfig.selectedId = existing.id;
      showRgbToast(t('colorExists', { c: label }));
    } else {
      if (!addHideColor(rgb, isReplace)) return false;
      showRgbToast(t('colorAdded', { c: label }));
    }
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
    return true;
  }

  function setupColorPanel(p) {
    const isReplace = p === 'replace';
    const $ = (suffix) => document.getElementById(`eyy-${p}-${suffix}`);
    $('add-btn').addEventListener('click', () => {
      if (!addHideColor({ r: 255, g: 0, b: 0 }, isReplace)) return;
      syncColorHideControls();
      refreshAllColorHide();
      saveStateToStorage();
    });
    $('paste-btn').addEventListener('click', async () => {
      const text = await readClipboardText();
      if (!text) { showRgbToast(t('clipboardEmpty')); return; }
      applyColorHideFromText(text, isReplace);
    });
    $('picker').addEventListener('input', (e) => {
      const rgb = hexToRgb(e.target.value);
      updateSelectedHideColor((c) => { c.r = rgb.r; c.g = rgb.g; c.b = rgb.b; });
    });
    ['r', 'g', 'b'].forEach((channel) => {
      $(channel).addEventListener('input', (e) => {
        updateSelectedHideColor((c) => { c[channel] = clampRgb(e.target.value); });
      });
    });
    $('tol').addEventListener('input', (e) => {
      updateSelectedHideColor((c) => { c.tolerance = Math.max(0, Math.min(120, Number(e.target.value) || 0)); });
    });
    if (!isReplace) return;
    $('target-picker').addEventListener('input', (e) => {
      const rgb = hexToRgb(e.target.value);
      updateSelectedHideColor((c) => { c.tr = rgb.r; c.tg = rgb.g; c.tb = rgb.b; });
    });
    [['r', 'tr'], ['g', 'tg'], ['b', 'tb']].forEach(([, key]) => {
      $(key).addEventListener('input', (e) => {
        updateSelectedHideColor((c) => { c[key] = clampRgb(e.target.value); });
      });
    });
    $('target-paste-btn').addEventListener('click', async () => {
      const text = await readClipboardText();
      if (!text) { showRgbToast(t('clipboardEmpty')); return; }
      const rgb = parseColorFromText(text);
      if (!rgb) { showRgbToast(t('colorNotFound')); return; }
      updateSelectedHideColor((c) => { c.tr = rgb.r; c.tg = rgb.g; c.tb = rgb.b; });
      showRgbToast(t('newColorToast', { c: `${rgbToHex(rgb.r, rgb.g, rgb.b).toUpperCase()} | rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }));
    });
  }

  COLOR_PANELS.forEach(setupColorPanel);

  document.getElementById('eyy-color-hide-toggle').addEventListener('click', () => {
    colorHideConfig.enabled = !colorHideConfig.enabled;
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
  });

  document.getElementById('eyy-color-replace-toggle').addEventListener('click', () => {
    colorHideConfig.replaceEnabled = !colorHideConfig.replaceEnabled;
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
  });

  document.getElementById('eyy-open-hide-btn').addEventListener('click', () => {
    setActivePanel(activePanel === 'hide' ? null : 'hide');
  });
  document.getElementById('eyy-open-replace-btn').addEventListener('click', () => {
    setActivePanel(activePanel === 'replace' ? null : 'replace');
  });

  function makeDraggable(element, handle = element, onSelect = null, layerObj = null, requireMenuOpen = false) {
    handle.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (requireMenuOpen && !isMenuOpen()) return;
      if (['BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'LABEL'].includes(e.target.tagName)) return;
      const rect = element.getBoundingClientRect();
      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;
      let moved = false;
      if (layerObj && document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (onSelect) onSelect();

      const stop = () => {
        document.removeEventListener('mousemove', onMove, true);
        document.removeEventListener('mouseup', stop, true);
        if (layerObj && moved) saveStateToStorage();
      };
      const onMove = (ev) => {
        if (requireMenuOpen && !isMenuOpen()) { stop(); return; }
        const vp = getViewportSize();
        const elWidth = element.offsetWidth || 0;
        const elHeight = element.offsetHeight || 0;
        let newLeft = Math.round(ev.clientX - offsetX);
        let newTop = Math.round(ev.clientY - offsetY);
        newLeft = Math.max(0, Math.min(Math.max(0, vp.width - elWidth), newLeft));
        newTop = Math.max(0, Math.min(Math.max(0, vp.height - elHeight), newTop));
        element.style.left = `${newLeft}px`;
        element.style.top = `${newTop}px`;
        element.style.right = 'auto';
        element.style.bottom = 'auto';
        moved = true;
        if (layerObj) { layerObj.left = newLeft; layerObj.top = newTop; updateHandles(); }
      };
      document.addEventListener('mousemove', onMove, true);
      document.addEventListener('mouseup', stop, true);
      e.preventDefault();
    });
  }

  makeDraggable(panel, document.getElementById('eyy-header'), null, null, false);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Insert') {
      const nextVisible = !isMenuOpen();
      panel.style.display = nextVisible ? 'flex' : 'none';
      syncMenuInteractiveState();
    }
  });

  const tabLayersBtn = document.getElementById('eyy-tab-layers');
  const tabSettingsBtn = document.getElementById('eyy-tab-settings');
  const tabLayersContent = document.getElementById('eyy-tab-content-layers');
  const tabSettingsContent = document.getElementById('eyy-tab-content-settings');
  function switchTab(tab) {
    const showLayers = tab === 'layers';
    tabLayersBtn.classList.toggle('active', showLayers);
    tabSettingsBtn.classList.toggle('active', !showLayers);
    tabLayersContent.style.display = showLayers ? 'flex' : 'none';
    tabSettingsContent.style.display = showLayers ? 'none' : 'flex';
    tabLayersContent.style.flexDirection = 'column';
  }
  tabLayersBtn.addEventListener('click', () => switchTab('layers'));
  tabSettingsBtn.addEventListener('click', () => switchTab('settings'));

  document.getElementById('eyy-close-btn').addEventListener('click', () => {
    panel.style.display = 'none';
    syncMenuInteractiveState();
  });

  const outlineBtn = document.getElementById('eyy-outline-toggle');
  outlineBtn.addEventListener('click', () => {
    showOutline = !showOutline;
    outlineBtn.classList.toggle('active', showOutline);
    outlineBtn.textContent = showOutline ? t('outlineOn') : t('outlineOff');
    syncMenuInteractiveState();
    saveStateToStorage();
  });

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function applyPosition(layer, targetLeft, targetTop) {
    const vp = getViewportSize();
    const elWidth = layer.el.offsetWidth || 0;
    const elHeight = layer.el.offsetHeight || 0;
    const clampedLeft = Math.max(0, Math.min(Math.max(0, vp.width - elWidth), Math.round(targetLeft)));
    const clampedTop = Math.max(0, Math.min(Math.max(0, vp.height - elHeight), Math.round(targetTop)));
    layer.left = clampedLeft;
    layer.top = clampedTop;
    layer.el.style.left = `${clampedLeft}px`;
    layer.el.style.top = `${clampedTop}px`;
  }

  function centerLogoLayer(layer) {
    if (!layer || layer.type !== 'logo') return;
    const vp = getViewportSize();
    const rect = layer.el.getBoundingClientRect();
    const elWidth = rect.width || layer.el.offsetWidth || layer.width || 0;
    const elHeight = rect.height || layer.el.offsetHeight || 0;
    const centerLeft = Math.round((vp.width - elWidth) / 2);
    const centerTop = Math.round((vp.height - elHeight) / 2);
    applyPosition(layer, centerLeft, centerTop);
    saveStateToStorage();
  }

  document.getElementById('eyy-center-logo-btn').addEventListener('click', () => {
    const layer = layers.find((l) => l.id === selectedId);
    if (!layer || layer.type !== 'logo') return;
    centerLogoLayer(layer);
  });

  function createLayerFromData(data) {
    if (getTotalLayerCount() >= MAX_LAYERS) return null;
    const id = idCounter++;
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.margin = '0';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    let newLayer;
    if (data.type === 'logo') {
      el.className = 'eyy-floating-item eyy-floating-logo';
      const img = document.createElement('img');
      el.appendChild(img);
      document.body.appendChild(el);
      let resolvedSrc = data.src || DEFAULT_LOGO;
      let resolvedName = data.name || `Logo #${id}`;
      if (data.urlInput && data.urlInput.trim()) {
        const resolved = resolveLogoFromUrl(data.urlInput, id);
        resolvedSrc = resolved.src;
        resolvedName = data.name || resolved.name;
      }
      newLayer = {
        id, type: 'logo', name: resolvedName, el, img,
        left: 140 + ((layers.length * 16) % 300),
        top: 140 + ((layers.length * 16) % 300),
        src: resolvedSrc,
        urlInput: data.urlInput || '',
        width: data.width || 120,
        opacity: data.opacity ?? 1,
        hidden: !!data.hidden,
        radius: data.radius ?? 12,
        borderWidth: data.borderWidth ?? 0,
        borderColor: data.borderColor || '#3b82f6',
        blur: Number(data.blur) || 0
      };
    } else {
      el.className = 'eyy-floating-item eyy-floating-text';
      document.body.appendChild(el);
      newLayer = {
        id, type: 'text', el,
        left: 120 + ((layers.length * 16) % 300),
        top: 120 + ((layers.length * 16) % 300),
        text: data.text !== undefined ? data.text : `${t('layerText')} #${id}`,
        font: data.font || 'Arial, sans-serif',
        size: data.size || 24,
        color: data.color || '#ffffff',
        bgColor: data.bgColor || '#000000',
        bgAlpha: data.bgAlpha ?? 0.6,
        opacity: data.opacity ?? 1,
        hidden: !!data.hidden,
        radius: data.radius ?? 6,
        bold: !!data.bold,
        italic: !!data.italic,
        underline: !!data.underline,
        shadow: data.shadow !== undefined ? !!data.shadow : true,
        borderWidth: data.borderWidth ?? 0,
        borderColor: data.borderColor || '#3b82f6',
        letterSpacing: Number(data.letterSpacing) || 0,
        blur: Number(data.blur) || 0
      };
    }
    layers.push(newLayer);
    applyStyles(newLayer);
    const vp = getViewportSize();
    let targetLeft = typeof data.left === 'number' ? data.left : newLayer.left;
    let targetTop = typeof data.top === 'number' ? data.top : newLayer.top;
    if (
      typeof data.viewportWidth === 'number' &&
      typeof data.viewportHeight === 'number' &&
      (Math.abs(data.viewportWidth - vp.width) > 5 || Math.abs(data.viewportHeight - vp.height) > 5)
    ) {
      if (typeof data.leftPercent === 'number') targetLeft = (data.leftPercent / 100) * vp.width;
      if (typeof data.topPercent === 'number') targetTop = (data.topPercent / 100) * vp.height;
    }
    applyPosition(newLayer, targetLeft, targetTop);
    requestAnimationFrame(() => { applyPosition(newLayer, targetLeft, targetTop); });
    if (newLayer.type === 'logo') {
      newLayer.img.onload = () => { applyPosition(newLayer, targetLeft, targetTop); };
      newLayer.img.onerror = () => {
        if (newLayer.img.src !== DEFAULT_LOGO) {
          newLayer.src = DEFAULT_LOGO;
          newLayer.img.src = DEFAULT_LOGO;
        }
      };
    }
    makeDraggable(el, el, () => selectLayer(id), newLayer, true);
    syncMenuInteractiveState();
    return newLayer;
  }

  function loadStateFromData(parsed) {
    const importedLayers = Array.isArray(parsed) ? parsed : parsed && parsed.layers;
    if (!Array.isArray(importedLayers)) return false;
    isRestoring = true;
    if (parsed && Array.isArray(parsed.customFonts)) {
      parsed.customFonts.forEach((f) => { registerCustomFont(f, true); });
    }
    layers.forEach((l) => l.el.remove());
    layers = [];
    selectedId = null;
    idCounter = 1;
    if (parsed && typeof parsed.showOutline === 'boolean') {
      showOutline = parsed.showOutline;
      outlineBtn.classList.toggle('active', showOutline);
      outlineBtn.textContent = showOutline ? t('outlineOn') : t('outlineOff');
    }
    if (parsed && parsed.colorHide && typeof parsed.colorHide === 'object') {
      colorHideConfig = normalizeColorHideConfig(parsed.colorHide);
    }
    syncColorHideControls();
    importedLayers.slice(0, Math.max(0, MAX_LAYERS - colorHideConfig.colors.length)).forEach((item) => {
      createLayerFromData({
        ...item,
        viewportWidth: item.viewportWidth ?? (parsed && parsed.viewportWidth),
        viewportHeight: item.viewportHeight ?? (parsed && parsed.viewportHeight)
      });
    });
    if (layers.length > 0) selectLayer(layers[layers.length - 1].id);
    else selectLayer(null);
    renderLayersList();
    syncMenuInteractiveState();
    applyColorHideToScreen();
    isRestoring = false;
    return true;
  }

  document.getElementById('eyy-add-text-btn').addEventListener('click', () => {
    const layer = createLayerFromData({ type: 'text' });
    if (!layer) return;
    selectLayer(layer.id);
    renderLayersList();
    saveStateToStorage();
  });

  document.getElementById('eyy-add-logo-btn').addEventListener('click', () => {
    const layer = createLayerFromData({ type: 'logo' });
    if (!layer) return;
    selectLayer(layer.id);
    renderLayersList();
    saveStateToStorage();
  });

  document.getElementById('eyy-export-btn').addEventListener('click', () => {
    const exportData = buildStatePayload({ includeFonts: true });
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ekran-duzeni-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('eyy-import-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!loadStateFromData(parsed)) { alert(t('invalidJson')); return; }
        saveStateToStorage();
      } catch (err) {
        alert(t('jsonReadError', { e: err.message }));
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  });

  // ============================================================
  //  Kaydırıcı çıktıları
  // ============================================================
  function formatRangeValue(v, fmt) {
    const n = Number(v);
    if (fmt === 'pct') return `${Math.round(n * 100)}%`;
    if (fmt === 'px') return `${Number.isInteger(n) ? n : n.toFixed(1)}px`;
    return String(v);
  }

  function updateRangeOutput(input) {
    if (!input) return;
    const min = Number(input.min) || 0;
    const max = Number(input.max) || 100;
    const pct = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--eyy-fill', `${Math.max(0, Math.min(100, pct))}%`);
    const out = document.getElementById(`${input.id}-out`);
    if (out) out.textContent = formatRangeValue(input.value, input.dataset.fmt);
  }

  function refreshRangeOutputs() {
    panel.querySelectorAll('.eyy-range').forEach(updateRangeOutput);
  }

  panel.addEventListener('input', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('eyy-range')) updateRangeOutput(e.target);
  });

  // ============================================================
  //  Geri al / Yinele (Ctrl+Z / Ctrl+Y)
  // ============================================================
  function packSnapshot(payload) {
    delete payload.lang;
    delete payload.showOutline;
    delete payload.customFonts;
    payload.layers.forEach((l) => {
      if (l.type === 'logo' && typeof l.src === 'string' && l.src.length > 512) {
        let id = srcRegistry.get(l.src);
        if (id === undefined) { id = srcById.length; srcById.push(l.src); srcRegistry.set(l.src, id); }
        l.src = `@@eyysrc:${id}`;
      }
    });
    return JSON.stringify(payload);
  }

  function unpackSnapshot(json) {
    const parsed = JSON.parse(json);
    (parsed.layers || []).forEach((l) => {
      if (typeof l.src === 'string' && l.src.startsWith('@@eyysrc:')) {
        l.src = srcById[Number(l.src.slice(9))] || '';
      }
    });
    return parsed;
  }

  function updateHistoryButtons() {
    const undoBtn = document.getElementById('eyy-undo-btn');
    const redoBtn = document.getElementById('eyy-redo-btn');
    if (undoBtn) undoBtn.disabled = historyIndex <= 0 && !historyTimer;
    if (redoBtn) redoBtn.disabled = historyIndex >= historyStack.length - 1;
  }

  function commitHistory() {
    clearTimeout(historyTimer);
    historyTimer = null;
    if (historyLock || isRestoring) { updateHistoryButtons(); return; }
    const snap = packSnapshot(buildStatePayload());
    if (historyIndex >= 0 && historyStack[historyIndex] === snap) { updateHistoryButtons(); return; }
    historyStack.splice(historyIndex + 1);
    historyStack.push(snap);
    if (historyStack.length > HISTORY_LIMIT) historyStack.shift();
    historyIndex = historyStack.length - 1;
    updateHistoryButtons();
  }

  function scheduleHistoryPush() {
    if (historyLock) return;
    clearTimeout(historyTimer);
    historyTimer = setTimeout(commitHistory, 300);
    updateHistoryButtons();
  }

  function restoreSnapshot(json) {
    const parsed = unpackSnapshot(json);
    const prevIdx = layers.findIndex((l) => l.id === selectedId);
    const prevPanel = activePanel;
    const prevCount = layers.length;
    historyLock = true;
    try {
      loadStateFromData(parsed);
      if (prevPanel !== 'hide' && prevPanel !== 'replace' && prevPanel !== 'layer' && layers.length > prevCount) {
        // Silinmiş bir katman geri geldiyse onu seçili göster
        selectLayer(layers[layers.length - 1].id);
      } else if (prevPanel === 'layer') {
        if (prevIdx >= 0 && layers[prevIdx]) selectLayer(layers[prevIdx].id);
        else if (layers.length) selectLayer(layers[layers.length - 1].id);
        else selectLayer(null);
      } else if (prevPanel === 'hide' || prevPanel === 'replace') {
        selectedId = null;
        setActivePanel(prevPanel);
      } else {
        activePanel = null;
        selectLayer(null);
      }
      syncMenuInteractiveState();
      renderLayersList();
      syncColorHideControls();
      applyLanguage();
      saveStateToStorage();
    } finally {
      historyLock = false;
    }
    updateHistoryButtons();
  }

  function undo() {
    if (historyTimer) commitHistory();
    if (historyIndex <= 0) return;
    historyIndex -= 1;
    restoreSnapshot(historyStack[historyIndex]);
    showRgbToast(t('undoToast'));
  }

  function redo() {
    if (historyTimer) commitHistory();
    if (historyIndex >= historyStack.length - 1) return;
    historyIndex += 1;
    restoreSnapshot(historyStack[historyIndex]);
    showRgbToast(t('redoToast'));
  }

  panel.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest
      ? e.target.closest('#eyy-add-text-btn, #eyy-add-logo-btn, #eyy-clear-all-btn, #eyy-duplicate-btn, .eyy-layer-del, #eyy-font-remove-btn')
      : null;
    if (btn && historyTimer) commitHistory();
  }, true);

  document.getElementById('eyy-undo-btn').addEventListener('click', undo);
  document.getElementById('eyy-redo-btn').addEventListener('click', redo);

  document.addEventListener('keydown', (e) => {
    if (!isMenuOpen()) return;
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const key = (e.key || '').toLowerCase();
    const isUndo = key === 'z' && !e.shiftKey;
    const isRedo = key === 'y' || (key === 'z' && e.shiftKey);
    if (!isUndo && !isRedo) return;
    const target = e.target;
    const inPanel = !!(target && panel.contains(target));
    const tag = target && target.tagName;
    const type = ((target && target.type) || '').toLowerCase();
    const textual = tag === 'TEXTAREA' || (tag === 'INPUT' && ['text', 'number', 'search', 'url', ''].includes(type));
    const editable = !!(target && (target.isContentEditable || textual || tag === 'SELECT'));
    // Sayfadaki kendi yazı alanlarına ve panelin metin kutularına dokunma: tarayıcı kendi geri almasını yapsın.
    if (editable && (!inPanel || textual)) return;
    e.preventDefault();
    e.stopPropagation();
    if (isUndo) undo(); else redo();
  }, true);

  // ============================================================
  //  Köşelerden yeniden boyutlandırma
  // ============================================================
  function ensureHandles() {
    if (handlesEl) return handlesEl;
    handlesEl = document.createElement('div');
    handlesEl.id = 'eyy-handles';
    ['nw', 'ne', 'sw', 'se'].forEach((pos) => {
      const h = document.createElement('div');
      h.className = `eyy-handle eyy-handle-${pos}`;
      h.dataset.pos = pos;
      h.addEventListener('mousedown', startResize);
      handlesEl.appendChild(h);
    });
    document.body.appendChild(handlesEl);
    return handlesEl;
  }

  function updateHandles() {
    const box = ensureHandles();
    const layer = layers.find((l) => l.id === selectedId);
    if (!layer || !isMenuOpen() || activePanel !== 'layer' || layer.hidden) {
      box.style.display = 'none';
      return;
    }
    const r = layer.el.getBoundingClientRect();
    box.style.display = 'block';
    box.style.left = `${r.left}px`;
    box.style.top = `${r.top}px`;
    box.style.width = `${r.width}px`;
    box.style.height = `${r.height}px`;
  }

  function scheduleHandlesUpdate() {
    if (handlesRaf) return;
    handlesRaf = requestAnimationFrame(() => { handlesRaf = 0; updateHandles(); });
  }

  window.addEventListener('resize', scheduleHandlesUpdate);

  function startResize(e) {
    if (e.button !== 0) return;
    const layer = layers.find((l) => l.id === selectedId);
    if (!layer) return;
    e.preventDefault();
    e.stopPropagation();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    resizeState = {
      layer,
      pos: e.currentTarget.dataset.pos,
      startX: e.clientX,
      startY: e.clientY,
      rect: layer.el.getBoundingClientRect(),
      startValue: layer.type === 'text' ? layer.size : layer.width
    };
    document.addEventListener('mousemove', onResizeMove, true);
    document.addEventListener('mouseup', onResizeEnd, true);
  }

  function onResizeMove(e) {
    const s = resizeState;
    if (!s) return;
    const west = s.pos.includes('w');
    const north = s.pos.includes('n');
    const dx = (e.clientX - s.startX) * (west ? -1 : 1);
    const dy = (e.clientY - s.startY) * (north ? -1 : 1);
    const scaleX = (s.rect.width + dx) / Math.max(1, s.rect.width);
    const scaleY = (s.rect.height + dy) / Math.max(1, s.rect.height);
    const scale = Math.max(0.05, Math.abs(scaleX - 1) > Math.abs(scaleY - 1) ? scaleX : scaleY);
    const layer = s.layer;
    if (layer.type === 'text') {
      layer.size = Math.max(8, Math.min(400, Math.round(s.startValue * scale)));
      layer.el.style.fontSize = `${layer.size}px`;
      document.getElementById('eyy-size-input').value = layer.size;
    } else {
      layer.width = Math.max(20, Math.min(2000, Math.round(s.startValue * scale)));
      layer.el.style.width = `${layer.width}px`;
      document.getElementById('eyy-logo-width').value = layer.width;
    }
    const nw = layer.el.offsetWidth;
    const nh = layer.el.offsetHeight;
    applyPosition(layer, west ? s.rect.right - nw : s.rect.left, north ? s.rect.bottom - nh : s.rect.top);
    updateHandles();
  }

  function onResizeEnd() {
    document.removeEventListener('mousemove', onResizeMove, true);
    document.removeEventListener('mouseup', onResizeEnd, true);
    const s = resizeState;
    resizeState = null;
    if (!s) return;
    applyStyles(s.layer);
    saveStateToStorage();
  }

  // ============================================================
  //  Özel font yükleme (.ttf / .otf / .woff / .woff2)
  // ============================================================
  function fontCssValue(family) {
    return `'${family}', Arial, sans-serif`;
  }

  function customFontForValue(value) {
    return customFonts.find((f) => fontCssValue(f.family) === value) || null;
  }

  function arrayBufferToBase64(buf) {
    const bytes = new Uint8Array(buf);
    const chunk = 0x8000;
    let bin = '';
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  function hasChromeStorage() {
    try { return typeof chrome !== 'undefined' && !!chrome.storage && !!chrome.storage.local; } catch { return false; }
  }

  function persistCustomFonts() {
    try {
      if (hasChromeStorage()) chrome.storage.local.set({ [FONT_STORAGE_KEY]: customFonts });
    } catch (err) { console.warn('EYY font kaydı başarısız:', err); }
  }

  function loadPersistedFonts() {
    try {
      if (!hasChromeStorage()) return;
      chrome.storage.local.get(FONT_STORAGE_KEY, (res) => {
        const list = res && res[FONT_STORAGE_KEY];
        if (Array.isArray(list)) list.forEach((f) => { registerCustomFont(f, false); });
      });
    } catch (err) { console.warn('EYY font yükleme başarısız:', err); }
  }

  async function registerCustomFont(font, persist) {
    if (!font || typeof font.family !== 'string' || typeof font.b64 !== 'string' || !font.family || !font.b64) return false;
    const family = font.family.replace(/['"\\;{}<>]/g, '').slice(0, 80);
    if (!loadedFontFaces.has(family)) {
      try {
        const face = new FontFace(family, base64ToArrayBuffer(font.b64));
        await face.load();
        document.fonts.add(face);
        loadedFontFaces.set(family, face);
      } catch (err) {
        console.warn('EYY font kaydedilemedi:', err);
        return false;
      }
    }
    if (!customFonts.some((f) => f.family === family)) {
      customFonts.push({ family, label: String(font.label || family).slice(0, 60), b64: font.b64 });
      if (persist) persistCustomFonts();
    }
    rebuildFontOptions();
    layers.forEach((l) => { if (l.type === 'text') applyStyles(l); });
    return true;
  }

  function rebuildFontOptions() {
    const sel = document.getElementById('eyy-font-select');
    if (!sel) return;
    const layer = layers.find((l) => l.id === selectedId);
    const want = layer && layer.type === 'text' ? layer.font : sel.value;
    sel.innerHTML = '';
    const g1 = document.createElement('optgroup');
    g1.label = t('fontGroupSystem');
    BASE_FONTS.forEach(([value, label]) => {
      const o = document.createElement('option');
      o.value = value;
      o.textContent = label;
      g1.appendChild(o);
    });
    sel.appendChild(g1);
    if (customFonts.length) {
      const g2 = document.createElement('optgroup');
      g2.label = t('fontGroupCustom');
      customFonts.forEach((f) => {
        const o = document.createElement('option');
        o.value = fontCssValue(f.family);
        o.textContent = f.label;
        g2.appendChild(o);
      });
      sel.appendChild(g2);
    }
    if (want) sel.value = want;
    updateFontRemoveBtn();
  }

  function updateFontRemoveBtn() {
    const btn = document.getElementById('eyy-font-remove-btn');
    const sel = document.getElementById('eyy-font-select');
    if (!btn || !sel) return;
    btn.style.display = customFontForValue(sel.value) ? 'inline-flex' : 'none';
  }

  function removeCustomFont(family) {
    const value = fontCssValue(family);
    customFonts = customFonts.filter((f) => f.family !== family);
    const face = loadedFontFaces.get(family);
    if (face) { try { document.fonts.delete(face); } catch { /* yoksay */ } }
    loadedFontFaces.delete(family);
    persistCustomFonts();
    layers.forEach((l) => {
      if (l.type === 'text' && l.font === value) { l.font = BASE_FONTS[0][0]; applyStyles(l); }
    });
    rebuildFontOptions();
    saveStateToStorage();
  }

  document.getElementById('eyy-font-select').addEventListener('change', updateFontRemoveBtn);

  document.getElementById('eyy-font-remove-btn').addEventListener('click', () => {
    const sel = document.getElementById('eyy-font-select');
    const f = customFontForValue(sel.value);
    if (f) removeCustomFont(f.family);
  });

  document.getElementById('eyy-font-file').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) { showRgbToast(t('fontError')); return; }
    if (file.size > MAX_FONT_BYTES) { showRgbToast(t('fontTooBig')); return; }
    try {
      const buf = await file.arrayBuffer();
      const label = file.name.replace(/\.[^.]+$/, '').replace(/['"\\;{}<>]/g, '').trim().slice(0, 40) || 'Font';
      const family = `NexaFont ${label}`;
      const ok = await registerCustomFont({ family, label, b64: arrayBufferToBase64(buf) }, true);
      if (!ok) { showRgbToast(t('fontError')); return; }
      showRgbToast(t('fontLoaded', { n: label }));
      const layer = layers.find((l) => l.id === selectedId);
      if (layer && layer.type === 'text') {
        layer.font = fontCssValue(family);
        document.getElementById('eyy-font-select').value = layer.font;
        updateFontRemoveBtn();
        applyStyles(layer);
        renderLayersList();
        saveStateToStorage();
      }
    } catch (err) {
      console.warn('EYY font okuma hatası:', err);
      showRgbToast(t('fontError'));
    }
  });

  // ============================================================
  //  Katmanı çoğalt
  // ============================================================
  document.getElementById('eyy-duplicate-btn').addEventListener('click', () => {
    const idx = layers.findIndex((l) => l.id === selectedId);
    if (idx === -1) return;
    if (getTotalLayerCount() >= MAX_LAYERS) { showRgbToast(t('maxLayers', { n: MAX_LAYERS })); return; }
    const data = buildStatePayload().layers[idx];
    data.left += 24;
    data.top += 24;
    const copy = createLayerFromData(data);
    if (!copy) return;
    selectLayer(copy.id);
    renderLayersList();
    saveStateToStorage();
  });

  function selectLayer(id) {
    selectedId = id;
    const layer = layers.find((l) => l.id === id);
    if (!layer) {
      if (activePanel === 'layer') activePanel = null;
      updatePanelVisibility();
      return;
    }
    activePanel = 'layer';
    document.getElementById('eyy-opacity-input').value = layer.opacity;
    document.getElementById('eyy-radius-input').value = layer.radius;
    document.getElementById('eyy-border-width').value = layer.borderWidth;
    document.getElementById('eyy-border-color').value = layer.borderColor;
    document.getElementById('eyy-blur-input').value = layer.blur || 0;
    if (layer.type === 'text') {
      document.getElementById('eyy-text-input').value = layer.text;
      document.getElementById('eyy-font-select').value = layer.font;
      document.getElementById('eyy-size-input').value = layer.size;
      document.getElementById('eyy-color-input').value = layer.color;
      document.getElementById('eyy-bg-input').value = layer.bgColor;
      document.getElementById('eyy-bg-alpha').value = layer.bgAlpha;
      document.getElementById('eyy-letter-spacing').value = layer.letterSpacing || 0;
      document.getElementById('eyy-bold-btn').classList.toggle('active', layer.bold);
      document.getElementById('eyy-italic-btn').classList.toggle('active', layer.italic);
      document.getElementById('eyy-underline-btn').classList.toggle('active', layer.underline);
      document.getElementById('eyy-shadow-btn').classList.toggle('active', layer.shadow);
    } else {
      document.getElementById('eyy-logo-url').value = layer.urlInput;
      document.getElementById('eyy-logo-width').value = layer.width;
      document.getElementById('eyy-logo-file').value = '';
    }
    updatePanelVisibility();
    syncMenuInteractiveState();
    renderLayersList();
    refreshRangeOutputs();
    updateFontRemoveBtn();
  }

  function applyStyles(layer) {
    const { el } = layer;
    el.style.opacity = layer.opacity;
    el.style.visibility = layer.hidden ? 'hidden' : '';
    el.style.pointerEvents = layer.hidden ? 'none' : '';
    el.style.borderRadius = `${layer.radius}px`;
    const blurPx = Math.max(0, Number(layer.blur) || 0);
    el.style.backdropFilter = blurPx > 0 ? `blur(${blurPx}px)` : '';
    el.style.webkitBackdropFilter = blurPx > 0 ? `blur(${blurPx}px)` : '';
    scheduleHandlesUpdate();
    const borderRgb = hexToRgb(layer.borderColor);
    const borderMatch = isColorEffectOn() && layer.borderWidth > 0 ? findHideMatch(borderRgb.r, borderRgb.g, borderRgb.b) : null;
    const hideBorder = !!borderMatch && !borderMatch.replace;
    const borderFinal = borderMatch && borderMatch.replace ? hideTargetHex(borderMatch) : layer.borderColor;
    el.style.border = layer.borderWidth > 0 && !hideBorder ? `${layer.borderWidth}px solid ${borderFinal}` : 'none';
    if (layer.type === 'text') {
      el.textContent = layer.text || ' ';
      el.style.fontFamily = layer.font;
      el.style.fontSize = `${layer.size}px`;
      el.style.letterSpacing = `${Number(layer.letterSpacing) || 0}px`;
      const textRgb = hexToRgb(layer.color);
      const textMatch = isColorEffectOn() ? findHideMatch(textRgb.r, textRgb.g, textRgb.b) : null;
      const hideText = !!textMatch && !textMatch.replace;
      el.style.color = hideText ? 'transparent' : (textMatch ? hideTargetHex(textMatch) : layer.color);
      const bgRgb = hexToRgb(layer.bgColor);
      const bgMatch = isColorEffectOn() && layer.bgAlpha > 0 ? findHideMatch(bgRgb.r, bgRgb.g, bgRgb.b) : null;
      const hideBg = !!bgMatch && !bgMatch.replace;
      el.style.backgroundColor = hideBg ? 'transparent' : hexToRgba(bgMatch ? hideTargetHex(bgMatch) : layer.bgColor, layer.bgAlpha);
      el.style.fontWeight = layer.bold ? 'bold' : 'normal';
      el.style.fontStyle = layer.italic ? 'italic' : 'normal';
      el.style.textDecoration = layer.underline ? 'underline' : 'none';
      el.style.textShadow = layer.shadow && !hideText ? '2px 2px 4px rgba(0,0,0,0.85)' : 'none';
    } else if (layer.type === 'logo') {
      el.style.width = `${layer.width}px`;
      if (isColorEffectOn()) {
        keyOutImageDataUrl(layer.src, (processedSrc) => { layer.img.src = processedSrc || layer.src; });
      } else {
        layer.img.src = layer.src;
      }
    }
  }

  function renderLayersList() {
    const list = document.getElementById('eyy-layers-list');
    const countSpan = document.getElementById('eyy-count');
    const addTextBtn = document.getElementById('eyy-add-text-btn');
    const addLogoBtn = document.getElementById('eyy-add-logo-btn');
    if (!list || !countSpan) return;
    const total = getTotalLayerCount();
    countSpan.textContent = total;
    const isFull = total >= MAX_LAYERS;
    addTextBtn.disabled = isFull;
    addLogoBtn.disabled = isFull;
    list.innerHTML = '';
    layers.forEach((layer) => {
      const item = document.createElement('div');
      item.className = `eyy-layer-item ${layer.id === selectedId && activePanel === 'layer' ? 'selected' : ''}`;
      item.style.gap = '6px';
      item.style.opacity = layer.hidden ? '0.5' : '1';
      const title = document.createElement('span');
      title.className = 'eyy-layer-title';
      if (layer.type === 'text') {
        title.textContent = `📝 ${layer.text.replace(/\n/g, ' ') || t('layerPlaceholder')}`;
      } else {
        title.textContent = `🖼️ ${layer.name}`;
      }
      item.onclick = () => selectLayer(layer.id);
      const delBtn = document.createElement('button');
      delBtn.className = 'eyy-layer-del';
      delBtn.textContent = t('delete');
      delBtn.onclick = (e) => { e.stopPropagation(); deleteLayer(layer.id); };
      const eyeBtn = document.createElement('button');
      eyeBtn.className = 'eyy-layer-del';
      eyeBtn.style.color = '#cbd5e1';
      eyeBtn.title = layer.hidden ? t('show') : t('hide');
      eyeBtn.textContent = layer.hidden ? '🚫' : '👁';
      eyeBtn.onclick = (e) => {
        e.stopPropagation();
        layer.hidden = !layer.hidden;
        applyStyles(layer);
        renderLayersList();
        saveStateToStorage();
      };
      item.appendChild(title);
      item.appendChild(eyeBtn);
      item.appendChild(delBtn);
      list.appendChild(item);
    });
    renderColorRows(list);
    if (!layers.length && !colorHideConfig.colors.length) {
      const empty = document.createElement('div');
      empty.className = 'eyy-empty';
      empty.textContent = t('emptyList');
      list.appendChild(empty);
    }
  }

  function deleteLayer(id) {
    const index = layers.findIndex((l) => l.id === id);
    if (index === -1) return;
    layers[index].el.remove();
    layers.splice(index, 1);
    if (layers.length === 0) {
      idCounter = 1;
      selectedId = null;
    } else if (selectedId === id) {
      selectedId = layers[layers.length - 1].id;
    }
    selectLayer(selectedId);
    renderLayersList();
    saveStateToStorage();
  }

  document.getElementById('eyy-clear-all-btn').addEventListener('click', () => {
    layers.forEach((l) => l.el.remove());
    layers = [];
    selectedId = null;
    idCounter = 1;
    colorHideConfig.colors = [];
    colorHideConfig.selectedId = null;
    selectLayer(null);
    syncColorHideControls();
    refreshAllColorHide();
    saveStateToStorage();
  });

  document.getElementById('eyy-logo-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    const layer = layers.find((l) => l.id === selectedId);
    if (!file || !layer || layer.type !== 'logo') return;
    const reader = new FileReader();
    reader.onload = (event) => {
      layer.src = event.target.result;
      layer.urlInput = '';
      layer.name = file.name;
      document.getElementById('eyy-logo-url').value = '';
      applyStyles(layer);
      renderLayersList();
      saveStateToStorage();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('eyy-logo-url').addEventListener('input', (e) => {
    const layer = layers.find((l) => l.id === selectedId);
    if (!layer || layer.type !== 'logo') return;
    const url = e.target.value.trim();
    layer.urlInput = url;
    const resolved = resolveLogoFromUrl(url, layer.id);
    layer.src = resolved.src;
    layer.name = resolved.name;
    applyStyles(layer);
    renderLayersList();
    saveStateToStorage();
  });

  function bindControl(elementId, eventType, updater) {
    document.getElementById(elementId).addEventListener(eventType, (e) => {
      const layer = layers.find((l) => l.id === selectedId);
      if (!layer) return;
      updater(layer, e.target);
      applyStyles(layer);
      renderLayersList();
      saveStateToStorage();
    });
  }

  bindControl('eyy-text-input', 'input', (l, el) => (l.text = el.value));
  bindControl('eyy-font-select', 'change', (l, el) => (l.font = el.value));
  bindControl('eyy-size-input', 'input', (l, el) => (l.size = Number(el.value) || 12));
  bindControl('eyy-color-input', 'input', (l, el) => (l.color = el.value));
  bindControl('eyy-bg-input', 'input', (l, el) => (l.bgColor = el.value));
  bindControl('eyy-bg-alpha', 'input', (l, el) => (l.bgAlpha = Number(el.value)));
  bindControl('eyy-logo-width', 'input', (l, el) => (l.width = Number(el.value) || 40));
  bindControl('eyy-opacity-input', 'input', (l, el) => (l.opacity = Number(el.value)));
  bindControl('eyy-radius-input', 'input', (l, el) => (l.radius = Number(el.value)));
  bindControl('eyy-border-width', 'input', (l, el) => (l.borderWidth = Number(el.value) || 0));
  bindControl('eyy-border-color', 'input', (l, el) => (l.borderColor = el.value));
  bindControl('eyy-blur-input', 'input', (l, el) => (l.blur = Number(el.value) || 0));
  bindControl('eyy-letter-spacing', 'input', (l, el) => (l.letterSpacing = Number(el.value) || 0));

  function bindToggle(btnId, prop) {
    document.getElementById(btnId).addEventListener('click', () => {
      const layer = layers.find((l) => l.id === selectedId);
      if (!layer || layer.type !== 'text') return;
      layer[prop] = !layer[prop];
      document.getElementById(btnId).classList.toggle('active', layer[prop]);
      applyStyles(layer);
      saveStateToStorage();
    });
  }

  bindToggle('eyy-bold-btn', 'bold');
  bindToggle('eyy-italic-btn', 'italic');
  bindToggle('eyy-underline-btn', 'underline');
  bindToggle('eyy-shadow-btn', 'shadow');

  const domObserver = new MutationObserver(() => {
    if (!isColorEffectOn()) return;
    clearTimeout(screenScanTimer);
    screenScanTimer = setTimeout(() => { applyColorHideToScreen(); }, 150);
  });

  if (document.body) {
    domObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'src'] });
  }

  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const savedParsed = JSON.parse(savedRaw);
      if (savedParsed && savedParsed.lang) {
        currentLang = savedParsed.lang === 'tr' ? 'tr' : 'en';
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      }
      loadStateFromData(savedParsed);
    } else {
      syncColorHideControls();
    }
  } catch (err) {
    console.warn('EYY kayıt yükleme hatası:', err);
    syncColorHideControls();
  }

  document.getElementById('eyy-lang-select').value = currentLang;
  applyLanguage();
  loadPersistedFonts();
  refreshRangeOutputs();
  commitHistory();
})();