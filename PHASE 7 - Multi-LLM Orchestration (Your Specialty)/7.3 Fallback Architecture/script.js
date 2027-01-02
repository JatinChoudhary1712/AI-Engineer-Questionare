const topics = [
  {
    "title": "Fallback Architecture",
    "questions": [
      [
        "How should a cascading fallback architecture decide what to try next?",
        "<p><strong>Definition:</strong> A cascading fallback is an ordered list of alternatives that are tried one by one when the previous option fails for a reason that another option can fix.</p><p><strong>Analogy:</strong> Ghar ki light gayi toh pehle inverter, inverter khatam toh generator, woh bhi nahi toh mombatti. Lekin agar switch hi kharab hai, toh power source badalne se kuch nahi hoga.</p><div style=\"background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:16px;margin:12px 0;\"><svg viewBox=\"0 0 520 288\" width=\"100%\" role=\"img\" aria-label=\"A request tries the primary model, then a compatible backup, then cache, and finally returns an honest unavailable message. Invalid input stops immediately.\" style=\"display:block;max-width:520px;margin:0 auto;font-family:Inter,system-ui,sans-serif;\"><rect x=\"110\" y=\"4\" width=\"180\" height=\"36\" rx=\"8\" fill=\"#18181b\" stroke=\"#18181b\"/><text x=\"200\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#fafafa\">Request</text><path d=\"M200 40V58\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M196 53L200 58L204 53\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><rect x=\"110\" y=\"58\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"122\" cy=\"70\" r=\"3.5\" fill=\"#22c55e\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Primary model</text><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">try first</text><path d=\"M200 100V118\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M196 113L200 118L204 113\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"210\" y=\"113\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">timeout / 503</text><rect x=\"110\" y=\"118\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"122\" cy=\"130\" r=\"3.5\" fill=\"#f59e0b\"/><text x=\"200\" y=\"136\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Backup model</text><text x=\"200\" y=\"152\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">same task contract</text><path d=\"M200 160V178\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M196 173L200 178L204 173\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"210\" y=\"173\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">also fails</text><rect x=\"110\" y=\"178\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"122\" cy=\"190\" r=\"3.5\" fill=\"#f59e0b\"/><text x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Cached answer</text><text x=\"200\" y=\"212\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">label it as stale</text><path d=\"M200 220V238\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M196 233L200 238L204 233\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"210\" y=\"233\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">no cache</text><rect x=\"110\" y=\"238\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"122\" cy=\"250\" r=\"3.5\" fill=\"#ef4444\"/><text x=\"200\" y=\"256\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">\"Service unavailable\"</text><text x=\"200\" y=\"272\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">say it honestly</text><path d=\"M290 79H340\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><path d=\"M335 75L340 79L335 83\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><rect x=\"340\" y=\"58\" width=\"176\" height=\"42\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><text x=\"428\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Stop, do not fall back</text><text x=\"428\" y=\"92\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">bad input, auth, policy</text><text x=\"428\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Also stop when attempts,</text><text x=\"428\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">cost or time run out</text></svg></div><p>Try a bounded ordered list of compatible, authorized alternatives for errors that justify failover.</p><ul><li><strong>Classification:</strong> Distinguish transient service failures from invalid input, authentication errors, and policy rejections.</li><li><strong>Budget:</strong> Stop when attempts, cost, or remaining time reach a defined limit.</li><li><strong>Results:</strong> Validate each response and label stale cached content or service-unavailable output honestly.</li></ul><p><strong>Remember:</strong> A fallback chain should preserve the task contract and never replay completed side effects blindly.</p><p class=\"example\"><strong>Example:</strong> If the primary times out, use a permitted fallback only when enough deadline and budget remain. A cached response is eligible only if it matches the tenant, task, and freshness policy.</p><p><strong>Roadmap example:</strong> Named models illustrate the supplied architecture; configure supported model IDs and evaluate them for your task.</p><pre><code>Primary:   GPT-4o           (preferred, best quality)\n    ↓ fail\nSecondary: Claude 3.5 Sonnet (similar quality)\n    ↓ fail\nTertiary:  GPT-3.5 Turbo    (cheaper, still capable)\n    ↓ fail\nCache:     Last known response (stale but something)\n    ↓ miss\nDefault:   Static template response</code></pre>"
      ]
    ]
  },
  {
    "title": "Track failure rate per provider",
    "questions": [
      [
        "What failure information should a provider circuit breaker track?",
        "<p><strong>Definition:</strong> Failure tracking is recording how many calls to a provider fail inside a recent time window.</p><p><strong>Analogy:</strong> Cricket mein batsman ka current form last kuch matches se dekhte hain, poore career se nahi. Aur rain se match cancel hua toh woh batsman ki galti nahi.</p><div style=\"background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:16px;margin:12px 0;\"><svg viewBox=\"0 0 520 200\" width=\"100%\" role=\"img\" aria-label=\"Calls inside a sliding time window are marked success or failure. Provider failures count; user errors do not.\" style=\"display:block;max-width:520px;margin:0 auto;font-family:Inter,system-ui,sans-serif;\"><text x=\"12\" y=\"16\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Last 60 seconds of calls</text><rect x=\"12\" y=\"26\" width=\"496\" height=\"52\" rx=\"8\" fill=\"#fafafa\" stroke=\"#e4e4e7\"/><circle cx=\"44\" cy=\"52\" r=\"10\" fill=\"#22c55e\" opacity=\"0.85\"/><circle cx=\"92\" cy=\"52\" r=\"10\" fill=\"#22c55e\" opacity=\"0.85\"/><circle cx=\"140\" cy=\"52\" r=\"10\" fill=\"#ef4444\" opacity=\"0.85\"/><circle cx=\"188\" cy=\"52\" r=\"10\" fill=\"#22c55e\" opacity=\"0.85\"/><circle cx=\"236\" cy=\"52\" r=\"10\" fill=\"#ef4444\" opacity=\"0.85\"/><circle cx=\"284\" cy=\"52\" r=\"10\" fill=\"#ef4444\" opacity=\"0.85\"/><circle cx=\"332\" cy=\"52\" r=\"10\" fill=\"#22c55e\" opacity=\"0.85\"/><circle cx=\"380\" cy=\"52\" r=\"10\" fill=\"#ef4444\" opacity=\"0.85\"/><circle cx=\"428\" cy=\"52\" r=\"10\" fill=\"#22c55e\" opacity=\"0.85\"/><circle cx=\"476\" cy=\"52\" r=\"10\" fill=\"#ef4444\" opacity=\"0.85\"/><text x=\"260\" y=\"100\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">5 failed out of 10 = 50% failure rate</text><rect x=\"12\" y=\"116\" width=\"242\" height=\"76\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><text x=\"133\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\"></text><text x=\"28\" y=\"138\" text-anchor=\"start\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Count these</text><text x=\"28\" y=\"158\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Timeouts, 5xx errors,</text><text x=\"28\" y=\"175\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">connection failures</text><rect x=\"266\" y=\"116\" width=\"242\" height=\"76\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><text x=\"387\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\"></text><text x=\"282\" y=\"138\" text-anchor=\"start\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Do not count these</text><text x=\"282\" y=\"158\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Invalid user input,</text><text x=\"282\" y=\"175\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">permission denied</text></svg></div><p>Track dependency failures within a defined observation window for the relevant model endpoint or failure domain.</p><ul><li><strong>Signals:</strong> Record timeouts and selected service errors with enough context to diagnose the cause.</li><li><strong>Exclusions:</strong> User input errors and permission denials should not generally count as provider outages.</li><li><strong>Scope:</strong> Keep routing and breaker state consistent across workers where a shared view is needed.</li></ul><p><strong>Remember:</strong> An error counter is useful only when it measures the failure you intend to isolate.</p>"
      ]
    ]
  },
  {
    "title": "Open circuit after N failures in M seconds",
    "questions": [
      [
        "When should a circuit breaker open?",
        "<p><strong>Definition:</strong> A circuit breaker is a guard that stops sending calls to a dependency that keeps failing. \"Open\" means calls are blocked.</p><p><strong>Analogy:</strong> Ghar ka MCB: zyada load ya short circuit hote hi trip ho jaata hai, taaki aur nuksaan na ho.</p><div style=\"background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:16px;margin:12px 0;\"><svg viewBox=\"0 0 520 130\" width=\"100%\" role=\"img\" aria-label=\"While closed, calls pass through. When the failure threshold is crossed the circuit opens and calls fail fast.\" style=\"display:block;max-width:520px;margin:0 auto;font-family:Inter,system-ui,sans-serif;\"><rect x=\"12\" y=\"24\" width=\"170\" height=\"54\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"24\" cy=\"36\" r=\"3.5\" fill=\"#22c55e\"/><text x=\"97\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Closed</text><text x=\"97\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">calls go through</text><rect x=\"338\" y=\"24\" width=\"170\" height=\"54\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"350\" cy=\"36\" r=\"3.5\" fill=\"#ef4444\"/><text x=\"423\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Open</text><text x=\"423\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">fail fast or reroute</text><path d=\"M182 51H338\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M333 47L338 51L333 55\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"260\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">threshold crossed</text><text x=\"260\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">e.g. 50% of 20+ calls</text><text x=\"260\" y=\"115\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Minimum sample count: 1 failure out of 1 call is not an outage.</text></svg></div><p>Open the circuit when a configured failure condition shows that further calls are likely to waste time or capacity.</p><ul><li><strong>Threshold:</strong> Use a minimum sample count and a rate or count over a time window appropriate to the workload.</li><li><strong>Behavior:</strong> Fail fast or route to an eligible alternative while the circuit is open.</li><li><strong>Cooldown:</strong> Wait for a defined interval before permitting recovery probes.</li></ul><p><strong>Remember:</strong> N failures in M seconds is a policy example, not a universally correct threshold.</p>"
      ]
    ]
  },
  {
    "title": "Half-open state - test with single request",
    "questions": [
      [
        "What should happen in a half-open circuit state?",
        "<p><strong>Definition:</strong> Half-open is the testing state between open and closed, where only a few probe requests are allowed through.</p><p><strong>Analogy:</strong> Bukhar ke baad seedha marathon nahi daudte. Pehle thoda walk karke dekhte ho ki body theek hai ya nahi.</p><div style=\"background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:16px;margin:12px 0;\"><svg viewBox=\"0 0 520 240\" width=\"100%\" role=\"img\" aria-label=\"Closed moves to open on threshold. Open moves to half-open after cooldown. Half-open returns to closed on successful probes or to open on failure.\" style=\"display:block;max-width:520px;margin:0 auto;font-family:Inter,system-ui,sans-serif;\"><rect x=\"12\" y=\"20\" width=\"160\" height=\"54\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"24\" cy=\"32\" r=\"3.5\" fill=\"#22c55e\"/><text x=\"92\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Closed</text><text x=\"92\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">normal traffic</text><rect x=\"348\" y=\"20\" width=\"160\" height=\"54\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"360\" cy=\"32\" r=\"3.5\" fill=\"#ef4444\"/><text x=\"428\" y=\"44\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Open</text><text x=\"428\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">no calls</text><rect x=\"180\" y=\"158\" width=\"160\" height=\"54\" rx=\"8\" fill=\"#ffffff\" stroke=\"#e4e4e7\"/><circle cx=\"192\" cy=\"170\" r=\"3.5\" fill=\"#f59e0b\"/><text x=\"260\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">Half-Open</text><text x=\"260\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"400\" fill=\"#71717a\">few test calls</text><path d=\"M172 47H348\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M343 43L348 47L343 51\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"260\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">too many failures</text><path d=\"M440 74V185H340\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M345 181L340 185L345 189\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"448\" y=\"135\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">cooldown</text><text x=\"448\" y=\"150\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">over</text><path d=\"M300 158V110H390V74\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M386 79L390 74L394 79\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"345\" y=\"103\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">probe fails</text><path d=\"M180 185H92V74\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><path d=\"M88 79L92 74L96 79\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"100\" y=\"135\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">probes succeed</text></svg></div><p>Permit a small controlled number of probe requests to test whether the dependency has recovered.</p><ul><li><strong>Concurrency:</strong> Use shared coordination so many workers do not all send recovery probes at once.</li><li><strong>Success:</strong> Require the configured recovery evidence before allowing normal traffic.</li><li><strong>Failure:</strong> Reopen the circuit and extend or restart the cooldown when probes fail.</li></ul><p><strong>Remember:</strong> Half-open means cautious recovery, not an immediate return to full load.</p>"
      ]
    ]
  },
  {
    "title": "Close circuit on success",
    "questions": [
      [
        "When is it safe to close a recovering circuit?",
        "<p><strong>Definition:</strong> Closing the circuit means returning the provider to normal traffic after it has proved that it has recovered.</p><p><strong>Analogy:</strong> Accident ke baad road ek saath poori nahi kholte. Pehle ek lane, phir do, phir poora traffic.</p><div style=\"background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:16px;margin:12px 0;\"><svg viewBox=\"0 0 520 190\" width=\"100%\" role=\"img\" aria-label=\"After successful probes, traffic is increased step by step from 5 percent to 100 percent.\" style=\"display:block;max-width:520px;margin:0 auto;font-family:Inter,system-ui,sans-serif;\"><text x=\"12\" y=\"16\" text-anchor=\"start\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Traffic sent to the recovered provider</text><rect x=\"40\" y=\"144.25\" width=\"68\" height=\"5.75\" rx=\"6\" fill=\"#e4e4e7\"/><text x=\"74\" y=\"136.25\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">5%</text><text x=\"74\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Probe ok</text><rect x=\"164\" y=\"121.25\" width=\"68\" height=\"28.749999999999996\" rx=\"6\" fill=\"#e4e4e7\"/><text x=\"198\" y=\"113.25\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">25%</text><text x=\"198\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Healthy</text><rect x=\"288\" y=\"92.5\" width=\"68\" height=\"57.49999999999999\" rx=\"6\" fill=\"#e4e4e7\"/><text x=\"322\" y=\"84.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">50%</text><text x=\"322\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Healthy</text><rect x=\"412\" y=\"35.000000000000014\" width=\"68\" height=\"114.99999999999999\" rx=\"6\" fill=\"#18181b\"/><text x=\"446\" y=\"27.000000000000014\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#09090b\">100%</text><text x=\"446\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Fully closed</text><path d=\"M12 152H508\" fill=\"none\" stroke=\"#a1a1aa\" stroke-width=\"1\"/><text x=\"260\" y=\"187\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"400\" fill=\"#71717a\">Errors rise at any step? Open the circuit again.</text></svg></div><p>Close it after the recovery policy's required successful probes, then monitor the return to normal traffic.</p><ul><li><strong>Criteria:</strong> Define what counts as a healthy result, including valid completion within a deadline.</li><li><strong>Ramp-up:</strong> Increase traffic gradually when a sudden full load could recreate the outage.</li><li><strong>Monitoring:</strong> Continue tracking latency and error rates after closing.</li></ul><p><strong>Remember:</strong> One successful request is sufficient only if that is the explicitly chosen recovery policy.</p>"
      ]
    ]
  }
];

function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const questions = document.querySelector('#questions');
const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
let activeTopic = 'All topics';
let number = 0;
const entries = [];

for (const [index, topic] of topics.entries()) {
  const section = document.createElement('section');
  section.className = 'topic';
  const heading = document.createElement('h2');
  heading.id = `topic-${index}`;
  heading.innerHTML = `<span class="topic-number">${String(index + 1).padStart(2, '0')}</span>${escapeText(topic.title)}`;
  section.setAttribute('aria-labelledby', heading.id);
  section.append(heading);
  for (const [question, answer] of topic.questions) {
    const detail = document.createElement('details');
    number++;
    detail.innerHTML = `<summary><span class="q-number">${String(number).padStart(2, '0')}</span><span>${escapeText(question)}</span></summary><div class="answer">${answer}</div>`;
    section.append(detail);
    entries.push({ detail, section, topic: topic.title, text: `${topic.title} ${detail.textContent}`.toLowerCase() });
  }
  questions.append(section);
}

for (const title of ['All topics', ...topics.map(topic => topic.title)]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = title;
  button.setAttribute('aria-pressed', String(title === activeTopic));
  button.addEventListener('click', () => {
    activeTopic = title;
    for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
    updateResults();
  });
  filters.append(button);
}

function updateResults() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const entry of entries) {
    entry.detail.hidden = !(activeTopic === 'All topics' || entry.topic === activeTopic) || !terms.every(term => entry.text.includes(term));
    if (!entry.detail.hidden) visible++;
  }
  for (const section of questions.children) {
    section.hidden = !entries.some(entry => entry.section === section && !entry.detail.hidden);
  }
  document.querySelector('#count').textContent = `${visible} of ${entries.length} questions`;
  document.querySelector('#empty').hidden = visible !== 0;
}

search.addEventListener('input', updateResults);
document.querySelector('#expand').addEventListener('click', () => {
  for (const { detail } of entries) if (!detail.hidden) detail.open = true;
});
document.querySelector('#collapse').addEventListener('click', () => {
  for (const { detail } of entries) if (!detail.hidden) detail.open = false;
});
updateResults();
