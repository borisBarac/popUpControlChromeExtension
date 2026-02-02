importScripts('service-worker-utils.js')

async function updateBadge(state) {
  const text = state === 'blocked' ? 'OFF' : 'ON';
  const color = state === 'blocked' ? '#dc3545' : '#28a745';

  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
}

async function blockPopups() {
  try {
    await chrome.contentSettings.popups.set({
      primaryPattern: '<all_urls>',
      setting: 'block'
    });
    console.log('Popups blocked');
    return true;
  } catch (error) {
    console.error('Error blocking popups:', error);
    return false;
  }
}

async function allowPopups() {
  try {
    await chrome.contentSettings.popups.clear({
      scope: 'regular'
    });
    console.log('Popups allowed');
    return true;
  } catch (error) {
    console.error('Error allowing popups:', error);
    return false;
  }
}

async function updatePopupState() {
  const currentState = await getPopupState();
  let success = false;

  if (currentState === 'blocked') {
    success = await blockPopups();
  } else {
    success = await allowPopups();
  }

  if (!success) {
    console.error('Failed to update popup state');
  }

  return success;
}

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    const success = await blockPopups();
    if (success) {
      await setPopupState('blocked');
      console.log('Extension installed, initial state set to blocked');
    } else {
      console.error('Failed to set initial state during installation');
    }
  } else if (details.reason === 'update') {
    console.log('Extension updated, preserving existing state');
  }
  await updatePopupState();
  const currentState = await getPopupState();
  await updateBadge(currentState);
});

chrome.action.onClicked.addListener(async () => {
  const currentState = await getPopupState();
  const newState = currentState === 'blocked' ? 'enabled' : 'blocked';

  let success = false;
  if (newState === 'blocked') {
    success = await blockPopups();
  } else {
    success = await allowPopups();
  }

  if (success) {
    await setPopupState(newState);
    await updateBadge(newState);
  } else {
    console.error('Failed to toggle popup state');
  }
});
