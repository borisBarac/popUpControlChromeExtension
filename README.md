# PopUpToggle

A Chrome extension to toggle popup blocking on web pages.

## Features

- Block or allow popups with a single click
- Permanent badge shows current state (ON/OFF)
- Persists state across browser sessions
- Uses Manifest V3

## Installation

1. Enable Developer Mode in `chrome://extensions`
2. Click "Load unpacked" and select this project folder

## Usage

Click the extension icon to toggle popup blocking. Badge shows:
- Red "OFF" (blocked): Popups are blocked
- Green "ON" (enabled): Popups are allowed

## Files

- `manifest.json` - Extension configuration
- `service-worker.js` - Background service worker
- `service-worker-utils.js` - Utility functions
- `settings/` - Options page
- `logo/` - Extension icons
