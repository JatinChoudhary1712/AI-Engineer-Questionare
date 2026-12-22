const topics = [
  {
    "title": "Accuracy, Precision, Recall, F1",
    "questions": [
      [
        "How do accuracy, precision, recall, and F1 apply to NLP tasks?",
        "<p><strong>Fishing Analogy (Machhli Pakadne Wali Analogy):</strong> Maan lo ek talab mein 100 cheezein hain: <strong>20 machhliyan 🐟</strong> aur <strong>80 patthar 🪨</strong>. Tumhara AI model jaal lagata hai aur <strong>15 machhliyan (TP)</strong> + <strong>10 patthar (FP)</strong> pakadta hai, jabki <strong>5 machhliyan (FN)</strong> chhoot jaati hain aur <strong>70 patthar (TN)</strong> sahi chhod deta hai.</p><p><strong>1. Accuracy — Kitne decisions sahi liye?</strong> (15 machhliyon ko sahi pakda + 70 pattharon ko sahi chhod diya)</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Accuracy equals (TP + TN) / (TP + TN + FP + FN) equals 85/100 equals 85%\"><mrow><mtext>Accuracy</mtext><mo>=</mo><mfrac><mrow><mi>TP</mi><mo>+</mo><mi>TN</mi></mrow><mrow><mi>TP</mi><mo>+</mo><mi>TN</mi><mo>+</mo><mi>FP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>15</mn><mo>+</mo><mn>70</mn></mrow><mn>100</mn></mfrac><mo>=</mo><mn>85</mn><mo>%</mo></mrow></math><p><strong>2. Precision — Jo pakda, woh kitna sahi tha?</strong> (25 pakdi, unmein sirf 15 machhliyan thi; high precision = kam patthar pakadna)</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Precision equals TP / (TP + FP) equals 15/25 equals 60%\"><mrow><mtext>Precision</mtext><mo>=</mo><mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi></mrow></mfrac><mo>=</mo><mfrac><mn>15</mn><mrow><mn>15</mn><mo>+</mo><mn>10</mn></mrow></mfrac><mo>=</mo><mn>60</mn><mo>%</mo></mrow></math><p><strong>3. Recall — Jo pakadna tha, usmein se kitna pakda?</strong> (20 machhliyon mein se 15 pakdi; high recall = kam machhliyan chhootna)</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Recall equals TP / (TP + FN) equals 15/20 equals 75%\"><mrow><mtext>Recall</mtext><mo>=</mo><mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac><mo>=</mo><mfrac><mn>15</mn><mrow><mn>15</mn><mo>+</mo><mn>5</mn></mrow></mfrac><mo>=</mo><mn>75</mn><mo>%</mo></mrow></math><p><strong>4. F1-score — Dono ka balance (Harmonic Mean)</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"F1 equals 2 * (Precision * Recall) / (Precision + Recall) equals 66.7%\"><mrow><msub><mi>F</mi><mn>1</mn></msub><mo>=</mo><mn>2</mn><mo>×</mo><mfrac><mrow><mtext>Precision</mtext><mo>×</mo><mtext>Recall</mtext></mrow><mrow><mtext>Precision</mtext><mo>+</mo><mtext>Recall</mtext></mrow></mfrac><mo>=</mo><mn>2</mn><mo>×</mo><mfrac><mrow><mn>0.60</mn><mo>×</mo><mn>0.75</mn></mrow><mrow><mn>0.60</mn><mo>+</mo><mn>0.75</mn></mrow></mfrac><mo>≈</mo><mn>66.7</mn><mo>%</mo></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Metric</th><th scope=\"col\">Yaad rakhne ki trick</th></tr></thead><tbody><tr><th scope=\"row\">Accuracy</th><td>Overall kitna sahi kiya?</td></tr><tr><th scope=\"row\">Precision</th><td>Jo nikala, woh kitna sahi tha?</td></tr><tr><th scope=\"row\">Recall</th><td>Jo nikalna tha, usmein se kitna nikala?</td></tr><tr><th scope=\"row\">F1-score</th><td>Precision aur Recall ka balance kaisa hai?</td></tr></tbody></table></div><p>NLP mein bas <strong>machhliyon ko spam emails</strong> aur <strong>pattharon ko genuine emails</strong> samajh lo. Same concept apply hota hai.</p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>Interactive Confusion Matrix Calculator</strong><a class=\"outline-button\" href=\"confusion-matrix-visualizer.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full calculator ↗</a></div><iframe src=\"confusion-matrix-visualizer.html\" title=\"Interactive Confusion Matrix Calculator\" loading=\"lazy\" style=\"width:100%;height:600px;border:1px solid var(--ui-line);border-radius:12px;background:transparent;\"></iframe></div><p class=\"example\"><strong>Example:</strong> For entity extraction, a benchmark may require both the correct entity span and the correct entity type.</p><p><strong>Remember:</strong> Define the labels, units, and averaging before reporting a score.</p>"
      ],
      [
        "Why can an NLP system have high accuracy but poor useful performance?",
        "<p>Class imbalance and mismatched evaluation units can hide important errors.</p><ul><li><strong>Majority class:</strong> Predicting the frequent label may produce a high overall score.</li><li><strong>Rare classes:</strong> Inspect per-class precision, recall, and F1.</li><li><strong>NER:</strong> Token accuracy is different from exact entity-span evaluation.</li></ul><p><strong>Remember:</strong> A high aggregate score can hide failures on important examples.</p>"
      ]
    ]
  },
  {
    "title": "BLEU - machine translation",
    "questions": [
      [
        "What is BLEU?",
        "<p><strong>1. Definition:</strong> <strong>BLEU (Bilingual Evaluation Understudy)</strong> is an NLP evaluation metric that measures how closely machine-generated text matches human-written reference text. It is primarily used to evaluate <strong>machine translation models</strong>.</p><p><strong>2. Analogy:</strong> Maan lo teacher ne ek English sentence translate karne ko diya:</p><ul><li><strong>Human reference:</strong> <code>The cat is sitting on the mat.</code></li><li><strong>AI translation:</strong> <code>The cat is sitting on the floor.</code></li></ul><p>BLEU check karega ki AI ke answer mein kitne words aur word sequences teacher ke answer se match karte hain.</p><p><strong>3. Technical working (Interactive N-gram &amp; BLEU Calculator):</strong></p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>Interactive BLEU &amp; N-gram Visualizer</strong><a class=\"outline-button\" href=\"bleu-visualizer.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full visualizer ↗</a></div><iframe src=\"bleu-visualizer.html\" title=\"Interactive BLEU and N-gram Calculator\" loading=\"lazy\" style=\"width:100%;height:680px;border:1px solid var(--ui-line);border-radius:12px;background:transparent;\"></iframe></div><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">N-gram</th><th scope=\"col\">Meaning</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Unigram</th><td>1 word</td><td><code>The</code></td></tr><tr><th scope=\"row\">Bigram</th><td>2 consecutive words</td><td><code>The cat</code></td></tr><tr><th scope=\"row\">Trigram</th><td>3 consecutive words</td><td><code>The cat is</code></td></tr><tr><th scope=\"row\">4-gram</th><td>4 consecutive words</td><td><code>The cat is sitting</code></td></tr></tbody></table></div><ul><li><strong>Modified n-gram precision:</strong> How many generated word sequences match the reference, without overcounting repeated words (clipped counts).</li><li><strong>Brevity penalty:</strong> Penalizes unnecessarily short translations.</li><li><strong>Geometric mean:</strong> Combines the different n-gram precision scores.</li></ul><p>BLEU scores range from <code>0</code> to <code>1</code>, often expressed on a <code>0–100</code> scale. Higher scores generally indicate greater textual similarity.</p><p><strong>4. Limitation:</strong> BLEU doesn't directly understand semantic meaning. For example, <em>\"He is very happy.\"</em> vs <em>\"He is extremely joyful.\"</em> mean almost the same, yet BLEU can score low because the words differ.</p><p><strong>5. Short interview answer:</strong> BLEU is an NLP evaluation metric primarily used in machine translation. It compares generated text against human-written references using modified n-gram precision and a brevity penalty.</p><p><strong>Yaad rakho:</strong> BLEU checks textual overlap, not necessarily correctness of meaning. <a href=\"https://aclanthology.org/P02-1040/\" target=\"_blank\" rel=\"noopener noreferrer\">BLEU paper</a></p>"
      ],
      [
        "Why can BLEU miss a good translation?",
        "<p>Several valid translations can express the same meaning using different wording.</p><ul><li><strong>References:</strong> A limited reference set cannot list every correct phrasing.</li><li><strong>Overlap:</strong> Different synonyms or word order may reduce matches.</li><li><strong>Assessment:</strong> Combine automatic scores with suitable human or semantic evaluation.</li></ul><p><strong>Remember:</strong> Low overlap can reflect different wording rather than wrong meaning.</p>"
      ]
    ]
  },
  {
    "title": "ROUGE - summarization",
    "questions": [
      [
        "What is ROUGE?",
        "<p><strong>1. Definition:</strong> <strong>ROUGE (Recall-Oriented Understudy for Gisting Evaluation)</strong> is an NLP evaluation metric primarily used for <strong>text summarization</strong>. It measures how much of the human-written reference summary is captured in the AI-generated summary.</p><p><strong>2. Analogy:</strong> Maan lo teacher ne ek chapter ki summary banayi aur tumne bhi usi chapter ki summary banayi:</p><ul><li><strong>Human reference:</strong> <code>The cat is sitting on the mat.</code> (7 words)</li><li><strong>AI summary:</strong> <code>The cat is sitting.</code> (4 words)</li></ul><p><strong>ROUGE-1 Recall = 57.14%</strong> — 4 out of 7 reference words were captured.</p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>Interactive ROUGE Visualizer</strong><a class=\"outline-button\" href=\"rouge-visualizer.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full visualizer ↗</a></div><iframe src=\"rouge-visualizer.html\" title=\"Interactive ROUGE Calculator\" loading=\"lazy\" style=\"width:100%;height:610px;border:1px solid var(--ui-line);border-radius:12px;background:transparent;\"></iframe></div><p><strong>3. Types of ROUGE:</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Type</th><th scope=\"col\">What it compares</th></tr></thead><tbody><tr><th scope=\"row\">ROUGE-1</th><td>Individual words</td></tr><tr><th scope=\"row\">ROUGE-2</th><td>Pairs of consecutive words</td></tr><tr><th scope=\"row\">ROUGE-L</th><td>Longest common subsequence of words</td></tr></tbody></table></div><p><strong>Remember:</strong> ROUGE is a metric family, not one single number with one interpretation. <a href=\"https://aclanthology.org/W04-1013/\" target=\"_blank\" rel=\"noopener noreferrer\">ROUGE paper</a></p>"
      ],
      [
        "Does high ROUGE prove a summary is factually correct?",
        "<p>No; overlap with reference wording does not verify every statement in the summary.</p><ul><li><strong>Facts:</strong> A summary can reuse many reference words yet alter a critical detail.</li><li><strong>Coverage:</strong> A correct paraphrase may receive lower overlap.</li><li><strong>Evaluation:</strong> Check factual consistency and usefulness separately.</li></ul><p><strong>Remember:</strong> Reference overlap is different from factual verification.</p>"
      ]
    ]
  },
  {
    "title": "BLEU vs ROUGE (Quick Note)",
    "questions": [
      [
        "What is the difference between BLEU and ROUGE?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">BLEU</th><th scope=\"col\">ROUGE</th></tr></thead><tbody><tr><th scope=\"row\">Primary focus</th><td>Precision</td><td>Recall</td></tr><tr><th scope=\"row\">Question</th><td>Jo generate kiya, woh kitna match karta hai?</td><td>Jo capture karna tha, usmein se kitna capture kiya?</td></tr><tr><th scope=\"row\">Common use</th><td>Translation</td><td>Summarization</td></tr></tbody></table></div><p><strong>Yaad rakhne ki trick:</strong> <strong>BLEU = Precision (Translation)</strong> · <strong>ROUGE = Recall (Summarization)</strong>.</p>"
      ]
    ]
  },
  {
    "title": "Perplexity - language models",
    "questions": [
      [
        "How should perplexity be used when evaluating language models?",
        "<p>Use it to measure reference-token likelihood under a clearly defined probabilistic evaluation setup.</p><ul><li><strong>Held-out data:</strong> Avoid evaluating memorized training examples as generalization evidence.</li><li><strong>Comparability:</strong> Match tokenizer, dataset, and context-handling protocol.</li><li><strong>Limits:</strong> Perplexity does not directly measure factuality, safety, or instruction following.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>Perplexity = exp(average negative log-probability of the evaluated reference tokens)</code></p><p><strong>Remember:</strong> Comparable perplexity needs comparable token units and evaluation conditions.</p>"
      ],
      [
        "Can we directly compare perplexities from models with different tokenizers?",
        "<p>Usually not meaningfully without accounting for the different units and evaluation protocol.</p><ul><li><strong>Units:</strong> One model token may represent a different amount of text from another.</li><li><strong>Averaging:</strong> Per-token negative log-likelihood changes with segmentation.</li><li><strong>Alternatives:</strong> Use a stated common normalization when justified and compare task outcomes as well.</li></ul><p><strong>Remember:</strong> Different tokenization changes what one unit of perplexity measures.</p>"
      ]
    ]
  },
  {
    "title": "BERTScore - semantic similarity",
    "questions": [
      [
        "What is BERTScore?",
        "<p>BERTScore compares candidate and reference text using contextual token-embedding similarities.</p><ul><li><strong>Representations:</strong> Encode token occurrences using a selected contextual model.</li><li><strong>Matching:</strong> Align token similarities to summarize candidate-reference agreement.</li><li><strong>Variants:</strong> Scores depend on the model, settings, and any normalization choices.</li></ul><p><strong>Remember:</strong> BERTScore uses contextual similarity instead of only exact word overlap.</p><p><a href=\"https://arxiv.org/abs/1904.09675\" target=\"_blank\" rel=\"noopener noreferrer\">BERTScore paper</a></p>"
      ],
      [
        "Does BERTScore verify factual correctness?",
        "<p>No; contextual similarity can remain high even when an important fact changes.</p><ul><li><strong>Similarity:</strong> Measure representational agreement with the reference.</li><li><strong>Errors:</strong> Negation, quantities, or entity substitutions can need separate checks.</li><li><strong>Use:</strong> Combine it with task-specific validation and human judgment when needed.</li></ul><p><strong>Remember:</strong> Semantic similarity is not automatic fact checking.</p>"
      ]
    ]
  },
  {
    "title": "Human evaluation",
    "questions": [
      [
        "Why is human evaluation useful for NLP systems?",
        "<p>People can assess task qualities that a single automatic metric may miss.</p><ul><li><strong>Criteria:</strong> Define dimensions such as correctness, relevance, clarity, and faithfulness.</li><li><strong>Procedure:</strong> Use representative examples and clear rating instructions.</li><li><strong>Reliability:</strong> Compare raters and review disagreements rather than assuming one judgment is universal.</li></ul><p><strong>Remember:</strong> Human evaluation needs a rubric, not just an impression.</p>"
      ],
      [
        "How can we make human evaluation more consistent?",
        "<p>Use explicit criteria, calibrated examples, and a controlled comparison procedure.</p><ul><li><strong>Rubric:</strong> Define what good and bad performance look like.</li><li><strong>Blinding:</strong> Hide model identities when appropriate to reduce expectation bias.</li><li><strong>Agreement:</strong> Use multiple raters or adjudication to understand inconsistent judgments.</li></ul><p><strong>Remember:</strong> Consistent instructions make human judgments easier to compare.</p>"
      ]
    ]
  },
  {
    "title": "Exact Match (EM) - QA tasks",
    "questions": [
      [
        "What is Exact Match in question answering?",
        "<p>Exact Match scores whether a predicted answer matches an accepted reference under the benchmark's normalization rules.</p><ul><li><strong>Binary result:</strong> Each example commonly receives a match or non-match score.</li><li><strong>Normalization:</strong> Rules may ignore case, punctuation, or articles, depending on the benchmark.</li><li><strong>Aggregation:</strong> Average these outcomes across examples.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>EM = mean(match(prediction, any accepted reference after specified normalization))</code></p><p><strong>Remember:</strong> Exact means exact under the stated evaluation rules.</p>"
      ],
      [
        "Why can Exact Match be harsh on a valid answer?",
        "<p>A correct answer can use a different acceptable form not captured by the references or normalization.</p><ul><li><strong>Wording:</strong> Equivalent paraphrases may differ as strings.</li><li><strong>References:</strong> Multiple accepted answers improve coverage but cannot cover every case.</li><li><strong>Complement:</strong> Token-overlap or semantic checks can add context without replacing correctness assessment.</li></ul><p><strong>Remember:</strong> An exact string mismatch is not always a meaning mismatch.</p>"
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
