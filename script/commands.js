import { state } from './state.js';
import { actionFeedback } from './dom.js';

function formatWhatsAppPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

function showFeedback(message) {
  if (!actionFeedback) return;
  actionFeedback.textContent = message;
  clearTimeout(showFeedback._timer);
  showFeedback._timer = setTimeout(() => {
    actionFeedback.textContent = '';
  }, 4500);
}

export function openMapsLink() {
  const url = state.config.ADDRESS_MAPS;
  if (!url) return;
  showFeedback('Membuka petunjuk arah di Google Maps...');
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openRsvpLink() {
  const guestLabel = state.guestInfo?.position || state.guestName || 'Tamu Undangan';
  const phone = formatWhatsAppPhone(state.config.PHONE);
  const message = encodeURIComponent(
    `Assalamu'alaikum / Halo ${state.config.SHORT_NAME || state.config.NAME},\n\n` +
      `Selamat atas kelulusannya sebagai ${state.config.DEGREE} (${state.config.TITLE_SUFFIX || 'A.Md.Gz'}) dengan predikat ${state.config.PREDICATE || 'Cumlaude'} di ${state.config.UNIVERSITY}!\n\n` +
      `Saya ${guestLabel} insyaAllah berkenan hadir pada acara syukuran wisuda.`
  );
  showFeedback('Membuka WhatsApp untuk konfirmasi kehadiran...');
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
}

export function openHelpLink() {
  const guestLabel = state.guestInfo?.position || state.guestName || 'Tamu Undangan';
  const phone = formatWhatsAppPhone(state.config.PHONE);
  const message = encodeURIComponent(
    `Halo ${state.config.SHORT_NAME || state.config.NAME},\n\n` +
      `Saya ${guestLabel}. Selamat wisuda dan sukses selalu untuk gelar ${state.config.TITLE_SUFFIX || 'A.Md.Gz'}!`
  );
  showFeedback('Membuka WhatsApp untuk mengirim ucapan...');
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
}

export function triggerConfetti(count = 55) {
  const palette = ['#0E6B5E', '#189AB4', '#7AB800', '#C59E52', '#EAD7AA', '#10243C'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const size = 7 + Math.random() * 7;
    const isPetal = Math.random() > 0.55;
    piece.style.width = `${size}px`;
    piece.style.height = `${isPetal ? size * 1.45 : size * 0.75}px`;
    if (isPetal) {
      piece.style.borderRadius = '60% 0 60% 0';
    }
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = palette[i % palette.length];
    piece.style.setProperty('--fall-duration', `${2.2 + Math.random() * 1.8}s`);
    piece.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 160}px`);
    piece.style.setProperty('--spin', `${360 + Math.random() * 540}deg`);
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
  showFeedback('Selamat & Sukses, Najillah Eka Putri, A.Md.Gz — Cumlaude 2026!');
}
