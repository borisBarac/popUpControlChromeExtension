importScripts('service-worker-utils.js')

async function blockPopups() {
  try {
    await chrome.contentSettings.popups.set({
      primaryPattern: '<all_urls>',
      setting: 'block'
    });
    console.log('Popups blocked');
  } catch (error) {
    console.error('Error blocking popups:', error);
  }
}

async function allowPopups() {
  try {
    await chrome.contentSettings.popups.clear({
      scope: 'regular'
    });
    console.log('Popups allowed');
  } catch (error) {
    console.error('Error allowing popups:', error);
  }
}

async function updatePopupState() {
  const currentState = await getPopupState();
  if (currentState === 'blocked') {
    await blockPopups();
  } else {
    await allowPopups();
  }
}

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    await setPopupState('blocked');
    console.log('Extension installed, initial state set to blocked');
  } else if (details.reason === 'update') {
    console.log('Extension updated, preserving existing state');
  }
  await updatePopupState();
});
