const topics = [
  {
    "title": "9.2 — Agent Tools & Memory",
    "questions": [
      [
        "What are agent tools, and how do AI agents select and execute the appropriate tool dynamically?",
        "<p><strong>1. Definition</strong><br/>Agent tools are external functions or capabilities that allow an AI agent to interact with external systems, retrieve information, and perform actions beyond text generation.</p><p><strong>Examples:</strong></p><ul><li>Database queries</li><li>Web search</li><li>REST APIs</li><li>Python functions</li></ul><blockquote><strong>Key Rule:</strong> LLM decides what to do. Tool performs the actual action.</blockquote><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px;\"><div style=\"font-weight:700;font-size:13.5px;\">User Query</div><div style=\"font-size:12px;color:#475569;\">&quot;Find Python developers with 3 years of experience.&quot;</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#faf5ff;border:1.5px solid #9333ea;border-radius:10px;padding:10px;\"><div style=\"font-size:16px;margin-bottom:2px;\">🧠</div><div style=\"font-weight:700;font-size:13.5px;color:#6b21a8;\">LLM</div><div style=\"font-size:12px;color:#7e22ce;\">Query + available tool schemas</div></div><div style=\"color:#10b981;font-weight:800;font-size:15px;margin:3px 0;\">↓</div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;\"><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:9px 6px;opacity:0.78;\"><div style=\"font-size:14px;margin-bottom:2px;\">✉️</div><div style=\"font-weight:700;font-size:12.5px;\">Send Email</div><div style=\"font-size:11px;color:#64748b;\">Not selected</div></div><div style=\"background:#ecfdf5;border:1.8px solid #10b981;border-radius:9px;padding:9px 6px;\"><div style=\"font-size:14px;margin-bottom:2px;\">🗄️</div><div style=\"font-weight:700;font-size:12.5px;color:#065f46;\">Search Candidates</div><span style=\"display:inline-block;margin-top:3px;background:#d1fae5;color:#047857;font-size:10.5px;font-weight:700;padding:1px 8px;border-radius:999px;\">Selected</span></div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:9px 6px;opacity:0.78;\"><div style=\"font-size:14px;margin-bottom:2px;\">📅</div><div style=\"font-weight:700;font-size:12.5px;\">Schedule Interview</div><div style=\"font-size:11px;color:#64748b;\">Not selected</div></div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px;\"><div style=\"font-weight:700;font-size:13.5px;\">Application Runtime</div><div style=\"font-size:12px;color:#475569;\">Validates arguments and executes selected function</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:9px;padding:9px;\"><div style=\"font-weight:700;font-size:13.5px;color:#166534;\">Tool Result</div><div style=\"font-size:12px;color:#15803d;\">8 matching candidates found</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#faf5ff;border:1.5px solid #9333ea;border-radius:10px;padding:10px;\"><div style=\"font-weight:700;font-size:13.5px;color:#6b21a8;\">LLM</div><div style=\"font-size:12px;color:#7e22ce;\">Evaluate result, respond or call another tool</div></div></div><p><strong>Step 1: Define and register tools</strong><br/>Developer LLM ko available tools ke names, descriptions aur parameter schemas provide karta hai.</p><pre><code class=\"language-json\">{\n  \"name\": \"search_candidates\",\n  \"description\": \"Search candidates by skill and experience\",\n  \"parameters\": {\n    \"type\": \"object\",\n    \"properties\": {\n      \"skill\": { \"type\": \"string\" },\n      \"min_experience\": { \"type\": \"integer\" }\n    },\n    \"required\": [\"skill\", \"min_experience\"]\n  }\n}</code></pre><p>Tool description important hai because LLM isi information se samajhta hai ki tool kab use karna chahiye.</p><p><strong>Step 2: LLM selects the appropriate tool</strong><br/>LLM user query, conversation context aur available tool descriptions analyse karta hai. Based on this, it generates a structured tool call:</p><pre><code class=\"language-json\">{\n  \"name\": \"search_candidates\",\n  \"arguments\": {\n    \"skill\": \"Python\",\n    \"min_experience\": 3\n  }\n}</code></pre><p>Selection explicitly hardcode karna zaroori nahi hai. LLM dynamically tool aur arguments decide kar sakta hai.</p><p><strong>Step 3: Runtime executes the tool</strong><br/>Backend selected tool ko registered Python function ke saath map karta hai.</p><pre><code class=\"language-python\">tools = {\n    \"search_candidates\": search_candidates,\n    \"send_email\": send_email,\n    \"schedule_interview\": schedule_interview\n}\n\nresult = tools[tool_name](**validated_arguments)</code></pre><p>Production mein execution se pehle argument validation, authorization aur permission checks hote hain.</p><p><strong>Step 4: Return result to the LLM</strong><br/>Tool ka output LLM ko conversation context mein wapas provide kiya jata hai. LLM then decides whether to:</p><ul><li>Generate the final response.</li><li>Call another tool.</li><li>Retry with different arguments.</li><li>Request human clarification.</li></ul><p>This cycle continues until a stopping condition is reached.</p>"
      ],
      [
        "How do agents integrate web search, code execution, databases, file systems, external APIs, and MCP tools?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do in-context, external, entity, summary, and episodic memory work, and when should you use each?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you implement persistent memory for agents across multiple sessions?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "9.3 — Agent Planning & Reasoning",
    "questions": [
      [
        "What is the ReAct framework, and how does its reasoning, action, and observation loop work?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is the Plan-and-Execute architecture, and how does it differ from ReAct?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is Tree of Thoughts, and how does it explore multiple reasoning paths?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is MRKL architecture, and how does it combine LLM reasoning with external knowledge and specialized tools?",
        "<p><em>Answer coming soon.</em></p>"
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
      detail.style.borderColor = '#dc2626';
      detail.style.background = '#fef2f2';
    }
    detail.innerHTML = `<summary${isDoLater ? ' style="color:#b91c1c;"' : ''}><span class="q-number"${isDoLater ? ' style="background:#fee2e2;color:#b91c1c;"' : ''}>${String(number).padStart(2, '0')}</span><span>${escapeText(question)}</span></summary><div class="answer">${answer}</div>`;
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
