// When the game is on the App Store, put its Apple ID (numbers only) between the quotes.
// The buttons, the download page and the QR code then open the App Store directly.
var APP_STORE_ID = "";
window.APP_STORE_URL = /^\d+$/.test(APP_STORE_ID) ? "https://apps.apple.com/app/id" + APP_STORE_ID : "";
