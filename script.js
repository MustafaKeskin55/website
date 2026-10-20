/**
 * MÜMİN PUSULASI - ULTRA-PREMIUM INTERACTIVE SCRIPT (v1.3.3)
 * Modern, Lightweight, Mobile-Optimized
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initHeroScreenSwitcher();
  initHeroPrayerTimer();
  initWidgetSimulator();
  initGeoHub();
  initScreenshotsCarousel();
  initFaqAccordion();
  initModals();
});

/* ==========================================================================
   1. MOBILE FULL-SCREEN DRAWER NAVIGATION CONTROLLER
   ========================================================================== */
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close-btn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (!drawer) return;

  function openDrawer() {
    drawer.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    if (drawer.classList.contains('active')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   2. HERO PHONE SCREEN SWITCHER (INTERACTIVE PREVIEW CONTROLLER)
   ========================================================================== */
function initHeroScreenSwitcher() {
  const switchBtns = document.querySelectorAll('.dock-pill, .screen-switch-btn');
  const heroScreenImg = document.getElementById('hero-screen-img');

  if (!heroScreenImg || switchBtns.length === 0) return;

  switchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const newSrc = btn.dataset.src;
      if (newSrc && heroScreenImg.getAttribute('src') !== newSrc) {
        heroScreenImg.style.opacity = '0';
        heroScreenImg.style.transform = 'scale(0.97)';

        setTimeout(() => {
          heroScreenImg.setAttribute('src', newSrc);
          heroScreenImg.style.opacity = '1';
          heroScreenImg.style.transform = 'scale(1)';
        }, 160);
      }
    });
  });
}

/* ==========================================================================
   3. HERO FLOATING PRAYER CHIP LIVE COUNTDOWN
   ========================================================================== */
function initHeroPrayerTimer() {
  const heroChipTime = document.getElementById('hero-chip-time');
  const heroChipPrayerName = document.getElementById('hero-chip-prayer-name');
  if (!heroChipTime) return;

  // Standart Diyanet günlük vakit akışı simülasyonu
  const prayerSchedule = [
    { name: 'İmsak', time: '05:32' },
    { name: 'Güneş', time: '07:01' },
    { name: 'Öğle', time: '13:08' },
    { name: 'İkindi', time: '16:15' },
    { name: 'Akşam', time: '19:02' },
    { name: 'Yatsı', time: '20:25' }
  ];

  function updateTimer() {
    const now = new Date();
    const curMinutes = now.getHours() * 60 + now.getMinutes();
    const curSec = now.getSeconds();

    let nextPrayer = prayerSchedule[0];
    let diffMinutes = 0;

    for (const p of prayerSchedule) {
      const [h, m] = p.time.split(':').map(Number);
      const pMinutes = h * 60 + m;
      if (pMinutes > curMinutes) {
        nextPrayer = p;
        diffMinutes = pMinutes - curMinutes;
        break;
      }
    }

    if (diffMinutes === 0) {
      // Gece yatsıdan sonra: sıradaki günün imsakı
      const [h, m] = prayerSchedule[0].time.split(':').map(Number);
      diffMinutes = (24 * 60 - curMinutes) + (h * 60 + m);
      nextPrayer = prayerSchedule[0];
    }

    const remainHours = Math.floor((diffMinutes * 60 - curSec) / 3600);
    const remainMins = Math.floor(((diffMinutes * 60 - curSec) % 3600) / 60);
    const remainSecs = 59 - curSec;

    const formatted = `${String(Math.max(0, remainHours)).padStart(2, '0')}:${String(Math.max(0, remainMins)).padStart(2, '0')}:${String(Math.max(0, remainSecs)).padStart(2, '0')}`;

    if (heroChipTime) heroChipTime.textContent = `${formatted} Kaldı`;
    if (heroChipPrayerName) heroChipPrayerName.textContent = nextPrayer.name;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   4. ANDROID HOME SCREEN WIDGET SIMULATOR (AUTHENTIC REAL ASSETS)
   ========================================================================== */
function initWidgetSimulator() {
  const widgetBtns = document.querySelectorAll('.widget-choice-btn');
  const widgetImg = document.getElementById('launcher-active-widget-img');
  const widgetBadge = document.getElementById('widget-type-badge');
  const widgetStage = document.getElementById('launcher-widget-stage');
  const summaryTitle = document.getElementById('widget-summary-title');
  const summaryDesc = document.getElementById('widget-detail-summary');

  if (!widgetStage || widgetBtns.length === 0) return;

  const widgetData = {
    table: {
      src: 'images/widget_real_01_tablo.png',
      badge: '4×2 Android Sistem Widget\'ı',
      title: '🕌 Namaz Vakitleri Tablosu Widget\'ı (Geniş 4x2)',
      desc: 'Günün 6 vaktini, bulunulan şehri (Ankara/81 İl) ve sıradaki namaza kalan canlı süreyi ana ekranınızda altın vurguyla gösterir. Arka planda pil tüketmeden dakika dakika senkronize çalışır.'
    },
    next: {
      src: 'images/widget_real_02_minimal.png',
      badge: '3×1 Kompakt Sistem Kartı',
      title: '⏱️ Geri Sayım - Sıradaki Vakit (3x1)',
      desc: 'Masaüstünüzde kompakt alan kaplayan, bir sonraki ezan vaktini, vaktin saatini ve saniyesi saniyesine kalan süreyi zümrüt hilal ikonuyla sunar.'
    },
    ayah: {
      src: 'images/widget_real_03_ayet.png',
      badge: '3×1 İlahi Kelam Kartı',
      title: '📖 Günün Âyet-i Kerîmesi (3x1)',
      desc: 'Her gün yenilenen ilahi rehberlik. Mushaf hattıyla orijinal Arapça metin, Türkçe meal ve sûre referansı ile ana ekranınızda manevi derinlik sağlar.'
    },
    tasbeeh: {
      src: 'images/widget_real_04_zikir.png',
      badge: '2×2 Canlı Zikirmatik & Buton',
      title: '📿 Canlı Zikirmatik & Tesbih (2x2)',
      desc: 'Uygulamayı açmaya gerek kalmadan doğrudan masaüstündeki sarı "+1 ZİKİR ÇEK" butonuna basarak zikir çekebilir, sıfırlayabilir ve toplam sayınızı görebilirsiniz.'
    },
    kaza: {
      src: 'images/widget_real_05_kaza.png',
      badge: '3×1 İbadet Çetelesi & Zincir',
      title: '📊 Kaza Namazı Takibi & 7 Gün Zincir (3x1)',
      desc: 'Sabah, Öğle, İkindi, Akşam ve Yatsı kaza borçlarınızın anlık durumunu ve 7 Günlük İbadet Zincirinizi ana ekrandan takip edin.'
    },
    ramadan: {
      src: 'images/widget_real_06_ramazan.png',
      badge: '3×1 Ramazan & Bereket Sayacı',
      title: '🌙 Ramazan İmsakiyesi & İftar Sayacı (3x1)',
      desc: 'İftara ve sahura kalan canlı geri sayım, ezan saatleri ve iftar duası ile Ramazan ayı ve nafile oruç günlerinizde her an yanınızda.'
    },
    dua: {
      src: 'images/widget_real_07_dua.png',
      badge: '3×1 Me\'sur Dua Kartı',
      title: '🤲 Günün Duası (3x1)',
      desc: 'Peygamber Efendimiz\'in (s.a.v.) ve sahih hadis kaynaklarının (Ebû Dâvûd, Buhârî) en faziletli me\'sur dualarını her gün masaüstünüze taşır.'
    },
    player: {
      src: 'images/widget_real_08_peygamber.png',
      badge: '3×1 Sesli Kıssa & Çalar',
      title: '🎧 Sesli Peygamberler Tarihi (3x1)',
      desc: 'Hz. Âdem\'den Hz. Muhammed\'e (s.a.v.) ibret ve hikmet dolu peygamber kıssalarını masaüstündeki sarı play butonuna basarak tek dokunuşla dinleyin.'
    }
  };

  widgetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      widgetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const wKey = btn.dataset.widget;
      const data = widgetData[wKey];
      if (!data) return;

      widgetStage.style.opacity = '0';
      widgetStage.style.transform = 'scale(0.96)';

      setTimeout(() => {
        if (widgetImg) {
          widgetImg.setAttribute('src', data.src);
          widgetImg.setAttribute('alt', data.title);
        }
        if (widgetBadge) widgetBadge.textContent = data.badge;
        if (summaryTitle) summaryTitle.textContent = data.title;
        const summaryDescP = summaryDesc?.querySelector('p');
        if (summaryDescP) summaryDescP.textContent = data.desc;

        widgetStage.style.opacity = '1';
        widgetStage.style.transform = 'scale(1)';
      }, 150);
    });
  });
}

/* ==========================================================================
   5. 81 İL VAKİT & KIBLE REHBERİ (SEO & GEO INTERACTIVE HUB)
   ========================================================================== */
function initGeoHub() {
  const chips = document.querySelectorAll('.geo-chip');
  const plateEl = document.getElementById('geo-plate');
  const nameEl = document.getElementById('geo-city-name');
  const statusEl = document.getElementById('geo-city-status');
  const qiblaEl = document.getElementById('geo-qibla-angle');

  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const cityName = chip.textContent.trim();
      const plate = chip.dataset.plate || '34';
      const qibla = chip.dataset.qibla || '151°';
      const desc = chip.dataset.desc || '';

      if (plateEl) plateEl.textContent = plate;
      if (nameEl) nameEl.textContent = `${cityName} Ezan Vakitleri & Kıble İstikameti`;
      if (statusEl) statusEl.textContent = desc;
      if (qiblaEl) qiblaEl.textContent = `${qibla} Kıble Açısı`;
    });
  });
}

/* ==========================================================================
   6. SCREENSHOTS CAROUSEL (TOUCH SWIPE + AUTO SLIDE + SMOOTH TABS)
   ========================================================================== */
function initScreenshotsCarousel() {
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const tabs = document.querySelectorAll('.screen-tab');
  const dots = document.querySelectorAll('#carousel-dots .dot');
  const viewport = document.querySelector('.carousel-viewport');

  if (!track || slides.length === 0) return;

  let current = 0;
  const max = slides.length - 1;
  let autoplayTimer = null;

  function go(idx) {
    if (idx < 0) idx = max;
    if (idx > max) idx = 0;
    current = idx;
    track.style.transform = `translateX(-${current * 100}%)`;

    tabs.forEach((t, i) => {
      const isActive = i === current;
      t.classList.toggle('active', isActive);
      if (isActive) {
        // Smooth scroll tab into view if needed
        t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => go(current + 1), 5000);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  prevBtn?.addEventListener('click', () => {
    go(current - 1);
    startAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    go(current + 1);
    startAutoplay();
  });

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      go(i);
      startAutoplay();
    });
  });

  dots.forEach((d, i) => {
    d.addEventListener('click', () => {
      go(i);
      startAutoplay();
    });
  });

  // Touch Swipe for Mobile
  if (viewport) {
    let startX = 0;
    let endX = 0;

    viewport.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].clientX;
      stopAutoplay();
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          go(current + 1); // Swipe left -> next
        } else {
          go(current - 1); // Swipe right -> prev
        }
      }
      startAutoplay();
    }, { passive: true });
  }

  startAutoplay();
}

/* ==========================================================================
   6. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question')?.addEventListener('click', () => {
      const active = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(o => o.classList.remove('active'));
      if (!active) item.classList.add('active');
    });
  });
}

/* ==========================================================================
   7. QR MODAL
   ========================================================================== */
function initModals() {
  const modal = document.getElementById('qr-modal');
  const openBtn = document.getElementById('qr-modal-open-btn');
  const closeBtn = document.getElementById('close-qr-btn');

  openBtn?.addEventListener('click', () => modal?.classList.add('active'));
  closeBtn?.addEventListener('click', () => modal?.classList.remove('active'));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal?.classList.remove('active');
  });
}
