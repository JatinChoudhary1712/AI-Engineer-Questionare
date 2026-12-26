const topics = [
  {
    "title": "Count tokens before sending",
    "questions": [
      [
        "How should a backend budget tokens before making a request?",
        "<p><strong>1. Definition:</strong> <strong>Token budgeting</strong> is the process of calculating and allocating available tokens for input and expected output before sending a request to an LLM. Iska purpose hai <strong>context window overflow</strong>, <strong>unnecessary cost</strong> aur <strong>response truncation</strong> ko prevent karna.</p><p><strong>2. Backend Steps:</strong> Backend request bhejne se pehle:</p><ol><li>Model-specific tokenizer se input tokens count karta hai.</li><li>Expected output ke liye tokens reserve karta hai.</li><li>Total tokens ko model ki context window se compare karta hai.</li><li>Budget exceed hone par irrelevant RAG documents remove karta hai ya conversation history summarize karta hai.</li><li>Output token limit set karke API request bhejta hai.</li></ol><p><strong>3. Formula:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"T_input + T_output + T_buffer <= T_context\"><mrow><msub><mi>T</mi><mi>input</mi></msub><mo>+</mo><msub><mi>T</mi><mi>output</mi></msub><mo>+</mo><msub><mi>T</mi><mi>buffer</mi></msub><mo>≤</mo><msub><mi>T</mi><mi>context</mi></msub></mrow></math><p><strong>Remember:</strong> An Anthropic request should not be counted with an unrelated OpenAI tokenizer — compare estimates with provider-reported usage.</p>"
      ]
    ]
  },
  {
    "title": "Truncation strategies",
    "questions": [
      [
        "What can be safely removed when a conversation is too long?",
        "<p><strong>1. Definition:</strong> <strong>Conversation trimming</strong> is the process of removing unnecessary or low-priority messages from conversation history to reduce token usage without losing important context.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">What can be removed?</th><th scope=\"col\">What should be preserved?</th></tr></thead><tbody><tr><td>Greetings and casual conversations</td><td>System and developer instructions</td></tr><tr><td>Repeated information</td><td>Current user request</td></tr><tr><td>Irrelevant past discussions</td><td>Important user preferences and constraints</td></tr><tr><td>Outdated or superseded requirements</td><td>Relevant facts and previous decisions</td></tr><tr><td>Unnecessary tool outputs</td><td>Recent relevant conversation</td></tr><tr><td>Historical explanations no longer relevant</td><td>Necessary tool calls and their corresponding results</td></tr></tbody></table></div><p><strong>2. Decision Layer Architecture:</strong></p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;\"><div style=\"background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;text-align:center;font-weight:700;font-size:14px;\">Conversation History</div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">Layer 1 — Rule-Based Filtering</div><div style=\"font-size:12px;color:#475569;\">Protect mandatory instructions and remove known redundant content.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">Layer 2 — Semantic Retrieval</div><div style=\"font-size:12px;color:#475569;\">Retrieve past messages relevant to the current query.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">Layer 3 — LLM Summarization</div><div style=\"font-size:12px;color:#475569;\">Compress important older conversation when necessary.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">Layer 4 — Token Budget Validation</div><div style=\"font-size:12px;color:#475569;\">Ensure the final context fits the model's limits.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#dcfce7;border:1.5px solid #86efac;border-radius:10px;padding:10px 14px;text-align:center;font-weight:700;font-size:14px;color:#14532d;\">Main LLM</div></div><p><strong>Remember:</strong> Truncation must preserve meaning and valid conversation structure (keep tool calls and results paired).</p>"
      ]
    ]
  },
  {
    "title": "Context window management",
    "questions": [
      [
        "What belongs in a context-management policy?",
        "<p><strong>1. Definition:</strong> A <strong>context-management policy</strong> is a set of predefined rules that determines what information is <strong>collected</strong>, <strong>retained</strong>, <strong>retrieved</strong>, <strong>compressed</strong>, or <strong>removed</strong> before sending a request to an LLM.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;\"><div style=\"border:1.5px solid #60a5fa;background:#eff6ff;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14.5px;color:#1e3a8a;\">Context Management Policy</div><div style=\"font-size:12px;color:#475569;margin-bottom:6px;\">Configuration and rules</div><ul style=\"margin:0;padding-left:18px;font-size:13px;color:#1e293b;\"><li>Keep recent 10 messages</li><li>Retrieve top 5 relevant messages</li><li>Summarize older history when needed</li><li>Maximum 24,000 input tokens</li></ul></div><div style=\"text-align:center;color:#475569;font-size:12px;font-weight:700;margin:6px 0;\">↓ Controls</div><div style=\"border:1.5px solid #cbd5e1;background:#f8fafc;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14.5px;color:#0f172a;\">Context Manager</div><div style=\"font-size:12px;color:#64748b;margin-bottom:10px;\">Backend execution engine</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:8px;text-align:center;font-weight:700;font-size:13px;\">Rule-Based Filtering</div><div style=\"text-align:center;color:#64748b;margin:3px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:8px;text-align:center;font-weight:700;font-size:13px;\">Semantic Retrieval</div><div style=\"text-align:center;color:#64748b;margin:3px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:8px;text-align:center;font-weight:700;font-size:13px;\">Conditional LLM Summarization</div><div style=\"text-align:center;color:#64748b;margin:3px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:8px;text-align:center;font-weight:700;font-size:13px;\">Token Budget Validation</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#dcfce7;border:1.5px solid #86efac;border-radius:10px;padding:10px 14px;text-align:center;font-weight:700;font-size:14px;color:#14532d;\">Main LLM</div></div><ul><li><strong>Allocation:</strong> Set budgets per content source and request type.</li><li><strong>Selection:</strong> Rank passages by relevance and remove duplicate evidence.</li><li><strong>Failure:</strong> Reject or ask for a narrower task when essential input cannot fit safely.</li></ul><p><strong>Remember:</strong> Context management should be deliberate and observable.</p>"
      ]
    ]
  },
  {
    "title": "Summarization of old history",
    "questions": [
      [
        "What should a conversation summary preserve?",
        "<p><strong>1. Definition:</strong> A <strong>conversation summary</strong> should preserve important information, decisions, user intent, and relevant context while removing unnecessary details to reduce token consumption.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Information</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">User intent</th><td>Build an ATS platform</td></tr><tr><th scope=\"row\">Important facts</th><td>Backend uses FastAPI</td></tr><tr><th scope=\"row\">User preferences</th><td>Use simple Hinglish</td></tr><tr><th scope=\"row\">Requirements</th><td>Implement role-based access</td></tr><tr><th scope=\"row\">Decisions</th><td>PostgreSQL selected over MySQL</td></tr><tr><th scope=\"row\">Constraints</th><td>Recruiters cannot view financial details</td></tr><tr><th scope=\"row\">Current progress</th><td>Candidate submission completed</td></tr><tr><th scope=\"row\">Pending tasks</th><td>Implement onboarding module</td></tr><tr><th scope=\"row\">Unresolved questions</th><td>Which email provider to integrate?</td></tr><tr><th scope=\"row\">Important references</th><td>API endpoints, filenames, error messages</td></tr></tbody></table></div><p><strong>Remember:</strong> A summary is a lossy derived artifact, not an infallible memory — keep source history separately when permitted.</p>"
      ]
    ]
  },
  {
    "title": "SSE - streaming text chunks",
    "questions": [
      [
        "How is an SSE stream different from arbitrary network chunks? (Do later)",
        "<p><strong>1. Streaming &amp; SSE:</strong> <strong>Streaming</strong> is a technique in which an LLM sends its output in small chunks as it is generated, instead of waiting for the entire response to complete (e.g., LangChain's <code>.stream()</code> method in the backend). The backend then uses <strong>Server-Sent Events (SSE)</strong> to send these chunks as structured events to the frontend over a single, persistent HTTP connection — creating a real-time response experience like ChatGPT.</p><p><strong>2. Arbitrary Network Chunks vs Complete SSE Event:</strong> Network se receive hue chunks jaise <code>Hel</code>, <code>lo Ja</code>, <code>tin</code> ko <strong>arbitrary network chunks</strong> kehte hain, kyunki inka size aur boundary guaranteed nahi hai.</p><p>Backend SSE format mein har message ke end mein ek <strong>blank line (<code>\\n\\n</code>)</strong> bhejta hai. Frontend ka <strong>SSE parser</strong> us boundary ko detect karke complete event reconstruct karta hai.</p><p><strong>Bas difference yaad rakho:</strong></p><ul><li><strong>SSE event:</strong> Backend ka intended structured message.</li><li><strong>Arbitrary network chunk:</strong> Us message ka network se receive hua koi bhi portion.</li><li><strong>SSE parser:</strong> Received portions ko jodkar complete event banata hai.</li></ul><p><strong>Remember:</strong> Network chunk boundaries are not semantic event boundaries.</p>"
      ]
    ]
  },
  {
    "title": "Handling partial responses",
    "questions": [
      [
        "What should happen when a model stream stops midway?",
        "<p><strong>1. Definition:</strong> When an LLM stream stops midway unexpectedly, the backend should <strong>detect the interruption</strong>, <strong>preserve the partial response</strong>, <strong>handle the error</strong>, and <strong>provide a recovery mechanism</strong>.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;\"><div style=\"background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;text-align:center;\"><div style=\"font-weight:700;font-size:14px;color:#0f172a;\">LLM Streaming</div><div style=\"font-size:12.5px;color:#475569;\">Python is a programming language used for...</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:10px 14px;text-align:center;\"><div style=\"font-weight:700;font-size:14px;color:#b91c1c;\">⚡ Stream Interrupted</div><div style=\"font-size:12px;color:#991b1b;\">Timeout, connection failure or provider error</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">1. Detect interruption</div><div style=\"font-size:12px;color:#475569;\">Check for errors or missing completion signal.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">2. Preserve partial response</div><div style=\"font-size:12px;color:#475569;\">Save generated content with incomplete status.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f172a;\">3. Notify frontend</div><div style=\"font-size:12px;color:#475569;\">Show that the response was interrupted.</div></div><div style=\"text-align:center;color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:10px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">4. Provide recovery</div><div style=\"font-size:12px;color:#14532d;\">Allow retry or continuation.</div></div></div><ul><li><strong>Actions:</strong> Do not execute partial tool arguments or blindly replay side effects after a reconnect.</li></ul><p><strong>Remember:</strong> Partial text can be shown, but it must not masquerade as a completed result.</p>"
      ]
    ]
  },
  {
    "title": "Client-side streaming rendering",
    "questions": [
      [
        "How should streamed text be rendered safely in a browser?",
        "<p><strong>1. Definition:</strong> Streamed text should be treated as <strong>untrusted data</strong> and rendered safely in the browser without allowing it to execute as HTML or JavaScript. Iska main purpose <strong>XSS (Cross-Site Scripting)</strong> attacks prevent karna hai.</p><p><strong>2. Rendering LLM-generated HTML / CSS / JS safely:</strong> Agar user ko LLM se generate kiya hua HTML, CSS ya JS code live run/preview karna ho, toh usse directly main page mein inject karne ke bajaye ek <strong>sandboxed environment</strong> (e.g., restricted <code>&lt;iframe sandbox=\"allow-scripts\"&gt;</code> on an isolated origin with a strict CSP) mein run karna chahiye — <code>allow-same-origin</code> avoid karo taaki generated code parent page ke cookies, storage ya DOM access na kar sake.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px 14px;font-weight:700;font-size:13.5px;\">LLM Stream → Backend → SSE → Frontend</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#0f172a;color:#ffffff;border-radius:10px;padding:9px 14px;font-weight:700;font-size:13.5px;\">Output Type Detection</div><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:10px;\"><div><div style=\"color:#64748b;font-weight:700;margin-bottom:4px;\">↓</div><div style=\"font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px;\">Text / Markdown</div><div style=\"background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:12px 10px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">🛡 Safe Text Renderer</div><div style=\"font-size:12px;color:#14532d;margin-top:2px;\">Escaping &amp; sanitization</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px;font-weight:700;font-size:13px;\">Chat Interface</div></div><div><div style=\"color:#64748b;font-weight:700;margin-bottom:4px;\">↓</div><div style=\"font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px;\">HTML / CSS / JS</div><div style=\"background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:12px 10px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">🛡 Sandboxed iframe</div><div style=\"font-size:12px;color:#14532d;margin-top:2px;\">Isolation &amp; restricted permissions</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px;font-weight:700;font-size:13px;\">Live Website Preview</div></div></div></div><ul><li><strong>Security:</strong> Use <code>textContent</code> or a sanitized Markdown renderer instead of inserting raw model HTML.</li><li><strong>Performance:</strong> Buffer short updates and render at a reasonable cadence to avoid excessive layout work.</li><li><strong>Access:</strong> Provide a stop control and avoid announcing every token to screen readers.</li></ul><p><strong>Remember:</strong> Streamed content is untrusted output just like a completed answer.</p>"
      ]
    ]
  },
  {
    "title": "Perceived latency reduction",
    "questions": [
      [
        "Why does streaming make a response feel faster?",
        "<p><strong>Streaming</strong> makes a response feel faster by delivering output <strong>incrementally as it is generated</strong>, instead of waiting for the complete response. It reduces <strong>perceived latency</strong>, even if the total generation time remains the same.</p><ul><li><strong>Metric:</strong> Measure time to first meaningful content (TTFT) as well as total completion time.</li><li><strong>Limitation:</strong> Streaming does not necessarily reduce total generation time.</li><li><strong>UX:</strong> Show activity, allow cancellation, and make completion state clear.</li></ul><p><strong>Remember:</strong> Perceived responsiveness and full-request latency are different metrics.</p>"
      ]
    ]
  },
  {
    "title": "Exponential backoff with jitter",
    "questions": [
      [
        "How should retries handle temporary provider failures?",
        "<p><strong>1. Definition:</strong> A <strong>retry mechanism</strong> allows the backend to automatically resend a failed request when an LLM provider experiences a temporary failure. Instead of immediately returning an error to the user, backend kuch time wait karke request dobara bhejta hai.</p><p><strong>2. Real-Life Analogy:</strong> Imagine tum kisi ko phone karte ho, lekin line busy hai:</p><ul><li><strong>Pehli baar:</strong> 1 second wait karke call karo.</li><li><strong>Dusri baar:</strong> 2 seconds wait karo.</li><li><strong>Teesri baar:</strong> 4 seconds wait karo.</li><li>Agar phir bhi unsuccessful hai, toh calling stop karo.</li></ul><p>Is approach ko <strong>Exponential Backoff</strong> kehte hain.</p><ul><li><strong>Formula:</strong> A common delay (with random jitter) is a random value between <code>0</code> and <code>min(cap, base × 2^attempt)</code>.</li><li><strong>Guidance:</strong> Respect <code>Retry-After</code> and use maximum attempts plus an overall deadline.</li><li><strong>Scope:</strong> Avoid retrying invalid input, authentication failures, or non-idempotent actions blindly.</li></ul><p><strong>Remember:</strong> Coordinate application and SDK retries so they do not multiply unexpectedly.</p>"
      ]
    ]
  },
  {
    "title": "Respect provider quotas",
    "questions": [
      [
        "How can an application prevent a burst from exhausting shared limits?",
        "<p><strong>1. Definition:</strong> An application can prevent sudden bursts of requests from exhausting shared API limits by using:</p><ol><li><strong>Rate limiting:</strong> Caps how many requests a user can send per window.</li><li><strong>Request queues:</strong> Buffers excess requests to process smoothly.</li><li><strong>Concurrency control:</strong> Limits how many requests run at the same time.</li></ol><p>Isse ek single user ya sudden traffic spike saare available resources consume nahi kar pata.</p><p><strong>2. Example:</strong> Suppose tumhare chatbot ki LLM provider limit <strong>100 RPM</strong> hai aur User A suddenly <strong>150 requests</strong> bhej deta hai.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:6px;\"><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:8px;\"><div style=\"font-weight:700;font-size:13px;\">👤 User A</div><div style=\"font-size:12px;color:#475569;\">150 requests</div></div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:8px;\"><div style=\"font-weight:700;font-size:13px;\">👤 User B</div><div style=\"font-size:12px;color:#475569;\">10 requests</div></div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:8px;\"><div style=\"font-weight:700;font-size:13px;\">👤 User C</div><div style=\"font-size:12px;color:#475569;\">5 requests</div></div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#eff6ff;border:1.5px solid #60a5fa;border-radius:10px;padding:10px 12px;\"><div style=\"font-weight:700;font-size:13.5px;color:#1e3a8a;\">Per-User Rate Limiter</div><div style=\"font-size:12px;color:#334155;margin:2px 0 8px;\">Maximum 20 requests/minute per user</div><div style=\"display:flex;justify-content:center;gap:6px;flex-wrap:wrap;font-size:11.5px;font-weight:700;\"><span style=\"background:#dcfce7;color:#166534;padding:2px 9px;border-radius:999px;\">A: 20 allowed</span><span style=\"background:#dcfce7;color:#166534;padding:2px 9px;border-radius:999px;\">B: 10 allowed</span><span style=\"background:#dcfce7;color:#166534;padding:2px 9px;border-radius:999px;\">C: 5 allowed</span><span style=\"background:#fee2e2;color:#991b1b;padding:2px 9px;border-radius:999px;\">130 rejected or deferred</span></div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 12px;\"><div style=\"font-weight:700;font-size:13.5px;\">Request Queue</div><div style=\"font-size:12px;color:#475569;margin:2px 0 6px;\">Manages waiting requests</div><div style=\"display:flex;justify-content:center;gap:5px;\"><span style=\"width:10px;height:10px;border-radius:3px;background:#10b981;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#10b981;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#10b981;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#94a3b8;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#94a3b8;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#94a3b8;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#94a3b8;\"></span><span style=\"width:10px;height:10px;border-radius:3px;background:#94a3b8;\"></span></div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 12px;\"><div style=\"font-weight:700;font-size:13.5px;\">Concurrency Controller</div><div style=\"font-size:12px;color:#475569;\">Limits simultaneous requests</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:10px 12px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">Global Rate Limiter → LLM Provider</div><div style=\"font-size:12px;color:#14532d;\">Enforces shared RPM and TPM limits</div></div></div><p><strong>Remember:</strong> Provider quotas and your own user-facing rate limits solve different problems.</p>"
      ]
    ]
  },
  {
    "title": "Queue-based request management",
    "questions": [
      [
        "When should API requests go through a queue?",
        "<p><strong>1. Definition:</strong> An <strong>API request queue</strong> temporarily holds requests until the backend has enough resources or available capacity to process them. Queue tab use karni chahiye jab backend incoming requests ko immediately process nahi kar sakta ya task ko background mein execute karna better ho.</p><p><strong>2. Real-Life Analogy:</strong> Imagine ek hospital mein <strong>3 doctors</strong> hain aur <strong>20 patients</strong> aa jaate hain:</p><ul><li><strong>3 patients</strong> immediately attend honge.</li><li>Remaining <strong>17 patients</strong> waiting queue mein rahenge.</li><li>Jaise hi koi doctor free hoga, next patient ko attend karega.</li></ul><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"text-align:left;font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;\">Incoming requests</div><div style=\"display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;margin-bottom:6px;\"><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">1</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">2</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">3</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">4</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">5</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">6</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">7</div><div style=\"background:#0f172a;color:#fff;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">8</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#fffbeb;border:1.5px solid #fcd34d;border-radius:10px;padding:10px 12px;text-align:left;\"><div style=\"font-weight:700;font-size:13.5px;color:#78350f;margin-bottom:6px;\">Request Queue</div><div style=\"display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;text-align:center;\"><div style=\"background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">4</div><div style=\"background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">5</div><div style=\"background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">6</div><div style=\"background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">7</div><div style=\"background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;border-radius:6px;padding:6px 0;font-weight:700;font-size:13px;\">8</div></div><div style=\"font-size:12px;color:#78350f;margin-top:6px;\">5 requests waiting for available capacity</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;\"><div style=\"background:#f0fdf4;border:1.5px solid #4ade80;border-radius:10px;padding:10px 6px;\"><div style=\"font-weight:700;font-size:13px;color:#166534;\">Worker 1</div><div style=\"font-size:12px;color:#334155;margin:2px 0 4px;\">Request 1</div><span style=\"font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#15803d;\">Processing</span></div><div style=\"background:#f0fdf4;border:1.5px solid #4ade80;border-radius:10px;padding:10px 6px;\"><div style=\"font-weight:700;font-size:13px;color:#166534;\">Worker 2</div><div style=\"font-size:12px;color:#334155;margin:2px 0 4px;\">Request 2</div><span style=\"font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#15803d;\">Processing</span></div><div style=\"background:#f0fdf4;border:1.5px solid #4ade80;border-radius:10px;padding:10px 6px;\"><div style=\"font-weight:700;font-size:13px;color:#166534;\">Worker 3</div><div style=\"font-size:12px;color:#334155;margin:2px 0 4px;\">Request 3</div><span style=\"font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#15803d;\">Processing</span></div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px;font-weight:700;font-size:14px;\">LLM Provider</div></div><ul><li><strong>Jobs:</strong> Store a stable ID, input reference, deadline, and retry state.</li><li><strong>Workers:</strong> Limit concurrency and acknowledge only after the result is durably recorded.</li><li><strong>Reliability:</strong> Use deduplication and dead-letter handling for repeated failures.</li></ul><p><strong>Remember:</strong> Queue delivery can repeat, so job processing should be idempotent where possible.</p>"
      ]
    ]
  },
  {
    "title": "Circuit breaker pattern",
    "questions": [
      [
        "How does a circuit breaker help during a provider outage?",
        "<p><strong>1. Definition:</strong> A <strong>Circuit Breaker</strong> is a fault-tolerance mechanism that temporarily stops sending requests to a failing service or API, preventing unnecessary failures and resource consumption.</p><p><strong>2. Real-Life Analogy:</strong> Imagine tumhare ghar mein <strong>MCB</strong> lagi hui hai:</p><ul><li><strong>Normal electricity supply</strong> → MCB electricity flow hone deti hai.</li><li><strong>Electrical fault</strong> → MCB supply disconnect kar deti hai.</li><li><strong>Problem resolve hone par</strong> → Supply restore ki ja sakti hai.</li></ul><p>API circuit breaker bhi failing provider ko temporarily requests bhejna band kar deta hai.</p><p><strong>Example:</strong> Suppose tumhara chatbot OpenAI API use karta hai aur provider continuously <code>503 Service Unavailable</code> return kar raha hai. Circuit breaker ki <strong>3 states</strong> hoti hain:</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;\"><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#166534;margin-bottom:2px;\">✅ Closed — Normal Operation</div><div style=\"font-size:12.5px;color:#334155;margin-bottom:8px;\">Requests normally provider ko bheji jaati hain.</div><div style=\"display:flex;align-items:center;justify-content:center;gap:8px;\"><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:600;font-size:13px;\">Backend</div><span style=\"color:#16a34a;font-weight:700;\">→</span><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:600;font-size:13px;\">Provider</div></div></div><div style=\"text-align:center;margin:6px 0;font-size:12px;color:#475569;\"><div style=\"font-weight:700;line-height:1;\">↓</div><div>Failure threshold reached (e.g. 5 failures)</div></div><div style=\"background:#fef2f2;border:1.5px solid #ef4444;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#991b1b;margin-bottom:2px;\">⊘ Open — Requests Blocked</div><div style=\"font-size:12.5px;color:#334155;margin-bottom:8px;\">Provider ko temporarily requests nahi bheji jaati.</div><div style=\"display:flex;align-items:center;justify-content:center;gap:8px;\"><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:600;font-size:13px;\">Backend</div><span style=\"color:#dc2626;font-weight:700;\">→ ⊘</span><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:600;font-size:13px;\">Provider</div></div></div><div style=\"text-align:center;margin:6px 0;font-size:12px;color:#475569;\"><div style=\"font-weight:700;line-height:1;\">↓</div><div>Cooldown completed (e.g. 30 seconds)</div></div><div style=\"background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:14px;color:#92400e;margin-bottom:2px;\">⚠ Half-Open — Testing Recovery</div><div style=\"font-size:12.5px;color:#334155;\">Limited test requests provider ko bheji jaati hain.</div></div><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px;text-align:center;\"><div><div style=\"color:#16a34a;font-weight:700;\">↓</div><span style=\"display:inline-block;margin:3px 0;padding:2px 10px;border-radius:999px;background:#dcfce7;color:#15803d;font-size:11.5px;font-weight:700;\">Success</span><div style=\"font-size:13px;font-weight:600;color:#0f172a;\">Return to Closed</div></div><div><div style=\"color:#dc2626;font-weight:700;\">↓</div><span style=\"display:inline-block;margin:3px 0;padding:2px 10px;border-radius:999px;background:#fee2e2;color:#b91c1c;font-size:11.5px;font-weight:700;\">Failure</span><div style=\"font-size:13px;font-weight:600;color:#0f172a;\">Return to Open</div></div></div></div><ul><li><strong>Closed:</strong> Send calls and observe failures against a defined threshold.</li><li><strong>Open:</strong> Fail fast or use a permitted fallback during a cooldown.</li><li><strong>Half-open:</strong> Allow limited probes and restore traffic only after recovery.</li></ul><p>Open state mein backend configured fallback provider use kar sakta hai ya user ko immediately error return kar sakta hai.</p><p><strong>Retry vs Circuit Breaker</strong></p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Retry</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Circuit Breaker</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Failed request dobara bhejta hai</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Failing provider ko new requests bhejna temporarily rokta hai</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Handles temporary failures</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Handles sustained failures</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Attempts recovery</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Prevents cascading failures</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Request-level protection</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Service-level protection</td></tr></tbody></table></div><p><strong>Remember:</strong> Count relevant dependency failures rather than treating user validation errors as an outage.</p>"
      ]
    ]
  },
  {
    "title": "Log token usage per user/feature",
    "questions": [
      [
        "What usage data supports reliable cost control?",
        "<p>Record provider-reported token and request usage with the tenant, feature, and configuration.</p><ul><li><strong>Breakdown:</strong> Track input, output, cached tokens, and other billed units when available.</li><li><strong>Estimation:</strong> Apply the correct versioned prices for the actual model and billing category.</li><li><strong>Privacy:</strong> Prefer metadata and redacted content with defined retention.</li></ul><p><strong>Remember:</strong> Cost attribution must survive model changes and failed requests.</p>"
      ]
    ]
  },
  {
    "title": "GPT-3.5 vs GPT-4 routing by task complexity",
    "questions": [
      [
        "How should cost-based model routing work today?",
        "<p>The roadmap's GPT-3.5 versus GPT-4 pair illustrates a general pattern: route to a cheaper adequate model and escalate when justified.</p><ul><li><strong>Selection:</strong> Use configured, supported model IDs and evaluate them on the real task.</li><li><strong>Routing:</strong> Use explicit task criteria or a tested classifier rather than unreliable self-reported confidence alone.</li><li><strong>Quality:</strong> Measure escalation rate, final success, latency, and total cost including retries.</li></ul><p><strong>Remember:</strong> A cheaper call is not cheaper if it creates more failures.</p>"
      ]
    ]
  },
  {
    "title": "Prompt compression - whitespace and summaries",
    "questions": [
      [
        "Is stripping whitespace a safe universal cost optimization?",
        "<p>No; compression should remove redundancy without changing code, tables, or task-critical meaning.</p><ul><li><strong>Tokenization:</strong> Whitespace changes do not have a predictable universal relationship to token counts.</li><li><strong>Context:</strong> Prefer selecting relevant evidence and concise instructions.</li><li><strong>Evaluation:</strong> Verify behavior and token savings with the actual tokenizer and test set.</li></ul><p><strong>Remember:</strong> Preserve semantics before optimizing prompt length.</p>"
      ]
    ]
  },
  {
    "title": "Caching with SHA-256 fingerprinting",
    "questions": [
      [
        "What should be included in a response-cache key?",
        "<p>Hash a canonical representation of every input that can affect the authorized result.</p><ul><li><strong>Fields:</strong> Include model, prompt version, parameters, schema, messages, and relevant source versions.</li><li><strong>Isolation:</strong> Include tenant or access scope and apply authorization before returning a cached answer.</li><li><strong>Invalidation:</strong> Set a suitable TTL and expire entries when source data or permissions change.</li></ul><p><strong>Remember:</strong> SHA-256 creates a fingerprint, not encryption or access control.</p><pre><code class=\"language-python\">import hashlib\nimport json\n\ndef cache_key(request, tenant_id, prompt_version, source_version):\n    payload = {\n        &quot;tenant&quot;: tenant_id,\n        &quot;prompt_version&quot;: prompt_version,\n        &quot;source_version&quot;: source_version,\n        &quot;request&quot;: request,  # Include model, settings, schema, and messages.\n    }\n    canonical = json.dumps(payload, sort_keys=True, separators=(&quot;,&quot;, &quot;:&quot;))\n    return hashlib.sha256(canonical.encode(&quot;utf-8&quot;)).hexdigest()\n\n# Authorize access before lookup; set TTL and invalidate on permission changes.</code></pre>"
      ]
    ]
  },
  {
    "title": "Async pipelines for non-realtime tasks",
    "questions": [
      [
        "How should an asynchronous LLM workflow report progress?",
        "<p>Return a job identifier quickly and process work separately from the interactive request.</p><ul><li><strong>Lifecycle:</strong> Store queued, running, succeeded, failed, and canceled states.</li><li><strong>Delivery:</strong> Expose authenticated polling or verify webhook signatures before accepting completion events.</li><li><strong>Recovery:</strong> Make retries bounded and record results durably before marking success.</li></ul><p><strong>Remember:</strong> A successful enqueue means accepted for processing, not completed.</p>"
      ]
    ]
  },
  {
    "title": "Error Handling & Fallback",
    "questions": [
      [
        "What is wrong with catching APIError before RateLimitError?",
        "<p>In SDKs where RateLimitError inherits from APIError, the broader handler catches it first and prevents the intended rate-limit path.</p><ul><li><strong>Order:</strong> Catch specific exceptions before their parent classes.</li><li><strong>Coverage:</strong> Handle exceptions raised inside fallback calls too; sibling except clauses do not catch those failures.</li><li><strong>Policy:</strong> Use bounded retries and authorized, compatible cached or alternate-model results.</li></ul><p><strong>Remember:</strong> Preserve failure categories instead of hiding every error behind an apparently successful answer.</p><pre><code class=\"language-python\"># Illustrative server-side control flow; SDK exception types vary.\n# Helpers must enforce deadlines, authorization, and compatible output schemas.\nfrom openai import APIError, RateLimitError\n\ndef answer(prompt):\n    try:\n        return call_primary_with_bounded_retries(prompt)\n    except RateLimitError:  # Specific exception before APIError.\n        cached = get_authorized_fresh_cache(prompt)\n        return cached if cached is not None else SERVICE_UNAVAILABLE\n    except APIError as error:\n        if not is_transient(error) or not fallback_allowed(prompt):\n            return SERVICE_UNAVAILABLE\n        try:\n            return call_compatible_fallback(prompt)\n        except APIError:\n            return SERVICE_UNAVAILABLE\n\n# Unexpected programming errors go to the server error handler and monitoring.</code></pre>"
      ]
    ]
  },
  {
    "title": "Fallback safety and compatibility",
    "questions": [
      [
        "What should be checked before switching to a fallback provider?",
        "<p>A fallback must preserve the task contract and the user's data-handling requirements.</p><ul><li><strong>Capability:</strong> Verify context, modality, tools, output schema, and quality requirements.</li><li><strong>Permission:</strong> Do not send data to an alternate provider unless the application's policy allows it.</li><li><strong>Honesty:</strong> Distinguish stale cached content, partial results, and service-unavailable responses.</li></ul><p><strong>Remember:</strong> Fallback is a designed product behavior, not just another API call.</p>"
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
    const isDoLater = /\(do later\)/i.test(question);
    if (isDoLater) {
      detail.style.cssText = 'border-color: rgba(220, 38, 38, 0.55); background: rgba(220, 38, 38, 0.08);';
    }
    const qNumberStyle = isDoLater ? ' style="background: rgba(220, 38, 38, 0.18); color: #dc2626;"' : '';
    const qTextStyle = isDoLater ? ' style="color: #dc2626;"' : '';
    detail.innerHTML = `<summary><span class="q-number"${qNumberStyle}>${String(number).padStart(2, '0')}</span><span${qTextStyle}>${escapeText(question)}</span></summary><div class="answer">${answer}</div>`;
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
