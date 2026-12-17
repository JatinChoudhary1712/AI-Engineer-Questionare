const topics = [
  {
    "title": "Why embeddings - dense, semantic vectors",
    "questions": [
      [
        "What is a word embedding?",
        "<p>A <strong>word embedding</strong> is a dense numerical vector representation of a word that captures its semantic meaning, context, and relationships with other words.</p><ul><li><strong>Learning:</strong> Training determines which relationships the coordinates capture.</li><li><strong>Similarity:</strong> Related usages may produce nearby vectors.</li><li><strong>Use:</strong> Supply numerical inputs or similarity features for downstream tasks.</li></ul><p><strong>Remember:</strong> An embedding is a learned representation, not a dictionary definition.</p>"
      ],
      [
        "Why use embeddings instead of raw token IDs?",
        "<p>Embeddings provide learned feature values, while token IDs are only arbitrary identifiers.</p><ul><li><strong>IDs:</strong> A larger integer does not mean a word is more important.</li><li><strong>Lookup:</strong> An embedding table maps each known ID to a vector.</li><li><strong>Relationships:</strong> Training can make useful patterns available to the model.</li></ul><p><strong>Remember:</strong> IDs identify tokens; embeddings represent them.</p>"
      ]
    ]
  },
  {
    "title": "Word2Vec - CBOW vs Skip-gram",
    "questions": [
      [
        "What is Word2Vec?",
        "<p>Word2Vec is a neural network-based technique that converts words into dense numerical vectors (word embeddings) by learning the context in which words appear in a large text corpus.</p><p><strong>Real-life analogy:</strong></p><p>Socho ek bachha newspaper padh raha hai. Usse initially words ka meaning nahi pata, lekin woh repeatedly kuch sentences dekhta hai:</p><ul><li><em>I drink tea every morning.</em></li><li><em>I drink coffee every morning.</em></li><li><em>I drink milk every morning.</em></li></ul><p>Bachha samajhne lagta hai ki <em>tea</em>, <em>coffee</em> aur <em>milk</em> somehow related hain, kyunki ye similar context mein appear ho rahe hain. Word2Vec bhi isi principle par kaam karta hai: words ka context observe karke unki numerical representation learn karta hai.</p>"
      ],
      [
        "What is CBOW and Skip-gram?",
        "<p><strong>Word2Vec</strong> is a technique for generating word embeddings, whereas <strong>CBOW</strong> and <strong>Skip-gram</strong> are two neural network architectures used to train Word2Vec.</p><figure><img src=\"word2vec-overview.png\" alt=\"Word2Vec training architectures: Word2Vec splits into CBOW (Context -> Target) and Skip-gram (Target -> Context) to produce learned word embeddings.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:10px;background:#18181b;padding:12px;margin:12px 0;\"></figure><p><strong>1. CBOW (Continuous Bag of Words)</strong></p><p>CBOW predicts the <strong>target word</strong> using its surrounding context words.</p><p class=\"example\"><strong>Analogy — Fill in the blanks:</strong> <em>\"I drink _____ every morning.\"</em><br>Tum surrounding words dekhkar predict karoge ki missing word <strong>\"tea\"</strong> ho sakta hai.</p><ul><li><strong>Input (Context words):</strong> <code>I</code>, <code>drink</code>, <code>every</code>, <code>morning</code></li><li><strong>Output (Target word):</strong> <code>tea</code></li><li><strong>Objective:</strong> Predict the missing word.</li></ul><figure><img src=\"cbow-architecture.png\" alt=\"CBOW architecture: context words I, drink, every, morning pass into the embedding layer (averaging context vectors) to predict target word tea.\" loading=\"lazy\" style=\"display:block;max-width:500px;width:100%;height:auto;border-radius:10px;background:#18181b;padding:12px;margin:12px 0;\"></figure><p><strong>2. Skip-gram</strong></p><p>Skip-gram predicts the <strong>surrounding words</strong> using the target word.</p><p class=\"example\"><strong>Analogy:</strong> Tumhe sirf <strong>\"tea\"</strong> word diya gaya hai. Ab tum predict karoge ki iske aas-paas kaun se words appear ho sakte hain, jaise <code>drink</code>, <code>morning</code>, <code>hot</code>, <code>cup</code>.</p><ul><li><strong>Input (Target word):</strong> <code>tea</code></li><li><strong>Output (Context words):</strong> <code>I</code>, <code>drink</code>, <code>every</code>, <code>morning</code></li><li><strong>Objective:</strong> Predict nearby words.</li></ul><figure><img src=\"skipgram-architecture.png\" alt=\"Skip-gram architecture: target word tea passes through the embedding layer to predict context words I, drink, every, morning.\" loading=\"lazy\" style=\"display:block;max-width:500px;width:100%;height:auto;border-radius:10px;background:#18181b;padding:12px;margin:12px 0;\"></figure><p><strong>3. Embeddings actually kaise generate hoti hain?</strong></p><div class=\"w2v-viz\" aria-label=\"How Word2Vec Learns Word Embeddings\"><h4 class=\"w2v-viz-title\">How Word2Vec Learns Word Embeddings</h4><div class=\"w2v-flow\"><div class=\"w2v-step\"><div class=\"w2v-step-label\">Step 1</div><div class=\"w2v-step-title\">Initialize Random Embeddings</div><div class=\"w2v-init-list\"><div class=\"w2v-init-row\"><span class=\"w2v-word-tag\">Tea =</span><span class=\"w2v-vec-group\"><span class=\"w2v-cell w2v-cell--zero\">0.12</span><span class=\"w2v-cell w2v-cell--neg\">-0.43</span><span class=\"w2v-cell w2v-cell--pos\">0.21</span></span></div><div class=\"w2v-init-row\"><span class=\"w2v-word-tag\">Coffee =</span><span class=\"w2v-vec-group\"><span class=\"w2v-cell w2v-cell--neg\">-0.31</span><span class=\"w2v-cell w2v-cell--pos\">0.52</span><span class=\"w2v-cell w2v-cell--zero\">0.13</span></span></div></div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"w2v-step\"><div class=\"w2v-step-label\">Step 2</div><div class=\"w2v-step-title\">Predict Words</div><div class=\"w2v-step-desc\">Using CBOW or Skip-gram.</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"w2v-step\"><div class=\"w2v-step-label\">Step 3</div><div class=\"w2v-step-title\">Calculate Prediction Loss</div><div class=\"w2v-step-desc\">Compare predicted words with actual words.</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"w2v-step\"><div class=\"w2v-step-label\">Step 4</div><div class=\"w2v-step-title\">Backpropagation</div><div class=\"w2v-step-desc\">Update embedding weights using gradient descent.</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"w2v-step\"><div class=\"w2v-step-label\">Step 5</div><div class=\"w2v-step-title\">Learned Embeddings</div><div class=\"w2v-matrix-wrap\"><table class=\"w2v-matrix\"><thead><tr><th scope=\"col\">Word</th><th scope=\"col\">Dim 1</th><th scope=\"col\">Dim 2</th><th scope=\"col\">Dim 3</th></tr></thead><tbody><tr><td>Tea</td><td><span class=\"w2v-cell w2v-cell--pos\">0.82</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.65</span></td><td><span class=\"w2v-cell w2v-cell--neg\">-0.21</span></td></tr><tr><td>Coffee</td><td><span class=\"w2v-cell w2v-cell--pos\">0.80</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.68</span></td><td><span class=\"w2v-cell w2v-cell--neg\">-0.19</span></td></tr><tr><td>Car</td><td><span class=\"w2v-cell w2v-cell--neg\">-0.42</span></td><td><span class=\"w2v-cell w2v-cell--zero\">0.12</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.94</span></td></tr></tbody></table></div><p class=\"w2v-caption\">Illustrative values after repeated training.</p></div></div></div><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Word2Vec variant</th><th scope=\"col\">Input signal</th><th scope=\"col\">Prediction target</th></tr></thead><tbody><tr><th scope=\"row\">CBOW</th><td>Surrounding context words</td><td>A target word</td></tr><tr><th scope=\"row\">Skip-gram</th><td>A target word</td><td>Surrounding context words</td></tr></tbody></table></div><p><strong>Remember:</strong> CBOW uses context to predict a word; Skip-gram uses a word to predict context.</p>"
      ],
      [
        "Are Word2Vec vectors contextual embeddings?",
        "<p>Ordinary Word2Vec assigns each vocabulary word one learned vector, regardless of the current sentence.</p><ul><li><strong>Static lookup:</strong> Reuse the same stored vector for each occurrence.</li><li><strong>Ambiguity:</strong> Bank has one vector even when used in different senses.</li><li><strong>Contrast:</strong> Contextual models compute representations that depend on surrounding text.</li></ul><p><strong>Remember:</strong> Word2Vec learns from context but stores static word vectors.</p>"
      ]
    ]
  },
  {
    "title": "GloVe - global co-occurrence statistics",
    "questions": [
      [
        "What is GloVe?",
        "<p><strong>1. Real-life analogy</strong></p><p>Socho hum hazaaron books analyse karte hain aur observe karte hain:</p><ul><li><strong>Tea</strong> ke aas-paas <code>milk</code>, <code>sugar</code>, <code>cup</code> jaise words aate hain.</li><li><strong>Coffee</strong> ke aas-paas bhi <code>milk</code>, <code>sugar</code>, <code>cup</code> jaise words aate hain.</li><li><strong>Car</strong> ke aas-paas <code>road</code>, <code>engine</code>, <code>petrol</code> jaise words aate hain.</li></ul><p>Is counting se humein pata chalta hai ki <em>tea</em> aur <em>coffee</em> related hain, lekin <em>car</em> alag hai. GloVe isi information ka use karke meaningful word embeddings generate karta hai.</p><p><strong>2. What is GloVe?</strong></p><p><strong>GloVe (Global Vectors for Word Representation)</strong> is an unsupervised learning algorithm that generates dense word embeddings using global word co-occurrence statistics across a text corpus.</p><p><strong>3. Technical working (Interactive Walkthrough)</strong></p><div class=\"glove-viz\" data-step=\"1\" data-win=\"1\" aria-label=\"Interactive GloVe Walkthrough\"><div class=\"glove-head\"><h4 class=\"glove-title\">How GloVe Learns Embeddings (Click Steps)</h4><span class=\"glove-badge\" data-glove-badge>Step 1 of 6</span></div><div class=\"glove-tabs\" role=\"tablist\" aria-label=\"GloVe steps\"><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"true\" data-glove-step=\"1\">1. Corpus</button><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"false\" data-glove-step=\"2\">2. Window</button><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"false\" data-glove-step=\"3\">3. Matrix</button><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"false\" data-glove-step=\"4\">4. Init</button><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"false\" data-glove-step=\"5\">5. Optimize</button><button type=\"button\" class=\"glove-tab\" role=\"tab\" aria-selected=\"false\" data-glove-step=\"6\">6. Learned</button></div><div class=\"glove-panel is-active\" data-glove-panel=\"1\"><h5 class=\"glove-panel-title\">Step 1 — Input corpus</h5><p class=\"glove-panel-sub\">Start with all sentences in the training corpus:</p><div class=\"glove-corpus\"><div class=\"glove-sent\">I drink tea.</div><div class=\"glove-sent\">I drink coffee.</div><div class=\"glove-sent\">I like tea.</div></div></div><div class=\"glove-panel\" data-glove-panel=\"2\"><div class=\"glove-win-controls\"><h5 class=\"glove-panel-title\" style=\"margin:0;\">Step 2 — Slide the context window (Window size = 1)</h5><div style=\"display:flex;gap:6px;\"><button type=\"button\" class=\"glove-nav-btn\" data-glove-win-nav=\"prev\">← Prev word</button><button type=\"button\" class=\"glove-nav-btn\" data-glove-win-nav=\"next\">Next word →</button></div></div><p class=\"glove-panel-sub\">Click any word below to slide the window and explore neighbouring words:</p><div class=\"glove-win-sents\"><div class=\"glove-win-row\"><button type=\"button\" class=\"glove-tok is-ctx\" data-glove-win=\"0\">I</button><button type=\"button\" class=\"glove-tok is-center\" data-glove-win=\"1\">drink</button><button type=\"button\" class=\"glove-tok is-ctx\" data-glove-win=\"2\">tea</button></div><div class=\"glove-win-row\"><button type=\"button\" class=\"glove-tok\" data-glove-win=\"3\">I</button><button type=\"button\" class=\"glove-tok\" data-glove-win=\"4\">drink</button><button type=\"button\" class=\"glove-tok\" data-glove-win=\"5\">coffee</button></div><div class=\"glove-win-row\"><button type=\"button\" class=\"glove-tok\" data-glove-win=\"6\">I</button><button type=\"button\" class=\"glove-tok\" data-glove-win=\"7\">like</button><button type=\"button\" class=\"glove-tok\" data-glove-win=\"8\">tea</button></div></div><div class=\"glove-note\" data-glove-win-note>Center word: \"drink\" | Window (size = 1) neighbors: I, tea -> Co-occurrence pairs: (drink, I), (drink, tea)</div></div><div class=\"glove-panel\" data-glove-panel=\"3\"><h5 class=\"glove-panel-title\">Step 3 — Build the co-occurrence matrix</h5><p class=\"glove-panel-sub\">Click any cell in the matrix to inspect how often two words appear together:</p><div class=\"glove-co-wrap\"><table class=\"glove-co\"><thead><tr><th></th><th>I</th><th>drink</th><th>tea</th><th>coffee</th><th>like</th></tr></thead><tbody><tr><th>I</th><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(I, I) = 0: A word is not paired with itself.\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero is-selected\" data-glove-cell data-glove-note=\"(I, drink) = 2: Appear together in 'I drink tea.' and 'I drink coffee.'\">2</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(I, tea) = 0: Not adjacent within window size = 1.\">0</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(I, coffee) = 0: Not adjacent within window size = 1.\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(I, like) = 1: Appear together in 'I like tea.'\">1</button></td></tr><tr><th>drink</th><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(drink, I) = 2: Appear together in 'I drink tea.' and 'I drink coffee.'\">2</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(drink, drink) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(drink, tea) = 1: Appear together in 'I drink tea.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(drink, coffee) = 1: Appear together in 'I drink coffee.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(drink, like) = 0\">0</button></td></tr><tr><th>tea</th><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(tea, I) = 0: Not adjacent within window size = 1.\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(tea, drink) = 1: Appear together in 'I drink tea.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(tea, tea) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(tea, coffee) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(tea, like) = 1: Appear together in 'I like tea.'\">1</button></td></tr><tr><th>coffee</th><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(coffee, I) = 0: Not adjacent within window size = 1.\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(coffee, drink) = 1: Appear together in 'I drink coffee.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(coffee, tea) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(coffee, coffee) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(coffee, like) = 0\">0</button></td></tr><tr><th>like</th><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(like, I) = 1: Appear together in 'I like tea.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(like, drink) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn is-nonzero\" data-glove-cell data-glove-note=\"(like, tea) = 1: Appear together in 'I like tea.'\">1</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(like, coffee) = 0\">0</button></td><td><button type=\"button\" class=\"glove-co-btn\" data-glove-cell data-glove-note=\"(like, like) = 0\">0</button></td></tr></tbody></table></div><div class=\"glove-note\" data-glove-co-note>(I, drink) = 2: Appear together in 'I drink tea.' and 'I drink coffee.'</div></div><div class=\"glove-panel\" data-glove-panel=\"4\"><h5 class=\"glove-panel-title\">Step 4 — Initialize random embeddings</h5><p class=\"glove-panel-sub\">Each word starts with a random vector before optimization:</p><div class=\"w2v-init-list\"><div class=\"w2v-init-row\"><span class=\"w2v-word-tag\">Tea =</span><span class=\"w2v-vec-group\"><span class=\"w2v-cell w2v-cell--zero\">0.12</span><span class=\"w2v-cell w2v-cell--neg\">-0.43</span><span class=\"w2v-cell w2v-cell--pos\">0.21</span></span></div><div class=\"w2v-init-row\"><span class=\"w2v-word-tag\">Coffee =</span><span class=\"w2v-vec-group\"><span class=\"w2v-cell w2v-cell--neg\">-0.31</span><span class=\"w2v-cell w2v-cell--pos\">0.52</span><span class=\"w2v-cell w2v-cell--zero\">0.13</span></span></div></div></div><div class=\"glove-panel\" data-glove-panel=\"5\"><h5 class=\"glove-panel-title\">Step 5 — Optimize embeddings</h5><p class=\"glove-panel-sub\">Compare the dot product of word vectors (with biases) against the logarithm of co-occurrence counts:</p><p class=\"formula\" style=\"margin:8px 0;\"><code>w_i · w_j + b_i + b_j &approx; log(X_ij)</code></p><p class=\"glove-panel-sub\" style=\"margin-bottom:0;\">Calculate weighted least-squares loss and update embedding weights using gradient-based optimization.</p></div><div class=\"glove-panel\" data-glove-panel=\"6\"><h5 class=\"glove-panel-title\">Step 6 — Learned dense embeddings</h5><div class=\"w2v-matrix-wrap\"><table class=\"w2v-matrix\"><thead><tr><th scope=\"col\">Word</th><th scope=\"col\">Dim 1</th><th scope=\"col\">Dim 2</th><th scope=\"col\">Dim 3</th></tr></thead><tbody><tr><td>Tea</td><td><span class=\"w2v-cell w2v-cell--pos\">0.82</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.65</span></td><td><span class=\"w2v-cell w2v-cell--neg\">-0.21</span></td></tr><tr><td>Coffee</td><td><span class=\"w2v-cell w2v-cell--pos\">0.80</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.68</span></td><td><span class=\"w2v-cell w2v-cell--neg\">-0.19</span></td></tr><tr><td>Drink</td><td><span class=\"w2v-cell w2v-cell--pos\">0.71</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.42</span></td><td><span class=\"w2v-cell w2v-cell--pos\">0.32</span></td></tr></tbody></table></div><p class=\"w2v-caption\">Illustrative embedding values after training.</p></div><div class=\"glove-foot\"><button type=\"button\" class=\"glove-nav-btn\" data-glove-nav=\"prev\" disabled>← Previous Step</button><button type=\"button\" class=\"glove-nav-btn\" data-glove-nav=\"next\">Next Step →</button></div></div><p><strong>4. Word2Vec vs GloVe</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Feature</th><th scope=\"col\">Word2Vec</th><th scope=\"col\">GloVe</th></tr></thead><tbody><tr><th scope=\"row\">Approach</th><td>Prediction-based</td><td>Count-based</td></tr><tr><th scope=\"row\">Context window</th><td>Generates training examples</td><td>Builds co-occurrence matrix</td></tr><tr><th scope=\"row\">Learning</th><td>Predicts words</td><td>Learns from co-occurrence statistics</td></tr><tr><th scope=\"row\">Training method</th><td>CBOW / Skip-gram</td><td>Weighted least-squares optimization</td></tr><tr><th scope=\"row\">Output</th><td>Dense embeddings</td><td>Dense embeddings</td></tr></tbody></table></div><p><strong>Word2Vec words ko predict karke embeddings seekhta hai, jabki GloVe words ke saath appear hone ki statistics se embeddings seekhta hai.</strong></p><p><strong>5. Quick revision notes:</strong> GloVe stands for <strong>Global Vectors for Word Representation</strong>. It constructs a global word co-occurrence matrix using context windows and optimizes word vectors based on co-occurrence statistics to generate dense, static word embeddings. <a href=\"https://nlp.stanford.edu/projects/glove/\" target=\"_blank\" rel=\"noopener noreferrer\">GloVe project</a></p>"
      ],
      [
        "How does GloVe differ from Word2Vec at a basic level?",
        "<p>GloVe explicitly fits global co-occurrence statistics, while Word2Vec trains local prediction tasks.</p><div class=\"example\"><p style=\"margin:0 0 6px 0;\"><strong>Real-life analogy:</strong> Socho do students hain jo words ka meaning seekh rahe hain:</p><ul style=\"margin:0;\"><li><strong>Word2Vec:</strong> Pehla student fill-in-the-blanks solve karke words ke relationships seekhta hai.</li><li><strong>GloVe:</strong> Doosra student saari books mein count karta hai ki kaun se words kitni baar ek doosre ke aas-paas aaye hain.</li></ul></div><ul><li><strong>GloVe:</strong> Learn from a matrix summarizing corpus co-occurrences.</li><li><strong>Word2Vec:</strong> Learn through context-word prediction objectives.</li><li><strong>Common result:</strong> Both can yield useful static vectors with context-independent lookup.</li></ul><p><strong>Remember:</strong> Global statistics versus local prediction, both yielding word vectors.</p>"
      ]
    ]
  },
  {
    "title": "FastText - subword embeddings, handles OOV",
    "questions": [
      [
        "What is FastText's main idea for word embeddings?",
        "<p>FastText represents words using learned character n-gram information as well as word-level information.</p><ul><li><strong>Subwords:</strong> Reuse patterns inside related word spellings.</li><li><strong>Composition:</strong> Combine subword vectors to form a word representation.</li><li><strong>Coverage:</strong> Often construct vectors for words absent from the training vocabulary.</li></ul><p><strong>Remember:</strong> FastText shares information through pieces inside words.</p><p><a href=\"https://fasttext.cc/docs/en/unsupervised-tutorial.html\" target=\"_blank\" rel=\"noopener noreferrer\">FastText word vectors</a></p>"
      ],
      [
        "How can FastText represent an out-of-vocabulary word?",
        "<p>It can compose a representation from character n-grams with learned vectors.</p><ul><li><strong>Breakdown:</strong> Extract the unfamiliar word's character pieces.</li><li><strong>Reuse:</strong> Combine pieces that received useful training.</li><li><strong>Limit:</strong> A constructed vector is not guaranteed to capture the word's actual meaning.</li></ul><p><strong>Remember:</strong> Subword coverage helps with unfamiliar spellings, not perfect understanding.</p>"
      ]
    ]
  },
  {
    "title": "Cosine similarity on embeddings",
    "questions": [
      [
        "What does cosine similarity measure?",
        "<p>Cosine similarity measures how closely two nonzero vectors point in the same direction.</p><ul><li><strong>Direction:</strong> Compare alignment rather than raw vector length.</li><li><strong>Range:</strong> Mathematical values lie between minus one and one.</li><li><strong>Interpretation:</strong> A useful semantic comparison requires embeddings trained for that purpose.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>cosine(a, b) = dot(a, b) / (norm(a) * norm(b))</code></p><p><strong>Remember:</strong> Cosine compares direction, not magnitude.</p>"
      ],
      [
        "Does a high cosine similarity guarantee that two texts mean the same thing?",
        "<p>No; similarity reflects the embedding model and may miss important distinctions.</p><ul><li><strong>Negation:</strong> Similar wording with opposite meaning can still be close.</li><li><strong>Task:</strong> A retrieval embedding and a word embedding need not encode the same relationships.</li><li><strong>Edge case:</strong> Cosine is undefined when either vector has zero norm.</li></ul><p><strong>Remember:</strong> A similarity score is evidence to validate, not a semantic guarantee.</p>"
      ]
    ]
  },
  {
    "title": "Analogy tasks: king - man + woman = queen",
    "questions": [
      [
        "What is a word-embedding analogy task?",
        "<p>An analogy task tests whether vector offsets reflect a relationship between words.</p><ul><li><strong>Operation:</strong> Subtract one word vector and add another.</li><li><strong>Search:</strong> Find a nearby vocabulary vector to the resulting vector.</li><li><strong>Example:</strong> The classic king-minus-man-plus-woman illustration may retrieve queen for some embeddings.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>vector(king) - vector(man) + vector(woman) -&gt; search for a nearby word vector</code></p><p class=\"example\"><strong>Example:</strong> Queen is a classic illustrative retrieval result for some embeddings, not an identity guaranteed by the formula.</p><p><strong>Remember:</strong> Analogy arithmetic is an empirical pattern, not an exact language law.</p>"
      ],
      [
        "Why should we treat embedding analogy results cautiously?",
        "<p>They depend on training data, the evaluation method, and which relationships the model captures.</p><ul><li><strong>Reliability:</strong> Not every analogy is solved correctly or consistently.</li><li><strong>Bias:</strong> Learned vector relationships can reflect stereotypes in the corpus.</li><li><strong>Meaning:</strong> One successful result does not prove broad reasoning ability.</li></ul><p><strong>Remember:</strong> A neat analogy can coexist with errors and bias.</p>"
      ]
    ]
  },
  {
    "title": "Static vs contextual embeddings",
    "questions": [
      [
        "How do static and contextual embeddings differ?",
        "<p>Static embeddings reuse one vector per word; contextual embeddings vary with surrounding text.</p><ul><li><strong>Static:</strong> Word2Vec and GloVe usually return fixed vocabulary vectors.</li><li><strong>Contextual:</strong> A model such as BERT computes position-specific representations.</li><li><strong>Benefit:</strong> Context can help distinguish different uses of the same word.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Embedding</th><th scope=\"col\">Representation of a word</th><th scope=\"col\">Example family</th></tr></thead><tbody><tr><th scope=\"row\">Static</th><td>One vocabulary vector reused across occurrences</td><td>Word2Vec, GloVe</td></tr><tr><th scope=\"row\">Contextual</th><td>A vector computed for the current occurrence</td><td>BERT-style encoders</td></tr></tbody></table></div><p><strong>Remember:</strong> Static vectors identify a word; contextual vectors represent its current use.</p>"
      ],
      [
        "Why does context matter when representing an ambiguous word?",
        "<p>The same word can express different meanings in different sentences.</p><ul><li><strong>Example:</strong> Bank in a river description differs from bank in a finance discussion.</li><li><strong>Static limit:</strong> One stored word vector merges these usages.</li><li><strong>Contextual approach:</strong> Neighboring words influence the representation of that occurrence.</li></ul><p><strong>Remember:</strong> The sentence helps determine which meaning is relevant.</p>"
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
