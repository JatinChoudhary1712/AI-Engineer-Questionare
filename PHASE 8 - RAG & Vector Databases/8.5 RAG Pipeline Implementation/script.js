const topics = [
  {
    "title": "8.5 — RAG Pipeline & Advanced Retrieval",
    "questions": [
      [
        "How does an end-to-end RAG pipeline work, from document ingestion and embedding to retrieval and answer generation?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is Top-K retrieval, and how do you determine the optimal number of chunks to retrieve?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is HyDE (Hypothetical Document Embeddings), and how does it improve retrieval?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do query expansion, multi-query retrieval, and query decomposition improve retrieval for ambiguous or complex questions?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is reranking, and how do cross-encoder models such as Cohere Rerank and BGE Reranker improve retrieval accuracy?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is self-query retrieval, and how does an LLM generate metadata filters from natural language?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is contextual compression, and how does it reduce irrelevant context before generation?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do parent document retrievers and multi-vector retrievers improve retrieval and context preservation?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "8.6 — RAG Evaluation",
    "questions": [
      [
        "How do you evaluate a RAG system using faithfulness, answer relevance, context precision, and context recall?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do RAGAS, LangSmith, and TruLens help evaluate and debug RAG pipelines?",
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
