const POPUP_STATE_KEY = 'popupState';
const DEFAULT_STATE = 'blocked';

async function getPopupState() {
  try {
    const result = await chrome.storage.local.get(POPUP_STATE_KEY);
    return result[POPUP_STATE_KEY] || DEFAULT_STATE;
  } catch (error) {
    console.error('Error getting popup state:', error);
    return DEFAULT_STATE;
  }
}

async function setPopupState(state) {
  try {
    await chrome.storage.local.set({ [POPUP_STATE_KEY]: state });
  } catch (error) {
    console.error('Error setting popup state:', error);
  }
}
