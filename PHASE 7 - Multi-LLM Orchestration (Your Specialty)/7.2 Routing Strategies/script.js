const topics = [
  {
    "title": "Task-Based Routing",
    "questions": [
      [
        "How do you implement task-based routing from the roadmap's model map?",
        "<p>Task-based routing is implemented by identifying the type of incoming task and mapping it to the most suitable model using a predefined model map.</p><p><strong>1. Define a Model Map</strong></p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Task</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Model category</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Classification</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Small LLM / ML classifier</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Summarization</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Fast general-purpose LLM</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Code generation</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Coding-optimized LLM</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Complex reasoning</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Advanced reasoning LLM</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Long document analysis</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Long-context LLM</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Image understanding</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Multimodal LLM</td></tr></tbody></table></div><div style=\"background:#f8fafc;border-left:4px solid #2563eb;border-radius:8px;padding:10px 14px;margin:12px 0;color:#0f172a;\"><strong>Short answer:</strong> Task-based routing is implemented by maintaining a model map that associates task categories with suitable models. A lightweight classifier identifies the incoming query's task type, and the router selects an eligible model based on its capabilities, context requirements, cost, latency, and enterprise policies.</div>"
      ]
    ]
  },
  {
    "title": "User tier check: free → cheap models, premium → GPT-4",
    "questions": [
      [
        "How should free and premium user tiers change model access?",
        "<p>Free and premium user tiers should determine which models, usage limits, and AI capabilities a user is authorized to access based on their subscription plan. This is known as <strong>tier-based model routing</strong>.</p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Feature</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Free Tier</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Premium Tier</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Lightweight models</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Available</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Available</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Advanced reasoning models</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Limited</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Higher access</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Context window allowance</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Smaller</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Larger</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Daily request limit</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Lower</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Higher</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Response priority</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Standard</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">High</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Multimodal capabilities</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Limited</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Extended</td></tr></tbody></table></div><p>Free and premium tiers should act as access-control constraints on model routing. The system should verify the user's subscription, enforce model permissions and usage quotas on the backend, and select the most suitable model from the authorized model pool.</p>"
      ]
    ]
  },
  {
    "title": "Token budget monitoring",
    "questions": [
      [
        "How do you monitor token budgets before and after a request?",
        "<p>Token budget monitoring involves estimating token consumption before sending an LLM request and recording actual token usage after receiving the response. This helps prevent budget overruns, context-window errors, and unexpected API costs.</p><p><strong>1. Before the Request — Pre-request Check</strong></p><ul><li>Count input tokens using a model-compatible tokenizer.</li><li>Reserve the maximum allowed output tokens.</li><li>Check the model's context-window limit.</li><li>Check the user's remaining token quota.</li><li>Estimate the maximum request cost.</li><li>Approve, reject, or modify the request.</li></ul><p><strong>2. After the Request — Post-request Tracking</strong></p><ul><li>Read actual input and output token usage from the provider's API response.</li><li>Calculate the actual request cost.</li><li>Deduct consumed tokens from the user's quota.</li><li>Release any unused reserved quota.</li><li>Record usage for monitoring and billing.</li></ul>"
      ]
    ]
  },
  {
    "title": "Dynamic routing based on monthly spend",
    "questions": [
      [
        "How should monthly spend change a routing policy?",
        "<p>Monthly spend should dynamically influence model routing by adjusting the available model pool based on how much of the allocated monthly budget has been consumed.</p><div style=\"background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;padding:10px 14px;margin:10px 0;color:#1e3a8a;font-weight:700;\">This is known as <u>budget-aware routing</u>.</div><p>Suppose an AI application has a monthly API budget of <strong>$1,000</strong>:</p><div style=\"margin:12px 0;\"><iframe src=\"./budget-aware-routing.html\" title=\"Budget-Aware Routing Interactive Illustration\" style=\"width:100%;height:300px;border:none;border-radius:12px;background:#ffffff;display:block;\"></iframe><div style=\"margin-top:6px;font-size:12.5px;\"><a href=\"./budget-aware-routing.html\" target=\"_blank\" rel=\"noopener\">Open interactive illustration in new tab ↗</a></div></div>"
      ]
    ]
  },
  {
    "title": "Cache hit rate optimization",
    "questions": [
      [
        "How can cache hit rate inform cost-based routing?",
        "<p>Cache hit rate indicates how frequently an application can reuse cached responses instead of making new LLM API calls. A higher cache hit rate reduces inference costs and latency, helping the router avoid unnecessary model calls.</p><p><strong>What is Cache Hit Rate?</strong></p><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;margin:10px 0;text-align:center;color:#0f172a;font-size:15px;\">\\(\\text{Cache Hit Rate} = \\dfrac{\\text{Cache Hits}}{\\text{Total Requests}} \\times 100\\)</div><ul><li><strong>Cache Hit:</strong> A valid cached response is available.</li><li><strong>Cache Miss:</strong> No suitable cached response is available, so an LLM call is required.</li></ul><p><strong>How Cache Hit Rate Influences Routing</strong></p><ul><li><strong>High hit rate:</strong> Lower overall inference expenditure.</li><li><strong>Low hit rate:</strong> Greater need for cost-efficient model selection.</li><li><strong>Repeated queries:</strong> Prioritize caching instead of repeated inference.</li><li><strong>Provider prompt caching:</strong> Prefer models with lower effective input-token costs when reusable prompt prefixes are available and quality requirements are satisfied.</li></ul>"
      ]
    ]
  },
  {
    "title": "Track response quality per model per task type",
    "questions": [
      [
        "How should response quality be tracked per model and task?",
        "<p>Record task-specific evaluation outcomes with the exact model and configuration used.</p><ul><li><strong>Metrics:</strong> Use schema validity, factual support, task accuracy, or execution results as appropriate.</li><li><strong>Segmentation:</strong> Compare models within task type, language, document size, and other meaningful workload groups.</li><li><strong>Drift:</strong> Re-evaluate when prompts, data, model versions, or serving settings change.</li></ul><p><strong>Remember:</strong> A single average score can hide serious failures on important request types.</p>"
      ]
    ]
  },
  {
    "title": "A/B testing models in production",
    "questions": [
      [
        "How do you A/B test model-routing choices in production?",
        "<p>Assign eligible traffic to controlled variants and compare predefined outcomes.</p><ul><li><strong>Assignment:</strong> Randomize consistently by user or task while preserving tenant restrictions.</li><li><strong>Measurement:</strong> Track quality, latency, cost, failure rate, and fallback use over comparable samples.</li><li><strong>Rollout:</strong> Start with limited exposure, define rollback thresholds, and avoid using the same evaluation data to tune and judge the policy.</li></ul><p><strong>Remember:</strong> Changing several routing variables together makes causal conclusions harder.</p>"
      ]
    ]
  },
  {
    "title": "Feedback loop - user ratings inform routing",
    "questions": [
      [
        "How can user ratings improve a router safely?",
        "<p>Treat ratings as noisy feedback that complements objective evaluation rather than replacing it.</p><ul><li><strong>Attribution:</strong> Attach feedback to the model, prompt version, route, and task outcome.</li><li><strong>Bias:</strong> Correct for sparse feedback, abusive ratings, and the tendency of unhappy users to respond more often.</li><li><strong>Updates:</strong> Test policy changes offline and roll them out gradually instead of updating routes after every vote.</li></ul><p><strong>Remember:</strong> Users can like a confident answer that is still incorrect.</p>"
      ]
    ]
  },
  {
    "title": "Latency SLA enforcement",
    "questions": [
      [
        "How should a router enforce a latency SLA?",
        "<p>Give the workflow an overall deadline and allocate its remaining time across routing, providers, validation, and fallbacks.</p><ul><li><strong>Percentiles:</strong> Monitor tail latency for each route rather than only an average.</li><li><strong>Scheduling:</strong> Reject, queue, or choose another eligible route before the remaining deadline becomes impossible.</li><li><strong>Cancellation:</strong> Stop upstream work when the caller cancels or the workflow deadline expires.</li></ul><p><strong>Remember:</strong> Separate timeouts on several calls do not automatically enforce one end-to-end deadline.</p>"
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
