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
        "<p>An independently operated provider can serve eligible requests when the primary dependency fails.</p><ul><li><strong>Failure domains:</strong> Separate providers may avoid the same service outage, but your gateway, network, or shared dependency can still fail.</li><li><strong>Compatibility:</strong> Check that the fallback supports the required context, tools, modalities, and output contract.</li><li><strong>Policy:</strong> Route only to providers permitted for that tenant's data.</li></ul><p><strong>Remember:</strong> Redundancy helps when failover is both operationally tested and authorized.</p>"
      ]
    ]
  },
  {
    "title": "Latency - route to fastest model for simple queries",
    "questions": [
      [
        "How should a router optimize latency for simple queries?",
        "<p>Prefer a model and execution path that meet the request's quality requirement within its deadline.</p><ul><li><strong>Measurements:</strong> Track time to first useful output and full completion time under actual load.</li><li><strong>Admission:</strong> Account for queue delay, current capacity, and rate limits before sending work.</li><li><strong>Overhead:</strong> Keep task classification and retrieval costs small enough that they do not erase the benefit.</li></ul><p><strong>Remember:</strong> Fast token generation does not automatically mean a fast end-to-end response.</p>"
      ]
    ]
  },
  {
    "title": "Compliance - some enterprise customers can't use certain providers",
    "questions": [
      [
        "How should enterprise provider restrictions affect routing?",
        "<p>Treat a tenant's provider and data-handling restrictions as hard eligibility rules.</p><ul><li><strong>Identity:</strong> Determine the authenticated tenant and its policy before selecting a model.</li><li><strong>Filtering:</strong> Exclude disallowed regions, providers, or data flows before optimizing quality or cost.</li><li><strong>Enforcement:</strong> Recheck the same policy for fallback, logging, caching, and tool calls.</li></ul><p><strong>Remember:</strong> A provider outage is not permission to bypass a customer's restrictions.</p>"
      ]
    ]
  },
  {
    "title": "Context window - route to Claude for long docs, GPT-4 for reasoning",
    "questions": [
      [
        "How should context-window requirements influence model selection?",
        "<p>Count the complete request and reserve output space before choosing from eligible models.</p><ul><li><strong>Budget:</strong> Include instructions, retrieved documents, history, tool schemas, and model-specific overhead.</li><li><strong>Quality:</strong> Test long-document recall and reasoning rather than assuming a large context window guarantees either.</li><li><strong>Roadmap names:</strong> Claude and GPT-4 illustrate routing categories; actual limits and strengths depend on the selected version.</li></ul><p><strong>Remember:</strong> Route by measured capabilities and documented limits, not a permanent provider label.</p>"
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
