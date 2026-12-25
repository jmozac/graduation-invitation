import {
  loadAppConfig,
  loadGuestList,
  loadCommandResponses,
  loadBootLinesConfig
} from './loaders.js';
import {
  setupGuest,
  updateInvitationDetails,
  renderPillars,
  renderJourney,
  renderGallery,
  initLightbox,
  initCountdown,
  initMusicController,
  startBackgroundMusic,
  initScrollReveal
} from './ui.js';
import {
  openMapsLink,
  openRsvpLink,
  openHelpLink,
  triggerConfetti
} from './commands.js';
import {
  coverGate,
  openInvitationBtn,
  heroRsvpBtn,
  mapsBtn,
  rsvpBtn,
  helpBtn,
  celebrateBtn
} from './dom.js';
import { state } from './state.js';

function bindEvents() {
  openInvitationBtn?.addEventListener('click', async () => {
    if (state.isOpened) return;
    state.isOpened = true;
    coverGate?.classList.add('is-opened');
    document.body.classList.remove('is-locked');
    window.scrollTo({ top: 0, behavior: 'instant' });
    await startBackgroundMusic();
    triggerConfetti(36);
  });

  heroRsvpBtn?.addEventListener('click', openRsvpLink);
  mapsBtn?.addEventListener('click', openMapsLink);
  rsvpBtn?.addEventListener('click', openRsvpLink);
  helpBtn?.addEventListener('click', openHelpLink);
  celebrateBtn?.addEventListener('click', () => triggerConfetti(64));
}

export async function init() {
  await Promise.all([
    loadAppConfig(),
    loadGuestList(),
    loadCommandResponses(),
    loadBootLinesConfig()
  ]);

  setupGuest();
  updateInvitationDetails();
  renderPillars();
  renderJourney();
  renderGallery();
  initLightbox();
  initCountdown();
  initMusicController();
  initScrollReveal();
  bindEvents();
}
