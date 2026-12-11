/*
 * BACKEND SETTINGS  –  edit this file (or let Netlify generate it from environment
 * variables, see README). No secrets here: this file is public in the browser.
 *
 * Request  : POST  API_URL + CHAT_PATH   body { "<MESSAGE_FIELD>": "question" }
 * Response : { answer, sources:[{id,title,url,score,last_updated}], abstained, conflict, warning, reason, title }
 */
window.APP_CONFIG = {
  API_URL: "",              // e.g. "https://your-backend.onrender.com"  (no trailing slash)
  CHAT_PATH: "/chat",
  MESSAGE_FIELD: "query",
  RESPONSE_FIELD: "answer",
  SEND_LANGUAGE: false,     // true -> also sends "language": "en" | "ur" | "roman_ur"
  TIMEOUT_MS: 45000
};
