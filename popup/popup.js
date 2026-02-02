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

async function blockPopups() {
  try {
    await chrome.contentSettings.popups.set({
      primaryPattern: '<all_urls>',
      setting: 'block'
    });
  } catch (error) {
    console.error('Error blocking popups:', error);
  }
}

async function allowPopups() {
  try {
    await chrome.contentSettings.popups.clear({
      scope: 'regular'
    });
  } catch (error) {
    console.error('Error allowing popups:', error);
  }
}

function updateButtonStyle(state) {
  const button = document.getElementById('toggleButton');
  if (state === 'blocked') {
    button.classList.add('blocked');
  } else {
    button.classList.remove('blocked');
  }
}

async function handleButtonClick() {
  const currentState = await getPopupState();
  const newState = currentState === 'blocked' ? 'enabled' : 'blocked';
  
  if (newState === 'blocked') {
    await blockPopups();
  } else {
    await allowPopups();
  }
  
  await setPopupState(newState);
  updateButtonStyle(newState);
  showNotification(newState);
}

function showNotification(state) {
  const message = state === 'blocked' ? 'Popups blocked' : 'Popups enabled';
  chrome.action.setBadgeText({ text: state === 'blocked' ? 'OFF' : 'ON' });
  chrome.action.setBadgeBackgroundColor({ color: state === 'blocked' ? '#dc3545' : '#28a745' });
  chrome.action.setBadgeTextColor({ color: '#FFFFFF' });
  setTimeout(() => {
    chrome.action.setBadgeText({ text: '' });
  }, 2000);
}

document.addEventListener('DOMContentLoaded', async () => {
  const button = document.getElementById('toggleButton');
  const currentState = await getPopupState();
  updateButtonStyle(currentState);
  button.addEventListener('click', handleButtonClick);
});
