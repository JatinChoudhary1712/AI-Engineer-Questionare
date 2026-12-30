const topics = [
  {
    "title": "8.7 — Production RAG",
    "questions": [
      [
        "How do incremental indexing and document versioning handle document additions, updates, and deletions?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you implement multi-tenant data isolation and access control in a production RAG system?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do embedding caching and query-result caching reduce latency and operational costs?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you monitor retrieval quality, latency, cache hit rates, and system performance in production?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you handle insufficient context, irrelevant retrieval, and hallucinations using confidence thresholds and fallback mechanisms?",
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
