const topics = [
  {
    "title": "Bag of Words (BoW)",
    "questions": [
      [
        "What is a Bag of Words representation?",
        "<p><strong>Bag of Words (BoW)</strong> NLP ki ek text representation technique hai jo text ko numerical vectors mein convert karti hai, based on the occurrence or frequency of words.</p><figure><img src=\"bag-of-words.png\" alt=\"Bag of Words representation example converting D1 ('I love AI'), D2 ('I love Python'), D3 ('AI is AI') into a 3x5 document-term frequency matrix.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><ul><li><strong>Vocabulary:</strong> Assign one feature position to each known term.</li><li><strong>Values:</strong> Store how often a term appears, or whether it appears.</li><li><strong>Limitation:</strong> Ordinary unigram BoW does not preserve word order.</li></ul><p><strong>Remember:</strong> BoW counts what appears, not the sequence it appears in.</p>"
      ],
      [
        "Can Bag of Words distinguish sentences with the same words in different orders?",
        "<p>Unigram BoW cannot distinguish them when their word counts are identical.</p><ul><li><strong>Example:</strong> Dog bites man and man bites dog contain the same unigram counts.</li><li><strong>Missing information:</strong> The representation loses who acted on whom.</li><li><strong>Extension:</strong> Word n-grams can preserve some local ordering information.</li></ul><p><strong>Remember:</strong> Identical counts can hide different meanings.</p>",
        true
      ]
    ]
  },
  {
    "title": "TF-IDF - formula and intuition",
    "questions": [
      [
        "What is TF-IDF?",
        "<p><strong>TF-IDF (Term Frequency – Inverse Document Frequency)</strong> NLP ki ek numerical text representation technique hai jo measure karti hai ki koi word ek particular document mein kitna important hai, compared to the entire collection of documents (corpus).</p><p><strong>Mathematical Formula</strong></p><p><strong>TF (Term Frequency):</strong> Ek document mein word kitni baar appear hua hai.</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"TF(t,d) = Occurrences of term t divided by Total words in document d\"><mrow><mi>TF</mi><mo>(</mo><mi>t</mi><mo>,</mo><mi>d</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mtext>Occurrences of term </mtext><mi>t</mi></mrow><mrow><mtext>Total words in document </mtext><mi>d</mi></mrow></mfrac></mrow></math><p><strong>IDF (Inverse Document Frequency):</strong> Word poore corpus mein kitna rare hai (where <code>N</code> is the total number of documents and <code>DF(t)</code> is the number of documents containing the term):</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"IDF(t) = log(N / DF(t))\"><mrow><mi>IDF</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>log</mi><mo>(</mo><mfrac><mrow><mi>N</mi></mrow><mrow><mi>DF</mi><mo>(</mo><mi>t</mi><mo>)</mo></mrow></mfrac><mo>)</mo></mrow></math><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"TF-IDF = TF times IDF\"><mrow><mi>TF-IDF</mi><mo>=</mo><mi>TF</mi><mo>×</mo><mi>IDF</mi></mrow></math><figure><img src=\"tfidf-example.jpg\" alt=\"TF-IDF complete worked example on D1 ('AI is powerful'), D2 ('AI is useful'), D3 ('Python is popular').\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><p><strong>Step 6: Complete TF-IDF Matrix</strong><br>Agar poore corpus ki vocabulary consider karein, toh final matrix hogi:</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Document</th><th scope=\"col\">AI</th><th scope=\"col\">is</th><th scope=\"col\">powerful</th><th scope=\"col\">useful</th><th scope=\"col\">Python</th><th scope=\"col\">popular</th></tr></thead><tbody><tr><th scope=\"row\">D1</th><td>0.1352</td><td>0</td><td>0.3662</td><td>0</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">D2</th><td>0.1352</td><td>0</td><td>0</td><td>0.3662</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">D3</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0.3662</td><td>0.3662</td></tr></tbody></table></div><p><strong>Conclusion</strong></p><ul><li><code>is → 0</code>: Har document mein present hai, isliye distinguishing information nahi deta.</li><li><code>AI → 0.1352</code>: Do documents mein present hai, isliye relatively kam weight.</li><li><code>powerful → 0.3662</code>: Sirf ek document mein present hai, isliye higher weight.</li></ul>"
      ],
      [
        "Why does TF-IDF downweight words that appear in nearly every document?",
        "<p>Such words usually help less with distinguishing one document from another.</p><ul><li><strong>Document frequency:</strong> Count documents containing the term, not all occurrences.</li><li><strong>Rarity:</strong> Terms in fewer documents receive a larger rarity weight.</li><li><strong>Caution:</strong> Informative for retrieval does not automatically mean semantically important.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>One simple unsmoothed choice: IDF(term) = log(N / df(term)); N is document count and df counts documents containing the term.</code></p><p><strong>Remember:</strong> IDF rewards document-level rarity, not raw repetition.</p><p><a href=\"https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction\" target=\"_blank\" rel=\"noopener noreferrer\">scikit-learn text features</a></p>",
        true
      ]
    ]
  },
  {
    "title": "N-grams - capturing context",
    "questions": [
      [
        "What are n-grams?",
        "<p><strong>N-grams</strong> NLP mein consecutive tokens ka group hota hai, jahan <code>N</code> represent karta hai ki ek group mein kitne tokens hain:</p><ul><li><strong>Unigram (N = 1):</strong> Single token.</li><li><strong>Bigram (N = 2):</strong> Two consecutive tokens.</li><li><strong>Trigram (N = 3):</strong> Three consecutive tokens.</li></ul><p class=\"example\"><strong>Real-Life Analogy — Train Coaches:</strong> Imagine ek train hai jisme 5 coaches hain. Agar tum ek-ek coach observe karte ho, toh woh <strong>unigram</strong> hai. Agar do adjacent coaches ek saath observe karte ho, toh <strong>bigram</strong> hai. Agar teen adjacent coaches observe karte ho, toh <strong>trigram</strong> hai. Bilkul waise hi, N-grams sentence par ek sliding window move karke consecutive words ke groups banate hain.</p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>Interactive N-gram Visualizer</strong><a class=\"outline-button\" href=\"ngram-visualizer/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full visualizer ↗</a></div><iframe src=\"ngram-visualizer/index.html\" title=\"Interactive N-gram Visualizer\" loading=\"lazy\" style=\"width:100%;height:700px;border:0;border-radius:14px;background:transparent;\"></iframe></div><p><strong>Remember:</strong> <code>N</code> tells you how many adjacent units form one feature (total N-grams = <code>max(0, T − N + 1)</code>).</p>"
      ],
      [
        "How do n-grams improve a simple text representation?",
        "<p>They add local word-order patterns that individual-word counts cannot capture.</p><ul><li><strong>Phrases:</strong> Treat not good differently from the separate words not and good.</li><li><strong>Order:</strong> Distinguish some phrases with the same individual words.</li><li><strong>Cost:</strong> More possible features require careful vocabulary and data management.</li></ul><p><strong>Remember:</strong> N-grams add local context at the cost of more features.</p>",
        true
      ]
    ]
  },
  {
    "title": "One-hot encoding - and why it fails at scale",
    "questions": [
      [
        "What is one-hot encoding for tokens?",
        "<p><strong>One-hot encoding</strong> NLP ki ek numerical representation technique hai jisme har token ko ek binary vector se represent kiya jata hai. Vector ki length vocabulary size ke equal hoti hai—sirf token ki corresponding position par <code>1</code> hota hai aur baaki sabhi positions par <code>0</code>.</p><p class=\"example\"><strong>2. Real-Life Analogy — Multiple-Choice Question:</strong> Imagine exam mein ek question ke 4 options hain: <code>A, B, C, D</code>. Agar tum option <code>B</code> select karte ho, toh sirf <code>B</code> ke saamne tick lagate ho aur baaki options empty rehte hain. One-hot encoding bhi vocabulary mein selected token ki position ko <code>1</code> aur baaki positions ko <code>0</code> assign karti hai.</p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>3. Interactive One-Hot Encoding Visualizer</strong><a class=\"outline-button\" href=\"onehot-visualizer/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full visualizer ↗</a></div><iframe src=\"onehot-visualizer/index.html\" title=\"Interactive One-Hot Encoding Visualizer\" loading=\"lazy\" style=\"width:100%;height:780px;border:0;border-radius:12px;background:transparent;\"></iframe></div><p><strong>4. Limitations of One-hot Encoding</strong></p><ul><li><strong>High dimensionality:</strong> Agar vocabulary mein 50,000 tokens hain, toh har vector mein 50,000 dimensions hongi.</li><li><strong>Sparse representation:</strong> Sirf ek value <code>1</code> hogi, baaki 49,999 values <code>0</code>.</li><li><strong>No semantic understanding:</strong> Similar words ke beech relationship capture nahi hota.</li></ul>"
      ],
      [
        "Why is a large one-hot vocabulary inconvenient?",
        "<p>Vocabulary-sized representations grow large and provide no shared semantic structure by themselves.</p><ul><li><strong>Dimensions:</strong> Each additional vocabulary item needs another coordinate.</li><li><strong>Semantics:</strong> Different token vectors are equally orthogonal in the basic representation.</li><li><strong>Storage:</strong> Sparse storage saves zeros, but does not create useful semantic relationships.</li></ul><p><strong>Remember:</strong> Sparse storage reduces memory; learned embeddings add shared structure.</p>",
        true
      ]
    ]
  },
  {
    "title": "Sparse vs dense representations",
    "questions": [
      [
        "What is the difference between sparse and dense text representations?",
        "<p><strong>1. Definitions</strong></p><ul><li><strong>Sparse Representation:</strong> Text ko high-dimensional numerical vector mein represent karna, jisme majority values zero hoti hain. Values generally word occurrence, frequency ya statistical importance ke basis par calculate hoti hain.<br><em>Examples:</em> <code>One-hot Encoding</code>, <code>Bag of Words</code>, <code>TF-IDF</code></li><li><strong>Dense Representation:</strong> Text ko comparatively compact numerical vector mein represent karna, jisme majority values non-zero hoti hain. Ye values model training ke through learn karta hai aur semantic relationships capture kar sakta hai.<br><em>Examples:</em> <code>Word2Vec</code>, <code>GloVe</code>, <code>BERT Embeddings</code></li></ul><p><strong>2. Real-Life Analogy</strong><br>Socho humein <code>Apple</code>, <code>Mango</code> aur <code>Car</code> ko numerically represent karna hai.</p><p><strong>Sparse Representation:</strong> Har entity ke liye separate column banaya aur jo entity present hai uske saamne <code>1</code> laga diya (computer ke liye <code>Apple</code> aur <code>Mango</code> utne hi different hain jitne <code>Apple</code> aur <code>Car</code>):</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Word</th><th scope=\"col\">Apple</th><th scope=\"col\">Mango</th><th scope=\"col\">Car</th></tr></thead><tbody><tr><th scope=\"row\">Apple</th><td>1</td><td>0</td><td>0</td></tr><tr><th scope=\"row\">Mango</th><td>0</td><td>1</td><td>0</td></tr><tr><th scope=\"row\">Car</th><td>0</td><td>0</td><td>1</td></tr></tbody></table></div><p><strong>Dense Representation:</strong> Entities ko unki characteristics ke basis par represent kiya:</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Word</th><th scope=\"col\">Sweetness</th><th scope=\"col\">Edible</th><th scope=\"col\">Vehicle</th></tr></thead><tbody><tr><th scope=\"row\">Apple</th><td>0.8</td><td>0.9</td><td>0.0</td></tr><tr><th scope=\"row\">Mango</th><td>0.9</td><td>0.9</td><td>0.0</td></tr><tr><th scope=\"row\">Car</th><td>0.0</td><td>0.0</td><td>0.9</td></tr></tbody></table></div><p><strong>Remember:</strong> Sparse describes many zeros (exact match/identity); dense describes filled learned coordinates (semantic similarity).</p>"
      ],
      [
        "Are dense embeddings always better than sparse text features?",
        "<p>No; performance depends on the task, data, and evaluation conditions.</p><ul><li><strong>Exact terms:</strong> Sparse methods can be strong for keyword matching.</li><li><strong>Semantics:</strong> Suitable dense models can help with paraphrases and related meanings.</li><li><strong>Combination:</strong> Hybrid systems can benefit from both types of evidence.</li></ul><p><strong>Remember:</strong> Choose by measured task performance, not by vector type alone.</p>"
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
  for (const [question, answer, later] of topic.questions) {
    const detail = document.createElement('details');
    if (later) detail.className = 'question-later';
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
