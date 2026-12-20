const topics = [
  {
    "title": "P(next token | previous tokens)",
    "questions": [
      [
        "What does next-token probability mean?",
        "<p><strong>Next-token probability</strong> is the probability that a language model assigns to each possible next token, given all the previous tokens in the sequence. Imagine you're completing a sentence: <code>\"I drink a cup of ___\"</code></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"P(t_(n+1) given t_1, t_2, ..., t_n)\"><mrow><mi>P</mi><mo>(</mo><msub><mi>t</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>∣</mo><msub><mi>t</mi><mn>1</mn></msub><mo>,</mo><msub><mi>t</mi><mn>2</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>t</mi><mi>n</mi></msub><mo>)</mo></mrow></math><p>Matlab previous tokens ke basis par next token ki probability calculate karna.</p><div class=\"mha-box\" aria-label=\"Illustrative next-token probability distribution for I drink a cup of\"><div style=\"font-size:0.92rem;font-weight:700;margin-bottom:2px;\">I drink a cup of ___</div><div style=\"font-size:0.78rem;color:var(--ui-muted);margin-bottom:10px;\">Illustrative next-token probability distribution</div><div style=\"display:flex;flex-direction:column;gap:8px;\"><div style=\"display:grid;grid-template-columns:64px 1fr 40px;align-items:center;gap:10px;font-size:0.84rem;\"><span>tea</span><div style=\"height:12px;border-radius:999px;background:var(--ui-hover);overflow:hidden;\"><div style=\"width:45%;height:100%;border-radius:999px;background:var(--ui-success);\"></div></div><strong style=\"text-align:right;\">45%</strong></div><div style=\"display:grid;grid-template-columns:64px 1fr 40px;align-items:center;gap:10px;font-size:0.84rem;\"><span>coffee</span><div style=\"height:12px;border-radius:999px;background:var(--ui-hover);overflow:hidden;\"><div style=\"width:35%;height:100%;border-radius:999px;background:var(--mha-blue-bd);\"></div></div><strong style=\"text-align:right;\">35%</strong></div><div style=\"display:grid;grid-template-columns:64px 1fr 40px;align-items:center;gap:10px;font-size:0.84rem;\"><span>water</span><div style=\"height:12px;border-radius:999px;background:var(--ui-hover);overflow:hidden;\"><div style=\"width:15%;height:100%;border-radius:999px;background:var(--mha-blue-bd);\"></div></div><strong style=\"text-align:right;\">15%</strong></div><div style=\"display:grid;grid-template-columns:64px 1fr 40px;align-items:center;gap:10px;font-size:0.84rem;\"><span>milk</span><div style=\"height:12px;border-radius:999px;background:var(--ui-hover);overflow:hidden;\"><div style=\"width:4%;min-width:10px;height:100%;border-radius:999px;background:var(--mha-blue-bd);\"></div></div><strong style=\"text-align:right;\">4%</strong></div><div style=\"display:grid;grid-template-columns:64px 1fr 40px;align-items:center;gap:10px;font-size:0.84rem;\"><span>car</span><div style=\"height:12px;border-radius:999px;background:var(--ui-hover);overflow:hidden;\"><div style=\"width:1%;min-width:6px;height:100%;border-radius:999px;background:var(--mha-blue-bd);\"></div></div><strong style=\"text-align:right;\">1%</strong></div></div></div><p><strong>Technical working:</strong></p><div class=\"mha-box\" aria-label=\"Next-token probability pipeline\"><div class=\"mha-flow\" style=\"gap:6px;\"><div class=\"mha-block\" style=\"padding:8px 12px;\"><div class=\"mha-block-title\">Input tokens: \"I drink a cup of\"</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block\" style=\"padding:8px 12px;\"><div class=\"mha-block-title\">Transformer</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block\" style=\"padding:8px 12px;\"><div class=\"mha-block-title\">Logits (raw scores for every vocabulary token)</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block mha-block--blue\" style=\"padding:8px 12px;\"><div class=\"mha-block-title\">Softmax (converts logits into probabilities)</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block mha-block--green\" style=\"padding:8px 12px;\"><div class=\"mha-block-title\">Next-token selection</div></div></div></div><p><strong>Does the model always select the highest-probability token?</strong><br><strong>Nahi.</strong> It depends on the decoding strategy:</p><ul><li><strong>Greedy decoding:</strong> Selects the highest-probability token.</li><li><strong>Sampling:</strong> Selects a token based on the probability distribution.</li></ul><p><strong>Remember:</strong> A language model predicts a probability distribution, not one inevitable next word.</p>"
      ],
      [
        "How do Greedy Decoding and Sampling differ?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Greedy decoding</th><th scope=\"col\">Sampling</th></tr></thead><tbody><tr><td>Deterministic</td><td>Probabilistic</td></tr></tbody></table></div><p><strong>1. Greedy Decoding:</strong> Model hamesha highest-probability token select karega (<code>Attempt 1 &rarr; tea</code>, <code>Attempt 2 &rarr; tea</code>, <code>Attempt 3 &rarr; tea</code>). Same input aur same probabilities par same token select hoga.</p><p><strong>2. Sampling:</strong> Imagine ek lottery box hai jisme 100 slips hain: <strong>45</strong> slips of <code>tea</code>, <strong>35</strong> slips of <code>coffee</code>, <strong>15</strong> slips of <code>water</code>, aur <strong>5</strong> slips of <code>milk</code>. Model randomly ek slip pick karta hai.</p><div class=\"dec-viz\" data-greedy=\"0\" data-sampling=\"0\" aria-label=\"Interactive Greedy Decoding vs Sampling Visualizer\"><div class=\"dec-head\"><div class=\"dec-prompt\">Input: <code>I drink a cup of ___</code></div><button type=\"button\" class=\"dec-reset\" data-dec-action=\"reset\">Reset</button></div><div class=\"dec-bar\" role=\"img\" aria-label=\"Stacked probability bar: Tea 45%, Coffee 35%, Water 15%, Milk 5%\"><div class=\"dec-seg dec-seg--tea\" data-dec-tok=\"Tea\">Tea 45%</div><div class=\"dec-seg dec-seg--coffee\" data-dec-tok=\"Coffee\">Coffee 35%</div><div class=\"dec-seg dec-seg--water\" data-dec-tok=\"Water\">15%</div><div class=\"dec-seg dec-seg--milk\" data-dec-tok=\"Milk\">5%</div></div><div class=\"dec-legend\"><span class=\"dec-leg-item\"><span class=\"dec-dot dec-dot--tea\"></span>Tea (45%)</span><span class=\"dec-leg-item\"><span class=\"dec-dot dec-dot--coffee\"></span>Coffee (35%)</span><span class=\"dec-leg-item\"><span class=\"dec-dot dec-dot--water\"></span>Water (15%)</span><span class=\"dec-leg-item\"><span class=\"dec-dot dec-dot--milk\"></span>Milk (5%)</span></div><div class=\"dec-panels\"><div class=\"dec-panel\"><div class=\"dec-panel-head\"><h5 class=\"dec-panel-title\">Greedy Decoding</h5><button type=\"button\" class=\"dec-run\" data-dec-action=\"greedy\">Run Greedy</button></div><div class=\"dec-log\" data-dec-log=\"greedy\"><span class=\"dec-empty\">Click Run to generate tokens.</span></div><div class=\"dec-freq\" data-dec-freq=\"greedy\"><div class=\"dec-freq-item\"><span>Tea</span><strong data-dec-f=\"Tea\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Coffee</span><strong data-dec-f=\"Coffee\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Water</span><strong data-dec-f=\"Water\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Milk</span><strong data-dec-f=\"Milk\">0 (0%)</strong></div></div></div><div class=\"dec-panel\"><div class=\"dec-panel-head\"><h5 class=\"dec-panel-title\">Sampling</h5><button type=\"button\" class=\"dec-run\" data-dec-action=\"sampling\">Run Sampling</button></div><div class=\"dec-log\" data-dec-log=\"sampling\"><span class=\"dec-empty\">Click Run to generate tokens.</span></div><div class=\"dec-freq\" data-dec-freq=\"sampling\"><div class=\"dec-freq-item\"><span>Tea</span><strong data-dec-f=\"Tea\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Coffee</span><strong data-dec-f=\"Coffee\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Water</span><strong data-dec-f=\"Water\">0 (0%)</strong></div><div class=\"dec-freq-item\"><span>Milk</span><strong data-dec-f=\"Milk\">0 (0%)</strong></div></div></div></div></div><p><strong>Remember:</strong> Greedy decoding always picks the top-scoring token; sampling draws randomly according to the distribution.</p>"
      ],
      [
        "Is the next token always a complete word?",
        "<p><strong>No.</strong> A next token is not necessarily a complete word. It depends on the tokenizer used by the LLM.</p><p>A token can be:</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Token type</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Complete word</th><td><code>Apple</code></td></tr><tr><th scope=\"row\">Part of a word</th><td><code>ing</code></td></tr><tr><th scope=\"row\">Single character</th><td><code>a</code></td></tr><tr><th scope=\"row\">Punctuation</th><td><code>!</code></td></tr><tr><th scope=\"row\">Whitespace</th><td><code>\" \"</code> (space / newline)</td></tr><tr><th scope=\"row\">Special token</th><td><code>&lt;EOS&gt;</code></td></tr></tbody></table></div><ul><li><strong>Generation:</strong> Append one selected vocabulary item at each ordinary decoding step.</li><li><strong>Decoding:</strong> Convert the resulting token sequence back into text.</li></ul><p><strong>Remember:</strong> Next-token prediction is not necessarily next-word prediction.</p>"
      ]
    ]
  },
  {
    "title": "Autoregressive language modeling",
    "questions": [
      [
        "What is autoregressive language modeling?",
        "<div class=\"example\"><p style=\"margin:0 0 6px 0;\"><strong><mark>Derived from 2 words:</mark></strong></p><ul style=\"margin:0;\"><li><mark><strong>Auto:</strong> Uses its own previous outputs.</mark></li><li><mark><strong>Regressive:</strong> Makes predictions based on previous values in a sequence.</mark></li></ul></div><p><strong>Autoregressive language modeling</strong> is an approach in which a model predicts the next token based on all preceding tokens, and uses the newly generated token as part of the input for predicting the next one.</p><p><strong>Analogy:</strong> Imagine tum ek story likh rahe ho. Har next word likhne se pehle tum already written story ko consider karte ho. Notice karo ki har newly generated token next prediction ke input ka part ban raha hai.</p><p><strong>Mathematically:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"P(x_1, ..., x_n) equals product from t equals 1 to n of P(x_t given x_less_than_t)\"><mrow><mi>P</mi><mo>(</mo><msub><mi>x</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>x</mi><mi>n</mi></msub><mo>)</mo><mo>=</mo><munderover><mo>∏</mo><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>P</mi><mo>(</mo><msub><mi>x</mi><mi>t</mi></msub><mo>∣</mo><msub><mi>x</mi><mrow><mo>&lt;</mo><mi>t</mi></mrow></msub><mo>)</mo></mrow></math><p><strong>Remember:</strong> Predict, append, and predict again.</p>"
      ],
      [
        "How does an autoregressive model generate a sentence?",
        "<p>An <strong>autoregressive model</strong> generates a sentence one token at a time, using the previous tokens as context for the next prediction.</p><p><strong>1. Technical working:</strong> Suppose the initial input is <code>\"The sky\"</code>.</p><div class=\"ar-viz\" data-ar-step=\"0\" data-ar-tokens='[\"The\",\"sky\"]' aria-label=\"Autoregressive Sentence Generation Interactive Visualizer\"><div class=\"ar-head\"><h4 class=\"ar-title\">Autoregressive Sentence Generation</h4><span class=\"ar-step-badge\" data-ar-badge>Step 1 of 4</span></div><div class=\"ar-seq-box\"><div class=\"ar-seq-label\">Current Input Sequence</div><div class=\"ar-seq\" data-ar-seq><span class=\"ar-tok\">The</span><span class=\"ar-tok\">sky</span></div></div><div class=\"ar-pipe\" aria-label=\"Model processing pipeline\"><div class=\"ar-pipe-node\">Current Input Sequence</div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"ar-pipe-node\">Transformer &rarr; Logits &rarr; Softmax</div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"ar-pipe-node\">Next-Token Probability</div></div><div class=\"ar-probs\"><p class=\"ar-probs-note\">Illustrative next-token probability distribution (greedy decoding picks argmax)</p><div class=\"ar-bars\" data-ar-bars><div class=\"ar-bar-row\"><span class=\"ar-bar-tok\">is</span><div class=\"ar-bar-track\"><div class=\"ar-bar-fill is-top\" style=\"width:80%;\"></div></div><span class=\"ar-bar-pct\">80%</span></div><div class=\"ar-bar-row\"><span class=\"ar-bar-tok\">looks</span><div class=\"ar-bar-track\"><div class=\"ar-bar-fill\" style=\"width:12%;\"></div></div><span class=\"ar-bar-pct\">12%</span></div><div class=\"ar-bar-row\"><span class=\"ar-bar-tok\">appears</span><div class=\"ar-bar-track\"><div class=\"ar-bar-fill\" style=\"width:8%;\"></div></div><span class=\"ar-bar-pct\">8%</span></div></div></div><div class=\"ar-selection\"><span>Selected token: <span class=\"ar-selected-pill\" data-ar-selected>is</span></span><div class=\"ar-controls\"><button type=\"button\" class=\"dec-run\" data-ar-action=\"next\">Generate Next Token</button><button type=\"button\" class=\"dec-reset\" data-ar-action=\"reset\">Reset</button></div></div><p class=\"ar-status\" data-ar-status hidden></p></div><ol><li>The current input is tokenized and processed by the Transformer.</li><li>The model produces logits over its vocabulary.</li><li>Softmax converts logits into probabilities.</li><li>Greedy decoding or sampling selects the next token.</li><li>The selected token is appended to the existing sequence.</li><li>The process repeats until a stopping condition is reached (such as <code>&lt;EOS&gt;</code> or max tokens).</li></ol><p><strong>Remember:</strong> Each generated token becomes part of the context for the next prediction.</p>"
      ]
    ]
  },
  {
    "title": "Masked language modeling (MLM)",
    "questions": [
      [
        "What is masked language modeling?",
        "<p>MLM trains a model to recover selected hidden or corrupted tokens from their surrounding context.</p><ul><li><strong>Input:</strong> Hide or replace selected token information according to the training recipe.</li><li><strong>Context:</strong> The model can often use both left and right context.</li><li><strong>Objective:</strong> Predict the selected original tokens rather than always predicting the next token.</li></ul><p><strong>Remember:</strong> MLM learns by recovering missing information.</p>"
      ],
      [
        "How is MLM different from autoregressive next-token training?",
        "<p>MLM recovers selected tokens from context; autoregressive training predicts a continuation from its prefix.</p><ul><li><strong>MLM:</strong> Commonly support bidirectional representation learning.</li><li><strong>Autoregressive:</strong> Enforce a causal boundary for prediction.</li><li><strong>Evaluation:</strong> The objectives differ, so their probability-based metrics are not automatically interchangeable.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Objective</th><th scope=\"col\">Information available</th><th scope=\"col\">Prediction target</th></tr></thead><tbody><tr><th scope=\"row\">Masked language modeling</th><td>Allowed surrounding context, often both directions</td><td>Selected hidden or corrupted tokens</td></tr><tr><th scope=\"row\">Autoregressive modeling</th><td>A causal prefix</td><td>Next token in the sequence</td></tr></tbody></table></div><p><strong>Remember:</strong> Recover hidden tokens versus continue a prefix.</p>"
      ]
    ]
  },
  {
    "title": "Perplexity - evaluating language models",
    "questions": [
      [
        "What is language-model perplexity?",
        "<p>Perplexity exponentiates average negative log-probability of reference tokens under a probabilistic language model.</p><ul><li><strong>Interpretation:</strong> Lower perplexity means the model assigns higher likelihood to those reference tokens.</li><li><strong>Evaluation:</strong> Measure on appropriate held-out data using a stated context and masking protocol.</li><li><strong>Comparison:</strong> Match tokenizer and evaluation setup; different token units distort direct comparisons.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>Perplexity = exp(-(1 / N) * sum(log p(reference_token_t given allowed context)))</code></p><p class=\"example\"><strong>Example:</strong> N counts scored reference tokens. This form uses natural logarithms and a stated autoregressive evaluation setup.</p><p><strong>Remember:</strong> Perplexity measures reference-token predictability, not overall answer quality.</p>"
      ],
      [
        "Does lower perplexity guarantee better factual or helpful answers?",
        "<p>No; predicting reference text well is different from meeting every product-quality goal.</p><ul><li><strong>Factuality:</strong> A likely continuation can still contain incorrect claims.</li><li><strong>Helpfulness:</strong> Following a user's needs requires evaluation beyond token likelihood.</li><li><strong>Scope:</strong> Use perplexity with task metrics and human assessment where appropriate.</li></ul><p><strong>Remember:</strong> Good likelihood is useful evidence, not a complete quality verdict.</p>"
      ]
    ]
  },
  {
    "title": "Temperature, Top-k, Top-p (nucleus) sampling",
    "questions": [
      [
        "What do temperature, top-k, and top-p control during generation?",
        "<p>They adjust the distribution or candidate set used to select a next token.</p><ul><li><strong>Temperature:</strong> Rescale logits before sampling to alter concentration.</li><li><strong>Top-k:</strong> Keep a fixed number of the highest-probability candidates.</li><li><strong>Top-p:</strong> Keep a high-probability set whose cumulative mass reaches the chosen threshold.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Control</th><th scope=\"col\">What changes</th></tr></thead><tbody><tr><th scope=\"row\">Temperature</th><td>Concentration of the probability distribution</td></tr><tr><th scope=\"row\">Top-k</th><td>Fixed number of leading candidates retained</td></tr><tr><th scope=\"row\">Top-p</th><td>Adaptive set reaching a probability-mass threshold</td></tr></tbody></table></div><p class=\"formula\"><strong>Formula:</strong> <code>For temperature T &gt; 0: sampling_probabilities = softmax(logits / T)</code></p><p><strong>Remember:</strong> Temperature changes concentration; top-k and top-p restrict candidates.</p>"
      ],
      [
        "How do top-k and top-p sampling differ?",
        "<p>Top-k fixes the number of candidates; top-p adapts that number to the distribution.</p><ul><li><strong>Fixed count:</strong> Top-k can retain many or few probability-mass units depending on the scores.</li><li><strong>Adaptive set:</strong> Top-p retains enough leading candidates to meet the probability threshold.</li><li><strong>Selection:</strong> Sample from the retained set after the appropriate normalization.</li></ul><p><strong>Remember:</strong> Top-k fixes a count; top-p fixes a probability-mass target.</p>"
      ]
    ]
  },
  {
    "title": "Greedy vs sampling vs beam search",
    "questions": [
      [
        "How do greedy decoding, sampling, and beam search differ?",
        "<p>They choose continuations through local maximization, random selection, or a limited sequence search.</p><ul><li><strong>Greedy:</strong> Pick the highest-scoring next token.</li><li><strong>Sampling:</strong> Randomly choose from a configured next-token distribution.</li><li><strong>Beam search:</strong> Keep several high-scoring partial sequences and expand them.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Method</th><th scope=\"col\">Core rule</th><th scope=\"col\">Typical tradeoff</th></tr></thead><tbody><tr><th scope=\"row\">Greedy</th><td>Choose the highest-scoring next token</td><td>Simple and fast, commits locally</td></tr><tr><th scope=\"row\">Sampling</th><td>Draw from a configured distribution</td><td>Allows variation; results depend on settings</td></tr><tr><th scope=\"row\">Beam search</th><td>Retain several partial sequences</td><td>More search and computation, not guaranteed better text</td></tr></tbody></table></div><p><strong>Remember:</strong> One best local choice, a random choice, or several search paths.</p>"
      ],
      [
        "Is beam search or a lower temperature always better?",
        "<p>No; decoding quality depends on the task, model, scoring rule, and desired variation.</p><ul><li><strong>Search:</strong> Higher sequence scores do not guarantee more useful text.</li><li><strong>Variation:</strong> Lower temperature usually concentrates sampling but does not make claims true.</li><li><strong>Evaluation:</strong> Compare decoding settings with representative task examples.</li></ul><p><strong>Remember:</strong> Choose decoding for the task, not a universal quality rule.</p>"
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
