import { state } from './state.js';
import { loadJsonFile } from './utils.js';

export async function loadAppConfig() {
  const appConfig = await loadJsonFile('./config/config.json', 'App config');
  if (appConfig && typeof appConfig === 'object') {
    Object.assign(state.config, appConfig);
  }
}

export async function loadGuestList() {
  const guestList = await loadJsonFile('./config/guests.json', 'Guest list');
  if (Array.isArray(guestList)) {
    state.guests = guestList;
  }
}

export async function loadCommandResponses() {
  const responses = await loadJsonFile('./config/commandResponses.json', 'Invitation content');
  if (responses && typeof responses === 'object') {
    state.commandResponses = {
      ...state.commandResponses,
      ...responses
    };
  }
}

export async function loadBootLinesConfig() {
  const journey = await loadJsonFile('./config/bootlines.json', 'Journey milestones');
  if (Array.isArray(journey) && journey.length > 0) {
    state.bootLinesConfig = journey;
  }
}
