import { state, queryParams } from './state.js';
import {
  coverInstitution,
  coverPredicate,
  coverGuestName,
  coverGuestRole,
  navName,
  graduationTitle,
  heroPredicate,
  heroInstitutionFull,
  graduateShortName,
  graduateSuffix,
  degreeValue,
  guestNameElement,
  guestRoleElement,
  heroQuote,
  pillarsGrid,
  journeyTimeline,
  countdownBar,
  cdDays,
  cdHours,
  cdMinutes,
  cdSeconds,
  dateValue,
  timeValue,
  venueValue,
  universityValue,
  galleryGrid,
  closingSignature,
  footerAddress,
  musicToggleBtn,
  musicLabel,
  lightbox,
  lightboxImg,
  lightboxTitle,
  lightboxSubtitle,
  lightboxCounter,
  lightboxClose,
  lightboxPrev,
  lightboxNext
} from './dom.js';

const PILLAR_ICONS = [
  // Zat Tenaga — Sprout / Grain vitality
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 22V8"/>
    <path d="M12 8C12 4.5 15 2 19 2C19 6 16.5 8 12 8Z"/>
    <path d="M12 12C12 8.5 9 6 5 6C5 10 7.5 12 12 12Z"/>
    <path d="M12 16C12 13 14.5 11 18 11C18 14 15.8 16 12 16Z"/>
  </svg>`,
  // Zat Pembangun — Heart / Care & Health
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 21s-7-4.5-9.2-9C1.1 8.5 3.4 4.5 7.4 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 4 0 6.3 4 4.6 7.5C19 16.5 12 21 12 21z"/>
    <path d="M12 9v5M9.5 11.5h5"/>
  </svg>`,
  // Zat Pengatur — Balance / Harmony sun-leaf
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>
  </svg>`
];

export function setupGuest() {
  const raw = queryParams.get('to') || '';
  const decoded = raw ? decodeURIComponent(raw.replace(/\+/g, ' ')).trim() : '';
  const normalized = decoded.toLowerCase();

  state.guestInfo = normalized
    ? state.guests.find(g => String(g.slug || '').toLowerCase() === normalized) || null
    : null;

  const displayName = state.guestInfo?.position || decoded || 'Bapak / Ibu / Saudara / i';
  const displayRole = state.guestInfo?.category || (decoded ? 'Tamu Undangan' : '');

  state.guestName = displayName;

  if (coverGuestName) coverGuestName.textContent = displayName;
  if (coverGuestRole) coverGuestRole.textContent = displayRole;
  if (guestNameElement) guestNameElement.textContent = displayName;
  if (guestRoleElement) guestRoleElement.textContent = displayRole;
}

export function updateInvitationDetails() {
  const c = state.config;

  if (coverInstitution) {
    coverInstitution.textContent = `${c.UNIVERSITY} • ${c.DEPARTMENT}`.toUpperCase();
  }
  if (coverPredicate) {
    coverPredicate.textContent = `${c.PREDICATE} • CLASS OF ${c.CLASS_OF}`.toUpperCase();
  }
  if (navName) navName.textContent = c.SHORT_NAME || c.NAME;
  if (graduationTitle) graduationTitle.textContent = c.GRADUATION_TITLE;
  if (heroPredicate) heroPredicate.textContent = `✦ ${c.PREDICATE} ${c.CLASS_OF}`;
  if (heroInstitutionFull) {
    heroInstitutionFull.textContent = `${c.UNIVERSITY_FULL} • ${c.DEPARTMENT}`;
  }
  if (graduateShortName) graduateShortName.textContent = c.SHORT_NAME || c.NAME;
  if (graduateSuffix) graduateSuffix.textContent = c.TITLE_SUFFIX || 'A.Md.Gz';
  if (degreeValue) {
    degreeValue.textContent = `${c.DEGREE} — ${c.DEGREE_EN}`;
  }
  if (heroQuote && c.QUOTE) {
    heroQuote.textContent = `“${c.QUOTE}”`;
  }
  if (dateValue) dateValue.textContent = c.DATE;
  if (timeValue) timeValue.textContent = c.TIME;
  if (venueValue) venueValue.textContent = c.ADDRESS;
  if (universityValue) {
    universityValue.textContent = `${c.UNIVERSITY} — ${c.DEGREE}`;
  }
  if (closingSignature) closingSignature.textContent = c.NAME;
  if (footerAddress) {
    footerAddress.textContent = `${c.UNIVERSITY} • ${c.DEGREE} • Predikat ${c.PREDICATE} • Class of ${c.CLASS_OF}`;
  }
}

export function renderPillars() {
  if (!pillarsGrid) return;
  const pillars = state.commandResponses?.pillars || [];
  pillarsGrid.innerHTML = '';

  pillars.forEach((pillar, index) => {
    const card = document.createElement('article');
    card.className = 'pillar-card reveal';
    card.innerHTML = `
      <div class="pillar-top">
        <span class="pillar-icon" aria-hidden="true">${PILLAR_ICONS[index % PILLAR_ICONS.length]}</span>
        <span class="pillar-code">${pillar.code || `0${index + 1}`}</span>
      </div>
      <span class="pillar-group"></span>
      <h3 class="pillar-title"></h3>
      <p class="pillar-meaning"></p>
    `;
    card.querySelector('.pillar-group').textContent = pillar.group;
    card.querySelector('.pillar-title').textContent = pillar.title;
    card.querySelector('.pillar-meaning').textContent = pillar.meaning;
    pillarsGrid.appendChild(card);
  });
}

export function renderJourney() {
  if (!journeyTimeline) return;
  const items = state.bootLinesConfig || [];
  journeyTimeline.innerHTML = '';

  items.forEach(item => {
    const row = document.createElement('article');
    row.className = 'timeline-item reveal';

    const dot = document.createElement('span');
    dot.className = 'timeline-dot';
    dot.setAttribute('aria-hidden', 'true');

    const card = document.createElement('div');
    card.className = 'timeline-card';

    const meta = document.createElement('div');
    meta.className = 'timeline-meta';

    const phase = document.createElement('span');
    phase.className = 'timeline-phase';
    phase.textContent = item.phase || '';

    const subtitle = document.createElement('span');
    subtitle.className = 'timeline-subtitle';
    subtitle.textContent = item.subtitle || '';

    meta.append(phase, subtitle);

    const title = document.createElement('h3');
    title.className = 'timeline-title';
    title.textContent = item.title || '';

    const desc = document.createElement('p');
    desc.className = 'timeline-desc';
    desc.textContent = item.description || '';

    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'timeline-tags';
    (item.tags || []).forEach(tagText => {
      const tag = document.createElement('span');
      tag.className = 'timeline-tag';
      tag.textContent = tagText;
      tagsWrap.appendChild(tag);
    });

    card.append(meta, title, desc, tagsWrap);
    row.append(dot, card);
    journeyTimeline.appendChild(row);
  });
}

export function renderGallery() {
  if (!galleryGrid) return;
  const photos = state.commandResponses?.gallery || [];
  galleryGrid.innerHTML = '';

  photos.forEach((photo, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-card reveal';
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `Lihat foto: ${photo.caption}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt || photo.caption;
    img.loading = 'lazy';
    if (photo.position) {
      img.style.objectPosition = photo.position;
    }

    const overlay = document.createElement('figcaption');
    overlay.className = 'gallery-overlay';

    const title = document.createElement('strong');
    title.textContent = photo.caption;

    const sub = document.createElement('span');
    sub.textContent = photo.subcaption;

    overlay.append(title, sub);
    figure.append(img, overlay);

    const open = () => openLightbox(index);
    figure.addEventListener('click', open);
    figure.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    galleryGrid.appendChild(figure);
  });
}

function updateLightboxView() {
  const photos = state.commandResponses?.gallery || [];
  if (!photos.length) return;
  const idx = ((state.lightboxIndex % photos.length) + photos.length) % photos.length;
  state.lightboxIndex = idx;
  const item = photos[idx];

  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt || item.caption;
  lightboxTitle.textContent = item.caption || '';
  lightboxSubtitle.textContent = item.subcaption || '';
  lightboxCounter.textContent = `${idx + 1} / ${photos.length}`;
}

export function openLightbox(index) {
  state.lightboxIndex = index;
  updateLightboxView();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

export function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}

export function initLightbox() {
  if (!lightbox) return;

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => {
    state.lightboxIndex -= 1;
    updateLightboxView();
  });
  lightboxNext?.addEventListener('click', () => {
    state.lightboxIndex += 1;
    updateLightboxView();
  });

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') {
      state.lightboxIndex -= 1;
      updateLightboxView();
    }
    if (event.key === 'ArrowRight') {
      state.lightboxIndex += 1;
      updateLightboxView();
    }
  });
}

export function initCountdown() {
  if (!countdownBar) return;
  const targetMs = Date.parse(state.config.EVENT_ISO_DATE || '');
  if (Number.isNaN(targetMs)) return;

  const pad = n => String(n).padStart(2, '0');

  const tick = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      countdownBar.innerHTML = `<div class="countdown-celebration">✦ Alhamdulillah • Selamat Wisuda Class of ${state.config.CLASS_OF || '2026'} ✦</div>`;
      return false;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
    return true;
  };

  if (tick()) {
    const interval = setInterval(() => {
      if (!tick()) clearInterval(interval);
    }, 1000);
  }
}

export function initMusicController() {
  const audio = new Audio('./assets/musik.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.65;
  state.backgroundAudio = audio;

  const syncButton = () => {
    const playing = !audio.paused;
    state.isMusicPlaying = playing;
    musicToggleBtn?.classList.toggle('is-playing', playing);
    if (musicLabel) {
      musicLabel.textContent = playing ? 'Jeda Musik' : 'Putar Musik';
    }
  };

  audio.addEventListener('play', syncButton);
  audio.addEventListener('pause', syncButton);
  syncButton();

  musicToggleBtn?.addEventListener('click', async () => {
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (err) {
      console.warn('Music toggle failed:', err);
    }
  });
}

export async function startBackgroundMusic() {
  const audio = state.backgroundAudio;
  if (!audio) return;
  try {
    await audio.play();
  } catch (err) {
    console.warn('Audio autoplay prevented:', err);
  }
}

export function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach(el => observer.observe(el));
}
