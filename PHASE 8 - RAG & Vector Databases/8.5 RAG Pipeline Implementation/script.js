const topics = [
  {
    "title": "Basic RAG",
    "questions": [
      [
        "How does an end-to-end RAG pipeline work, from document ingestion and batch embedding to retrieval and answer generation?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do Top-K, similarity thresholds, and context selection affect RAG accuracy?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "Advanced RAG",
    "questions": [
      [
        "How do query expansion, query decomposition, multi-query retrieval, and HyDE improve retrieval quality?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is reranking, and how does a cross-encoder differ from a bi-encoder?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does self-querying convert natural language into structured metadata filters?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do parent document retrieval and multi-vector retrieval balance retrieval accuracy with context completeness?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does contextual compression reduce irrelevant information and token consumption?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "RAG Evaluation",
    "questions": [
      [
        "How do you evaluate a RAG system using faithfulness, answer relevance, context precision, and context recall with tools like RAGAS, LangSmith, and TruLens?",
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
