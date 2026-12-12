(function (global) {
  'use strict';

  const STORAGE_KEY = 'qrcraft_history_v1';
  const MAX_HISTORY = 10;

  const LOGO_ICONS = {
    link: {
      label: 'Link',
      paths: [
        'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71',
        'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
      ],
    },
    wifi: {
      label: 'Wi-Fi',
      paths: [
        'M5 12.55a11 11 0 0 1 14.08 0',
        'M1.42 9a16 16 0 0 1 21.16 0',
        'M8.53 16.11a6 6 0 0 1 6.95 0',
        'M12 20h.01',
      ],
    },
    coffee: {
      label: 'Cafe',
      paths: [
        'M17 8h1a4 4 0 1 1 0 8h-1',
        'M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z',
        'M6 2v3M10 2v3M14 2v3',
      ],
    },
    star: {
      label: 'Star',
      paths: [
        'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
      ],
    },
    heart: {
      label: 'Heart',
      paths: [
        'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
      ],
    },
    shop: {
      label: 'Shop',
      paths: [
        'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z',
        'M3 6h18',
        'M16 10a4 4 0 0 1-8 0',
      ],
    },
    whatsapp: {
      label: 'WhatsApp',
      paths: [
        'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
        'M9.5 9.5c.3 1.7 1.3 3.2 2.8 4.2.6.4 1.3.7 2 .8l.8-.8c.2-.2.5-.2.8-.1l1.4.7c.3.1.4.5.3.8-.3.9-1.1 1.5-2 1.5-2.6 0-5.4-2.2-6.5-4.9-.3-.8-.3-1.7.3-2.3.3-.3.7-.3 1-.1l.7 1.3c.1.2 0 .5-.1.7l-.5.4z',
      ],
    },
  };

  const DESIGN_EXAMPLES = [
    {
      id: 'minimal-print',
      name: 'Minimalist Print',
      category: 'print',
      tag: 'Print',
      desc: 'Maximum contrast monochrome for flyers, packaging, and instant camera lock.',
      style: {
        fillMode: 'solid',
        fgColor1: '#0f172a',
        fgColor2: '#0f172a',
        bgColor: '#ffffff',
        transparentBg: false,
        customEyeColor: false,
        eyeColor: '#0f172a',
        moduleStyle: 'square',
        eyeFrameStyle: 'square',
        eyeDotStyle: 'square',
        logoPreset: 'none',
        frameStyle: 'card',
        frameText: 'SCAN ME',
        frameColor: '#0f172a',
        ecLevel: 'M',
        quietZone: 4,
      },
      sample: {
        contentType: 'url',
        url: 'https://example.com/events/2026',
      },
    },
    {
      id: 'saas-gradient',
      name: 'Indigo SaaS Gradient',
      category: 'brand',
      tag: 'Brand',
      desc: 'Smooth indigo-to-cyan gradient with soft rounded modules and app pill badge.',
      style: {
        fillMode: 'linear',
        fgColor1: '#4f46e5',
        fgColor2: '#06b6d4',
        gradientAngle: 135,
        bgColor: '#ffffff',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#4338ca',
        moduleStyle: 'rounded',
        eyeFrameStyle: 'rounded',
        eyeDotStyle: 'circle',
        logoPreset: 'link',
        logoSize: 20,
        logoCutout: true,
        frameStyle: 'pill',
        frameText: 'OPEN APP',
        frameColor: '#4f46e5',
        ecLevel: 'Q',
        quietZone: 4,
      },
      sample: {
        contentType: 'url',
        url: 'https://app.example.com/download',
      },
    },
    {
      id: 'cafe-wifi',
      name: 'Espresso Cafe Wi-Fi',
      category: 'print',
      tag: 'Print',
      desc: 'Warm paper tone reduces tabletop glare while espresso ink keeps scanning crisp.',
      style: {
        fillMode: 'linear',
        fgColor1: '#451a03',
        fgColor2: '#92400e',
        gradientAngle: 45,
        bgColor: '#fffbeb',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#78350f',
        moduleStyle: 'leaf',
        eyeFrameStyle: 'rounded',
        eyeDotStyle: 'rounded',
        logoPreset: 'coffee',
        logoSize: 21,
        logoCutout: true,
        frameStyle: 'card',
        frameText: 'FREE WI-FI',
        frameColor: '#78350f',
        ecLevel: 'Q',
        quietZone: 4,
      },
      sample: {
        contentType: 'wifi',
        wifiSsid: 'Roastery_Guest',
        wifiPassword: 'FreshBeans2026',
        wifiEncryption: 'WPA',
        wifiHidden: false,
      },
    },
    {
      id: 'neon-cyber',
      name: 'Neon Cyber Dark',
      category: 'creative',
      tag: 'Creative',
      desc: 'Electric magenta-violet radial glow on deep obsidian for screens and posters.',
      style: {
        fillMode: 'radial',
        fgColor1: '#ec4899',
        fgColor2: '#8b5cf6',
        gradientAngle: 45,
        bgColor: '#09090b',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#f472b6',
        moduleStyle: 'dots',
        eyeFrameStyle: 'circle',
        eyeDotStyle: 'circle',
        logoPreset: 'star',
        logoSize: 20,
        logoCutout: true,
        frameStyle: 'banner',
        frameText: 'ENTER EXPERIENCE',
        frameColor: '#a855f7',
        ecLevel: 'Q',
        quietZone: 4,
      },
      sample: {
        contentType: 'url',
        url: 'https://example.com/live-showcase',
      },
    },
    {
      id: 'botanical-eco',
      name: 'Botanical Eco',
      category: 'creative',
      tag: 'Creative',
      desc: 'Organic leaf geometry in forest greens tailored for sustainable packaging.',
      style: {
        fillMode: 'linear',
        fgColor1: '#14532d',
        fgColor2: '#16a34a',
        gradientAngle: 120,
        bgColor: '#f0fdf4',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#14532d',
        moduleStyle: 'leaf',
        eyeFrameStyle: 'leaf',
        eyeDotStyle: 'circle',
        logoPreset: 'none',
        frameStyle: 'pill',
        frameText: 'ECO GUIDE',
        frameColor: '#15803d',
        ecLevel: 'M',
        quietZone: 4,
      },
      sample: {
        contentType: 'text',
        text: '100% recycled packaging. Scan to view our sustainability report & care guide.',
      },
    },
    {
      id: 'luxury-gold',
      name: 'Luxury Gold & Slate',
      category: 'brand',
      tag: 'Brand',
      desc: 'Warm metallic amber on matte charcoal for VIP passes and digital invitations.',
      style: {
        fillMode: 'linear',
        fgColor1: '#fbbf24',
        fgColor2: '#d97706',
        gradientAngle: 135,
        bgColor: '#1e293b',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#fcd34d',
        moduleStyle: 'rounded',
        eyeFrameStyle: 'circle',
        eyeDotStyle: 'circle',
        logoPreset: 'none',
        frameStyle: 'card',
        frameText: 'VIP ACCESS',
        frameColor: '#f59e0b',
        ecLevel: 'M',
        quietZone: 4,
      },
      sample: {
        contentType: 'vcard',
        vcardName: 'Elena Vance',
        vcardOrg: 'Atelier Noir',
        vcardPhone: '+1 555 014 8890',
        vcardEmail: 'elena@ateliernoir.example',
        vcardUrl: 'https://ateliernoir.example',
      },
    },
    {
      id: 'coral-retail',
      name: 'Coral Pop Retail',
      category: 'creative',
      tag: 'Creative',
      desc: 'Energetic vertical bars and a bold banner callout built for product hangtags.',
      style: {
        fillMode: 'linear',
        fgColor1: '#e11d48',
        fgColor2: '#f97316',
        gradientAngle: 90,
        bgColor: '#fff1f2',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#be123c',
        moduleStyle: 'bars',
        eyeFrameStyle: 'rounded',
        eyeDotStyle: 'rounded',
        logoPreset: 'shop',
        logoSize: 20,
        logoCutout: true,
        frameStyle: 'banner',
        frameText: 'SHOP COLLECTION',
        frameColor: '#e11d48',
        ecLevel: 'H',
        quietZone: 4,
      },
      sample: {
        contentType: 'url',
        url: 'https://shop.example.com/summer-drop',
      },
    },
    {
      id: 'swiss-editorial',
      name: 'Swiss Grid Editorial',
      category: 'print',
      tag: 'Print',
      desc: 'High-precision monochrome data paired with bold crimson finder eyes.',
      style: {
        fillMode: 'solid',
        fgColor1: '#18181b',
        fgColor2: '#18181b',
        bgColor: '#fafafa',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#dc2626',
        moduleStyle: 'square',
        eyeFrameStyle: 'square',
        eyeDotStyle: 'circle',
        logoPreset: 'none',
        frameStyle: 'pill',
        frameText: 'READ MORE',
        frameColor: '#dc2626',
        ecLevel: 'M',
        quietZone: 4,
      },
      sample: {
        contentType: 'url',
        url: 'https://journal.example.com/issue-14',
      },
    },
    {
      id: 'whatsapp-chat',
      name: 'WhatsApp Support Chat',
      category: 'brand',
      tag: 'Brand',
      desc: 'Trusted emerald gradient with chat badge and pre-filled customer greeting.',
      style: {
        fillMode: 'linear',
        fgColor1: '#075e54',
        fgColor2: '#16a34a',
        gradientAngle: 135,
        bgColor: '#ecfdf5',
        transparentBg: false,
        customEyeColor: true,
        eyeColor: '#065f46',
        moduleStyle: 'rounded',
        eyeFrameStyle: 'rounded',
        eyeDotStyle: 'circle',
        logoPreset: 'whatsapp',
        logoSize: 21,
        logoCutout: true,
        frameStyle: 'pill',
        frameText: 'CHAT ON WHATSAPP',
        frameColor: '#15803d',
        ecLevel: 'Q',
        quietZone: 4,
      },
      sample: {
        contentType: 'whatsapp',
        whatsappPhone: '+1 555 234 5678',
        whatsappMessage: 'Hi! I scanned your QR code and would like to chat.',
      },
    },
  ];

  const DEFAULT_STATE = {
    contentType: 'url',
    fillMode: 'solid',
    fgColor1: '#111827',
    fgColor2: '#4f46e5',
    gradientAngle: 45,
    bgColor: '#ffffff',
    transparentBg: false,
    customEyeColor: false,
    eyeColor: '#4f46e5',
    moduleStyle: 'square',
    eyeFrameStyle: 'square',
    eyeDotStyle: 'square',
    logoPreset: 'none',
    logoDataUrl: null,
    logoSize: 20,
    logoCutout: true,
    frameStyle: 'none',
    frameText: 'SCAN ME',
    frameColor: '#111827',
    ecLevel: 'M',
    exportSize: 1024,
    quietZone: 4,
    selectedExampleId: null,
  };

  const state = { ...DEFAULT_STATE };
  let uploadedLogoImage = null;
  let lastMatrix = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $('actionToast');
    el.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.textContent = '';
    }, 2800);
  }

  function escapeWifi(val) {
    return String(val || '').replace(/([\\;,:""])/g, '\\$1');
  }

  function buildPayload() {
    switch (state.contentType) {
      case 'url': {
        const raw = $('inputUrl').value.trim();
        return raw || 'https://example.com';
      }
      case 'text':
        return $('inputText').value.trim() || 'Hello from QRCraft!';
      case 'wifi': {
        const ssid = escapeWifi($('wifiSsid').value.trim() || 'MyWiFi');
        const enc = $('wifiEncryption').value;
        const pass = enc === 'nopass' ? '' : escapeWifi($('wifiPassword').value);
        const hidden = $('wifiHidden').checked ? 'true' : 'false';
        return `WIFI:T:${enc};S:${ssid};P:${pass};H:${hidden};;`;
      }
      case 'vcard': {
        const name = $('vcardName').value.trim() || 'Alex Rivera';
        const org = $('vcardOrg').value.trim();
        const phone = $('vcardPhone').value.trim();
        const email = $('vcardEmail').value.trim();
        const url = $('vcardUrl').value.trim();
        const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${name}`];
        if (org) lines.push(`ORG:${org}`);
        if (phone) lines.push(`TEL:${phone}`);
        if (email) lines.push(`EMAIL:${email}`);
        if (url) lines.push(`URL:${url}`);
        lines.push('END:VCARD');
        return lines.join('\n');
      }
      case 'email': {
        const to = $('emailTo').value.trim() || 'hello@example.com';
        const sub = $('emailSubject').value.trim();
        const body = $('emailBody').value.trim();
        const params = [];
        if (sub) params.push(`subject=${encodeURIComponent(sub)}`);
        if (body) params.push(`body=${encodeURIComponent(body)}`);
        return `mailto:${to}${params.length ? '?' + params.join('&') : ''}`;
      }
      case 'sms': {
        const mode = $('smsMode').value;
        const phone = $('smsPhone').value.trim() || '+15550199';
        const msg = $('smsMessage').value.trim();
        if (mode === 'tel') return `tel:${phone}`;
        return msg ? `SMSTO:${phone}:${msg}` : `sms:${phone}`;
      }
      case 'whatsapp': {
        const digits = $('whatsappPhone').value.replace(/\D/g, '') || '15552345678';
        const msg = $('whatsappMessage').value.trim();
        return msg ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}` : `https://wa.me/${digits}`;
      }
      default:
        return 'https://example.com';
    }
  }

  function generateMatrix(payload, ecLevel) {
    if (typeof global.qrcode === 'function') {
      try {
        if (global.qrcode.stringToBytesFuncs && global.qrcode.stringToBytesFuncs['UTF-8']) {
          global.qrcode.stringToBytes = global.qrcode.stringToBytesFuncs['UTF-8'];
        }
        const qr = global.qrcode(0, ecLevel);
        qr.addData(payload, 'Byte');
        qr.make();
        const size = qr.getModuleCount();
        return {
          size,
          version: Math.round((size - 17) / 4),
          isDark: (r, c) => qr.isDark(r, c),
          engine: 'full',
        };
      } catch (err) {
        console.warn('Primary QR library failed, trying fallback:', err);
      }
    }

    if (global.QRFallback) {
      const fb = global.QRFallback.generate(payload, ecLevel);
      return { ...fb, engine: 'offline' };
    }

    throw new Error('No QR encoder available.');
  }

  function isInFinderZone(r, c, size) {
    const topLeft = r < 7 && c < 7;
    const topRight = r < 7 && c >= size - 7;
    const bottomLeft = r >= size - 7 && c < 7;
    return topLeft || topRight || bottomLeft;
  }

  function getLogoCutoutBounds(size) {
    const hasLogo = state.logoPreset !== 'none' || !!state.logoDataUrl;
    if (!hasLogo || !state.logoCutout) return null;
    const frac = state.logoSize / 100;
    const padModules = Math.ceil((size * frac) / 2) + 0.4;
    const center = size / 2;
    return {
      min: center - padModules,
      max: center + padModules,
    };
  }

  function isInsideCutout(r, c, cutout) {
    if (!cutout) return false;
    const cx = c + 0.5;
    const cy = r + 0.5;
    return cx >= cutout.min && cx <= cutout.max && cy >= cutout.min && cy <= cutout.max;
  }

  // Contrast & Scannability Analysis
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return { r: 0, g: 0, b: 0 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function luminance({ r, g, b }) {
    const srgb = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
  }

  function contrastRatio(hexA, hexB) {
    const l1 = luminance(hexToRgb(hexA));
    const l2 = luminance(hexToRgb(hexB));
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (bright + 0.05) / (dark + 0.05);
  }

  function updateScanHealth() {
    const el = $('scanHealth');
    const txt = $('scanHealthText');
    const effectiveBg = state.transparentBg ? '#ffffff' : state.bgColor;
    const c1 = contrastRatio(state.fgColor1, effectiveBg);
    const c2 = state.fillMode === 'solid' ? c1 : contrastRatio(state.fgColor2, effectiveBg);
    const minContrast = Math.min(c1, c2);

    const hasLogo = state.logoPreset !== 'none' || !!state.logoDataUrl;
    const logoNeedsHigherEc = hasLogo && state.ecLevel === 'L';

    el.className = 'scan-health';
    if (minContrast < 3.2) {
      el.classList.add('status-bad');
      txt.textContent = `Low contrast (${minContrast.toFixed(1)}:1) — scanners may struggle. Increase contrast.`;
    } else if (logoNeedsHigherEc) {
      el.classList.add('status-warn');
      txt.textContent = `Contrast ${minContrast.toFixed(1)}:1, but center logo with EC "L" is risky. Switch to Q or H.`;
    } else if (minContrast < 4.5) {
      el.classList.add('status-warn');
      txt.textContent = `Moderate contrast (${minContrast.toFixed(1)}:1) — test with your phone camera before printing.`;
    } else {
      el.classList.add('status-ok');
      const bgNote = state.transparentBg ? ' (vs light surface)' : '';
      txt.textContent = `Great scannability — ${minContrast.toFixed(1)}:1 contrast${bgNote}, EC ${state.ecLevel}.`;
    }
  }

  // Geometry helpers for Canvas
  function roundedRectPath(ctx, x, y, w, h, radii) {
    const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  function makeCanvasFill(ctx, qrOriginX, qrOriginY, qrSpan) {
    if (state.fillMode === 'solid') return state.fgColor1;
    if (state.fillMode === 'radial') {
      const cx = qrOriginX + qrSpan / 2;
      const cy = qrOriginY + qrSpan / 2;
      const g = ctx.createRadialGradient(cx, cy, qrSpan * 0.08, cx, cy, qrSpan * 0.7);
      g.addColorStop(0, state.fgColor1);
      g.addColorStop(1, state.fgColor2);
      return g;
    }
    const rad = (state.gradientAngle * Math.PI) / 180;
    const cx = qrOriginX + qrSpan / 2;
    const cy = qrOriginY + qrSpan / 2;
    const dx = Math.cos(rad) * (qrSpan / 2);
    const dy = Math.sin(rad) * (qrSpan / 2);
    const g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
    g.addColorStop(0, state.fgColor1);
    g.addColorStop(1, state.fgColor2);
    return g;
  }

  function drawFinderEyeCanvas(ctx, x, y, mod, fgFill) {
    const outer = mod * 7;
    const innerHole = mod * 5;
    const dotSize = mod * 3;

    ctx.save();
    ctx.fillStyle = fgFill;

    // Outer 7x7 hollow ring using even-odd fill
    ctx.beginPath();
    if (state.eyeFrameStyle === 'circle') {
      const cx = x + outer / 2;
      const cy = y + outer / 2;
      ctx.arc(cx, cy, outer / 2, 0, Math.PI * 2, false);
      ctx.arc(cx, cy, innerHole / 2, 0, Math.PI * 2, true);
    } else {
      const rOut =
        state.eyeFrameStyle === 'rounded'
          ? [mod * 1.8, mod * 1.8, mod * 1.8, mod * 1.8]
          : state.eyeFrameStyle === 'leaf'
            ? [mod * 2.2, mod * 0.4, mod * 2.2, mod * 0.4]
            : [0, 0, 0, 0];
      const rIn =
        state.eyeFrameStyle === 'rounded'
          ? [mod * 1.1, mod * 1.1, mod * 1.1, mod * 1.1]
          : state.eyeFrameStyle === 'leaf'
            ? [mod * 1.4, mod * 0.2, mod * 1.4, mod * 0.2]
            : [0, 0, 0, 0];

      // Trace outer clockwise, inner counter-clockwise via evenodd
      traceRoundedRectSubpath(ctx, x, y, outer, outer, rOut);
      traceRoundedRectSubpath(ctx, x + mod, y + mod, innerHole, innerHole, rIn);
    }
    ctx.fill('evenodd');

    // Inner 3x3 center dot
    const dx = x + mod * 2;
    const dy = y + mod * 2;
    if (state.eyeDotStyle === 'circle') {
      ctx.beginPath();
      ctx.arc(dx + dotSize / 2, dy + dotSize / 2, dotSize / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const rDot = state.eyeDotStyle === 'rounded' ? mod * 0.85 : 0;
      roundedRectPath(ctx, dx, dy, dotSize, dotSize, rDot);
      ctx.fill();
    }
    ctx.restore();
  }

  function traceRoundedRectSubpath(ctx, x, y, w, h, radii) {
    const [tl, tr, br, bl] = radii;
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  function drawModuleCanvas(ctx, matrix, r, c, x, y, mod) {
    switch (state.moduleStyle) {
      case 'dots': {
        ctx.beginPath();
        ctx.arc(x + mod / 2, y + mod / 2, mod * 0.43, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'rounded': {
        const pad = mod * 0.04;
        roundedRectPath(ctx, x + pad, y + pad, mod - pad * 2, mod - pad * 2, mod * 0.3);
        ctx.fill();
        break;
      }
      case 'leaf': {
        const pad = mod * 0.03;
        const s = mod - pad * 2;
        roundedRectPath(ctx, x + pad, y + pad, s, s, [s * 0.5, 0, s * 0.5, 0]);
        ctx.fill();
        break;
      }
      case 'bars': {
        const w = mod * 0.8;
        const ox = x + (mod - w) / 2;
        const upDark = r > 0 && matrix.isDark(r - 1, c) && !isInFinderZone(r - 1, c, matrix.size);
        const downDark =
          r < matrix.size - 1 && matrix.isDark(r + 1, c) && !isInFinderZone(r + 1, c, matrix.size);
        const rTop = upDark ? 0 : w * 0.48;
        const rBot = downDark ? 0 : w * 0.48;
        roundedRectPath(ctx, ox, y - 0.3, w, mod + 0.6, [rTop, rTop, rBot, rBot]);
        ctx.fill();
        break;
      }
      default: {
        ctx.fillRect(x, y, mod + 0.35, mod + 0.35);
      }
    }
  }

  function computeLayout(targetWidth) {
    const hasFrame = state.frameStyle !== 'none';
    const padOuter = hasFrame ? Math.round(targetWidth * 0.055) : 0;
    const qrBoxSize = targetWidth - padOuter * 2;
    const footerHeight = hasFrame ? Math.round(targetWidth * 0.145) : 0;
    const totalHeight = qrBoxSize + padOuter * 2 + footerHeight;
    return { width: targetWidth, height: totalHeight, padOuter, qrBoxSize, footerHeight };
  }

  function renderToCanvas(canvas, matrix, targetWidth) {
    const layout = computeLayout(targetWidth);
    canvas.width = layout.width;
    canvas.height = layout.height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, layout.width, layout.height);

    const hasFrame = state.frameStyle !== 'none';
    const labelText = (state.frameText || 'SCAN ME').trim().toUpperCase();

    // Outer frame background
    if (hasFrame) {
      if (state.frameStyle === 'banner') {
        roundedRectPath(ctx, 0, 0, layout.width, layout.height, layout.width * 0.06);
        ctx.fillStyle = state.frameColor;
        ctx.fill();
        roundedRectPath(
          ctx,
          layout.padOuter,
          layout.padOuter,
          layout.qrBoxSize,
          layout.qrBoxSize,
          layout.width * 0.035,
        );
        ctx.fillStyle = state.transparentBg ? '#ffffff' : state.bgColor;
        ctx.fill();
      } else {
        roundedRectPath(ctx, 0, 0, layout.width, layout.height, layout.width * 0.06);
        ctx.fillStyle = state.transparentBg ? '#ffffff' : state.bgColor;
        ctx.fill();
        ctx.lineWidth = Math.max(2, layout.width * 0.008);
        ctx.strokeStyle = state.frameStyle === 'card' ? state.frameColor : 'rgba(148,163,184,0.35)';
        ctx.stroke();
      }
    } else if (!state.transparentBg) {
      ctx.fillStyle = state.bgColor;
      ctx.fillRect(0, 0, layout.width, layout.height);
    }

    const totalModules = matrix.size + state.quietZone * 2;
    const mod = layout.qrBoxSize / totalModules;
    const qrOriginX = layout.padOuter + state.quietZone * mod;
    const qrOriginY = layout.padOuter + state.quietZone * mod;
    const qrSpan = matrix.size * mod;

    const moduleFill = makeCanvasFill(ctx, qrOriginX, qrOriginY, qrSpan);
    const eyeFill = state.customEyeColor ? state.eyeColor : moduleFill;
    const cutout = getLogoCutoutBounds(matrix.size);

    ctx.fillStyle = moduleFill;
    for (let r = 0; r < matrix.size; r++) {
      for (let c = 0; c < matrix.size; c++) {
        if (!matrix.isDark(r, c)) continue;
        if (isInFinderZone(r, c, matrix.size)) continue;
        if (isInsideCutout(r, c, cutout)) continue;
        drawModuleCanvas(ctx, matrix, r, c, qrOriginX + c * mod, qrOriginY + r * mod, mod);
      }
    }

    // 3 Corner Finder Eyes
    drawFinderEyeCanvas(ctx, qrOriginX, qrOriginY, mod, eyeFill);
    drawFinderEyeCanvas(ctx, qrOriginX + (matrix.size - 7) * mod, qrOriginY, mod, eyeFill);
    drawFinderEyeCanvas(ctx, qrOriginX, qrOriginY + (matrix.size - 7) * mod, mod, eyeFill);

    // Center Logo
    drawCenterLogoCanvas(ctx, qrOriginX, qrOriginY, qrSpan);

    // Frame Label
    if (hasFrame && labelText) {
      const centerX = layout.width / 2;
      const footerTop = layout.padOuter + layout.qrBoxSize;
      const centerY = footerTop + layout.footerHeight / 2;
      const fontSize = Math.round(layout.footerHeight * 0.42);
      ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (state.frameStyle === 'pill') {
        const pillW = Math.min(layout.width * 0.78, ctx.measureText(labelText).width + fontSize * 2.2);
        const pillH = layout.footerHeight * 0.72;
        roundedRectPath(ctx, centerX - pillW / 2, centerY - pillH / 2, pillW, pillH, pillH / 2);
        ctx.fillStyle = state.frameColor;
        ctx.fill();
        ctx.fillStyle = contrastRatio('#ffffff', state.frameColor) >= 3.0 ? '#ffffff' : '#0f172a';
        ctx.fillText(labelText, centerX, centerY + 1);
      } else if (state.frameStyle === 'banner') {
        ctx.fillStyle = contrastRatio('#ffffff', state.frameColor) >= 3.0 ? '#ffffff' : '#0f172a';
        ctx.fillText(labelText, centerX, centerY);
      } else {
        ctx.fillStyle = state.frameColor;
        ctx.fillText(labelText, centerX, centerY);
      }
    }
  }

  function drawCenterLogoCanvas(ctx, qrX, qrY, qrSpan) {
    const hasCustom = !!uploadedLogoImage;
    const preset = LOGO_ICONS[state.logoPreset];
    if (!hasCustom && !preset) return;

    const logoBox = qrSpan * (state.logoSize / 100);
    const pad = logoBox * 0.14;
    const totalBox = logoBox + pad * 2;
    const bx = qrX + (qrSpan - totalBox) / 2;
    const by = qrY + (qrSpan - totalBox) / 2;

    ctx.save();
    roundedRectPath(ctx, bx, by, totalBox, totalBox, totalBox * 0.22);
    ctx.fillStyle = state.transparentBg ? '#ffffff' : state.bgColor;
    ctx.fill();

    if (hasCustom) {
      ctx.save();
      roundedRectPath(ctx, bx + pad, by + pad, logoBox, logoBox, logoBox * 0.16);
      ctx.clip();
      ctx.drawImage(uploadedLogoImage, bx + pad, by + pad, logoBox, logoBox);
      ctx.restore();
    } else if (preset) {
      const ix = bx + pad;
      const iy = by + pad;
      const scale = logoBox / 24;
      ctx.translate(ix, iy);
      ctx.scale(scale, scale);
      ctx.strokeStyle = state.customEyeColor ? state.eyeColor : state.fgColor1;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const d of preset.paths) {
        const p = new Path2D(d);
        ctx.stroke(p);
      }
    }
    ctx.restore();
  }

  // Vector SVG Exporter
  function svgRoundedRectPath(x, y, w, h, radii) {
    const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
    return [
      `M${(x + tl).toFixed(2)} ${y.toFixed(2)}`,
      `L${(x + w - tr).toFixed(2)} ${y.toFixed(2)}`,
      `Q${(x + w).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + tr).toFixed(2)}`,
      `L${(x + w).toFixed(2)} ${(y + h - br).toFixed(2)}`,
      `Q${(x + w).toFixed(2)} ${(y + h).toFixed(2)} ${(x + w - br).toFixed(2)} ${(y + h).toFixed(2)}`,
      `L${(x + bl).toFixed(2)} ${(y + h).toFixed(2)}`,
      `Q${x.toFixed(2)} ${(y + h).toFixed(2)} ${x.toFixed(2)} ${(y + h - bl).toFixed(2)}`,
      `L${x.toFixed(2)} ${(y + tl).toFixed(2)}`,
      `Q${x.toFixed(2)} ${y.toFixed(2)} ${(x + tl).toFixed(2)} ${y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  function svgFinderEye(x, y, mod, fillAttr) {
    const outer = mod * 7;
    const innerHole = mod * 5;
    const dotSize = mod * 3;
    let out = '';

    if (state.eyeFrameStyle === 'circle') {
      const cx = (x + outer / 2).toFixed(2);
      const cy = (y + outer / 2).toFixed(2);
      const r1 = (outer / 2).toFixed(2);
      const r2 = (innerHole / 2).toFixed(2);
      const d = `M${cx} ${y.toFixed(2)} A${r1} ${r1} 0 1 0 ${cx} ${(y + outer).toFixed(2)} A${r1} ${r1} 0 1 0 ${cx} ${y.toFixed(2)} Z M${cx} ${(y + mod).toFixed(2)} A${r2} ${r2} 0 1 1 ${cx} ${(y + outer - mod).toFixed(2)} A${r2} ${r2} 0 1 1 ${cx} ${(y + mod).toFixed(2)} Z`;
      out += `<path d="${d}" fill="${fillAttr}" fill-rule="evenodd"/>`;
    } else {
      const rOut =
        state.eyeFrameStyle === 'rounded'
          ? [mod * 1.8, mod * 1.8, mod * 1.8, mod * 1.8]
          : state.eyeFrameStyle === 'leaf'
            ? [mod * 2.2, mod * 0.4, mod * 2.2, mod * 0.4]
            : [0, 0, 0, 0];
      const rIn =
        state.eyeFrameStyle === 'rounded'
          ? [mod * 1.1, mod * 1.1, mod * 1.1, mod * 1.1]
          : state.eyeFrameStyle === 'leaf'
            ? [mod * 1.4, mod * 0.2, mod * 1.4, mod * 0.2]
            : [0, 0, 0, 0];
      const d = `${svgRoundedRectPath(x, y, outer, outer, rOut)} ${svgRoundedRectPath(
        x + mod,
        y + mod,
        innerHole,
        innerHole,
        rIn,
      )}`;
      out += `<path d="${d}" fill="${fillAttr}" fill-rule="evenodd"/>`;
    }

    const dx = x + mod * 2;
    const dy = y + mod * 2;
    if (state.eyeDotStyle === 'circle') {
      out += `<circle cx="${(dx + dotSize / 2).toFixed(2)}" cy="${(dy + dotSize / 2).toFixed(2)}" r="${(dotSize / 2).toFixed(2)}" fill="${fillAttr}"/>`;
    } else {
      const rDot = state.eyeDotStyle === 'rounded' ? mod * 0.85 : 0;
      out += `<path d="${svgRoundedRectPath(dx, dy, dotSize, dotSize, rDot)}" fill="${fillAttr}"/>`;
    }
    return out;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildSvgString(matrix, targetWidth) {
    const layout = computeLayout(targetWidth);
    const hasFrame = state.frameStyle !== 'none';
    const labelText = (state.frameText || 'SCAN ME').trim().toUpperCase();
    const totalModules = matrix.size + state.quietZone * 2;
    const mod = layout.qrBoxSize / totalModules;
    const qrX = layout.padOuter + state.quietZone * mod;
    const qrY = layout.padOuter + state.quietZone * mod;
    const qrSpan = matrix.size * mod;

    const defs = [];
    let moduleFillAttr = state.fgColor1;
    if (state.fillMode === 'linear') {
      const rad = (state.gradientAngle * Math.PI) / 180;
      const x1 = 50 - Math.cos(rad) * 50;
      const y1 = 50 - Math.sin(rad) * 50;
      const x2 = 50 + Math.cos(rad) * 50;
      const y2 = 50 + Math.sin(rad) * 50;
      defs.push(
        `<linearGradient id="qrGrad" x1="${x1.toFixed(1)}%" y1="${y1.toFixed(1)}%" x2="${x2.toFixed(1)}%" y2="${y2.toFixed(1)}%">` +
          `<stop offset="0%" stop-color="${state.fgColor1}"/>` +
          `<stop offset="100%" stop-color="${state.fgColor2}"/></linearGradient>`,
      );
      moduleFillAttr = 'url(#qrGrad)';
    } else if (state.fillMode === 'radial') {
      defs.push(
        `<radialGradient id="qrGrad" cx="50%" cy="50%" r="65%">` +
          `<stop offset="0%" stop-color="${state.fgColor1}"/>` +
          `<stop offset="100%" stop-color="${state.fgColor2}"/></radialGradient>`,
      );
      moduleFillAttr = 'url(#qrGrad)';
    }

    const eyeFillAttr = state.customEyeColor ? state.eyeColor : moduleFillAttr;
    const parts = [];

    if (hasFrame) {
      if (state.frameStyle === 'banner') {
        parts.push(`<path d="${svgRoundedRectPath(0, 0, layout.width, layout.height, layout.width * 0.06)}" fill="${state.frameColor}"/>`);
        parts.push(
          `<path d="${svgRoundedRectPath(layout.padOuter, layout.padOuter, layout.qrBoxSize, layout.qrBoxSize, layout.width * 0.035)}" fill="${state.transparentBg ? '#ffffff' : state.bgColor}"/>`,
        );
      } else {
        const stroke = state.frameStyle === 'card' ? state.frameColor : '#cbd5e1';
        parts.push(
          `<path d="${svgRoundedRectPath(0, 0, layout.width, layout.height, layout.width * 0.06)}" fill="${state.transparentBg ? '#ffffff' : state.bgColor}" stroke="${stroke}" stroke-width="${Math.max(2, layout.width * 0.008).toFixed(1)}"/>`,
        );
      }
    } else if (!state.transparentBg) {
      parts.push(`<rect width="${layout.width}" height="${layout.height}" fill="${state.bgColor}"/>`);
    }

    const cutout = getLogoCutoutBounds(matrix.size);
    const pathChunks = [];
    for (let r = 0; r < matrix.size; r++) {
      for (let c = 0; c < matrix.size; c++) {
        if (!matrix.isDark(r, c) || isInFinderZone(r, c, matrix.size) || isInsideCutout(r, c, cutout)) {
          continue;
        }
        const x = qrX + c * mod;
        const y = qrY + r * mod;
        if (state.moduleStyle === 'dots') {
          const cy = (y + mod / 2).toFixed(2);
          const rad = mod * 0.43;
          const xStart = (x + mod / 2 - rad).toFixed(2);
          const rStr = rad.toFixed(2);
          const dStr = (rad * 2).toFixed(2);
          pathChunks.push(`M${xStart} ${cy}a${rStr} ${rStr} 0 1 0 ${dStr} 0a${rStr} ${rStr} 0 1 0 -${dStr} 0Z`);
        } else if (state.moduleStyle === 'rounded') {
          const pad = mod * 0.04;
          pathChunks.push(svgRoundedRectPath(x + pad, y + pad, mod - pad * 2, mod - pad * 2, mod * 0.3));
        } else if (state.moduleStyle === 'leaf') {
          const pad = mod * 0.03;
          const s = mod - pad * 2;
          pathChunks.push(svgRoundedRectPath(x + pad, y + pad, s, s, [s * 0.5, 0, s * 0.5, 0]));
        } else if (state.moduleStyle === 'bars') {
          const w = mod * 0.8;
          const ox = x + (mod - w) / 2;
          const upDark = r > 0 && matrix.isDark(r - 1, c) && !isInFinderZone(r - 1, c, matrix.size);
          const downDark =
            r < matrix.size - 1 && matrix.isDark(r + 1, c) && !isInFinderZone(r + 1, c, matrix.size);
          const rTop = upDark ? 0 : w * 0.48;
          const rBot = downDark ? 0 : w * 0.48;
          pathChunks.push(svgRoundedRectPath(ox, y - 0.25, w, mod + 0.5, [rTop, rTop, rBot, rBot]));
        } else {
          pathChunks.push(
            `M${x.toFixed(2)} ${y.toFixed(2)}h${(mod + 0.25).toFixed(2)}v${(mod + 0.25).toFixed(2)}h-${(mod + 0.25).toFixed(2)}Z`,
          );
        }
      }
    }

    if (pathChunks.length) {
      parts.push(`<path d="${pathChunks.join('')}" fill="${moduleFillAttr}"/>`);
    }

    parts.push(svgFinderEye(qrX, qrY, mod, eyeFillAttr));
    parts.push(svgFinderEye(qrX + (matrix.size - 7) * mod, qrY, mod, eyeFillAttr));
    parts.push(svgFinderEye(qrX, qrY + (matrix.size - 7) * mod, mod, eyeFillAttr));

    // Logo in SVG
    const preset = LOGO_ICONS[state.logoPreset];
    if (state.logoDataUrl || preset) {
      const logoBox = qrSpan * (state.logoSize / 100);
      const pad = logoBox * 0.14;
      const totalBox = logoBox + pad * 2;
      const bx = qrX + (qrSpan - totalBox) / 2;
      const by = qrY + (qrSpan - totalBox) / 2;
      const logoBg = state.transparentBg ? '#ffffff' : state.bgColor;
      parts.push(`<path d="${svgRoundedRectPath(bx, by, totalBox, totalBox, totalBox * 0.22)}" fill="${logoBg}"/>`);
      if (state.logoDataUrl) {
        parts.push(
          `<image href="${escapeXml(state.logoDataUrl)}" x="${(bx + pad).toFixed(2)}" y="${(by + pad).toFixed(2)}" width="${logoBox.toFixed(2)}" height="${logoBox.toFixed(2)}" preserveAspectRatio="xMidYMid slice"/>`,
        );
      } else if (preset) {
        const scale = logoBox / 24;
        const strokeColor = state.customEyeColor ? state.eyeColor : state.fgColor1;
        const iconPaths = preset.paths.map((d) => `<path d="${d}"/>`).join('');
        parts.push(
          `<g transform="translate(${(bx + pad).toFixed(2)}, ${(by + pad).toFixed(2)}) scale(${scale.toFixed(3)})" fill="none" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${iconPaths}</g>`,
        );
      }
    }

    if (hasFrame && labelText) {
      const centerX = layout.width / 2;
      const footerTop = layout.padOuter + layout.qrBoxSize;
      const centerY = footerTop + layout.footerHeight / 2;
      const fontSize = Math.round(layout.footerHeight * 0.42);
      if (state.frameStyle === 'pill') {
        const pillW = Math.min(layout.width * 0.78, labelText.length * fontSize * 0.72 + fontSize * 2);
        const pillH = layout.footerHeight * 0.72;
        const textFill = contrastRatio('#ffffff', state.frameColor) >= 3.0 ? '#ffffff' : '#0f172a';
        parts.push(
          `<path d="${svgRoundedRectPath(centerX - pillW / 2, centerY - pillH / 2, pillW, pillH, pillH / 2)}" fill="${state.frameColor}"/>`,
        );
        parts.push(
          `<text x="${centerX}" y="${centerY}" fill="${textFill}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="${fontSize}" font-weight="800" text-anchor="middle" dominant-baseline="central">${escapeXml(labelText)}</text>`,
        );
      } else {
        const textFill =
          state.frameStyle === 'banner'
            ? contrastRatio('#ffffff', state.frameColor) >= 3.0
              ? '#ffffff'
              : '#0f172a'
            : state.frameColor;
        parts.push(
          `<text x="${centerX}" y="${centerY}" fill="${textFill}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="${fontSize}" font-weight="800" text-anchor="middle" dominant-baseline="central">${escapeXml(labelText)}</text>`,
        );
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${layout.height}" width="${layout.width}" height="${layout.height}"><defs>${defs.join('')}</defs>${parts.join('')}</svg>`;
  }

  // Mini thumbnail SVG for Design Examples gallery
  function buildExampleThumbSvg(ex) {
    const s = ex.style;
    const bg = s.bgColor || '#ffffff';
    const fg1 = s.fgColor1 || '#0f172a';
    const fg2 = s.fgColor2 || fg1;
    const eye = s.customEyeColor ? s.eyeColor : fg1;
    const gradId = `ex_${ex.id}`;
    const fillAttr =
      s.fillMode === 'solid' ? fg1 : `url(#${gradId})`;
    const gradDef =
      s.fillMode === 'linear'
        ? `<linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${fg1}"/><stop offset="100%" stop-color="${fg2}"/></linearGradient>`
        : s.fillMode === 'radial'
          ? `<radialGradient id="${gradId}" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="${fg1}"/><stop offset="100%" stop-color="${fg2}"/></radialGradient>`
          : '';

    const rEye = s.eyeFrameStyle === 'circle' ? 8 : s.eyeFrameStyle === 'rounded' ? 4 : s.eyeFrameStyle === 'leaf' ? 5 : 0;
    const rMod = s.moduleStyle === 'dots' ? 3 : s.moduleStyle === 'rounded' || s.moduleStyle === 'leaf' ? 1.5 : 0;
    const dots = [
      [29, 11], [35, 11], [29, 17], [41, 17], [29, 29], [35, 29], [41, 29],
      [47, 29], [11, 29], [17, 29], [23, 35], [35, 35], [47, 35],
      [29, 41], [41, 41], [47, 47], [35, 47],
    ];
    const dotMarkup = dots
      .map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="5" rx="${rMod}" fill="${fillAttr}"/>`)
      .join('');
    const banner =
      s.frameStyle !== 'none'
        ? `<rect x="8" y="55" width="48" height="8" rx="4" fill="${s.frameColor}"/><text x="32" y="60.5" fill="#fff" font-size="4.6" font-weight="800" font-family="sans-serif" text-anchor="middle">${escapeXml((s.frameText || 'SCAN').slice(0, 10))}</text>`
        : '';

    return `<svg viewBox="0 0 64 66" xmlns="http://www.w3.org/2000/svg"><defs>${gradDef}</defs>
      <rect width="64" height="66" rx="8" fill="${bg}"/>
      <rect x="9" y="9" width="16" height="16" rx="${rEye}" fill="none" stroke="${eye}" stroke-width="2.6"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="${s.eyeDotStyle === 'circle' ? 3.5 : 1}" fill="${eye}"/>
      <rect x="39" y="9" width="16" height="16" rx="${rEye}" fill="none" stroke="${eye}" stroke-width="2.6"/>
      <rect x="43.5" y="13.5" width="7" height="7" rx="${s.eyeDotStyle === 'circle' ? 3.5 : 1}" fill="${eye}"/>
      <rect x="9" y="37" width="16" height="16" rx="${rEye}" fill="none" stroke="${eye}" stroke-width="2.6"/>
      <rect x="13.5" y="41.5" width="7" height="7" rx="${s.eyeDotStyle === 'circle' ? 3.5 : 1}" fill="${eye}"/>
      ${dotMarkup}
      ${banner}
    </svg>`;
  }

  function renderExamplesGrid(filter = 'all') {
    const grid = $('examplesGrid');
    const items = filter === 'all' ? DESIGN_EXAMPLES : DESIGN_EXAMPLES.filter((e) => e.category === filter);
    grid.innerHTML = items
      .map(
        (ex) => `
      <article class="example-item ${state.selectedExampleId === ex.id ? 'is-selected' : ''}" data-ex-id="${ex.id}">
        <div class="example-top">
          <div class="example-thumb">${buildExampleThumbSvg(ex)}</div>
          <div class="example-meta">
            <span class="example-tag">${escapeXml(ex.tag)}</span>
            <h3>${escapeXml(ex.name)}</h3>
          </div>
        </div>
        <p class="example-desc">${escapeXml(ex.desc)}</p>
        <div class="example-actions">
          <button class="btn btn-primary btn-xs apply-style-btn" type="button" data-id="${ex.id}">Apply Style</button>
          <button class="btn btn-secondary btn-xs try-sample-btn" type="button" data-id="${ex.id}">Try Sample</button>
        </div>
      </article>`,
      )
      .join('');
  }

  function syncControlsFromState() {
    $('fillMode').value = state.fillMode;
    $('fgColor1').value = state.fgColor1;
    $('fgColor1Hex').value = state.fgColor1;
    $('fgColor2').value = state.fgColor2;
    $('fgColor2Hex').value = state.fgColor2;
    $('gradientAngle').value = state.gradientAngle;
    $('gradientAngleVal').textContent = state.gradientAngle;
    $('bgColor').value = state.bgColor;
    $('bgColorHex').value = state.bgColor;
    $('transparentBg').checked = state.transparentBg;
    $('customEyeColor').checked = state.customEyeColor;
    $('eyeColor').value = state.eyeColor;
    $('eyeColorHex').value = state.eyeColor;
    $('logoSize').value = state.logoSize;
    $('logoSizeVal').textContent = state.logoSize;
    $('logoCutout').checked = state.logoCutout;
    $('frameText').value = state.frameText;
    $('frameColor').value = state.frameColor;
    $('frameColorHex').value = state.frameColor;
    $('ecLevel').value = state.ecLevel;
    $('exportSize').value = String(state.exportSize);
    $('quietZone').value = state.quietZone;
    $('quietZoneVal').textContent = state.quietZone;

    $('gradientRow').classList.toggle('is-hidden', state.fillMode === 'solid');
    $('gradientAngleWrap').classList.toggle('is-hidden', state.fillMode !== 'linear');
    $('eyeColorWrap').classList.toggle('is-hidden', !state.customEyeColor);

    document.querySelectorAll('.chip-group').forEach((group) => {
      const prop = group.dataset.control;
      group.querySelectorAll('.chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.value === state[prop]);
      });
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.type === state.contentType;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.type-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.panel === state.contentType);
    });
  }

  function applyExample(id, withSample) {
    const ex = DESIGN_EXAMPLES.find((e) => e.id === id);
    if (!ex) return;

    Object.assign(state, {
      ...DEFAULT_STATE,
      contentType: state.contentType,
      exportSize: state.exportSize,
      ...ex.style,
      selectedExampleId: ex.id,
      logoDataUrl: null,
    });
    uploadedLogoImage = null;
    $('logoUpload').value = '';

    if (withSample && ex.sample) {
      state.contentType = ex.sample.contentType;
      if (ex.sample.url) $('inputUrl').value = ex.sample.url;
      if (ex.sample.text) $('inputText').value = ex.sample.text;
      if (ex.sample.wifiSsid) $('wifiSsid').value = ex.sample.wifiSsid;
      if (ex.sample.wifiPassword !== undefined) $('wifiPassword').value = ex.sample.wifiPassword;
      if (ex.sample.wifiEncryption) $('wifiEncryption').value = ex.sample.wifiEncryption;
      if (ex.sample.wifiHidden !== undefined) $('wifiHidden').checked = ex.sample.wifiHidden;
      if (ex.sample.vcardName) $('vcardName').value = ex.sample.vcardName;
      if (ex.sample.vcardOrg) $('vcardOrg').value = ex.sample.vcardOrg;
      if (ex.sample.vcardPhone) $('vcardPhone').value = ex.sample.vcardPhone;
      if (ex.sample.vcardEmail) $('vcardEmail').value = ex.sample.vcardEmail;
      if (ex.sample.vcardUrl) $('vcardUrl').value = ex.sample.vcardUrl;
      if (ex.sample.whatsappPhone) $('whatsappPhone').value = ex.sample.whatsappPhone;
      if (ex.sample.whatsappMessage !== undefined) $('whatsappMessage').value = ex.sample.whatsappMessage;
    }

    syncControlsFromState();
    const activeFilter = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
    renderExamplesGrid(activeFilter);
    render();
    showToast(withSample ? `Applied "${ex.name}" + sample content` : `Applied "${ex.name}" style`);
  }

  function render() {
    const payload = buildPayload();
    $('payloadText').textContent = payload;
    $('charCount').textContent = `${payload.length} chars`;

    try {
      const matrix = generateMatrix(payload, state.ecLevel);
      lastMatrix = matrix;
      $('matrixInfo').textContent = `Version ${matrix.version} (${matrix.size}x${matrix.size})`;
      const badge = $('engineBadge');
      badge.textContent = matrix.engine === 'full' ? 'Full Spec Engine' : 'Offline Fallback Engine';
      renderToCanvas($('qrCanvas'), matrix, 760);
      updateScanHealth();
    } catch (err) {
      $('matrixInfo').textContent = 'Payload too large';
      const el = $('scanHealth');
      el.className = 'scan-health status-bad';
      $('scanHealthText').textContent = err.message;
    }
  }

  // History persistence
  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveHistorySnapshot() {
    const payload = buildPayload();
    const list = loadHistory();
    const entry = {
      id: Date.now(),
      payload,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      style: { ...state, logoDataUrl: null },
    };
    list.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_HISTORY)));
    } catch {
      // Ignore storage quota errors
    }
    renderHistory();
    showToast('Saved snapshot to Recent History');
  }

  function renderHistory() {
    const container = $('historyList');
    const list = loadHistory();
    if (!list.length) {
      container.innerHTML = '<p class="muted small">Save a QR code or export one to keep quick snapshots here.</p>';
      return;
    }
    container.innerHTML = list
      .map(
        (item) => `
      <div class="history-row">
        <div class="history-info">
          <span class="history-swatch" style="background: linear-gradient(135deg, ${escapeXml(item.style.fgColor1)}, ${escapeXml(item.style.fgColor2)})"></span>
          <div class="history-text">
            <div class="history-title">${escapeXml(item.payload)}</div>
            <div class="history-sub">${escapeXml(item.style.moduleStyle)} · EC ${escapeXml(item.style.ecLevel)} · ${escapeXml(item.createdAt)}</div>
          </div>
        </div>
        <button class="btn btn-secondary btn-xs restore-history-btn" type="button" data-hid="${item.id}">Restore</button>
      </div>`,
      )
      .join('');
  }

  function randomizeDesign() {
    const palettes = [
      ['#0f172a', '#3b82f6', '#ffffff'],
      ['#312e81', '#ec4899', '#fdf2f8'],
      ['#064e3b', '#10b981', '#ecfdf5'],
      ['#7c2d12', '#f59e0b', '#fffbeb'],
      ['#581c87', '#06b6d4', '#f8fafc'],
      ['#f43f5e', '#fb923c', '#18181b'],
    ];
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const [fg1, fg2, bg] = pick(palettes);
    Object.assign(state, {
      fillMode: pick(['solid', 'linear', 'radial']),
      fgColor1: fg1,
      fgColor2: fg2,
      bgColor: bg,
      transparentBg: false,
      gradientAngle: pick([30, 45, 90, 135]),
      customEyeColor: Math.random() > 0.4,
      eyeColor: fg1,
      moduleStyle: pick(['square', 'rounded', 'dots', 'leaf', 'bars']),
      eyeFrameStyle: pick(['square', 'rounded', 'circle', 'leaf']),
      eyeDotStyle: pick(['square', 'rounded', 'circle']),
      frameStyle: pick(['none', 'card', 'pill', 'banner']),
      frameColor: fg1,
      selectedExampleId: null,
    });
    syncControlsFromState();
    render();
    showToast('Generated a fresh design combination');
  }

  function bindColorPair(pickerId, hexId, stateKey) {
    $(pickerId).addEventListener('input', (e) => {
      state[stateKey] = e.target.value;
      $(hexId).value = e.target.value;
      state.selectedExampleId = null;
      render();
    });
    $(hexId).addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state[stateKey] = val;
        $(pickerId).value = val;
        state.selectedExampleId = null;
        render();
      }
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function initEvents() {
    // Content type tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.contentType = btn.dataset.type;
        syncControlsFromState();
        render();
      });
    });

    // Style subtabs
    document.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.subtab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.style-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.querySelector(`[data-stylepanel="${btn.dataset.styletab}"]`).classList.add('active');
      });
    });

    // Content inputs
    const contentInputs = [
      'inputUrl', 'inputText', 'wifiSsid', 'wifiEncryption', 'wifiPassword', 'wifiHidden',
      'vcardName', 'vcardOrg', 'vcardPhone', 'vcardEmail', 'vcardUrl',
      'emailTo', 'emailSubject', 'emailBody', 'smsMode', 'smsPhone', 'smsMessage',
      'whatsappPhone', 'whatsappMessage',
    ];
    contentInputs.forEach((id) => {
      const el = $(id);
      el.addEventListener('input', () => {
        if (id === 'smsMode') {
          $('smsMessageWrap').classList.toggle('is-hidden', el.value === 'tel');
        }
        render();
      });
      el.addEventListener('change', render);
    });

    // Color controls
    bindColorPair('fgColor1', 'fgColor1Hex', 'fgColor1');
    bindColorPair('fgColor2', 'fgColor2Hex', 'fgColor2');
    bindColorPair('bgColor', 'bgColorHex', 'bgColor');
    bindColorPair('eyeColor', 'eyeColorHex', 'eyeColor');
    bindColorPair('frameColor', 'frameColorHex', 'frameColor');

    $('fillMode').addEventListener('change', (e) => {
      state.fillMode = e.target.value;
      syncControlsFromState();
      render();
    });
    $('gradientAngle').addEventListener('input', (e) => {
      state.gradientAngle = Number(e.target.value);
      $('gradientAngleVal').textContent = state.gradientAngle;
      render();
    });
    $('transparentBg').addEventListener('change', (e) => {
      state.transparentBg = e.target.checked;
      render();
    });
    $('customEyeColor').addEventListener('change', (e) => {
      state.customEyeColor = e.target.checked;
      syncControlsFromState();
      render();
    });

    // Chip groups (shapes, logo presets, frame style)
    document.querySelectorAll('.chip-group').forEach((group) => {
      const prop = group.dataset.control;
      group.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        state[prop] = chip.dataset.value;
        if (prop === 'logoPreset' && chip.dataset.value !== 'none') {
          state.logoDataUrl = null;
          uploadedLogoImage = null;
          $('logoUpload').value = '';
          if (state.ecLevel === 'L') state.ecLevel = 'Q';
        }
        state.selectedExampleId = null;
        syncControlsFromState();
        render();
      });
    });

    // Logo upload & sliders
    $('logoUpload').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          uploadedLogoImage = img;
          state.logoDataUrl = reader.result;
          state.logoPreset = 'none';
          if (state.ecLevel === 'L') state.ecLevel = 'Q';
          syncControlsFromState();
          render();
          showToast('Logo uploaded');
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    $('clearLogoBtn').addEventListener('click', () => {
      uploadedLogoImage = null;
      state.logoDataUrl = null;
      state.logoPreset = 'none';
      $('logoUpload').value = '';
      syncControlsFromState();
      render();
    });

    $('logoSize').addEventListener('input', (e) => {
      state.logoSize = Number(e.target.value);
      $('logoSizeVal').textContent = state.logoSize;
      render();
    });
    $('logoCutout').addEventListener('change', (e) => {
      state.logoCutout = e.target.checked;
      render();
    });

    // Frame & Advanced
    $('frameText').addEventListener('input', (e) => {
      state.frameText = e.target.value;
      render();
    });
    $('ecLevel').addEventListener('change', (e) => {
      state.ecLevel = e.target.value;
      render();
    });
    $('exportSize').addEventListener('change', (e) => {
      state.exportSize = Number(e.target.value);
    });
    $('quietZone').addEventListener('input', (e) => {
      state.quietZone = Number(e.target.value);
      $('quietZoneVal').textContent = state.quietZone;
      render();
    });

    // Reset & Randomize & Theme
    $('resetDesignBtn').addEventListener('click', () => {
      const currentType = state.contentType;
      Object.assign(state, DEFAULT_STATE, { contentType: currentType });
      uploadedLogoImage = null;
      $('logoUpload').value = '';
      syncControlsFromState();
      renderExamplesGrid(document.querySelector('.filter-pill.active')?.dataset.filter || 'all');
      render();
      showToast('Reset design to classic default');
    });

    $('inspireBtn').addEventListener('click', randomizeDesign);

    $('themeToggle').addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.getAttribute('data-theme') === 'dark';
      root.setAttribute('data-theme', isDark ? 'light' : 'dark');
      $('themeToggle').textContent = isDark ? 'Dark Mode' : 'Light Mode';
    });

    // Examples grid interactions
    $('examplesGrid').addEventListener('click', (e) => {
      const applyBtn = e.target.closest('.apply-style-btn');
      if (applyBtn) {
        applyExample(applyBtn.dataset.id, false);
        return;
      }
      const sampleBtn = e.target.closest('.try-sample-btn');
      if (sampleBtn) {
        applyExample(sampleBtn.dataset.id, true);
      }
    });

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        renderExamplesGrid(pill.dataset.filter);
      });
    });

    // Export actions
    $('downloadPngBtn').addEventListener('click', () => {
      if (!lastMatrix) return;
      const offscreen = document.createElement('canvas');
      renderToCanvas(offscreen, lastMatrix, state.exportSize);
      offscreen.toBlob((blob) => {
        if (blob) {
          downloadBlob(blob, `qrcraft-${state.exportSize}px.png`);
          showToast(`Downloaded ${state.exportSize}px PNG`);
        }
      }, 'image/png');
    });

    $('downloadSvgBtn').addEventListener('click', () => {
      if (!lastMatrix) return;
      const svg = buildSvgString(lastMatrix, state.exportSize);
      downloadBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'qrcraft.svg');
      showToast('Downloaded vector SVG');
    });

    $('copyPngBtn').addEventListener('click', async () => {
      if (!lastMatrix) return;
      try {
        const offscreen = document.createElement('canvas');
        renderToCanvas(offscreen, lastMatrix, 1024);
        const blob = await new Promise((res) => offscreen.toBlob(res, 'image/png'));
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('Copied QR image to clipboard');
      } catch {
        showToast('Clipboard image copy not supported in this browser — use Download PNG.');
      }
    });

    $('saveHistoryBtn').addEventListener('click', saveHistorySnapshot);

    $('clearHistoryBtn').addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      renderHistory();
      showToast('History cleared');
    });

    $('historyList').addEventListener('click', (e) => {
      const btn = e.target.closest('.restore-history-btn');
      if (!btn) return;
      const item = loadHistory().find((h) => String(h.id) === btn.dataset.hid);
      if (!item) return;
      Object.assign(state, DEFAULT_STATE, item.style);
      state.contentType = 'text';
      $('inputText').value = item.payload;
      syncControlsFromState();
      render();
      showToast('Restored saved QR snapshot');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderExamplesGrid('all');
    renderHistory();
    syncControlsFromState();
    initEvents();
    render();
  });
})(window);
