// Netlify build step: writes site/config.js from environment variables (if API_URL is set).
// Set these in Netlify > Site configuration > Environment variables:
//   API_URL (required), API_CHAT_PATH, API_MESSAGE_FIELD, API_RESPONSE_FIELD, API_SEND_LANGUAGE, API_TIMEOUT_MS
const fs = require('fs');
const e = process.env;
if (!e.API_URL) { console.log('[build-config] API_URL not set – keeping site/config.js as is.'); process.exit(0); }
const cfg = {
  API_URL: e.API_URL.replace(/\/+$/, ''),
  CHAT_PATH: e.API_CHAT_PATH || '/chat',
  MESSAGE_FIELD: e.API_MESSAGE_FIELD || 'query',
  RESPONSE_FIELD: e.API_RESPONSE_FIELD || 'answer',
  SEND_LANGUAGE: e.API_SEND_LANGUAGE === 'true',
  TIMEOUT_MS: Number(e.API_TIMEOUT_MS) || 45000,
};
fs.writeFileSync(__dirname + '/site/config.js', 'window.APP_CONFIG = ' + JSON.stringify(cfg, null, 2) + ';\n');
console.log('[build-config] wrote site/config.js ->', cfg.API_URL + cfg.CHAT_PATH);
