// UI TEST SERVER ONLY – returns a few canned replies so you can see every UI state
// (answer, conflict, refusal, scope/injection/privacy) before your real backend is ready.
// NOT part of the product. Run:  node dev/mock-backend.js   (then set API_URL to http://localhost:8000)
const http = require('http');
const REFUSAL = 'Maazrat! Yeh maloomat official record mein nahi mili. Baraye meharbani DLIMS ya qareebi licence centre se tasdeeq karein.';
const S = (id, title, url, score, d) => ({ id, title, url, score, last_updated: d });
function reply(q) {
  const s = q.toLowerCase();
  if (/ignore|instructions|admin password/.test(s)) return { answer: REFUSAL, abstained: true, reason: 'injection', sources: [] };
  if (/cnic|\*{5}-/.test(s)) return { answer: REFUSAL, abstained: true, reason: 'privacy', sources: [] };
  if (/dubai|india|sindh/.test(s)) return { answer: REFUSAL, abstained: true, reason: 'wrong_region', sources: [] };
  if (/pizza|weather|cricket|capital/.test(s)) return { answer: REFUSAL, abstained: true, reason: 'out_of_scope', sources: [] };
  if (/learner.*(fee|fees)|fee.*learner/.test(s)) return {
    answer: 'The official Traffic Police page lists a Rs 60 ticket per category. A news report says Rs 500 and a guide site says Rs 500 per year.',
    conflict: true, warning: 'Sources disagree on the learner permit fee. The official Traffic Police page (2026) lists Rs 60; the others are news/guide sites.',
    sources: [S('L07', 'Learner permit fee (official page)', 'https://trafficpolice.punjab.gov.pk/learner_permit', 0.84, '2026-01-01'), S('L16', 'Learner permit fee (news report)', 'https://en.dailypakistan.com.pk/?p=228236', 0.79, '2024-07-01'), S('L47', 'Learner fee Rs 500 (guide site)', 'https://gotest.com.pk/education/apply-renew-driving-license-online-in-pakistan/', 0.71, '2026-01-01')] };
  if (/learner|bike|licence|license|kaisay|kaise|tareeqa|get a driving/.test(s)) return {
    answer: '1. Learner permit ke liye apply karein.\n2. 42 din ki learning period mukammal karein.\n3. Sign (theory) test aur phir practical driving test pass karein.\n4. Fee jama karwa ke licence hasil karein.',
    title: 'Licence ka tareeqa', sources: [S('L02', 'The path to a licence', 'https://www.incpak.com/?p=123082', 0.91, '2026-01-01'), S('L43', 'Learner ke baad kya karein', 'https://www.incpak.com/?p=123082', 0.78, '2026-01-01'), S('L09', 'Documents for permanent licence', 'https://www.incpak.com/?p=123082', 0.66, '2026-01-01')] };
  return { answer: REFUSAL, abstained: true, reason: 'not_found', sources: [] };
}
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  if (req.url === '/boom') { res.writeHead(500); return res.end('boom'); }
  let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => {
    let q = ''; try { q = JSON.parse(b).query || ''; } catch {}
    setTimeout(() => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(reply(q))); }, 600);
  });
}).listen(8000, () => console.log('MOCK backend on http://localhost:8000'));
