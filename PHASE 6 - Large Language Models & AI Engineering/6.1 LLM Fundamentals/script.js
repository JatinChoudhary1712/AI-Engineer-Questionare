const topics = [
  {
    "title": "Transformer at scale - from 1B to 100B parameters",
    "questions": [
      [
        "What changes when a transformer grows from 1B to 100B parameters?",
        "<p><strong>1. Definition:</strong> Parameters AI ke learnable numerical weights aur connections hote hain, jinmein training ke dauran seekhe hue patterns aur relationships encode hote hain. Jab transformer <strong>1B se 100B parameters</strong> ka ho jaata hai, toh uski complex patterns aur relationships seekhne aur represent karne ki capacity badh jaati hai.</p><p><strong>2. Analogy:</strong> Socha hai ChatGPT ko kaise pata chalta hai ki aapke sawaal ka jawab kya dena hai? Iska secret hai <strong>parameters</strong>.</p><p>Parameters ko AI ke dimaag ki memory mat samajhna. Ye AI ke learned connections hote hain, jo uske seekhe hue patterns ko represent karte hain.</p><p>Maan lo aapne ek bachhe ko sirf <strong>10 animals</strong> dikhaye aur doosre bachhe ko <strong>10,000 animals</strong> dikhaye. Kise zyada animals ki pehchaan hogi? Obviously, jisne zyada examples dekhe hain.</p><p>AI bhi kuch aise hi seekhta hai. Training data se patterns seekhta hai aur woh patterns parameters ki numerical values mein encode ho jaate hain. Jab aap likhte ho <strong>\"The sky is...\"</strong>, AI ko internet par search karne ki zaroorat nahi padti — woh apne learned patterns ka use karke predict karta hai ki next word kya hona chahiye: <strong>\"blue\"</strong>.</p><p>Yaani parameters hi AI ko predictions aur decisions lene mein help karte hain. Isiliye bade AI models mein billions of parameters hote hain.</p><p><strong>Note:</strong> Zyada examples dekhna <strong>training data</strong> ko represent karta hai, jabki zyada parameters <strong>learning capacity</strong> ko represent karte hain.</p><p><strong>3. Technical working:</strong> 1B se 100B parameters tak scale karne ke liye transformer mein:</p><ul><li>More transformer layers (depth).</li><li>Larger hidden dimensions (width).</li><li>Larger feed-forward networks (FFN).</li><li>Larger attention weight matrices.</li></ul><p><strong>4. Impact:</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Advantages</th><th scope=\"col\">Disadvantages</th></tr></thead><tbody><tr><td>Greater learning capacity</td><td>Higher memory requirements</td></tr><tr><td>Complex pattern recognition</td><td>Higher training cost</td></tr><tr><td>Potentially better reasoning</td><td>More computational power</td></tr><tr><td>Potentially better contextual understanding</td><td>Generally slower inference</td></tr></tbody></table></div><p><strong>5. Short interview answer:</strong> Scaling a transformer from 1B to 100B parameters increases its capacity to learn and represent complex patterns, potentially improving reasoning, language understanding, and generation capabilities, while increasing memory and computational requirements.</p><p><strong>Yaad rakho:</strong> Parameters learned knowledge ko encode karte hain, aur parameter count model ki learning capacity ka ek indicator hai.</p>"
      ]
    ]
  },
  {
    "title": "Context window - how it works and limitations",
    "questions": [
      [
        "What is a context window?",
        "<p>Bas <strong>messages ki count nahi, tokens ki count</strong> hoti hai.</p><p><strong>Context window</strong> ka matlab hai ek particular moment par model kitne total tokens process kar sakta hai, including:</p><ul><li>System instructions</li><li>Previous user messages</li><li>Previous AI responses</li><li>Current user message</li><li>Generated output</li></ul><p><strong>Example: 128K context window</strong></p><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:16px;margin:14px 0;background:var(--ui-surface);\"><div style=\"display:flex;width:100%;height:30px;border-radius:8px;overflow:hidden;margin-bottom:14px;font-size:12px;font-weight:700;color:#fff;text-align:center;line-height:30px;\"><div style=\"width:3.91%;background:#64748b;\" title=\"System instructions: 5K\"></div><div style=\"width:31.25%;background:#2563eb;\" title=\"Previous user messages: 40K\">40K</div><div style=\"width:39.06%;background:#8b5cf6;\" title=\"Previous AI responses: 50K\">50K</div><div style=\"width:2.34%;background:#f59e0b;\" title=\"Current user message: 3K\"></div><div style=\"width:23.44%;background:#16a34a;\" title=\"Remaining context capacity: 30K\">30K</div></div><div style=\"display:grid;gap:8px;font-size:13.5px;\"><div style=\"display:flex;justify-content:space-between;align-items:center;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:999px;background:#64748b;margin-right:8px;\"></span>System instructions</span><strong>5K</strong></div><div style=\"display:flex;justify-content:space-between;align-items:center;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:999px;background:#2563eb;margin-right:8px;\"></span>Previous user messages</span><strong>40K</strong></div><div style=\"display:flex;justify-content:space-between;align-items:center;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:999px;background:#8b5cf6;margin-right:8px;\"></span>Previous AI responses</span><strong>50K</strong></div><div style=\"display:flex;justify-content:space-between;align-items:center;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:999px;background:#f59e0b;margin-right:8px;\"></span>Current user message</span><strong>3K</strong></div><div style=\"display:flex;justify-content:space-between;align-items:center;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:999px;background:#16a34a;margin-right:8px;\"></span>Remaining context capacity</span><strong>30K</strong></div></div><hr style=\"border:0;border-top:1px solid var(--ui-line);margin:12px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;font-weight:700;\"><span>Total context window</span><span>128K tokens</span></div><div style=\"font-size:12px;opacity:0.7;margin-top:8px;\">Hypothetical example. The model may also have a separate maximum output limit.</div></div><p><strong>Context window full ho jaaye toh kya hoga?</strong></p><p>Application purane messages ko <strong>truncate</strong>, <strong>summarize</strong> ya <strong>selectively retrieve</strong> kar sakti hai, ya request reject kar sakti hai. Ye implementation par depend karta hai. Isiliye conversation continue ho sakti hai, lekin model zaroori nahi ki saare purane messages yaad rakhe.</p><p><strong>Yaad rakho:</strong> Context window poori conversation ki lifetime limit nahi hai. Ye ek time par model ke paas available information ki token limit hai.</p>"
      ],
      [
        "Why does a larger context not guarantee perfect recall?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Reason</th><th scope=\"col\">Explanation</th></tr></thead><tbody><tr><th scope=\"row\">Lost in the Middle</th><td>Model context ke middle mein present information overlook kar sakta hai.</td></tr><tr><th scope=\"row\">Attention limitations</th><td>Model har token ko equally important nahi samajhta.</td></tr><tr><th scope=\"row\">Information overload</th><td>Irrelevant information correct answer identify karna difficult bana sakti hai.</td></tr><tr><th scope=\"row\">Conflicting information</th><td>Multiple contradictory facts model ko confuse kar sakte hain.</td></tr><tr><th scope=\"row\">Training limitations</th><td>Model long context accept kar sakta hai, lekin zaroori nahi ki usse effectively use bhi kar paaye.</td></tr></tbody></table></div><p><strong>Remember:</strong> Fitting in context is different from being used reliably.</p>"
      ]
    ]
  },
  {
    "title": "KV Cache - how it speeds up inference",
    "questions": [
      [
        "What is a KV cache in transformer models?",
        "<p><strong>1. Definition:</strong> <strong>KV Cache (Key-Value Cache)</strong> is an optimization technique used in transformer models that stores previously calculated <strong>Key (K)</strong> and <strong>Value (V)</strong> vectors in memory during autoregressive generation, allowing the model to reuse them instead of calculating them repeatedly.</p><p><strong>2. Analogy:</strong> Hum jaante hain ki LLMs autoregressive generation ke through kaam karte hain. Model ko <code>N</code> tokens ka input dete hain, model <code>N+1</code> token predict karta hai, phir us token ko input mein add karke <code>N+2</code> token predict karta hai. Ye process continue hota rehta hai.</p><p>Lekin har naye token ko predict karne ke liye model ko previous context ki information chahiye hoti hai. Yahin attention mechanism ka role aata hai.</p><p>Maan lo sentence hai: <code>\"Virat Kohli is a famous Indian ___\"</code></p><ul><li><strong>Query (Q):</strong> Next token predict karne ke liye kaunsi information relevant hai?</li><li><strong>Key (K):</strong> Har token ki information kitni relevant hai, ye identify karne mein help karta hai.</li><li><strong>Value (V):</strong> Token ki information representation, jo attention ke through use hoti hai.</li></ul><p>Current token ki Query previous aur current tokens ki Keys ke saath compare hoti hai. For example, <em>Virat</em>, <em>Kohli</em> aur <em>Indian</em> jaise tokens ki Keys is Query ke liye relevant ho sakti hain.</p><p><strong>3. How KV Cache works:</strong> Har naye token ki Query alag hoti hai, lekin previous tokens ki Keys aur Values ko baar-baar calculate karne ki zaroorat nahi hoti. Toh hum previous tokens ke Key aur Value vectors ko <strong>GPU memory</strong> mein store kar sakte hain aur next token generate karte waqt reuse kar sakte hain. Isi stored memory ko <strong>KV Cache</strong> kehte hain.</p><p>Isse model ko previous tokens ke Keys aur Values dobara calculate nahi karne padte, aur generation kaafi efficient aur fast ho jaati hai.</p><div style=\"margin:14px 0;\"><div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;\"><strong>Interactive KV Cache Lesson (Step by Step)</strong><a class=\"outline-button\" href=\"kv-cache-illustration/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">Open full lesson ↗</a></div><iframe src=\"kv-cache-illustration/index.html\" title=\"Interactive KV Cache Step-by-Step Illustration\" loading=\"lazy\" style=\"width:100%;height:680px;border:1px solid var(--ui-line);border-radius:12px;background:transparent;\"></iframe></div>"
      ],
      [
        "How does the KV cache speed up autoregressive generation?",
        "<p>Maan lo model generate kar raha hai: <code>\"The sky is blue\"</code></p><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:14px 0;\"><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:14px;background:var(--ui-surface);\"><div style=\"font-weight:700;margin-bottom:10px;\">Without KV Cache</div><div style=\"display:grid;gap:8px;font-size:13px;\"><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 1</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">The</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 2</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">sky</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 3</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">sky</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">is</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 4</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">sky</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">is</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.45);font-weight:600;\">blue</span></div></div><div style=\"font-size:11.5px;opacity:0.8;margin-top:10px;\"><span style=\"display:inline-block;width:9px;height:9px;border-radius:2px;background:#ef4444;margin-right:5px;\"></span>Recalculate K and V</div></div><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:14px;background:var(--ui-surface);\"><div style=\"font-weight:700;margin-bottom:10px;\">With KV Cache</div><div style=\"display:grid;gap:8px;font-size:13px;\"><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 1</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(22,163,74,0.16);border:1px solid rgba(22,163,74,0.45);font-weight:600;\">The</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 2</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(22,163,74,0.16);border:1px solid rgba(22,163,74,0.45);font-weight:600;\">sky</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 3</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">sky</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(22,163,74,0.16);border:1px solid rgba(22,163,74,0.45);font-weight:600;\">is</span></div><div style=\"display:flex;align-items:center;gap:6px;flex-wrap:wrap;\"><span style=\"width:46px;font-weight:600;opacity:0.75;\">Step 4</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">The</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">sky</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(37,99,235,0.16);border:1px solid rgba(37,99,235,0.45);font-weight:600;\">is</span><span style=\"padding:3px 9px;border-radius:6px;background:rgba(22,163,74,0.16);border:1px solid rgba(22,163,74,0.45);font-weight:600;\">blue</span></div></div><div style=\"font-size:11.5px;opacity:0.8;margin-top:10px;display:flex;gap:12px;flex-wrap:wrap;\"><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:2px;background:#2563eb;margin-right:5px;\"></span>Reuse cached K and V</span><span><span style=\"display:inline-block;width:9px;height:9px;border-radius:2px;background:#16a34a;margin-right:5px;\"></span>Calculate new K and V</span></div></div></div><p><strong>Without KV Cache:</strong> Har generation step mein model previous tokens ke <strong>K</strong> aur <strong>V</strong> vectors dobara calculate karta hai.</p><p><strong>With KV Cache:</strong> Model sirf naye token ke <strong>Q</strong>, <strong>K</strong> aur <strong>V</strong> calculate karta hai aur new Query ko previous cached Keys aur Values ke saath attention mein use karta hai. Isse redundant calculations avoid hoti hain aur generation faster ho jaati hai.</p><p><strong>Remember:</strong> KV caching saves repeated computation but consumes serving memory.</p><p class=\"formula\"><strong>Approximate cache bytes:</strong> <code>2 × layers × batch × sequence_length × kv_heads × head_dimension × bytes_per_element</code></p>"
      ],
      [
        "How does KV Cache memory scale, and how can it be optimized?",
        "<p><strong>1. Explanation:</strong> Hum jaante hain ki LLMs previous tokens ke Key aur Value vectors ko store karte hain, jise <strong>KV Cache</strong> kehte hain. Jaise-jaise conversation lambi hoti jaati hai, naye tokens ke Key aur Value vectors cache mein add hote jaate hain, jisse <strong>GPU memory consumption</strong> badhta hai.</p><p><strong>2. Memory calculation formula:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"KV equals 2 times L times H_KV times D times T times B\"><mrow><mi>KV</mi><mo>=</mo><mn>2</mn><mo>×</mo><mi>L</mi><mo>×</mo><msub><mi>H</mi><mi>KV</mi></msub><mo>×</mo><mi>D</mi><mo>×</mo><mi>T</mi><mo>×</mo><mi>B</mi></mrow></math><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Variable</th><th scope=\"col\">Meaning</th></tr></thead><tbody><tr><th scope=\"row\"><code>2</code></th><td>Key aur Value dono store hote hain</td></tr><tr><th scope=\"row\"><code>L</code></th><td>Number of transformer layers</td></tr><tr><th scope=\"row\"><code>Hₖᵥ</code></th><td>Number of Key-Value attention heads</td></tr><tr><th scope=\"row\"><code>D</code></th><td>Dimension of each attention head</td></tr><tr><th scope=\"row\"><code>T</code></th><td>Total number of cached tokens</td></tr><tr><th scope=\"row\"><code>B</code></th><td>Bytes per value (FP16 = 2 bytes)</td></tr></tbody></table></div><p><strong>3. Actual example — Llama 3.1 8B:</strong></p><ul><li>Transformer layers = <code>32</code> · KV heads = <code>8</code> · Head dimension = <code>128</code> · Precision = <code>FP16 (2 bytes)</code></li></ul><p><strong>Memory per token:</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"2 times 32 times 8 times 128 times 1 times 2 equals 131,072 bytes equals 128 KiB\"><mrow><mn>2</mn><mo>×</mo><mn>32</mn><mo>×</mo><mn>8</mn><mo>×</mo><mn>128</mn><mo>×</mo><mn>1</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>131,072</mn><mtext> bytes</mtext><mo>=</mo><mn>128</mn><mtext> KiB</mtext></mrow></math><p><strong>At 128K tokens (131,072 tokens):</strong></p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"128 KiB times 131,072 equals 16 GiB\"><mrow><mn>128</mn><mtext> KiB</mtext><mo>×</mo><mn>131,072</mn><mo>=</mo><mn>16</mn><mtext> GiB</mtext></mrow></math><p>Matlab sirf ek conversation ka KV Cache hi <strong>16 GiB</strong> GPU memory consume kar sakta hai — jabki model ke weights khud FP16 mein approximately <strong>15 GiB</strong> hain.</p><div style=\"border:1px solid var(--ui-line);border-radius:12px;padding:16px;margin:14px 0;background:var(--ui-surface);\"><div style=\"font-weight:700;margin-bottom:10px;\">GPU memory breakdown</div><div style=\"display:flex;width:100%;height:34px;border-radius:8px;overflow:hidden;margin-bottom:12px;font-size:13px;font-weight:700;color:#fff;text-align:center;line-height:34px;gap:2px;\"><div style=\"width:48.4%;background:#5b67f1;\">Weights: 15 GiB</div><div style=\"width:51.6%;background:#d97706;\">Cache: 16 GiB</div></div><div style=\"font-size:12.5px;opacity:0.75;\">Total estimated GPU memory</div><div style=\"font-size:28px;font-weight:800;line-height:1.15;margin:2px 0 12px;\">~31 GiB</div><hr style=\"border:0;border-top:1px solid var(--ui-line);margin:12px 0;\"><div style=\"font-size:12.5px;opacity:0.75;margin-bottom:10px;\">Memory with concurrent users at full 128K context</div><div style=\"display:grid;gap:8px;font-size:13.5px;\"><div style=\"display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;\"><span>1 user</span><span><span style=\"opacity:0.75;margin-right:10px;\">16 GiB KV Cache</span><strong>31 GiB total</strong></span></div><div style=\"display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;\"><span>10 users</span><span><span style=\"opacity:0.75;margin-right:10px;\">160 GiB KV Cache</span><strong>175 GiB total</strong></span></div><div style=\"display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;\"><span>100 users</span><span><span style=\"opacity:0.75;margin-right:10px;\">1,600 GiB KV Cache</span><strong>1,615 GiB total</strong></span></div><div style=\"display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;\"><span>1,000 users</span><span><span style=\"opacity:0.75;margin-right:10px;\">16,000 GiB KV Cache</span><strong>16,015 GiB total</strong></span></div></div><div style=\"font-size:11.5px;opacity:0.7;margin-top:10px;\">Assuming shared model weights, independent full-length caches, and no runtime overhead.</div></div><p><strong>4. How can we optimize KV Cache?</strong></p><ul><li><strong>Approach 1 — Compress the cache:</strong> Lower precision ya compressed representations use karke har token ka KV Cache memory reduce karo.</li><li><strong>Approach 2 — Fixed-size cache:</strong> Sirf recent tokens remember karo (Sliding Window Attention). Problem: agar important info 10,000 tokens pehle aayi thi toh model usse lose kar sakta hai.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Technique</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><th scope=\"row\">KV Quantization</th><td>Lower precision mein KV vectors store karna</td></tr><tr><th scope=\"row\">GQA</th><td>Multiple Query heads ke beech KV heads share karna</td></tr><tr><th scope=\"row\">MQA</th><td>Single KV head sabhi Query heads ke liye use karna</td></tr><tr><th scope=\"row\">MLA</th><td>KV representations ko compressed form mein store karna</td></tr><tr><th scope=\"row\">Sliding Window Attention</th><td>Recent tokens ko retain karna</td></tr><tr><th scope=\"row\">Cache Eviction</th><td>Less important cached tokens remove karna</td></tr><tr><th scope=\"row\">PagedAttention</th><td>GPU memory allocation efficiently manage karna</td></tr></tbody></table></div><p><strong>Main challenge:</strong> KV Cache ko limited rakhna, inference fast banana aur important contextual information ko retain karna.</p>"
      ]
    ]
  },
  {
    "title": "Tokenization at scale",
    "questions": [
      [
        "Why does tokenization matter for multilingual LLMs and production costs?",
        "<p><strong>1. Definition:</strong> <strong>Tokenization</strong> is the process of breaking text into smaller units called tokens. Multilingual LLMs mein different languages ke same meaning wale sentences different numbers of tokens generate kar sakte hain, depending on the tokenizer's vocabulary and training data.</p><p><strong>2. Example:</strong> Maan lo same sentence English aur Hindi mein likha gaya hai.</p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Language</th><th scope=\"col\">Sentence</th><th scope=\"col\">Token count</th></tr></thead><tbody><tr><th scope=\"row\">English</th><td><code>How are you?</code></td><td><code>4</code></td></tr><tr><th scope=\"row\">Hindi</th><td><code>आप कैसे हैं?</code></td><td><code>7</code></td></tr></tbody></table></div><p><em>Illustrative token counts.</em> Dono sentences ka meaning same hai, lekin Hindi sentence zyada tokens consume kar raha hai. Aisa isliye ho sakta hai kyunki tokenizer predominantly English text par trained hai — uski vocabulary mein English words aur subwords efficiently represented hain, jabki Hindi words ko smaller fragments mein divide karna padta hai.</p><p><strong>3. Impact on production:</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Factor</th><th scope=\"col\">Impact</th></tr></thead><tbody><tr><th scope=\"row\">API billing</th><td>More tokens mean higher token-based cost</td></tr><tr><th scope=\"row\">Computational cost</th><td>Zyada tokens process karne padte hain</td></tr><tr><th scope=\"row\">KV Cache</th><td>Higher GPU memory consumption</td></tr><tr><th scope=\"row\">Context window</th><td>Same information zyada context space consume karti hai</td></tr><tr><th scope=\"row\">Inference latency</th><td>Potentially slower response generation</td></tr><tr><th scope=\"row\">Language understanding</th><td>Excessive fragmentation learning ko difficult bana sakti hai</td></tr></tbody></table></div><p><strong>4. Solution:</strong> Use a better multilingual tokenizer that efficiently represents different languages:</p><ul><li>Train tokenizer on diverse multilingual data.</li><li>Maintain a balanced vocabulary across languages.</li><li>Optimize tokenization for target languages.</li><li>Choose a pretrained multilingual model with an efficient tokenizer.</li></ul><p>However, an existing LLM ka tokenizer directly replace nahi kar sakte, kyunki model ke embeddings aur learned parameters existing token vocabulary ke according trained hote hain.</p><p><strong>Remember:</strong> Tokens are model-dependent units, not words.</p>"
      ]
    ]
  },
  {
    "title": "Positional encodings: Absolute, Relative, RoPE, ALiBi",
    "questions": [
      [
        "How do Absolute, Relative, RoPE, and ALiBi positional methods differ?",
        "<p>Attention needs positional information to distinguish order in a sequence.</p><ul><li><strong>Absolute and relative:</strong> Absolute methods attach positions to tokens; relative methods encode distances or relations between positions.</li><li><strong>RoPE:</strong> Rotate query and key vectors by position so their dot products express relative position information.</li><li><strong>ALiBi:</strong> Add head-specific distance biases to attention scores; extrapolation still needs evaluation.</li></ul><p><strong>Remember:</strong> A positional scheme influences long-context behavior but does not remove trained context limits.</p>"
      ]
    ]
  },
  {
    "title": "Flash Attention - memory-efficient attention",
    "questions": [
      [
        "Why is FlashAttention more memory-efficient than naive attention?",
        "<p>FlashAttention computes exact attention using tiling and online softmax to reduce GPU memory traffic.</p><ul><li><strong>Bottleneck:</strong> Naive attention materializes large score and probability matrices in high-bandwidth memory.</li><li><strong>Method:</strong> Compute blocks in fast on-chip memory and avoid storing the full attention matrix.</li><li><strong>Scope:</strong> Dense attention still has quadratic arithmetic in sequence length; speedups depend on hardware and workload.</li></ul><p><strong>Remember:</strong> FlashAttention changes how attention is computed, without approximating attention itself.</p>"
      ]
    ]
  },
  {
    "title": "Grouped Query Attention (GQA) - used in LLaMA 3",
    "questions": [
      [
        "How does GQA reduce KV-cache memory?",
        "<p>Grouped Query Attention lets several query heads share one key/value head pair.</p><ul><li><strong>Comparison:</strong> Multi-head attention gives each query head its own K/V heads; multi-query attention shares one pair across all queries.</li><li><strong>Benefit:</strong> Fewer K/V heads reduce cache storage and memory bandwidth during decoding.</li><li><strong>Example:</strong> LLaMA 3 uses GQA; the exact head counts depend on the model configuration.</li></ul><p><strong>Remember:</strong> GQA trades some head independence for more efficient inference.</p>"
      ]
    ]
  },
  {
    "title": "Sliding window attention - used in Mistral",
    "questions": [
      [
        "What does sliding window attention change?",
        "<p>A token directly attends to a bounded neighborhood of earlier tokens rather than the entire history.</p><ul><li><strong>Efficiency:</strong> A window of size W can reduce attention work toward O(sequence length times W).</li><li><strong>Reach:</strong> Information can propagate across stacked layers, but distant tokens are not all directly accessible in each layer.</li><li><strong>Example:</strong> Mistral 7B introduced this pattern; do not assume every Mistral model uses the same attention design.</li></ul><p><strong>Remember:</strong> Local attention saves work but changes access to distant context.</p>"
      ]
    ]
  },
  {
    "title": "Pretraining - learning from internet-scale text",
    "questions": [
      [
        "What does pretraining teach a language model?",
        "<p>Pretraining learns statistical language patterns from a large corpus, often through next-token prediction.</p><ul><li><strong>Data:</strong> Curate, deduplicate, and filter text rather than indiscriminately using everything online.</li><li><strong>Objective:</strong> Predict tokens from preceding context, updating weights to reduce prediction loss.</li><li><strong>Limitation:</strong> Learned associations can include errors and biases; training does not create a verified database.</li></ul><p><strong>Remember:</strong> Pretraining supplies broad capability before task-specific alignment.</p>"
      ]
    ]
  },
  {
    "title": "Instruction tuning - following user instructions",
    "questions": [
      [
        "How does instruction tuning differ from pretraining?",
        "<p>Instruction tuning trains on examples of requests and desirable responses.</p><ul><li><strong>Dataset:</strong> Include diverse tasks, formats, and instruction-response pairs.</li><li><strong>Objective:</strong> Supervised fine-tuning teaches response behavior using demonstrated answers.</li><li><strong>Evaluation:</strong> Check general capability, instruction following, and regressions on held-out tasks.</li></ul><p><strong>Remember:</strong> Instruction tuning teaches how to respond using capabilities learned during pretraining.</p>"
      ]
    ]
  },
  {
    "title": "RLHF (Reinforcement Learning from Human Feedback)",
    "questions": [
      [
        "What are the main stages of RLHF?",
        "<p>RLHF uses human preference feedback to optimize a model toward preferred behavior.</p><ul><li><strong>Feedback:</strong> Collect comparisons or ratings of candidate responses.</li><li><strong>Reward:</strong> Train a reward model to predict preferences, often after supervised instruction tuning.</li><li><strong>Optimization:</strong> Apply reinforcement learning with constraints to avoid drifting too far from a reference policy.</li></ul><p><strong>Remember:</strong> A reward proxy can be exploited, so evaluation and feedback quality matter.</p>"
      ]
    ]
  },
  {
    "title": "Constitutional AI (Anthropic's approach)",
    "questions": [
      [
        "What is Constitutional AI?",
        "<p>Constitutional AI uses written principles to guide model critiques, revisions, and preference feedback.</p><ul><li><strong>Principles:</strong> A constitution states behaviors to encourage or avoid.</li><li><strong>Supervision:</strong> Models can critique and revise responses against those principles to create training signals.</li><li><strong>Alignment:</strong> AI-generated preferences can support reinforcement learning, while humans still choose principles and evaluate outcomes.</li></ul><p><strong>Remember:</strong> Written principles reduce some labeling work but do not remove value judgments.</p>"
      ]
    ]
  },
  {
    "title": "DPO (Direct Preference Optimization)",
    "questions": [
      [
        "How does DPO differ from reward-model-based RLHF?",
        "<p>DPO optimizes a policy directly from preferred and rejected response pairs using a reference model.</p><ul><li><strong>Data:</strong> Each training item identifies a chosen response and a rejected response for the same prompt.</li><li><strong>Objective:</strong> Increase the relative likelihood of preferred answers with a reference-based constraint.</li><li><strong>Difference:</strong> Standard DPO avoids a separate learned reward model and online reinforcement-learning rollout loop.</li></ul><p><strong>Remember:</strong> DPO is a preference-optimization alternative, not proof that preferences are correct.</p>"
      ]
    ]
  },
  {
    "title": "Scaling laws - model size, data, compute",
    "questions": [
      [
        "What do LLM scaling laws tell us about allocating training compute?",
        "<p>Scaling laws describe empirical relationships between loss, model size, training data, and compute.</p><ul><li><strong>Balance:</strong> A larger model trained on too few tokens can waste a fixed compute budget.</li><li><strong>Planning:</strong> Fit trends to estimate useful model and token allocations for a training regime.</li><li><strong>Limits:</strong> Loss trends do not directly guarantee downstream usefulness, safety, or a specific emergent skill.</li></ul><p><strong>Remember:</strong> Scaling laws are empirical planning tools, not universal guarantees.</p>"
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
