const topics = [
  {
    "title": "What is MCP - Anthropic's open standard for AI-tool connectivity",
    "questions": [
      [
        "What problem does the Model Context Protocol solve?",
        "<p><strong>Model Context Protocol (MCP)</strong> is an open standard that allows AI applications to connect with external tools, data sources, and services through a standardized communication protocol. It solves the problem of building separate custom integrations for every AI application and external service.</p><p>Imagine tum ek AI chatbot bana rahe ho, jise connect karna hai:</p><ul><li>GitHub se code read karne ke liye.</li><li>PostgreSQL se data fetch karne ke liye.</li><li>Slack se messages read karne ke liye.</li><li>Google Drive se documents access karne ke liye.</li></ul><p><strong>Without MCP:</strong> Har integration ke liye alag custom connector banana padega.</p><p><strong>With MCP:</strong> AI application ek standardized protocol use karke different MCP servers se communicate kar sakti hai.</p><p><strong>LLM ko kaise pata chalta hai ki kaunsa tool available hai?</strong> MCP standardized methods provide karta hai:</p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">MCP Method</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Purpose</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><code>tools/list</code></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Available tools discover karna</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><code>tools/call</code></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Kisi tool ko execute karna</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><code>resources/list</code></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Available data sources discover karna</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><code>resources/read</code></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Data read karna</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><code>prompts/list</code></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Available prompt templates discover karna</td></tr></tbody></table></div>"
      ]
    ]
  },
  {
    "title": "MCP vs function calling vs tool use",
    "questions": [
      [
        "How is MCP different from model function calling?",
        "<p><strong>Function Calling</strong> allows an LLM to select a tool and generate structured arguments for calling that tool. <strong>Model Context Protocol (MCP)</strong> standardizes how AI applications discover, access, and communicate with external tools and data sources. Both are complementary, not replacements for each other.</p><p><strong>Analogy:</strong> Imagine a restaurant:</p><ul><li><strong>Function Calling:</strong> Customer decides which dish to order and specifies the quantity.</li><li><strong>MCP:</strong> Standardized system through which orders are communicated to different kitchens.</li></ul><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:12px 0;color:#0f172a;\"><svg viewBox=\"0 0 640 315\" width=\"100%\" style=\"display:block;max-width:640px;margin:0 auto;font-family:system-ui,-apple-system,sans-serif;\"><text x=\"12\" y=\"20\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">Without MCP</text><line x1=\"150\" y1=\"86\" x2=\"440\" y2=\"50\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"86\" x2=\"440\" y2=\"95\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"86\" x2=\"440\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><rect x=\"215\" y=\"76\" width=\"158\" height=\"26\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"294\" y=\"93\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#334155\">Custom integrations</text><rect x=\"18\" y=\"56\" width=\"132\" height=\"60\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><text x=\"84\" y=\"91\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">AI App</text><rect x=\"440\" y=\"30\" width=\"176\" height=\"38\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"54\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">GitHub</text><rect x=\"440\" y=\"76\" width=\"176\" height=\"38\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"100\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Google Drive</text><rect x=\"440\" y=\"122\" width=\"176\" height=\"38\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"146\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Database</text><line x1=\"12\" y1=\"174\" x2=\"628\" y2=\"174\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><text x=\"12\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">With MCP</text><line x1=\"140\" y1=\"250\" x2=\"212\" y2=\"250\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"370\" y1=\"250\" x2=\"405\" y2=\"250\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"405\" y1=\"214\" x2=\"405\" y2=\"290\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"405\" y1=\"214\" x2=\"440\" y2=\"214\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"405\" y1=\"250\" x2=\"440\" y2=\"250\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"405\" y1=\"290\" x2=\"440\" y2=\"290\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><rect x=\"18\" y=\"222\" width=\"122\" height=\"56\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><text x=\"79\" y=\"255\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">AI App</text><rect x=\"212\" y=\"214\" width=\"158\" height=\"72\" rx=\"11\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"291\" y=\"245\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#166534\">MCP</text><text x=\"291\" y=\"266\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#15803d\">Common protocol</text><rect x=\"440\" y=\"196\" width=\"176\" height=\"36\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"219\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">GitHub</text><rect x=\"440\" y=\"236\" width=\"176\" height=\"36\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"259\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Google Drive</text><rect x=\"440\" y=\"274\" width=\"176\" height=\"36\" rx=\"9\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"528\" y=\"297\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Database</text></svg></div><p><strong>Technical Working</strong></p><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0;\"><div style=\"background:#ffffff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px;color:#0f172a;text-align:center;\"><div style=\"font-weight:700;font-size:13px;color:#991b1b;margin-bottom:8px;\">Without MCP</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">User Query</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">LLM</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">Function Call + Arguments</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">Application Backend</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#fef2f2;border:1px solid #fca5a5;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;color:#991b1b;\">Custom GitHub Integration</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">GitHub API</div></div><div style=\"background:#ffffff;border:1.5px solid #22c55e;border-radius:10px;padding:12px;color:#0f172a;text-align:center;\"><div style=\"font-weight:700;font-size:13px;color:#166534;margin-bottom:8px;\">With MCP</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">User Query</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">LLM</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">Function Call + Arguments</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#eff6ff;border:1px solid #93c5fd;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;color:#1e3a8a;\">MCP Client</div><div style=\"color:#16a34a;font-size:11.5px;font-weight:700;\">↕ MCP Protocol</div><div style=\"background:#f0fdf4;border:1px solid #86efac;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;color:#166534;\">MCP Server</div><div style=\"color:#64748b;font-weight:700;\">↓</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px;font-size:12.5px;font-weight:600;\">GitHub API</div></div></div><p>MCP server tools expose karta hai, MCP client unhe discover karta hai, aur LLM function calling ke through appropriate tool select kar sakta hai.</p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Feature</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Function Calling</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">MCP</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Purpose</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Tool selection and argument generation</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Standardized external integration</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Level</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Model interface</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Application communication protocol</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Tool discovery</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Application supplies tool definitions</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Standardized discovery</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Execution</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Application handles execution</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">MCP server handles exposed tool execution</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Reusability</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Depends on implementation</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Designed for reusable integrations</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Scope</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Primarily tools</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Tools, resources and prompts</td></tr></tbody></table></div><div style=\"background:#fffbeb;border-left:4px solid #f59e0b;border-radius:8px;padding:10px 14px;margin:12px 0;color:#78350f;\"><strong>Note:</strong> Haan, MCP use karne ke baad bhi tools ki zarurat hoti hai. MCP tools ko replace nahi karta, unhe expose, discover aur execute karne ka standardized mechanism provide karta hai.</div>"
      ]
    ]
  },
  {
    "title": "MCP Servers - resources, tools, prompts",
    "questions": [
      [
        "What are MCP resources, tools, and prompts?",
        "<p>MCP provides three primary capabilities: <strong>Resources</strong>, <strong>Tools</strong>, and <strong>Prompts</strong>.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:12px 0;color:#0f172a;text-align:center;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:10px;font-weight:700;font-size:14.5px;\">MCP Server</div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px;\"><div style=\"background:#eff6ff;border:1.5px solid #3b82f6;border-radius:10px;padding:12px 8px;\"><div style=\"font-size:20px;margin-bottom:4px;\">📄</div><div style=\"font-weight:700;font-size:14px;color:#1e3a8a;\">Resources</div><div style=\"font-size:12px;color:#1e40af;margin:2px 0;\">Read data</div><div style=\"font-size:12px;font-weight:600;color:#0f172a;\">README.md</div></div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:10px;padding:12px 8px;\"><div style=\"font-size:20px;margin-bottom:4px;\">🔧</div><div style=\"font-weight:700;font-size:14px;color:#166534;\">Tools</div><div style=\"font-size:12px;color:#15803d;margin:2px 0;\">Execute actions</div><div style=\"font-size:12px;font-weight:600;color:#0f172a;\">Create issue</div></div><div style=\"background:#f5f3ff;border:1.5px solid #8b5cf6;border-radius:10px;padding:12px 8px;\"><div style=\"font-size:20px;margin-bottom:4px;\">💬</div><div style=\"font-weight:700;font-size:14px;color:#5b21b6;\">Prompts</div><div style=\"font-size:12px;color:#6d28d9;margin:2px 0;\">Guide workflows</div><div style=\"font-size:12px;font-weight:600;color:#0f172a;\">Code review</div></div></div></div><p><strong>1. Resources — Read Information</strong></p><p>Resources expose data that an AI application can access and provide as context to the LLM.</p><ul><li>Files and documents</li><li>Database schemas</li><li>Source code</li><li>Application logs</li></ul><pre><code>file:///project/README.md</code></pre><p><strong>Simple meaning:</strong> AI ko information provide karna.</p><p><strong>2. Tools — Perform Actions</strong></p><p>Tools are executable functions that an AI application can invoke when the LLM needs to perform an operation.</p><ul><li>Send an email</li><li>Search GitHub repositories</li><li>Execute a database query</li><li>Create a Jira ticket</li></ul><pre><code>create_github_issue(title, description)</code></pre><p><strong>Simple meaning:</strong> AI se koi kaam karwana.</p><p><strong>3. Prompts — Reusable Instructions</strong></p><p>Prompts are predefined, reusable templates that help users initiate specific AI workflows.</p><ul><li>Code review prompt</li><li>Document summarization prompt</li><li>Security audit prompt</li></ul><pre><code>Review the following code for bugs,\nsecurity vulnerabilities, and performance issues.\n\nCode: {source_code}</code></pre><p><strong>Simple meaning:</strong> AI ko predefined instructions dena.</p><div style=\"background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;padding:10px 14px;margin:12px 0;color:#1e3a8a;font-weight:700;\">Remember: Resources = Data, Tools = Actions, Prompts = Instructions.</div>"
      ]
    ]
  },
  {
    "title": "MCP Clients - Claude Desktop, IDEs, custom apps",
    "questions": [
      [
        "What is the relationship between an MCP host, client, and server?",
        "<p>The host owns the AI application experience; clients handle protocol communication with connected servers.</p><ul><li><strong>Host:</strong> Manages model interaction, user-facing decisions, and the application's access policy.</li><li><strong>Client:</strong> Communicates with an MCP server and negotiates supported capabilities.</li><li><strong>Server:</strong> Exposes a defined set of capabilities around a service or data source.</li></ul><p><strong>Remember:</strong> A desktop app, IDE, or custom backend may act as a host when it supports MCP.</p>"
      ]
    ]
  },
  {
    "title": "Building an MCP server in Python",
    "questions": [
      [
        "What are the steps to build an MCP server in Python?",
        "<p>Use a compatible official SDK release to define typed capabilities and run them over a supported transport.</p><ul><li><strong>Define:</strong> Start with a small operation with validated inputs and a predictable result.</li><li><strong>Implement:</strong> Connect the handler to application logic while enforcing authentication, authorization, and resource limits.</li><li><strong>Test:</strong> Use a compatible client to check discovery, valid calls, invalid inputs, errors, and cancellation.</li></ul><p><strong>Remember:</strong> Pin the SDK version and follow its matching examples; an exposed function still needs access controls.</p><p><a href=\"https://github.com/modelcontextprotocol/python-sdk\" target=\"_blank\" rel=\"noopener noreferrer\">Official MCP Python SDK and examples</a></p>"
      ]
    ]
  },
  {
    "title": "Building an MCP server in TypeScript",
    "questions": [
      [
        "What changes when building an MCP server in TypeScript?",
        "<p>The protocol concepts stay the same, while the SDK APIs and runtime conventions differ.</p><ul><li><strong>Contracts:</strong> Define input schemas and validate them at runtime rather than relying only on TypeScript's static types.</li><li><strong>Execution:</strong> Register handlers, await asynchronous work correctly, and return supported result types.</li><li><strong>Deployment:</strong> Choose a supported transport and handle startup, errors, shutdown, and secret injection deliberately.</li></ul><p><strong>Remember:</strong> Type checking improves development but does not validate an untrusted network request by itself.</p><p><a href=\"https://github.com/modelcontextprotocol/typescript-sdk\" target=\"_blank\" rel=\"noopener noreferrer\">Official MCP TypeScript SDK and examples</a></p>"
      ]
    ]
  },
  {
    "title": "Connecting MCP to databases, APIs, file systems",
    "questions": [
      [
        "How should MCP connect to a database, API, or file system?",
        "<p>Wrap narrowly scoped operations around the underlying service rather than exposing unrestricted access.</p><ul><li><strong>Database:</strong> Prefer constrained queries or named operations with parameterized inputs and tenant checks.</li><li><strong>API:</strong> Allowlist upstream destinations and limit credentials, timeouts, response sizes, and spending.</li><li><strong>Files:</strong> Resolve paths inside authorized roots and prevent traversal or unintended access to other directories.</li></ul><p><strong>Remember:</strong> The connector should enforce the same permission boundary as the underlying application.</p>"
      ]
    ]
  },
  {
    "title": "MCP for multi-agent systems",
    "questions": [
      [
        "How can multiple agents share MCP-backed capabilities?",
        "<p>Give each agent only the tool and resource access needed for its assigned responsibility.</p><ul><li><strong>Isolation:</strong> Separate agent identity, tenant context, and permissions even when the server is shared.</li><li><strong>Coordination:</strong> Use explicit state and action ownership to avoid duplicate writes or conflicting operations.</li><li><strong>Tracing:</strong> Attribute every call to the responsible run, agent, user, and resource scope.</li></ul><p><strong>Remember:</strong> Sharing a server does not require giving every agent identical privileges.</p>"
      ]
    ]
  },
  {
    "title": "Security considerations in MCP",
    "questions": [
      [
        "What security boundaries matter for MCP integrations?",
        "<p>Treat servers, descriptions, tool arguments, and returned content according to explicit trust and authorization rules.</p><ul><li><strong>Authorization:</strong> Validate identity, tenant scope, credentials, and requested resources on the server.</li><li><strong>Injection:</strong> Keep external content from overriding application instructions or granting tool permissions.</li><li><strong>Operations:</strong> Review server sources, scope secrets, record safe audit metadata, and enforce limits on each call.</li></ul><p><strong>Remember:</strong> MCP connectivity is not blanket permission to access every resource a server can reach.</p>"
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
