const topics = [
  {
    "title": "Why transformers replaced RNNs - parallelism and long-range attention",
    "questions": [
      [
        "Why did transformers become popular for language modeling?",
        "<p><strong>1. General Definition</strong></p><p>Transformers became popular for language modeling because they can understand relationships between words, capture long-range dependencies, and process sequences in parallel during training more effectively than traditional RNNs and LSTMs.</p><p><strong>2. Real-Life Analogy</strong></p><div class=\"example\"><p style=\"margin:0 0 6px 0;\">Imagine two students reading a story:</p><ul style=\"margin:0;\"><li><strong>Student A (RNN):</strong> Ek-ek word padhta hai aur previous information apni memory mein rakhta hai. Long story mein purani details bhool sakta hai.</li><li><strong>Student B (Transformer):</strong> Poori available story ek saath dekh sakta hai aur kisi bhi word ko directly doosre relevant words se connect kar sakta hai (self-attention se), isliye purani details nahi bhoolta aur training bhi fast hoti hai.</li></ul></div><ul><li><strong>Parallel training:</strong> Process many positions together instead of recurrently updating one state at a time.</li><li><strong>Connections:</strong> Attention can link distant tokens without a long recurrent chain.</li><li><strong>Tradeoff:</strong> Standard full attention can be expensive for long sequences; RNNs still have useful applications.</li></ul><p><strong>Remember:</strong> Transformers improve training parallelism and direct context access.</p><p><a href=\"https://arxiv.org/abs/1706.03762\" target=\"_blank\" rel=\"noopener noreferrer\">Original transformer paper</a></p>"
      ],
      [
        "Are transformer generation steps all parallel?",
        "<p><strong>1. General Definition</strong></p><p><strong>No.</strong> In autoregressive Transformers like GPT, training can be parallel, but token generation is <strong>sequential</strong>. Each new token depends on the previously generated tokens.</p><p><strong>2. Real-Life Analogy</strong></p><div class=\"example\"><p style=\"margin:0 0 6px 0;\">Imagine two situations:</p><ul style=\"margin:0;\"><li><strong>Training:</strong> Tumhare paas already complete story hai. Tum ek saath multiple sentences analyse kar sakte ho.</li><li><strong>Generation:</strong> Tum khud ek story likh rahe ho. Agla word decide karne ke liye tumhe pata hona chahiye ki pehle kya likha hai.</li></ul></div><ul><li><strong>Training:</strong> Known target sequences allow parallel token-position computation with causal masks.</li><li><strong>Generation:</strong> Each next token depends on the previously generated tokens.</li><li><strong>Distinction:</strong> Parallel work within a step is different from generating all unknown future tokens at once.</li></ul><p><strong>Remember:</strong> Parallel training does not imply fully parallel autoregressive generation.</p>"
      ]
    ]
  },
  {
    "title": "Self-attention - every token attending to every other",
    "questions": [
      [
        "What is self-attention?",
        "<p><strong>Self-attention</strong> is a mechanism that allows each token in a sequence to look at other relevant tokens within the same sequence and build a context-aware representation of itself.</p><p><strong>Analogy:</strong></p><div class=\"example\"><p style=\"margin:0;\">Imagine tumhare school mein ek group discussion ho rahi hai. Tum sabhi students ki baatein sunte ho, lekin jo tumhare topic se relevant baat kar rahe hain, unko zyada attention dete ho. Self-attention bhi exactly isi tarah relevant words ko zyada importance deta hai.</p></div><p><strong>Technical Working:</strong></p><p>Consider the sentence: <em>\"The dog was hungry because it had not eaten.\"</em> Model ko samajhna hai ki <code>\"it\"</code> kise refer kar raha hai.</p><figure><img src=\"self-attention-it-dog.png\" alt=\"Self-attention connecting 'it' strongly to 'dog' and 'hungry' in 'The dog was hungry because it'.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:10px;background:#ffffff;padding:12px;margin:12px 0;\"></figure><p>Self-attention works in four steps:</p><ol><li>Token apni <strong>Query</strong> ko available tokens ki <strong>Keys</strong> se compare karta hai.</li><li>Har token ka <strong>relevance score</strong> calculate hota hai.</li><li><strong>Softmax</strong> se scores ko attention weights mein convert kiya jata hai.</li><li><strong>Values</strong> ka weighted sum calculate karke contextual representation banayi jaati hai.</li></ol><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Vector</th><th scope=\"col\">In this example</th><th scope=\"col\">Meaning</th></tr></thead><tbody><tr><th scope=\"row\">Query (Q)</th><td>\"it\" ka query vector</td><td>Main kisko refer kar raha hoon?</td></tr><tr><th scope=\"row\">Key (K)</th><td>Sabhi tokens ke key vectors</td><td>Kya meri information relevant hai?</td></tr><tr><th scope=\"row\">Value (V)</th><td>Sabhi tokens ke value vectors</td><td>Main kaunsi information contribute kar sakta hoon?</td></tr></tbody></table></div><p><strong>How do we calculate the relevance score?</strong></p><ol><li><strong>Query (Q) aur Key (K) ka dot product</strong> tokens ke beech relevance measure karta hai:<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Q dot K equals sum from i equals 1 to d_k of q_i k_i\"><mrow><mi>Q</mi><mo>·</mo><mi>K</mi><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><msub><mi>d</mi><mi>k</mi></msub></munderover><msub><mi>q</mi><mi>i</mi></msub><msub><mi>k</mi><mi>i</mi></msub></mrow></math></li><li><strong>Higher dimensions par dot product ki variance</strong> <code>d_k</code> hoti hai (assuming independent, zero-mean, unit-variance elements):<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Var(Q dot K) equals d_k\"><mrow><mi>Var</mi><mo>(</mo><mi>Q</mi><mo>·</mo><mi>K</mi><mo>)</mo><mo>=</mo><msub><mi>d</mi><mi>k</mi></msub></mrow></math></li><li><strong>Score ko stable rakhne ke liye</strong> standard deviation <code>sqrt(d_k)</code> se divide karte hain:<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Relevance Score equals (Q dot K) divided by square root of d_k\"><mrow><mtext>Relevance Score</mtext><mo>=</mo><mfrac><mrow><mi>Q</mi><mo>·</mo><mi>K</mi></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac></mrow></math></li></ol><p><strong>Purpose:</strong> Softmax saturation aur small gradients ko reduce karna.</p>"
      ],
      [
        "Can every token always attend to every other token?",
        "<p><strong>1. General Answer</strong></p><p><strong>No</strong>, every token cannot always attend to every other token. It depends on the Transformer architecture and attention mask being used.</p><p><strong>2. Real-Life Analogy</strong></p><div class=\"example\"><p style=\"margin:0 0 6px 0;\">Imagine two students:</p><ul style=\"margin:0;\"><li><strong>BERT:</strong> Student ke paas complete book hai. Woh previous aur upcoming pages dono dekh sakta hai.</li><li><strong>GPT:</strong> Student khud story likh raha hai. Woh sirf already written pages dekh sakta hai, future pages nahi.</li></ul></div><ul><li><strong>Encoder attention:</strong> Often lets a real token access both left and right context.</li><li><strong>Causal attention:</strong> Blocks access to future positions.</li><li><strong>Padding:</strong> Masks can exclude padded positions from attention.</li></ul><p><strong>Remember:</strong> Attention access is defined by masks, not assumed to be unrestricted.</p>"
      ]
    ]
  },
  {
    "title": "Query, Key, Value (Q, K, V) - intuition and matrix formulation",
    "questions": [
      [
        "What do queries, keys, and values represent in attention?",
        "<p><strong>1. General Definition</strong></p><p><strong>Queries, Keys, and Values</strong> are three learned vector representations used in the attention mechanism to determine which tokens are relevant and what information to extract from them.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Vector</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><th scope=\"row\">Query (Q)</th><td>What information am I looking for?</td></tr><tr><th scope=\"row\">Key (K)</th><td>What type of information do I contain?</td></tr><tr><th scope=\"row\">Value (V)</th><td>What actual information can I provide?</td></tr></tbody></table></div><p><strong>2. Real-Life Analogy — YouTube Search</strong></p><div class=\"example\"><p style=\"margin:0 0 6px 0;\">Imagine tum YouTube par <strong>\"Learn Python\"</strong> search karte ho:</p><ul style=\"margin:0;\"><li><strong>Query — Your search:</strong> <code>\"Learn Python\"</code> (tum kya dhoondh rahe ho).</li><li><strong>Key — Video titles and tags:</strong> Used to determine relevance.</li><li><strong>Value — Actual video content:</strong> Information you receive.</li></ul><p style=\"margin:6px 0 0 0;\">Query aur Key decide karte hain kaunsi video relevant hai, aur Value actual content provide karta hai.</p></div><p><strong>3. Sentence Example — \"The dog was hungry because it\"</strong></p><figure><img src=\"self-attention-it-dog.png\" alt=\"Self-attention connecting 'it' strongly to 'dog' and 'hungry' in 'The dog was hungry because it'.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:10px;background:#ffffff;padding:12px;margin:12px 0;\"></figure><ul><li><strong>Query (<code>it</code>):</strong> Token <code>it</code> apni Query bhejta hai: <em>\"Main ek pronoun hoon — mujhe batayein main kis noun/subject ko refer kar raha hoon?\"</em></li><li><strong>Key (all tokens):</strong> Har token apni Key offer karta hai. <code>dog</code> ki Key (animal/subject noun) sabse strongly match karti hai, aur <code>hungry</code> ki Key (state/reason) bhi partially match karti hai, jabki <code>The</code>, <code>was</code>, <code>because</code> ki Keys weak match deti hain.</li><li><strong>Value (weighted output):</strong> Softmax ke baad <code>dog</code> ko highest attention weight (thick green line) aur <code>hungry</code> ko moderate weight milta hai. <code>it</code> inke <strong>Value</strong> vectors ka weighted sum lekar apni representation update karta hai — jisse model samajh jata hai ki <code>it</code> = <em>the hungry dog</em>.</li></ul><p><strong>Remember:</strong> Query asks, Key matches, Value supplies.</p>"
      ],
      [
        "How are Q, K, and V computed in self-attention?",
        "<p><strong>1. General Definition</strong></p><p>In self-attention, Query (<code>Q</code>), Key (<code>K</code>), and Value (<code>V</code>) are computed by multiplying the input token representations with three separate learnable weight matrices:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Q = X W_Q, K = X W_K, V = X W_V\"><mrow><mi>Q</mi><mo>=</mo><mi>X</mi><msub><mi>W</mi><mi>Q</mi></msub><mo>,</mo><mspace width=\"1em\"/><mi>K</mi><mo>=</mo><mi>X</mi><msub><mi>W</mi><mi>K</mi></msub><mo>,</mo><mspace width=\"1em\"/><mi>V</mi><mo>=</mo><mi>X</mi><msub><mi>W</mi><mi>V</mi></msub></mrow></math><p>Here, <code>X</code> is the input representation, and <code>W_Q</code>, <code>W_K</code>, <code>W_V</code> are learnable weight matrices.</p><p><strong>2. Real-Life Analogy</strong></p><div class=\"example\"><p style=\"margin:0 0 6px 0;\">Imagine ek hi student ke three different profiles hain:</p><ul style=\"margin:0;\"><li><strong>Query profile:</strong> Student kya seekhna chahta hai?</li><li><strong>Key profile:</strong> Student kis topic mein knowledgeable hai?</li><li><strong>Value profile:</strong> Student kya knowledge share kar sakta hai?</li></ul><p style=\"margin:6px 0 0 0;\">Student same hai, lekin uski information ko three different purposes ke liye represent kiya gaya hai. Similarly, same input token se three different vectors generate hote hain.</p></div><p><strong>3. Technical Working</strong></p><p>Let's take a token <strong>\"dog\"</strong> with a hypothetical 3-dimensional input embedding (same input embedding, three different learned linear transformations):</p><p><strong>Step 1 — Input embedding:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"X = [1 2 3]\"><mrow><mi>X</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo>]</mo></mrow></mrow></math><p><strong>Step 2 — Initialize weight matrices:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"W_Q, W_K, W_V 3x2 matrices\"><mrow><msub><mi>W</mi><mi>Q</mi></msub><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>]</mo></mrow><mspace width=\"1.2em\"/><msub><mi>W</mi><mi>K</mi></msub><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>]</mo></mrow><mspace width=\"1.2em\"/><msub><mi>W</mi><mi>V</mi></msub><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>]</mo></mrow></mrow></math><p><strong>Step 3 — Perform matrix multiplication (for Query):</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Q = [1 2 3] times W_Q = [3, 5]\"><mrow><mi>Q</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo>]</mo></mrow><mrow><mo>[</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>]</mo></mrow><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mrow><mn>1</mn><mo>(</mo><mn>1</mn><mo>)</mo><mo>+</mo><mn>2</mn><mo>(</mo><mn>1</mn><mo>)</mo><mo>+</mo><mn>3</mn><mo>(</mo><mn>0</mn><mo>)</mo></mrow></mtd><mtd><mo>,</mo></mtd><mtd><mrow><mn>1</mn><mo>(</mo><mn>0</mn><mo>)</mo><mo>+</mo><mn>2</mn><mo>(</mo><mn>1</mn><mo>)</mo><mo>+</mo><mn>3</mn><mo>(</mo><mn>1</mn><mo>)</mo></mrow></mtd></mtr></mtable><mo>]</mo></mrow><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>3</mn></mtd><mtd><mo>,</mo></mtd><mtd><mn>5</mn></mtd></mtr></mtable><mo>]</mo></mrow></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Operation</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><th scope=\"row\"><code>X * W_Q</code></th><td><code>[3, 5]</code></td></tr><tr><th scope=\"row\"><code>X * W_K</code></th><td><code>[4, 2]</code></td></tr><tr><th scope=\"row\"><code>X * W_V</code></th><td><code>[5, 4]</code></td></tr></tbody></table></div><p>These numbers are illustrative; real models learn their own weights.</p><p><strong>Step 4 — How are these weights learned?</strong></p><ul><li>Training ke beginning mein weight matrices typically randomly initialize hote hain.</li><li>Forward pass mein <code>Q</code>, <code>K</code> aur <code>V</code> compute hote hain.</li><li>Loss calculate hota hai.</li><li>Backpropagation aur optimizer weight matrices ko update karte hain.</li></ul><p>Over time, model useful Q, K and V projections learn karta hai.</p><p><strong>4. Python Implementation</strong></p><pre><code>import torch\nimport torch.nn as nn\n\nX = torch.tensor([[1., 2., 3.]])\n\nquery = nn.Linear(3, 2, bias=False)\nkey   = nn.Linear(3, 2, bias=False)\nvalue = nn.Linear(3, 2, bias=False)\n\nQ = query(X)\nK = key(X)\nV = value(X)</code></pre><p><strong>Remember:</strong> Three separate linear layers compute Q, K, and V from the same input representation.</p>"
      ]
    ]
  },
  {
    "title": "Attention score: softmax(QKᵀ / √d_k) * V",
    "questions": [
      [
        "How does scaled dot-product attention combine Q, K, and V?",
        "<p><strong>1. General Definition</strong></p><p><strong>Scaled dot-product attention</strong> combines <code>Q</code>, <code>K</code> and <code>V</code> by calculating how relevant each token is to the current token and extracting information from their Value vectors according to that relevance.</p><p><strong>2. Example</strong></p><p><em>\"The dog was hungry because it had not eaten.\"</em> — Hum token <strong>\"it\"</strong> ki contextual representation calculate karenge.</p><p><strong>3. Technical Working</strong></p><p><strong>Step 1 — Dot Product (<code>QK<sup>T</sup></code>):</strong> \"It\" ki Query ko baaki tokens ki Keys ke saath compare karenge (simplification ke liye sirf three tokens consider karte hain):</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Query</th><th scope=\"col\">Key</th><th scope=\"col\">Relevance score</th></tr></thead><tbody><tr><td>it</td><td>dog</td><td>8</td></tr><tr><td>it</td><td>hungry</td><td>4</td></tr><tr><td>it</td><td>was</td><td>2</td></tr></tbody></table></div><p><strong>Step 2 — Scaling:</strong> Assume Key vector ki dimension <code>d_k = 4</code> hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Scaled scores equals (Q K transpose) divided by square root of 4\"><mrow><mtext>Scaled scores</mtext><mo>=</mo><mfrac><mrow><mi>Q</mi><msup><mi>K</mi><mi>T</mi></msup></mrow><msqrt><mn>4</mn></msqrt></mfrac></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Token</th><th scope=\"col\">Raw score</th><th scope=\"col\">Scaled score</th></tr></thead><tbody><tr><th scope=\"row\">dog</th><td>8</td><td>4</td></tr><tr><th scope=\"row\">hungry</th><td>4</td><td>2</td></tr><tr><th scope=\"row\">was</th><td>2</td><td>1</td></tr></tbody></table></div><p>Scaling scores ka magnitude control karti hai.</p><p><strong>Step 3 — Softmax:</strong> Scaled scores ko attention weights mein convert karenge:</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Token</th><th scope=\"col\">Attention weight</th></tr></thead><tbody><tr><th scope=\"row\">dog</th><td>84.38%</td></tr><tr><th scope=\"row\">hungry</th><td>11.42%</td></tr><tr><th scope=\"row\">was</th><td>4.20%</td></tr><tr><th scope=\"row\"><strong>Total attention</strong></th><td><strong>100%</strong></td></tr></tbody></table></div><p><strong>Step 4 — Weighted Sum of Values:</strong> Ab attention weights ko corresponding Value vectors ke saath multiply karke add karenge:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Output_it equals 0.8438 V_dog plus 0.1142 V_hungry plus 0.042 V_was\"><mrow><msub><mtext>Output</mtext><mtext>it</mtext></msub><mo>=</mo><mn>0.8438</mn><msub><mi>V</mi><mtext>dog</mtext></msub><mo>+</mo><mn>0.1142</mn><msub><mi>V</mi><mtext>hungry</mtext></msub><mo>+</mo><mn>0.042</mn><msub><mi>V</mi><mtext>was</mtext></msub></mrow></math><p>\"It\" ki new representation mein <code>dog</code> ki information sabse zyada contribute karegi.</p><p><strong>Complete Formula:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Attention(Q, K, V) equals softmax((Q K transpose) divided by square root of d_k) times V\"><mrow><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>softmax</mtext><mrow><mo>(</mo><mfrac><mrow><mi>Q</mi><msup><mi>K</mi><mi>T</mi></msup></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac><mo>)</mo></mrow><mi>V</mi></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Component</th><th scope=\"col\">Responsibility</th></tr></thead><tbody><tr><th scope=\"row\"><code>QK<sup>T</sup></code></th><td>Relevance calculate karo</td></tr><tr><th scope=\"row\">Scaling</th><td>Score magnitude control karo</td></tr><tr><th scope=\"row\">Softmax</th><td>Attention weights nikalo</td></tr><tr><th scope=\"row\"><code>× V</code></th><td>Information combine karo</td></tr></tbody></table></div><p><strong>4. Interview-Friendly Answer:</strong> Scaled dot-product attention computes relevance scores between queries and keys using dot products, scales them by the square root of the key dimension, applies softmax to obtain attention weights, and computes a weighted sum of the value vectors.</p><p><strong>In short:</strong> Q aur K decide karte hain <strong>kitni information leni hai</strong>, aur V provide karta hai <strong>kaunsi information leni hai</strong>.</p>"
      ],
      [
        "Why divide attention scores by the square root of key dimension?",
        "<div class=\"example\"><p style=\"margin:0;\"><strong>Note:</strong> <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mi>k</mi></msub></math> ki value Key projection layer ke output dimension se aati hai. Ye dimension model banate waqt developer decide karta hai.</p></div><p>Attention scores are divided by <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></math> because dot products tend to become larger as the Query and Key vector dimensions increase. Scaling prevents softmax from becoming excessively sharp and helps maintain stable gradients during training.</p><p><strong>1. General Definition</strong></p><p>Attention scores are divided by <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></math> to control the magnitude of dot products, prevent softmax saturation, and maintain stable gradients during training.</p><p><strong>2. What is <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mi>k</mi></msub></math>?</strong></p><p><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mi>k</mi></msub></math> is the dimension of the Key vector, determined during model architecture design. For example:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"K_dog equals [0.2, 0.5, 0.8, 0.1] implies d_k equals 4\"><mrow><msub><mi>K</mi><mtext>dog</mtext></msub><mo>=</mo><mrow><mo>[</mo><mn>0.2</mn><mo>,</mo><mn>0.5</mn><mo>,</mo><mn>0.8</mn><mo>,</mo><mn>0.1</mn><mo>]</mo></mrow><mo>⇒</mo><msub><mi>d</mi><mi>k</mi></msub><mo>=</mo><mn>4</mn></mrow></math><p>In standard multi-head attention:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"d_k equals d_model divided by Number of heads\"><mrow><msub><mi>d</mi><mi>k</mi></msub><mo>=</mo><mfrac><msub><mi>d</mi><mtext>model</mtext></msub><mtext>Number of heads</mtext></mfrac></mrow></math><p>If the model dimension is 768 and there are 12 attention heads:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"d_k equals 768 divided by 12 equals 64\"><mrow><msub><mi>d</mi><mi>k</mi></msub><mo>=</mo><mfrac><mn>768</mn><mn>12</mn></mfrac><mo>=</mo><mn>64</mn></mrow></math><p><strong>3. Technical Working</strong></p><p><em>\"The dog was hungry because it had not eaten.\"</em> — Suppose we calculate attention scores for \"it\", with <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mi>k</mi></msub><mo>=</mo><mn>64</mn></math>:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Scaling factor equals square root of 64 equals 8\"><mrow><mtext>Scaling factor</mtext><mo>=</mo><msqrt><mn>64</mn></msqrt><mo>=</mo><mn>8</mn></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Token</th><th scope=\"col\">Raw score</th><th scope=\"col\">Scaled score</th><th scope=\"col\">Softmax without scaling</th><th scope=\"col\">Softmax with scaling</th></tr></thead><tbody><tr><th scope=\"row\">dog</th><td>24</td><td>3</td><td>99.966%</td><td>66.52%</td></tr><tr><th scope=\"row\">hungry</th><td>16</td><td>2</td><td>0.034%</td><td>24.47%</td></tr><tr><th scope=\"row\">was</th><td>8</td><td>1</td><td>&approx; 0%</td><td>9.00%</td></tr></tbody></table></div><p>Without scaling, softmax can become saturated, resulting in very small gradients and difficulty during training.</p><p><strong>4. Why Specifically Square Root?</strong></p><p>Assuming independent Query and Key components with zero mean and unit variance:</p><ul><li>Dot product variance = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mi>k</mi></msub></math></li><li>Standard deviation = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></math></li></ul><p>Dividing by <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></math> brings the variance to approximately 1, keeping attention scores manageable across different vector dimensions.</p><p><strong>5. Interview-Friendly Answer:</strong> Attention scores are divided by the square root of the key dimension to control dot-product variance, prevent softmax saturation, and maintain stable gradients during training.</p>"
      ]
    ]
  },
  {
    "title": "Multi-head attention - attending to different aspects",
    "questions": [
      [
        "What is multi-head attention?",
        "<p><strong>Multi-head attention</strong> is a mechanism that runs multiple attention operations in parallel, allowing the model to capture different types of relationships and contextual information within the same sequence.</p><div class=\"mha-box\" aria-label=\"Different attention heads capturing different relationships\"><div class=\"mha-heads\"><div class=\"mha-head-row\"><div class=\"mha-head-meta\"><span class=\"mha-head-name\">Head 1 — Reference</span><span class=\"mha-head-q\">Who does \"it\" refer to?</span></div><div class=\"mha-pair\"><span class=\"mha-pill mha-pill--green\">dog</span><span class=\"mha-link\">&harr;</span><span class=\"mha-pill mha-pill--green\">it</span></div></div><div class=\"mha-head-row\"><div class=\"mha-head-meta\"><span class=\"mha-head-name\">Head 2 — Grammar</span><span class=\"mha-head-q\">Who was hungry?</span></div><div class=\"mha-pair\"><span class=\"mha-pill mha-pill--blue\">dog</span><span class=\"mha-link\">&harr;</span><span class=\"mha-pill mha-pill--blue\">hungry</span></div></div><div class=\"mha-head-row\"><div class=\"mha-head-meta\"><span class=\"mha-head-name\">Head 3 — Context</span><span class=\"mha-head-q\">Why was the dog hungry?</span></div><div class=\"mha-pair\"><span class=\"mha-pill mha-pill--purple\">hungry</span><span class=\"mha-link\">&harr;</span><span class=\"mha-pill mha-pill--purple\">not eaten</span></div></div></div><p class=\"w2v-caption\">Illustrative example: separate heads can focus on different relationships in parallel.</p></div><p><strong>Technical Working</strong></p><p>Suppose:</p><ul><li><strong>Model dimension (<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mtext>model</mtext></msub></math>) = 768:</strong> Transformer ke andar har token ko represent karne wale vector ki length (e.g., <code>\"Dog\"</code> token &rarr; <code>[0.21, -0.45, 0.78, ..., 0.32]</code>).</li><li><strong>Attention heads = 12</strong></li><li><strong>Dimension per head = 768 / 12 = 64</strong></li></ul><div class=\"mha-box\" aria-label=\"Multi-head attention block diagram\"><div class=\"mha-flow\"><div class=\"mha-block mha-block--purple\"><div class=\"mha-block-title\">Input representation (X)</div><div class=\"mha-block-sub\">768 dimensions</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-grid\"><div class=\"mha-head-card\"><strong>Head 1</strong><span>Own Q, K, V</span><span>Attention (64 dims)</span></div><div class=\"mha-head-card\"><strong>Head 2</strong><span>Own Q, K, V</span><span>Attention (64 dims)</span></div><div class=\"mha-head-card\"><strong>Head 12</strong><span>Own Q, K, V</span><span>Attention (64 dims)</span></div></div><p class=\"w2v-caption\" style=\"margin:0;\">12 heads execute in parallel (3 shown)</p><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block\"><div class=\"mha-block-title\">Concatenate all heads</div><div class=\"mha-block-sub\">12 &times; 64 = 768 dimensions</div></div><div class=\"w2v-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg></div><div class=\"mha-block mha-block--green\"><div class=\"mha-block-title\">Output linear projection (<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>W</mi><mi>O</mi></msub></math>)</div><div class=\"mha-block-sub\">Final contextual representation</div></div></div></div><p>Every head independently performs scaled dot-product attention:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"head_i equals Attention(Q_i, K_i, V_i)\"><mrow><msub><mtext>head</mtext><mi>i</mi></msub><mo>=</mo><mtext>Attention</mtext><mo>(</mo><msub><mi>Q</mi><mi>i</mi></msub><mo>,</mo><msub><mi>K</mi><mi>i</mi></msub><mo>,</mo><msub><mi>V</mi><mi>i</mi></msub><mo>)</mo></mrow></math><p>Finally, all head outputs are concatenated and passed through a learnable output projection:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"MultiHead equals Concat(head_1, ..., head_h) W_O\"><mrow><mtext>MultiHead</mtext><mo>=</mo><mtext>Concat</mtext><mo>(</mo><msub><mtext>head</mtext><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mtext>head</mtext><mi>h</mi></msub><mo>)</mo><msub><mi>W</mi><mi>O</mi></msub></mrow></math><p><strong>Remember:</strong> Multiple heads let the model attend to different subspaces in parallel, then project the combined result back to <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>d</mi><mtext>model</mtext></msub></math>.</p>"
      ],
      [
        "Do different attention heads always learn clearly different linguistic roles?",
        "<p><strong>1. What does the question mean?</strong></p><p>Kya multi-head attention mein har individual attention head kisi particular linguistic relationship, jaise grammar, pronoun reference, ya word position ko capture karne mein specialized hota hai?</p><p><strong>2. General Answer</strong></p><p><strong>No.</strong> Different attention heads may specialize in different linguistic patterns, but having a unique and clearly defined role is not guaranteed.</p><ul><li><strong>Possibility:</strong> A head may emphasize position, syntax, or another useful pattern.</li><li><strong>Overlap:</strong> Different heads can learn similar or redundant behavior.</li><li><strong>Interpretation:</strong> Inspect behavior instead of assigning fixed meanings to heads.</li></ul><p><strong>Remember:</strong> Separate heads allow diversity; they do not guarantee neat explanations.</p>"
      ]
    ]
  },
  {
    "title": "Positional encoding - injecting order",
    "questions": [
      [
        "Why does a transformer need positional information?",
        "<p>Attention alone does not provide an intrinsic sequence order, so the model needs position information.</p><ul><li><strong>Problem:</strong> The same token collection can express different meanings in different orders.</li><li><strong>Approaches:</strong> Add position embeddings or use relative or rotary position mechanisms.</li><li><strong>Use:</strong> Let the model distinguish where tokens occur and how positions relate.</li></ul><p><strong>Remember:</strong> Attention supplies content relationships; positional methods supply order.</p>"
      ],
      [
        "Are sinusoidal position encodings the only way to represent order?",
        "<p>No; transformers use several positional approaches.</p><ul><li><strong>Sinusoidal:</strong> Use fixed wave-based patterns, as in the original transformer.</li><li><strong>Learned positions:</strong> Train position-specific embedding values.</li><li><strong>Other approaches:</strong> Relative position biases and rotary embeddings encode positional relationships differently.</li></ul><p><strong>Remember:</strong> Position information is essential; its implementation can vary.</p>"
      ]
    ]
  },
  {
    "title": "Feed-forward sublayer",
    "questions": [
      [
        "What does the transformer feed-forward sublayer do?",
        "<p>It applies a learned non-linear feature transformation to each token representation.</p><ul><li><strong>Per position:</strong> Process each token separately within this sublayer.</li><li><strong>Parameters:</strong> Usually share the same feed-forward weights across positions.</li><li><strong>Activation:</strong> Use a non-linear function or gated construction between projections.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>PositionWiseFFN(x) = activation(x * W_1 + b_1) * W_2 + b_2</code></p><p><strong>Remember:</strong> Attention mixes positions; feed-forward layers transform features.</p>"
      ],
      [
        "Does the standard feed-forward sublayer directly exchange information between tokens?",
        "<p>No; the standard position-wise sublayer transforms each position independently.</p><ul><li><strong>Input:</strong> Receive token representations already influenced by earlier layers.</li><li><strong>Transformation:</strong> Apply the same network to each position.</li><li><strong>Contrast:</strong> Attention is the sublayer that directly mixes information across allowed positions.</li></ul><p><strong>Remember:</strong> Position-wise means shared computation without direct cross-token mixing.</p>"
      ]
    ]
  },
  {
    "title": "Layer normalization and residual connections",
    "questions": [
      [
        "Why do transformer blocks use normalization and residual connections?",
        "<p>They help manage representation scales and make deep networks easier to optimize.</p><ul><li><strong>Residual path:</strong> Add a learned change to a shortcut representation.</li><li><strong>Normalization:</strong> Stabilize feature scales within a position.</li><li><strong>Variants:</strong> Placement and normalization type vary; some models use RMSNorm instead of LayerNorm.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>Example pre-norm residual pattern: output = input + Sublayer(Norm(input))</code></p><p><strong>Remember:</strong> Shortcuts help information flow; normalization helps control scales.</p>"
      ],
      [
        "Does every transformer place LayerNorm in the same location?",
        "<p>No; pre-normalization and post-normalization designs place it differently.</p><ul><li><strong>Pre-norm:</strong> Normalize inputs before a block's attention or feed-forward transformation.</li><li><strong>Post-norm:</strong> Normalize after combining the transformation and residual path.</li><li><strong>Model dependence:</strong> Follow the architecture definition rather than assuming one universal block order.</li></ul><p><strong>Remember:</strong> The normalization idea is shared; block layout can differ.</p>"
      ]
    ]
  },
  {
    "title": "Encoder-only (BERT-style) - understanding tasks",
    "questions": [
      [
        "What is an encoder-only transformer?",
        "<p>An encoder-only transformer builds contextual input representations, usually with access to both directions.</p><ul><li><strong>Context:</strong> Each allowed input position can use left and right information.</li><li><strong>Tasks:</strong> Add suitable heads for classification, token labeling, or extractive question answering.</li><li><strong>Example:</strong> BERT is a widely used encoder-only design.</li></ul><p><strong>Remember:</strong> Encoder-only models are a natural fit for input-understanding tasks.</p><p><a href=\"https://arxiv.org/abs/1810.04805\" target=\"_blank\" rel=\"noopener noreferrer\">BERT paper</a></p>"
      ],
      [
        "How does an encoder-only model perform classification?",
        "<p>A task head maps a suitable sequence representation to class scores.</p><ul><li><strong>Representation:</strong> Obtain token-level contextual states from the encoder.</li><li><strong>Pooling:</strong> Select or combine states according to the model's training design.</li><li><strong>Head:</strong> Train a classifier on the chosen representation.</li></ul><p><strong>Remember:</strong> An encoder represents the input; a classifier head predicts its label.</p>"
      ]
    ]
  },
  {
    "title": "Decoder-only (GPT-style) - generation tasks",
    "questions": [
      [
        "What is a decoder-only transformer?",
        "<p>A decoder-only language model uses causal attention to predict tokens from preceding context.</p><ul><li><strong>Mask:</strong> Prevent a position from accessing future tokens during training.</li><li><strong>Prediction:</strong> Produce a distribution for the next token.</li><li><strong>Generation:</strong> Repeatedly select a token and extend the context.</li></ul><p><strong>Remember:</strong> Decoder-only language models generate by continuing a prefix.</p>"
      ],
      [
        "Can decoder-only models be used for tasks other than open-ended generation?",
        "<p>Yes; many tasks can be expressed as conditioned outputs or supported by suitable heads.</p><ul><li><strong>Prompting:</strong> Ask for a label, answer, or structured response.</li><li><strong>Training:</strong> Adapt the model to a specific task when appropriate.</li><li><strong>Limits:</strong> Evaluate correctness and output constraints rather than assuming generation guarantees success.</li></ul><p><strong>Remember:</strong> An architecture's common use is not its only possible use.</p>"
      ]
    ]
  },
  {
    "title": "Encoder-Decoder (T5-style) - seq2seq tasks",
    "questions": [
      [
        "What is an encoder-decoder transformer?",
        "<p>It uses an encoder to represent source input and a decoder to generate a conditioned output sequence.</p><ul><li><strong>Encoder:</strong> Process the input using its allowed context.</li><li><strong>Decoder:</strong> Generate target tokens with causal self-attention.</li><li><strong>Cross-attention:</strong> Let decoder positions access encoder representations.</li></ul><p><strong>Remember:</strong> The encoder reads the source; the decoder writes a conditioned target.</p><p><a href=\"https://arxiv.org/abs/1910.10683\" target=\"_blank\" rel=\"noopener noreferrer\">T5 paper</a></p>"
      ],
      [
        "Why is an encoder-decoder model useful for translation or summarization?",
        "<p>It separates source understanding from target generation while linking them through attention.</p><ul><li><strong>Source:</strong> Encode the document or sentence before producing the target.</li><li><strong>Target:</strong> Generate an output of a potentially different length.</li><li><strong>Conditioning:</strong> Revisit useful source representations through cross-attention.</li></ul><p><strong>Remember:</strong> One component represents the input; another generates the requested output.</p>"
      ]
    ]
  },
  {
    "title": "Causal masking in decoders",
    "questions": [
      [
        "What is a causal attention mask?",
        "<p>A causal mask blocks attention to future sequence positions.</p><ul><li><strong>Training:</strong> Prevent a position from seeing information it is supposed to predict.</li><li><strong>Allowed context:</strong> Usually include the current representation and preceding positions under the model's shifted training setup.</li><li><strong>Mechanism:</strong> Exclude forbidden attention scores before softmax.</li></ul><p><strong>Remember:</strong> Causal masking prevents future-token leakage.</p>"
      ],
      [
        "Why is causal masking needed when training positions are computed in parallel?",
        "<p>The full target sequence is present during training, so unrestricted attention would reveal future answers.</p><ul><li><strong>Parallel inputs:</strong> Many positions are processed together.</li><li><strong>Leakage:</strong> Future tokens must not become evidence for earlier predictions.</li><li><strong>Consistency:</strong> Match the left-to-right information available during generation.</li></ul><p><strong>Remember:</strong> Parallel computation still needs a causal information boundary.</p>"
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
