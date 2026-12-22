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
        "<p><strong>1. Definition:</strong> <strong>Perplexity</strong> means confusion. In NLP, perplexity measures how uncertain or surprised a language model is when predicting the actual next tokens in a sequence.</p><ul><li><strong>Low perplexity:</strong> The model assigns <strong>high probability</strong> to the correct tokens.</li><li><strong>High perplexity:</strong> The model assigns <strong>low probability</strong> to the correct tokens.</li></ul><p><strong>2. Example:</strong> <code>\"The sun rises in the ___\"</code> · Actual next word: <strong>East</strong></p><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:14px 0;\"><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:14px;background:var(--ui-surface);\"><div style=\"font-weight:700;margin-bottom:10px;\">Model A — Confident</div><div style=\"display:grid;grid-template-columns:48px 1fr 36px;gap:8px 10px;align-items:center;font-size:13px;\"><span>East</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:95%;height:100%;border-radius:999px;background:#16a34a;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">95%</span><span>West</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:2%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">2%</span><span>North</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:2%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">2%</span><span>South</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:1%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">1%</span></div><hr style=\"border:0;border-top:1px solid var(--ui-line);margin:12px 0;\"><div style=\"font-size:12px;opacity:0.75;\">Perplexity</div><div style=\"font-size:26px;font-weight:800;color:#16a34a;line-height:1.15;margin:2px 0;\">1.05</div><div style=\"font-size:12.5px;opacity:0.8;\">Less confused (1 / 0.95)</div></div><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:14px;background:var(--ui-surface);\"><div style=\"font-weight:700;margin-bottom:10px;\">Model B — Confused</div><div style=\"display:grid;grid-template-columns:48px 1fr 36px;gap:8px 10px;align-items:center;font-size:13px;\"><span>East</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:25%;height:100%;border-radius:999px;background:#16a34a;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">25%</span><span>West</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:25%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">25%</span><span>North</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:25%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">25%</span><span>South</span><div style=\"height:10px;border-radius:999px;background:var(--ui-line);overflow:hidden;\"><div style=\"width:25%;height:100%;border-radius:999px;background:#94a3b8;\"></div></div><span style=\"text-align:right;font-variant-numeric:tabular-nums;\">25%</span></div><hr style=\"border:0;border-top:1px solid var(--ui-line);margin:12px 0;\"><div style=\"font-size:12px;opacity:0.75;\">Perplexity</div><div style=\"font-size:26px;font-weight:800;color:#ea580c;line-height:1.15;margin:2px 0;\">4.00</div><div style=\"font-size:12.5px;opacity:0.8;\">More confused (1 / 0.25)</div></div></div><p><strong>3. Technical working:</strong></p><p>For a single token:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"PPL equals 1 divided by P of actual token\"><mrow><mi>PPL</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mi>P</mi><mo>(</mo><mtext>actual token</mtext><mo>)</mo></mrow></mfrac></mrow></math><p>For an entire sequence:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"PPL equals e to the power of Average Cross-Entropy Loss\"><mrow><mi>PPL</mi><mo>=</mo><msup><mi>e</mi><mtext>Average Cross-Entropy Loss</mtext></msup></mrow></math><p><strong>How to use it in evaluation:</strong></p><ul><li><strong>Held-out data:</strong> Avoid evaluating memorized training examples as generalization evidence.</li><li><strong>Comparability:</strong> Match tokenizer, dataset, and context-handling protocol.</li><li><strong>Limits:</strong> Perplexity does not directly measure factuality, safety, or instruction following.</li></ul><p><strong>Remember:</strong> Lower perplexity means less confusion on held-out tokens — comparable perplexity needs comparable token units and evaluation conditions.</p>"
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
        "<p><strong>BERTScore</strong> is an NLP evaluation metric that measures <strong>semantic similarity</strong> between AI-generated text and human-written reference text using <strong>contextual embeddings</strong>.</p><p>Unlike BLEU and ROUGE, it considers the <strong>meaning of words</strong> rather than just exact word matching.</p><ul><li><strong>Reference:</strong> <code>I love my dog.</code></li><li><strong>AI response:</strong> <code>I adore my pitbull.</code></li></ul><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:16px;margin:14px 0;background:var(--ui-surface);\"><div style=\"font-size:12.5px;font-weight:700;opacity:0.8;margin-bottom:8px;\">Reference</div><div style=\"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:center;text-align:center;\"><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:12px 6px;font-size:17px;font-weight:700;background:rgba(22,163,74,0.12);\">I</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:12px 6px;font-size:17px;font-weight:700;background:rgba(22,163,74,0.12);\">love</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:12px 6px;font-size:17px;font-weight:700;background:rgba(22,163,74,0.12);\">my</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:12px 6px;font-size:17px;font-weight:700;background:rgba(22,163,74,0.12);\">dog</div><div style=\"height:26px;border-left:3px solid #16a34a;margin:0 auto;\"></div><div style=\"height:26px;border-left:3px dashed #16a34a;margin:0 auto;\"></div><div style=\"height:26px;border-left:3px solid #16a34a;margin:0 auto;\"></div><div style=\"height:26px;border-left:3px dashed #16a34a;margin:0 auto;\"></div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:10px 6px;font-size:16px;font-weight:600;background:rgba(22,163,74,0.12);\">I</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:10px 6px;font-size:16px;font-weight:600;background:rgba(22,163,74,0.12);\">adore</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:10px 6px;font-size:16px;font-weight:600;background:rgba(22,163,74,0.12);\">my</div><div style=\"border:1.5px solid #16a34a;border-radius:10px;padding:10px 6px;font-size:16px;font-weight:600;background:rgba(22,163,74,0.12);\">pitbull</div></div><div style=\"font-size:12.5px;font-weight:700;opacity:0.8;margin-top:8px;\">AI response</div><div style=\"text-align:center;color:#16a34a;font-weight:700;font-size:16px;margin:12px 0 14px;\">High semantic similarity</div><hr style=\"border:0;border-top:1px solid var(--ui-line);margin:10px 0 12px;\"><div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;\"><strong>BLEU</strong><span style=\"font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(234,88,12,0.16);color:#ea580c;\">Lower textual similarity</span></div><div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;\"><strong>BERTScore</strong><span style=\"font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(22,163,74,0.16);color:#16a34a;\">Higher semantic similarity</span></div><div style=\"font-size:11.5px;opacity:0.7;margin-top:10px;\">Solid line = exact word match · Dashed line = contextual / semantic match</div></div><ul><li><strong>Representations:</strong> Encode token occurrences using a selected contextual model.</li><li><strong>Matching:</strong> Align token similarities to summarize candidate-reference agreement.</li><li><strong>Variants:</strong> Scores depend on the model, settings, and any normalization choices.</li></ul><p><strong>Remember:</strong> BERTScore uses contextual similarity instead of only exact word overlap. <a href=\"https://arxiv.org/abs/1904.09675\" target=\"_blank\" rel=\"noopener noreferrer\">BERTScore paper</a></p>"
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
        "<p><strong>1. Definition:</strong> <strong>Human evaluation</strong> is the process of assessing NLP-generated responses using human judgment to measure qualities that automated metrics cannot reliably capture, such as <strong>factual correctness</strong>, <strong>relevance</strong>, <strong>coherence</strong>, and <strong>usefulness</strong>.</p><p><strong>2. Analogy:</strong> Maan lo teacher students ke answers check kar raha hai.</p><ul><li><strong>Question:</strong> What is the capital of India?</li><li><strong>Reference:</strong> <code>New Delhi is the capital of India.</code></li><li><strong>AI response A:</strong> <code>Mumbai is the capital of India.</code></li><li><strong>AI response B:</strong> <code>India's capital city is New Delhi.</code></li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Evaluation</th><th scope=\"col\">Response A</th><th scope=\"col\">Response B</th></tr></thead><tbody><tr><th scope=\"row\">BLEU</th><td>High word overlap</td><td>Lower word overlap</td></tr><tr><th scope=\"row\">BERTScore</th><td>Potentially high</td><td>High semantic similarity</td></tr><tr><th scope=\"row\">Human evaluation</th><td>❌ Incorrect</td><td>✅ Correct</td></tr></tbody></table></div><ul><li><strong>Criteria:</strong> Define dimensions such as correctness, relevance, clarity, and faithfulness.</li><li><strong>Procedure:</strong> Use representative examples and clear rating instructions.</li><li><strong>Reliability:</strong> Compare raters and review disagreements rather than assuming one judgment is universal.</li></ul><p><strong>Remember:</strong> Human evaluation needs a rubric, not just an impression.</p>"
      ],
      [
        "How can we make human evaluation more consistent?",
        "<p><strong>1. Definition:</strong> Human evaluation can be made more consistent by using <strong>standardized evaluation criteria</strong>, <strong>clear scoring guidelines</strong>, and <strong>multiple evaluators</strong> to reduce individual bias and subjectivity.</p><p><strong>2. Analogy:</strong> Maan lo three teachers ek hi answer sheet check kar rahe hain.</p><p><strong>Without guidelines:</strong></p><ul><li>Teacher A → <code>9/10</code></li><li>Teacher B → <code>5/10</code></li><li>Teacher C → <code>7/10</code></li></ul><p>Sab apne personal judgment ke according marks de rahe hain.</p><p>Ab sabhi teachers ko ek common <strong>evaluation rubric</strong> (scoring guidelines) de diya jaaye:</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Evaluation criteria</th><th scope=\"col\">Maximum marks</th></tr></thead><tbody><tr><th scope=\"row\">Factual correctness</th><td>4</td></tr><tr><th scope=\"row\">Relevance</th><td>3</td></tr><tr><th scope=\"row\">Clarity</th><td>2</td></tr><tr><th scope=\"row\">Grammar</th><td>1</td></tr><tr><th scope=\"row\">Total</th><td><strong>10</strong></td></tr></tbody></table></div><p>Ab sabhi teachers same criteria ke basis par evaluation karenge, jisse scoring more consistent hogi.</p><ul><li><strong>Blinding:</strong> Hide model identities when appropriate to reduce expectation bias.</li><li><strong>Agreement:</strong> Use multiple raters or adjudication to understand inconsistent judgments.</li></ul><p><strong>Remember:</strong> Consistent instructions make human judgments easier to compare.</p>"
      ]
    ]
  },
  {
    "title": "Exact Match (EM) - QA tasks",
    "questions": [
      [
        "What is Exact Match in question answering?",
        "<p><strong>1. Definition:</strong> <strong>Exact Match (EM)</strong> is an NLP evaluation metric that measures whether the model's predicted answer <strong>exactly matches</strong> the reference answer. It is commonly used in <strong>question-answering systems</strong>.</p><p><strong>2. Analogy:</strong> Maan lo teacher ne fill-in-the-blank question diya hai.</p><ul><li><strong>Question:</strong> What is the capital of India?</li><li><strong>Reference answer:</strong> <code>New Delhi</code></li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">AI-predicted answer</th><th scope=\"col\">Exact Match</th></tr></thead><tbody><tr><td><code>New Delhi</code></td><td><code>1</code> ✅</td></tr><tr><td><code>Mumbai</code></td><td><code>0</code> ❌</td></tr><tr><td><code>New Delhi, India</code></td><td><code>0</code> ❌</td></tr><tr><td><code>The capital is New Delhi</code></td><td><code>0</code> ❌</td></tr><tr><td><code>new delhi</code></td><td><code>1</code> ✅</td></tr></tbody></table></div><p>Even if the answer is factually correct, Exact Match gives zero if it doesn't exactly match the reference after normalization. Normalization commonly removes <strong>capitalization differences</strong>, <strong>punctuation</strong>, <strong>articles</strong>, and <strong>extra whitespace</strong>.</p><p><strong>3. Formula:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"EM equals Exactly matched answers divided by Total questions times 100\"><mrow><mi>EM</mi><mo>=</mo><mfrac><mtext>Exactly matched answers</mtext><mtext>Total questions</mtext></mfrac><mo>×</mo><mn>100</mn></mrow></math><p>Suppose a model answers <strong>100</strong> questions, and <strong>85</strong> answers exactly match their references: <strong>Exact Match = 85%</strong>.</p><p><strong>4. Limitation:</strong> Exact Match does not understand semantic similarity or partial correctness. For example, if the reference is <code>\"United States\"</code> and the prediction is <code>\"USA\"</code>, the Exact Match score is <strong>0</strong>, despite both referring to the same country.</p><p><strong>Remember:</strong> Exact means exact under the stated normalization and evaluation rules.</p>"
      ],
      [
        "Why can Exact Match be harsh on a valid answer?",
        "<p><strong>Exact Match</strong> can be harsh on valid answers because it requires the predicted answer to <strong>exact-match</strong> the normalized reference answer, even when a differently worded answer is semantically or factually correct.</p><p><strong>Example:</strong></p><ul><li><strong>Question:</strong> Who invented the telephone?</li><li><strong>Reference answer:</strong> <code>Alexander Graham Bell</code></li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">AI-generated answer</th><th scope=\"col\">Factually correct?</th><th scope=\"col\">Exact Match</th></tr></thead><tbody><tr><td><code>Alexander Graham Bell</code></td><td>✅ Yes</td><td><code>1</code></td></tr><tr><td><code>Alexander Graham Bell invented the telephone.</code></td><td>✅ Yes</td><td><code>0</code></td></tr><tr><td><code>A. G. Bell</code></td><td>✅ Yes</td><td><code>0</code></td></tr></tbody></table></div><p>Although all three answers convey the same correct information, Exact Match penalizes differences in <strong>wording</strong>, <strong>abbreviations</strong>, and <strong>additional information</strong>.</p><p><strong>Solution:</strong> Use Exact Match alongside other evaluation metrics:</p><ul><li><strong>Token-level F1:</strong> Measures partial word overlap.</li><li><strong>BERTScore:</strong> Measures semantic similarity.</li><li><strong>Human evaluation:</strong> Assesses actual correctness.</li></ul><p><strong>Remember:</strong> An exact string mismatch is not always a meaning mismatch.</p>"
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
