const topics = [
  {
    "title": "No single model is best for all tasks",
    "questions": [
      [
        "Why is no single language model best for every task?",
        "<p>No single language model is best for every task because different models are designed and optimized for different capabilities, such as reasoning, coding, speed, accuracy, and cost efficiency.</p><p>No single language model is best for every task because models have different training data, architectures, optimization objectives, and trade-offs between accuracy, latency, and cost. Production systems should select models based on task-specific requirements rather than relying on a single model.</p>"
      ]
    ]
  },
  {
    "title": "Cost optimization - use expensive models only when needed",
    "questions": [
      [
        "How does multi-model routing reduce cost without sacrificing required quality?",
        "<p>Multi-model routing reduces cost by sending each request to the cheapest model capable of meeting its required quality level, instead of using an expensive model for every request.</p><p>Multi-model routing reduces cost by directing simple tasks to cheaper models and complex tasks to more capable models. Quality thresholds, validation, and fallback mechanisms ensure that each request meets its required quality standard without unnecessary inference expenditure.</p><p><strong>Types of Model Routing</strong></p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Routing type</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">How it works</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Rule-based</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Uses predefined conditions and keywords</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>ML-based</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Uses a trained classifier to categorize queries</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>LLM-based</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Uses a lightweight LLM to understand query intent and complexity</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Hybrid</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Combines rules, ML classifiers and LLMs</td></tr></tbody></table></div>"
      ]
    ]
  },
  {
    "title": "Reliability - fallback when one provider is down",
    "questions": [
      [
        "How can multiple providers improve reliability?",
        "<p>Multiple providers improve reliability by eliminating dependency on a single AI provider. If one provider experiences an:</p><ol><li><strong>Outage</strong></li><li><strong>API timeout</strong></li><li><strong>Rate limit</strong></li><li><strong>High latency</strong></li></ol><p>the system automatically switches to another available provider.</p><p><strong>Key Mechanisms</strong></p><ul><li><strong>Automatic failover:</strong> Switch to another provider when one fails.</li><li><strong>Load balancing:</strong> Distribute traffic across providers.</li><li><strong>Health monitoring:</strong> Detect unhealthy providers.</li><li><strong>Circuit breaker:</strong> Temporarily stop sending requests to failing providers.</li></ul>"
      ]
    ]
  },
  {
    "title": "Latency - route to fastest model for simple queries",
    "questions": [
      [
        "How should a router optimize latency for simple queries?",
        "<p>A router should optimize latency by quickly identifying simple queries and forwarding them to faster, lightweight LLMs instead of expensive reasoning models.</p><p>The router itself can use hardcoded rules, a trained ML classifier, embedding-based classification, or a small LLM to determine query complexity while minimizing routing overhead.</p>"
      ]
    ]
  },
  {
    "title": "Compliance - some enterprise customers can't use certain providers",
    "questions": [
      [
        "How should enterprise provider restrictions affect routing?",
        "<p>Enterprise provider restrictions should act as mandatory constraints on model routing, ensuring that requests are sent only to providers approved by the organization. These restrictions take priority over cost, speed, and model performance.</p><p><strong>Analogy:</strong> A company employee cannot share confidential documents with any external service, even if that service is faster or cheaper. Similarly, a router cannot select an unauthorized LLM provider.</p><p>Suppose an organization has the following provider policies:</p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Provider</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Status</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Restriction</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Azure OpenAI</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><span style=\"display:inline-block;padding:2px 10px;border-radius:999px;background:#dcfce7;color:#166534;font-size:12px;font-weight:700;\">Approved</span></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Enterprise data</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Anthropic</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><span style=\"display:inline-block;padding:2px 10px;border-radius:999px;background:#ffedd5;color:#9a3412;font-size:12px;font-weight:700;\">Restricted</span></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Public data only</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Google Gemini</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><span style=\"display:inline-block;padding:2px 10px;border-radius:999px;background:#fee2e2;color:#991b1b;font-size:12px;font-weight:700;\">Blocked</span></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">No access</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Self-hosted Llama</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><span style=\"display:inline-block;padding:2px 10px;border-radius:999px;background:#dcfce7;color:#166534;font-size:12px;font-weight:700;\">Approved</span></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Sensitive data</td></tr></tbody></table></div>"
      ]
    ]
  },
  {
    "title": "Context window - route to Claude for long docs, GPT-4 for reasoning",
    "questions": [
      [
        "How should context-window requirements influence model selection?",
        "<p>Context-window requirements should act as a model selection constraint, ensuring that the selected model has enough token capacity to process the complete input and generate the required output.</p><p><strong>Analogy:</strong> Agar tumhe 500 pages ki book carry karni hai, toh ek small bag ki jagah sufficient capacity wala bag select karoge. Similarly, longer documents and conversations require models with sufficient context windows.</p><p><strong>Technical Working:</strong> The router calculates the total token requirement:</p><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;margin:10px 0;text-align:center;color:#0f172a;font-size:15px;\">\\(T_{\\text{required}} = T_{\\text{input}} + T_{\\text{reserved output}}\\)</div><p>Input tokens include:</p><ul><li>System prompt</li><li>User query</li><li>Conversation history</li><li>Retrieved documents (RAG)</li><li>Tool definitions and results</li></ul>"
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
