const topics = [
  {
    "title": "Never expose API keys to frontend",
    "questions": [
      [
        "Why must provider API keys stay out of frontend code?",
        "<p><strong>1. Explanation:</strong> Provider API keys must stay out of frontend code because frontend code is downloaded to the user's browser, where anyone can inspect it and extract sensitive credentials. API key milne ke baad koi unauthorized person tumhare account se API requests karke tumhara balance consume kar sakta hai.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#0f172a;\">React Frontend</div><span style=\"display:inline-block;margin-top:5px;padding:2px 10px;border-radius:999px;background:#fee2e2;color:#b91c1c;font-size:11.5px;font-weight:700;\">API Key Exposed</span></div><div style=\"color:#64748b;font-weight:700;margin:5px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 14px;text-align:left;\"><div style=\"font-weight:700;font-size:14px;color:#0f172a;padding-bottom:8px;border-bottom:1px solid #e2e8f0;margin-bottom:8px;\">🖥️ Browser DevTools</div><div style=\"font-size:12.5px;color:#475569;margin-bottom:3px;\">Network → Request Headers</div><code style=\"display:inline-block;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:6px;padding:3px 8px;font-size:12.5px;\">Authorization: Bearer sk-example-secret-key</code></div><div style=\"color:#64748b;font-weight:700;margin:5px 0;\">↓</div><div style=\"background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#991b1b;\">Unauthorized API Usage</div><div style=\"font-size:12.5px;color:#7f1d1d;margin-top:3px;\">Unexpected bills, exhausted quotas and potential data exposure</div></div></div><div style=\"background:#f8fafc;border-left:4px solid #2563eb;border-radius:8px;padding:11px 14px;margin:12px 0;color:#0f172a;\"><p style=\"margin:0 0 6px;\"><strong>Interview Answer:</strong> Main provider API keys ko backend mein environment variables (<code>.env</code>) ya Secret Manager ke through securely store karta hoon. Frontend directly AI provider ko call nahi karta, balki authenticated backend endpoints ko call karta hai.</p><p style=\"margin:0 0 6px;\">Backend par main <strong>JWT ya secure sessions</strong> se user authentication, <strong>RBAC</strong> se access control, <strong>rate limiting</strong> se excessive API usage prevent, <strong>HTTPS</strong> se secure communication aur <strong>input validation</strong> se malicious requests ko prevent karta hoon.</p><p style=\"margin:0;\">Isse API keys expose nahi hoti aur unauthorized API access ko prevent kiya ja sakta hai.</p></div><ul><li><strong>Boundary:</strong> Keep keys in a backend process that makes provider calls.</li><li><strong>Identity:</strong> Authenticate users with application credentials rather than distributing a shared provider secret.</li><li><strong>Response:</strong> If a key leaks, revoke it and investigate usage; deleting it from the latest bundle is insufficient.</li></ul><p><strong>Remember:</strong> Frontend build-time environment variables are not a secret store.</p>"
      ]
    ]
  },
  {
    "title": ".env locally, Secret Manager in production",
    "questions": [
      [
        "How should API secrets be stored across environments?",
        "<p>Use a local environment file for development and an access-controlled secret service in production.</p><ul><li><strong>Local:</strong> Ignore .env files in version control and publish only placeholder names in .env.example.</li><li><strong>Production:</strong> Give the runtime identity access only to the secrets it needs.</li><li><strong>Hygiene:</strong> Keep secrets out of logs, prompts, screenshots, client responses, and build artifacts.</li></ul><p><strong>Remember:</strong> A .env file is a convenience, not encryption or an authorization boundary.</p>"
      ]
    ]
  },
  {
    "title": "Backend proxy - frontend to your API to provider",
    "questions": [
      [
        "What must an LLM backend proxy enforce?",
        "<p>The backend authenticates the user, validates the request, and calls approved provider operations using server-side credentials.</p><ul><li><strong>Validation:</strong> Allowlist models and options, cap input/output size, and reject arbitrary upstream URLs.</li><li><strong>Authorization:</strong> Check access to uploaded files, conversation history, cached results, and tools.</li><li><strong>Response:</strong> Stream or return sanitized provider results without leaking secrets or internal errors.</li></ul><p><strong>Remember:</strong> A proxy that forwards any request with your key remains open to abuse.</p>"
      ]
    ]
  },
  {
    "title": "Per-user rate limiting with Redis",
    "questions": [
      [
        "How can Redis enforce per-user AI request limits?",
        "<p>Use shared atomic counters or a token bucket keyed by authenticated user and policy window.</p><ul><li><strong>Atomicity:</strong> Apply increment and expiry or token consumption in a transaction or script to avoid races.</li><li><strong>Budgets:</strong> Enforce requests, concurrency, and token or cost reservations where needed.</li><li><strong>Failures:</strong> Choose explicit behavior when Redis is unavailable and avoid silently allowing unlimited traffic.</li></ul><p><strong>Remember:</strong> Do not trust a client-supplied user ID as the rate-limit identity.</p>"
      ]
    ]
  },
  {
    "title": "API key rotation strategy",
    "questions": [
      [
        "How do you rotate an API key with minimal disruption?",
        "<p>Create a replacement credential, deploy its secret reference, verify traffic, then revoke the old credential.</p><ul><li><strong>Scope:</strong> Separate environments and services so each credential has a limited blast radius.</li><li><strong>Rollout:</strong> Refresh workers and long-running processes that may cache old secrets.</li><li><strong>Incident:</strong> Revoke a compromised key promptly and audit usage rather than waiting for routine rotation.</li></ul><p><strong>Remember:</strong> Verify old credentials are no longer in use before normal retirement.</p>"
      ]
    ]
  },
  {
    "title": "Logging and monitoring",
    "questions": [
      [
        "What should an AI API service log and alert on?",
        "<p>Monitor request outcomes and resource use without unnecessarily recording private prompts or credentials.</p><ul><li><strong>Metadata:</strong> Record request IDs, tenant/feature, model, prompt version, latency, usage, and categorized errors.</li><li><strong>Alerts:</strong> Watch error spikes, stalled streams, quota exhaustion, abnormal spend, and repeated authorization failures.</li><li><strong>Privacy:</strong> Redact secrets and personal data, restrict log access, and set retention rules.</li></ul><p><strong>Remember:</strong> Observability should help diagnose failures without becoming another sensitive-data leak.</p>"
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
