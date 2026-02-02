# MAIN_PLAN.md

## Implementation Plan: PopUp Blocker Toggle Extension

### Step 1: Update manifest.json with Required Permissions
**Status:** Completed
**Requirements:**
- Add `contentSettings` permission to manifest.json
- Ensure `host_permissions` includes `*://*/*` (already present)
- Keep existing permissions and structure
- Verify manifest v3 compatibility
- Permissions needed:
  - `contentSettings` (for blocking popups)
  - `storage` (for saving state)

### Step 2: Create State Management Module
**Status:** Completed
**Requirements:**
- Create utility functions in service-worker-utils.js for state management:
  - `getPopupState()` - retrieve current state (blocked/enabled) from chrome.storage.local
  - `setPopupState(state)` - save state to chrome.storage.local
  - Default state: `'blocked'` (red)
- State values: `'blocked'` or `'enabled'`
- Ensure state persists across browser sessions
- Handle error cases for storage operations

### Step 3: Implement Popup Blocking Logic in Service Worker
**Status:** Completed
**Requirements:**
- In service-worker.js, implement blocking/unblocking functionality:
  - Function `blockPopups()` - calls `chrome.contentSettings.popups.set()` to block all popups
  - Function `allowPopups()` - calls `chrome.contentSettings.popups.clear()` to allow popups
  - Function `updatePopupState()` - switches between blocking and allowing based on current state
- Set content settings for all URLs (primaryPattern: `<all_urls>`)
- Apply settings on extension install or update
- Log state changes for debugging

### Step 4: Update Popup UI with Toggle Button
**Status:** Completed
**Requirements:**
- Modify popup/popup.html to contain:
  - Single button element with text "popUp"
  - Button should be the main/only interactive element
- Create/update popup/popup.css with:
  - Button width: appropriate size for toolbar
  - Button styling:
    - Green background when popups enabled: `background-color: #28a745;`
    - Red background when popups blocked: `background-color: #dc3545;`
    - Small light border: `border: 1px solid rgba(255,255,255,0.5);`
    - Text color: white
    - Rounded corners (optional)
    - Padding and margin for proper spacing
  - Overall popup dimensions: adjust to fit button

### Step 5: Add Button Click Handler and Toggle Logic
**Status:** Completed
**Requirements:**
- Create popup/popup.js (new file):
  - On load: fetch current state from storage
  - Apply appropriate button styling (green/red) based on state
  - On button click:
    - Toggle state (blocked ↔ enabled)
    - Update chrome.contentSettings
    - Save new state to storage
    - Update button styling to reflect new state
    - Show notification/badge indicating the change
  - Handle errors gracefully
- Link popup.js to popup.html: add `<script src="popup.js"></script>`

### Step 6: Implement Notification Feedback
**Status:** Completed
**Requirements:**
- When toggling state:
  - Show chrome.notification or update badge text
  - Display message: "Popups enabled" or "Popups blocked"
  - Auto-dismiss notification after 2 seconds
- Alternatively: Use chrome.action.setBadgeText() with "ON" or "OFF"
- Badge color: green when enabled, red when blocked
- Ensure notifications don't annoy the user (minimal intrusiveness)

### Step 7: Initialize Extension on Install
**Status:** Completed
**Requirements:**
- Add chrome.runtime.onInstalled listener in service-worker.js:
  - Set initial state to 'blocked' (red)
  - Apply popup blocking rules immediately
  - Save state to storage
  - Log initialization
- Handle extension updates gracefully (preserve existing state)
- Ensure proper cleanup if needed

### Step 8: Test and Verify Functionality
**Status:** Ready for Manual Testing
**Requirements:**
- Manual testing checklist:
  - [ ] Extension loads without errors
  - [ ] Initial state is blocked (red button)
  - [ ] Clicking button toggles state
  - [ ] Button color changes correctly (green ↔ red)
  - [ ] Popups are actually blocked when state is blocked
  - [ ] Popups are allowed when state is enabled
  - [ ] State persists after browser restart
  - [ ] Notification/badge appears on toggle
  - [ ] Content settings are applied correctly
  - [ ] Extension works on different websites
- Debug any console errors
- Test with actual popup-triggering websites
