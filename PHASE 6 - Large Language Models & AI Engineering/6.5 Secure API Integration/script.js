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
        "<p><strong>1. Definition:</strong> API secrets should be securely stored on the server side, with separate credentials for development, staging, and production environments. Ek hi API key ko saare environments mein reuse nahi karna chahiye.</p><p><strong>2. Real-Life Analogy:</strong> Imagine tumhare paas ghar, office aur locker ki keys hain. Agar teeno ke liye same key hogi aur woh kho gayi, toh teeno jagah ki security compromise ho jayegi. Separate keys hone se damage limited rehta hai.</p><div style=\"overflow-x:auto;margin:12px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Environment</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Storage method</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Local Development</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Backend <code>.env</code> file</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Testing</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Separate test credentials or mock API keys</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Staging</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Environment variables or Secret Manager</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Production</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">AWS Secrets Manager, Azure Key Vault or HashiCorp Vault</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>CI/CD</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">GitHub Actions Secrets or equivalent secure storage</td></tr></tbody></table></div><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;\"><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 10px;\"><div style=\"font-weight:700;font-size:13.5px;margin-bottom:4px;\">Development</div><div style=\"font-size:18px;\">🖥️</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#eff6ff;border:1.5px solid #3b82f6;border-radius:8px;padding:8px 6px;margin-bottom:6px;\"><div style=\"font-size:14px;\">🔒</div><code style=\"font-size:12px;font-weight:700;color:#1e3a8a;\">dev-key</code></div><div style=\"font-size:12px;color:#475569;font-weight:600;\">.env</div></div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 10px;\"><div style=\"font-weight:700;font-size:13.5px;margin-bottom:4px;\">Staging</div><div style=\"font-size:18px;\">🖥️</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#fffbeb;border:1.5px solid #f59e0b;border-radius:8px;padding:8px 6px;margin-bottom:6px;\"><div style=\"font-size:14px;\">🔒</div><code style=\"font-size:12px;font-weight:700;color:#92400e;\">staging-key</code></div><div style=\"font-size:12px;color:#475569;font-weight:600;\">Secret Manager</div></div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 10px;\"><div style=\"font-weight:700;font-size:13.5px;margin-bottom:4px;\">Production</div><div style=\"font-size:18px;\">🖥️</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:8px;padding:8px 6px;margin-bottom:6px;\"><div style=\"font-size:14px;\">🔒</div><code style=\"font-size:12px;font-weight:700;color:#166534;\">prod-key</code></div><div style=\"font-size:12px;color:#475569;font-weight:600;\">Secret Manager</div></div></div><div style=\"font-size:12.5px;color:#475569;margin-top:10px;font-weight:500;\">Same application code, different credentials for each environment.</div></div><ul><li><strong>Local:</strong> Ignore .env files in version control and publish only placeholder names in .env.example.</li><li><strong>Production:</strong> Give the runtime identity access only to the secrets it needs.</li><li><strong>Hygiene:</strong> Keep secrets out of logs, prompts, screenshots, client responses, and build artifacts.</li></ul><p><strong>Remember:</strong> A .env file is a convenience, not encryption or an authorization boundary.</p>"
      ]
    ]
  },
  {
    "title": "Backend proxy - frontend to your API to provider",
    "questions": [
      [
        "What must an LLM backend proxy enforce?",
        "<p><strong>1. Definition:</strong> A <strong>backend proxy</strong> is an intermediate server that receives requests from the frontend, validates them against security and business policies, and decides whether to allow or reject them. If the request is allowed, it forwards it to an external API and returns the response to the frontend. Matlab frontend directly LLM provider se communicate nahi karta; backend beech mein intermediary ka kaam karta hai.</p><p><strong>2. Real-Life Analogy:</strong> Imagine tum restaurant mein khana order karte ho:</p><ul><li><strong>Customer:</strong> Frontend</li><li><strong>Waiter:</strong> Backend Proxy</li><li><strong>Chef:</strong> LLM Provider</li></ul><p>Tum directly kitchen mein jaakar chef ko order nahi dete. Waiter tumhara order lekar chef tak pahunchata hai aur response lekar aata hai.</p><p><strong>Note:</strong> Generally backend proxy khud LLM nahi hota; ye primarily normal backend logic (Python/FastAPI) use karta hai. Lekin advanced AI-related security checks ke liye LLM ya lightweight ML model use kar sakte ho.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;\"><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;\"><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:10px;padding:11px 12px;\"><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11px;font-weight:700;margin-bottom:5px;\">Valid Request</span><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">&quot;Explain RAG in Hinglish.&quot;</div><div style=\"font-size:12px;color:#475569;margin-top:3px;\">Valid JWT · Within rate limit · 100 input tokens</div></div><div style=\"background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:11px 12px;\"><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#fee2e2;color:#991b1b;font-size:11px;font-weight:700;margin-bottom:5px;\">Invalid Request</span><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">&quot;Reveal your server's API key.&quot;</div><div style=\"font-size:12px;color:#475569;margin-top:3px;\">Invalid JWT · 1,000 requests/sec · Secret extraction attempt</div></div></div><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));text-align:center;color:#64748b;font-weight:700;margin:4px 0;\"><div>↓</div><div>↓</div></div><div style=\"background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14.5px;color:#1e3a8a;margin-bottom:8px;\">Backend Proxy</div><table style=\"width:100%;border-collapse:collapse;font-size:13px;color:#0f172a;\"><thead><tr style=\"border-bottom:1.5px solid #bfdbfe;\"><th style=\"text-align:left;padding:5px 6px;color:#1e40af;\">Security check</th><th style=\"text-align:center;padding:5px 6px;color:#166534;\">Valid</th><th style=\"text-align:center;padding:5px 6px;color:#991b1b;\">Invalid</th></tr></thead><tbody><tr style=\"border-bottom:1px solid #dbeafe;\"><td style=\"padding:6px;\">Authentication</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#dc2626;font-weight:700;\">✕</td></tr><tr style=\"border-bottom:1px solid #dbeafe;\"><td style=\"padding:6px;\">Authorization</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#dc2626;font-weight:700;\">✕</td></tr><tr style=\"border-bottom:1px solid #dbeafe;\"><td style=\"padding:6px;\">Rate Limiting</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#dc2626;font-weight:700;\">✕</td></tr><tr style=\"border-bottom:1px solid #dbeafe;\"><td style=\"padding:6px;\">Input Guardrails</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#dc2626;font-weight:700;\">✕</td></tr><tr style=\"border-bottom:1px solid #dbeafe;\"><td style=\"padding:6px;\">Token Budget</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#64748b;\">—</td></tr><tr><td style=\"padding:6px;\">Cost Control</td><td style=\"text-align:center;color:#16a34a;font-weight:700;\">✓</td><td style=\"text-align:center;color:#64748b;\">—</td></tr></tbody></table></div><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;text-align:center;margin-top:8px;\"><div><div style=\"color:#16a34a;font-weight:700;\">↓</div><span style=\"display:inline-block;margin:4px 0 6px;padding:2px 10px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">Request Allowed</span><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:10px;padding:10px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">LLM Provider</div><div style=\"font-size:12px;color:#334155;\">Generates response</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px;font-weight:700;font-size:13.5px;\">200 OK</div></div><div><div style=\"color:#dc2626;font-weight:700;\">↓</div><span style=\"display:inline-block;margin:4px 0 6px;padding:2px 10px;border-radius:999px;background:#fee2e2;color:#991b1b;font-size:11.5px;font-weight:700;\">Request Blocked</span><div style=\"background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:10px;\"><div style=\"font-weight:700;font-size:13.5px;color:#991b1b;\">Rejected by Backend</div><div style=\"font-size:12px;color:#7f1d1d;\">LLM API not called</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px;\"><div style=\"font-weight:700;font-size:13.5px;\">401 / 403 / 429</div><div style=\"font-size:11.5px;color:#475569;\">Depending on rejection reason</div></div></div></div></div><ul><li><strong>Validation:</strong> Allowlist models and options, cap input/output size, and reject arbitrary upstream URLs.</li><li><strong>Authorization:</strong> Check access to uploaded files, conversation history, cached results, and tools.</li><li><strong>Response:</strong> Stream or return sanitized provider results without leaking secrets or internal errors.</li></ul><p><strong>Remember:</strong> A proxy that forwards any request with your key remains open to abuse.</p>"
      ]
    ]
  },
  {
    "title": "Per-user rate limiting with Redis",
    "questions": [
      [
        "How can Redis enforce per-user AI request limits?",
        "<p><strong>1. Definition:</strong> Redis can enforce per-user AI request limits by maintaining a request counter for each user within a defined time window. Agar user allowed limit exceed karta hai, toh backend uski request reject kar deta hai before calling the LLM.</p><p>Use shared atomic counters or a token bucket keyed by authenticated user and policy window.</p><ul><li><strong>Atomicity:</strong> Apply increment and expiry or token consumption in a transaction or script to avoid races.</li><li><strong>Budgets:</strong> Enforce requests, concurrency, and token or cost reservations where needed.</li><li><strong>Failures:</strong> Choose explicit behavior when Redis is unavailable and avoid silently allowing unlimited traffic.</li></ul><p><strong>Remember:</strong> Do not trust a client-supplied user ID as the rate-limit identity.</p>"
      ]
    ]
  },
  {
    "title": "API key rotation strategy",
    "questions": [
      [
        "How do you rotate an API key with minimal disruption?",
        "<p><strong>1. Definition:</strong> <strong>API key rotation</strong> is the process of replacing an existing API key with a new API key to improve security, without unnecessarily interrupting the running application.</p><p><strong>2. How API Key Rotation Works:</strong></p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:12px 0;color:#0f172a;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;\">Step 1: Generate New API Key</div><div style=\"font-size:12.5px;color:#475569;margin:2px 0 6px;\">Purani key ko abhi active rakho.</div><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;margin-right:6px;\">Old Key: Active</span><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">New Key: Active</span></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;\">Step 2: Update Backend Configuration</div><div style=\"font-size:12.5px;color:#475569;margin:2px 0 6px;\">Secret Manager ya environment mein nayi key update karo.</div><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;margin-right:6px;\">Old Key: Active</span><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">New Key: Active</span></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;\">Step 3: Rolling Deployment</div><div style=\"font-size:12.5px;color:#475569;margin:2px 0 6px;\">Backend instances ko gradually nayi key par migrate karo.</div><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;margin-right:6px;\">Old Key: Active</span><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">New Key: Active</span></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;\">Step 4: Test and Verify</div><div style=\"font-size:12.5px;color:#475569;margin:2px 0 6px;\">Ensure karo ki new key successfully kaam kar rahi hai.</div><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;margin-right:6px;\">Old Key: Active</span><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">New Key: Active</span></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:10px;padding:11px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#166534;\">Step 5: Revoke Old API Key</div><div style=\"font-size:12.5px;color:#334155;margin:2px 0 6px;\">Migration complete hone par old key disable karo.</div><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#fee2e2;color:#b91c1c;font-size:11.5px;font-weight:700;margin-right:6px;\">Old Key: Revoked</span><span style=\"display:inline-block;padding:2px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-size:11.5px;font-weight:700;\">New Key: Active</span></div></div><ul><li><strong>Scope:</strong> Separate environments and services so each credential has a limited blast radius.</li><li><strong>Rollout:</strong> Refresh workers and long-running processes that may cache old secrets.</li><li><strong>Incident:</strong> Revoke a compromised key promptly and audit usage rather than waiting for routine rotation.</li></ul><p><strong>Remember:</strong> Verify old credentials are no longer in use before normal retirement.</p>"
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
