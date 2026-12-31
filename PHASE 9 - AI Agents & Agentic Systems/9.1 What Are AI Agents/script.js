const topics = [
  {
    "title": "9.1 — AI Agent Fundamentals",
    "questions": [
      [
        "What is an AI agent, and how do LLMs, tools, memory, and planning work together?",
        "<p>An AI agent is a system that uses an AI model to understand a goal, make decisions, perform actions using tools, and evaluate the results to accomplish that goal.</p><p>Ek normal LLM sirf response generate karta hai, jabki AI agent actions bhi perform kar sakta hai.</p><p><strong>Analogy</strong><br/>Imagine karo ek employee ko task diya: <em>Find suitable candidates for a Python Developer position.</em></p><ul><li><strong>LLM (Brain):</strong> Samajhta hai ki kya karna hai.</li><li><strong>Planning (Strategy):</strong> Task ko smaller steps mein divide karta hai.</li><li><strong>Tools (Hands):</strong> Database search, resume parser aur email API use karta hai.</li><li><strong>Memory (Notebook):</strong> Previous actions, candidate details aur results yaad rakhta hai.</li></ul><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px;\"><div style=\"font-weight:700;font-size:13.5px;\">User Goal</div><div style=\"font-size:12px;color:#475569;\">Find five suitable Python developers</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#faf5ff;border:1.5px solid #9333ea;border-radius:10px;padding:11px;\"><div style=\"font-size:17px;margin-bottom:2px;\">🧠</div><div style=\"font-weight:700;font-size:14px;color:#6b21a8;\">LLM — Decision Engine</div><div style=\"font-size:12px;color:#7e22ce;\">Understand, reason and decide</div></div><svg viewBox=\"0 0 540 42\" width=\"100%\" style=\"display:block;max-width:520px;margin:0 auto;\"><line x1=\"270\" y1=\"0\" x2=\"270\" y2=\"17\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"90\" y1=\"17\" x2=\"450\" y2=\"17\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"90\" y1=\"17\" x2=\"90\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.8\"/><polyline points=\"84,30 90,37 96,30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"270\" y1=\"17\" x2=\"270\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.8\"/><polyline points=\"264,30 270,37 276,30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"450\" y1=\"17\" x2=\"450\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.8\"/><polyline points=\"444,30 450,37 456,30\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.8\"/></svg><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;\"><div style=\"background:#eff6ff;border:1.5px solid #3b82f6;border-radius:9px;padding:10px 6px;\"><div style=\"font-size:15px;margin-bottom:2px;\">📋</div><div style=\"font-weight:700;font-size:13px;color:#1e3a8a;\">Planning</div><div style=\"font-size:11.5px;color:#1e40af;\">Choose next steps</div></div><div style=\"background:#ecfdf5;border:1.5px solid #10b981;border-radius:9px;padding:10px 6px;\"><div style=\"font-size:15px;margin-bottom:2px;\">🛠️</div><div style=\"font-weight:700;font-size:13px;color:#065f46;\">Tools</div><div style=\"font-size:11.5px;color:#047857;\">Execute actions</div></div><div style=\"background:#fffbeb;border:1.5px solid #f59e0b;border-radius:9px;padding:10px 6px;\"><div style=\"font-size:15px;margin-bottom:2px;\">🗄️</div><div style=\"font-weight:700;font-size:13px;color:#92400e;\">Memory</div><div style=\"font-size:11.5px;color:#b45309;\">Retain context</div></div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px;\"><div style=\"font-weight:700;font-size:13.5px;\">Observe Results</div><div style=\"font-size:12px;color:#475569;\">Check whether the goal is achieved</div></div><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px;\"><div style=\"font-size:14px;color:#475569;margin-bottom:2px;\">↻</div><div style=\"font-weight:700;font-size:13px;\">Incomplete</div><div style=\"font-size:11.5px;color:#475569;\">Return to LLM</div></div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:9px;padding:9px;\"><div style=\"font-size:14px;color:#16a34a;margin-bottom:2px;\">✓</div><div style=\"font-weight:700;font-size:13px;color:#166534;\">Complete</div><div style=\"font-size:11.5px;color:#15803d;\">Return final result</div></div></div></div><p><strong>Agent execution loop</strong></p><ol><li>User provides a goal.</li><li>LLM analyses the goal and available context.</li><li>Agent decides which action to perform.</li><li>Orchestrator executes the selected tool.</li><li>Tool returns the result.</li><li>LLM evaluates the result and decides the next action.</li><li>Loop continues until the goal is achieved or a stopping condition is reached.</li></ol><p>This is commonly called a <strong>Reason–Act–Observe loop</strong>.</p>"
      ],
      [
        "What is the difference between a chain and an agent, and when should you use each?",
        "<p><strong>1. Definition</strong></p><ul><li><strong>Chain:</strong> A sequence of predefined steps executed in a specific order to accomplish a task.</li><li><strong>Agent:</strong> A system where an LLM dynamically decides which actions or tools to use to accomplish a goal.</li></ul><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0;\"><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;color:#0f172a;text-align:center;\"><div style=\"font-weight:700;font-size:14px;margin-bottom:10px;\">Chain</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">User Input</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#0f172a;color:#ffffff;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Step 1</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#0f172a;color:#ffffff;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Step 2</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#0f172a;color:#ffffff;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Step 3</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f0fdf4;border:1.5px solid #22c55e;border-radius:8px;padding:8px;font-weight:700;font-size:13px;color:#166534;\">Output</div></div><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;color:#0f172a;text-align:center;\"><div style=\"font-weight:700;font-size:14px;margin-bottom:6px;\">Agent</div><svg viewBox=\"0 0 280 282\" width=\"100%\" style=\"display:block;max-width:270px;margin:0 auto;font-family:system-ui,-apple-system,sans-serif;\"><defs><marker id=\"agLoop\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#9333ea\"/></marker></defs><line x1=\"125\" y1=\"42\" x2=\"125\" y2=\"60\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"98\" x2=\"125\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"44\" y1=\"114\" x2=\"206\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"44\" y1=\"114\" x2=\"44\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"114\" x2=\"125\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"206\" y1=\"114\" x2=\"206\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"44\" y1=\"158\" x2=\"44\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"158\" x2=\"125\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"206\" y1=\"158\" x2=\"206\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"44\" y1=\"170\" x2=\"206\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"170\" x2=\"125\" y2=\"184\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"125\" y1=\"220\" x2=\"125\" y2=\"242\" stroke=\"#64748b\" stroke-width=\"1.6\"/><text x=\"134\" y=\"235\" font-size=\"10.5\" font-weight=\"600\" fill=\"#475569\">Done</text><polyline points=\"195,202 260,202 260,79 200,79\" fill=\"none\" stroke=\"#9333ea\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\" marker-end=\"url(#agLoop)\"/><rect x=\"55\" y=\"6\" width=\"140\" height=\"36\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"125\" y=\"29\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">User Goal</text><rect x=\"55\" y=\"60\" width=\"140\" height=\"38\" rx=\"9\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"1.6\"/><text x=\"125\" y=\"84\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#6b21a8\">LLM Decision</text><rect x=\"12\" y=\"126\" width=\"64\" height=\"32\" rx=\"7\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"44\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Tool A</text><rect x=\"93\" y=\"126\" width=\"64\" height=\"32\" rx=\"7\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"125\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Tool B</text><rect x=\"174\" y=\"126\" width=\"64\" height=\"32\" rx=\"7\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/><text x=\"206\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Tool C</text><rect x=\"55\" y=\"184\" width=\"140\" height=\"36\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"125\" y=\"207\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Observe Result</text><rect x=\"55\" y=\"242\" width=\"140\" height=\"34\" rx=\"8\" fill=\"#f0fdf4\" stroke=\"#22c55e\" stroke-width=\"1.5\"/><text x=\"125\" y=\"264\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#166534\">Output</text></svg></div></div><div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0;\"><div style=\"background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;color:#0f172a;\"><div style=\"font-weight:700;font-size:13.5px;margin-bottom:6px;\">Use a Chain when</div><ul style=\"margin:0;padding-left:18px;font-size:12.5px;line-height:1.55;\"><li>Steps are already known.</li><li>Predictability and reliability are important.</li><li>Low latency and cost are priorities.</li><li>Examples: resume parsing, standard RAG, document extraction, classification.</li></ul></div><div style=\"background:#ffffff;border:1.5px solid #9333ea;border-radius:12px;padding:12px;color:#0f172a;\"><div style=\"font-weight:700;font-size:13.5px;color:#6b21a8;margin-bottom:6px;\">Use an Agent when</div><ul style=\"margin:0;padding-left:18px;font-size:12.5px;line-height:1.55;\"><li>Steps cannot be fully determined beforehand.</li><li>Dynamic tool selection is required.</li><li>Results determine subsequent actions.</li><li>Examples: autonomous research, coding assistants, complex troubleshooting.</li></ul></div></div>"
      ],
      [
        "What are the different types of AI agents, and what are their advantages and limitations?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What are the key principles of Agentic AI: autonomy, goal-directedness, persistence, and adaptability?",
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
