const reviewLater = (text) => ({ text, reviewLater: true });

const topics = [
  {
    "title": "Neuron, Perceptron, MLP",
    "questions": [
      [
        "What is an artificial neuron?",
        "<ul><li>Artificial neuron neural network ki basic building block hai.</li><li>Ye multiple inputs leta hai, unhe weights ke saath multiply karta hai aur bias add karta hai.</li><li>Uske baad activation function decide karta hai ki output kya hoga.</li><li>Biological neuron se inspired mathematical model hai.</li></ul><p><strong>Formula:</strong></p><math class=\"neuron-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"z equals the sum from i equals one to n of w i times x i, plus b\"><mrow><mi>z</mi><mo>=</mo><munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>b</mi></mrow></math><math class=\"neuron-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"Output equals f of z\"><mrow><mi mathvariant=\"italic\">Output</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>z</mi><mo>)</mo></mrow></math><p><strong>Yaad rakho:</strong> Inputs + Weights + Bias + Activation = Artificial Neuron.</p>"
      ],
      [
        "What is a perceptron?",
        "<ul><li>Perceptron artificial neuron ka simplest form hai.</li><li>Ye binary classification karta hai, jaise Yes/No, 0/1.</li><li>Isme generally step activation function use hota hai.</li><li>Ye sirf linearly separable data ko correctly classify kar sakta hai.</li></ul><p><strong>Example:</strong> Email spam hai ya not spam?</p><p><strong>Yaad rakho:</strong> Perceptron = Single-layer binary classifier.</p>"
      ],
      [
        "What is the difference between a perceptron and an artificial neuron?",
        "<p>An <mark style=\"background-color:rgba(255, 221, 0, 0.28);color:inherit;border-radius:3px;padding:0.1em 0.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone;\">artificial neuron</mark> is a general computational unit inspired by biological neurons. It takes inputs, applies weights and bias, and passes the result through an activation function.</p><p>A <mark style=\"background-color:rgba(255, 221, 0, 0.28);color:inherit;border-radius:3px;padding:0.1em 0.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone;\">perceptron</mark> is the simplest type of artificial neuron, primarily used for binary classification. It generally uses a step activation function to produce an output of 0 or 1.</p>"
      ],
      [
        "What is a multilayer perceptron (MLP)?",
        "<p>A <strong>Multilayer Perceptron (MLP)</strong> is a classic artificial neural network made by stacking multiple layers of neurons together so it can learn complex, non-linear patterns that a single neuron cannot solve.</p><p>Unlike a single perceptron (which can only draw a straight line to separate data), an MLP combines many neurons across three main sections:</p><ul><li><strong>Input Layer:</strong> Receives the raw features (e.g., pixel values of an image or columns of a spreadsheet). No math happens here; it just passes data forward.</li><li><strong>Hidden Layer(s):</strong> One or more middle layers where the actual learning happens. Every neuron in one layer connects to every neuron in the next (fully connected / dense layers), applying weights, bias, and a non-linear activation function (like ReLU).</li><li><strong>Output Layer:</strong> Produces the final prediction (e.g., a probability score for classification or a continuous number for regression).</li></ul><img src=\"mlp-architecture.jpg\" alt=\"MLP architecture showing Input layer, Hidden layer, and Output layer\" style=\"max-width: 100%; border-radius: 8px; margin-top: 8px;\">"
      ],
      [
        "What is the difference between an artificial neuron, a perceptron, and an MLP?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Feature</th><th scope=\"col\">Artificial Neuron</th><th scope=\"col\">Perceptron</th><th scope=\"col\">Multilayer Perceptron (MLP)</th></tr></thead><tbody><tr><th scope=\"row\">Structure</th><td>Single node</td><td>Single node</td><td>Multiple stacked layers of nodes</td></tr><tr><th scope=\"row\">Activation Function</th><td>Any (ReLU, Sigmoid, Tanh, Step)</td><td>Strictly a Step Function</td><td>Non-linear (typically ReLU, GELU, Sigmoid)</td></tr><tr><th scope=\"row\">Output Type</th><td>Continuous numbers or probabilities</td><td>Binary only (0 or 1)</td><td>Continuous values, probabilities, or multi-class outputs</td></tr></tbody></table></div>"
      ],
      [
        reviewLater("Why can a single perceptron not solve the XOR problem, and how does an MLP solve it?"),
        "<p>Single perceptron sirf ek straight line (linear boundary) draw kar sakta hai, jabki XOR data linearly separable nahi hai.</p><ul><li><strong>XOR Problem:</strong> (0,0) aur (1,1) ka output 0 hota hai, aur (0,1) aur (1,0) ka output 1—koi bhi ek seedhi line in dono classes ko alag nahi kar sakti.</li><li><strong>MLP Solution:</strong> Hidden layer aur non-linear activation (jaise ReLU ya Tanh) add karne se network space ko fold karke do linear boundaries combine kar leta hai.</li></ul><p><strong>Yaad rakho:</strong> Single line XOR ko split nahi kar sakti; MLP ki hidden layer + non-linearity use solve karti hai.</p>"
      ],
      [
        "What are the 3 important things (core components) in Deep Learning?",
        "<ul><li><strong>Activation Function:</strong> The mathematical function used to transform the output of a neuron, often used to introduce non-linearity (e.g., Sigmoid).</li><li><strong>Loss Function:</strong> The method used to measure the difference between the model's prediction and the actual target value.</li><li><strong>Optimizer:</strong> The algorithm (such as Gradient Descent) responsible for updating the model's weights during the training process to minimize the loss.</li></ul>"
      ]
    ]
  },
  {
    "title": "Activation functions: Sigmoid, Tanh, ReLU, GELU, SwiGLU",
    "questions": [
      [
        "What are activation functions, and why are they needed in neural networks?",
        "<p>Activation Function ek mathematical function hota hai jo neuron ke weighted sum ko process karke final output generate karta hai.</p><p>Neural network mein pehle weighted sum calculate hota hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"z = w_1x_1+w_2x_2+b\"><mrow><mi>z</mi><mo>=</mo><msub><mi>w</mi><mn>1</mn></msub><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msub><mi>w</mi><mn>2</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>+</mo><mi>b</mi></mrow></math><p>Uske baad activation function apply hota hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"a = f(z)\"><mrow><mi>a</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>z</mi><mo>)</mo></mrow></math><p><strong>Why are they needed?</strong></p><p>Activation functions ka primary purpose neural networks mein <strong>non-linearity</strong> introduce karna hai.</p><p>Agar hum activation functions use nahi karte, toh chahe kitni bhi hidden layers add kar dein (jaise <code>h2 = W2(W1x + b1) + b2</code>), neural network mathematically ek single linear transformation ki tarah behave karega aur complex patterns learn nahi kar payega.</p><p><strong>Yaad rakho:</strong> Without activation functions, deep network bhi ek linear model ban jaata hai.</p>"
      ],
      [
        "What is the Sigmoid activation function, and what are its mathematical properties and limitations?",
        "<p>Sigmoid input ko zero aur one ke beech map karta hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"sigma(x)=frac{1}{1+e^{-x}}\"><mrow><mi>σ</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow></mfrac></mrow></math><figure><img src=\"../../images/Sigmoid-Function.jpg\" alt=\"Sigmoid activation graph showing an S-shaped curve approaching 0 and 1, with output 0.5 at zero input.\" width=\"1024\" height=\"768\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;background:#fff;\"></figure><p><strong>Properties:</strong></p><ul><li>Output range <strong>(0, 1)</strong> hoti hai aur curve S-shaped hota hai.</li><li>Bada positive input dene par output 1 ke paas aata hai.</li><li>Bada negative input dene par output 0 ke paas aata hai.</li></ul><p><strong>Limitations:</strong></p><ul><li>vanishing gradient</li></ul><p><strong>Use:</strong> Binary classification ke output layer mein probability represent karne ke liye use hota hai.</p><p><strong>Yaad rakho:</strong> Binary probability ke liye useful hai, lekin deep hidden layers mein saturation aur vanishing gradients ki wajah se generally avoid kiya jata hai.</p><p><a href=\"https://images.openai.com/static-rsc-4/YFJBdDquttwOcH0SuzbxcEyUFJhB46g2fNiHfZWeLbZhu3fJQ0BdTh2CifyxXb80ta-MC8_jrUGjroCtNLk7b2cKDCX95JZqWmQ9yzc2wGGa5DzJz0XWn_hKCMvVMnwJFqNr7Yw9wHlavlbxrfdN0YBIs8F68C0uX-O6656xRsE?purpose=inline\" target=\"_blank\" rel=\"noopener noreferrer\">Medium ↗</a></p>"
      ],
      [
        "What is the Tanh activation function, and how does it differ from Sigmoid?",
        "<p>Tanh input ko minus one aur plus one ke beech map karta hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"tanh(x)=frac{e^x-e^{-x}}{e^x+e^{-x}}\"><mrow><mi>tanh</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>e</mi><mrow><mi>x</mi></mrow></msup><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow><mrow><msup><mi>e</mi><mrow><mi>x</mi></mrow></msup><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow></mfrac></mrow></math><figure><img src=\"../../images/1_tanh_graph.png\" alt=\"Tanh activation graph showing an S-shaped curve centered at zero, approaching -1 and +1.\" width=\"1024\" height=\"564\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;background:#fff;\"></figure><ul><li>Output range <strong>(−1, +1)</strong> hoti hai.</li><li>Ye zero-centered hai: zero input par output zero hota hai.</li><li>Negative inputs par negative output aur positive inputs par positive output milta hai.</li></ul><p><strong>Sigmoid se difference:</strong> <mark style=\"background-color:rgba(255, 221, 0, 0.28);color:inherit;border-radius:3px;padding:0.1em 0.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone;\">Tanh ka output −1 se +1 ke beech hota hai, jabki Sigmoid ka output 0 se 1 ke beech hota hai.</mark></p><p><strong>Limitations:</strong></p><ul><li>vanishing gradient</li></ul><p><strong>Yaad rakho:</strong> Tanh zero-centered hai; Sigmoid nahi. Dono saturation regions mein vanishing gradients se affected ho sakte hain.</p><p><a href=\"https://images.openai.com/static-rsc-4/exzv0pk__4rHYflbhy4Y-FTVEv-aZi_uJqKBJ1pNpItzPQon1dcnr69ggNpp7cbAGD5E_Pq-Cs6sa2gJO6UYUyZURNaHH3fqHakfyZx3WHgeEPzidoqhepdbM2f11jnFqzXpmdTS4dIAy-ItXMspOWHMh_DL36jEd2YAgr1kew8?purpose=inline\" target=\"_blank\" rel=\"noopener noreferrer\">Excurse: Activation functions and the vanishing gradient problem - Fabrizio Musacchio ↗</a></p>"
      ],
      [
        "What is the ReLU activation function, how does it work, and what is the Dying ReLU problem?",
        "<p><strong>ReLU (Rectified Linear Unit)</strong> hidden layers mein use hone wala activation function hai. Ye non-linearity introduce karta hai.</p><p>ReLU input ko zero aur positive infinity ke beech map karta hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"f(x)=max(0,x)\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>max</mi><mo>(</mo><mn>0</mn><mo>,</mo><mi>x</mi><mo>)</mo></mrow></math><figure style=\"display:flex;flex-wrap:wrap;align-items:center;gap:24px;margin:24px 0;\"><figcaption style=\"flex:1 1 220px;min-width:0;\"><p>Yeh activation function agar input <strong>x &lt; 0</strong> ho, toh usko <strong>0</strong> kar deta hai.</p><p>Aur agar input <strong>x &gt; 0</strong> ho, toh usko <strong>same return</strong> kar deta hai.</p></figcaption><div style=\"flex:2 1 360px;min-width:0;max-width:100%;\"><img src=\"../../images/Relu-activation-function.png\" alt=\"ReLU graph: output is zero for negative inputs and equals the input for positive inputs.\" width=\"846\" height=\"554\" loading=\"lazy\" style=\"display:block;width:100%;max-width:100%;height:auto;background:#fff;\"></div></figure><p><strong>Example:</strong> ReLU(5) = 5, ReLU(0) = 0, ReLU(-3) = 0. Positive side seedhi line hai, lekin negative side ko 0 karne ki wajah se poora function non-linear hai.</p><p><strong>Derivative aur gradient descent:</strong> Backpropagation loss ka gradient calculate karta hai. Ismein aage se aane wala gradient activation ke derivative se multiply hota hai; gradient descent us gradient se weights update karta hai: <code>w_new = w_old - learning_rate * dL/dw</code>.</p><ul><li><strong>x &gt; 0:</strong> Output x hai aur derivative 1. ReLU(5) = 5, lekin derivative 1 hai; ReLU(10) = 10 par bhi derivative 1 hi hai. Gradient bina shrink hue pass hota hai.</li><li><strong>x &lt; 0:</strong> Output constant 0 hai, isliye derivative 0. Gradient * 0 = 0; is neuron ke incoming weights ko us example se learning signal nahi milta.</li></ul><p><strong>Advantages:</strong> Calculation simple aur fast hai. <mark style=\"background-color:rgba(255, 221, 0, 0.28);color:inherit;border-radius:3px;padding:0.1em 0.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone;\">Positive side par derivative 1 rehne se activation ki wajah se vanishing gradient nahi hota.</mark></p><p><strong>Dying ReLU:</strong> Agar neuron ke inputs lagataar negative rahein, toh output aur gradient 0 reh sakte hain. Neuron inactive ho sakta hai; Leaky ReLU negative side par small gradient dekar is risk ko kam karta hai.</p><p style=\"padding:12px 16px;background:rgba(255,221,0,0.22);border-left:4px solid #d4a900;border-radius:6px;\"><strong>Must watch for better clarity:</strong> <a href=\"https://youtu.be/xyo2ELUOpqg\" target=\"_blank\" rel=\"noopener noreferrer\">ReLU aur Leaky ReLU video explanation</a></p>"
      ],
      [
        "What is Leaky ReLU, and how does it help with the Dying ReLU problem?",
        "<p><strong>Leaky ReLU</strong>, ReLU ka variant hai. Positive input same return hota hai; negative input ko 0 karne ki jagah small positive constant <strong>alpha</strong>, jaise 0.01, se multiply karta hai.</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"f(x) = max(alpha x, x), where 0 less than alpha less than 1\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>max</mi><mo>(</mo><mi>alpha</mi><mi>x</mi><mo>,</mo><mi>x</mi><mo>)</mo></mrow></math><ul><li><strong>x &gt; 0:</strong> Output x; derivative 1.</li><li><strong>x &lt; 0:</strong> Output alpha * x; derivative alpha.</li></ul><p><strong>Example:</strong> Alpha = 0.01 ho, toh Leaky ReLU(5) = 5 aur derivative 1; Leaky ReLU(-5) = -0.05 aur derivative 0.01.</p><p><strong>Derivative aur gradient descent:</strong> Negative side par bhi derivative 0 nahi hota. Aage se gradient 2 aaye aur alpha = 0.01 ho, toh backpropagation mein gradient 2 * 0.01 = 0.02 pass hoga; normal ReLU mein yeh 0 hota. Isse incoming weights ko learning signal mil sakta hai aur gradient descent unhe update kar sakta hai.</p><p><strong>Advantage:</strong> Negative side par small slope hone se neuron ke inactive rehne aur Dying ReLU ka risk kam hota hai. Graph negative side par flat hone ki jagah halka slope rakhta hai; output range <strong>(-infinity, +infinity)</strong> hota hai.</p><p><strong>Yaad rakho:</strong> ReLU negative input ko 0 karta hai; Leaky ReLU small negative output aur non-zero gradient deta hai.</p><p style=\"padding:12px 16px;background:rgba(255,221,0,0.22);border-left:4px solid #d4a900;border-radius:6px;\"><strong>Must watch for better clarity:</strong> <a href=\"https://youtu.be/xyo2ELUOpqg\" target=\"_blank\" rel=\"noopener noreferrer\">ReLU aur Leaky ReLU video explanation</a></p>"
      ],
      [
        "What is GELU, and how does its behaviour differ from ReLU?",
        "<p><strong>GELU = Gaussian Error Linear Unit.</strong> Ye input ko standard Gaussian CDF ke basis par smoothly weight karta hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"GELU(x)=xPhi(x)\"><mrow><mi>GELU</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>x</mi><mi>Φ</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math><p>Yahan <strong>Φ(x)</strong> standard Gaussian distribution ka cumulative distribution function (CDF) hai.</p><ul><li>ReLU negative values ko hard zero karta hai.</li><li>GELU negative values ko smoothly suppress karta hai; kuch negative inputs par output non-zero negative ho sakta hai.</li><li>Iska transition ReLU ke sharp cutoff ke comparison mein smooth hota hai.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">ReLU</th><th scope=\"col\">GELU</th></tr></thead><tbody><tr><th scope=\"row\">Negative input ko hard zero karta hai</th><td>Negative values ko smoothly suppress karta hai</td></tr><tr><th scope=\"row\">Simple max operation; fast</th><td>Calculation comparatively mehengi hoti hai</td></tr><tr><th scope=\"row\">Piecewise linear</th><td>Smooth non-linear</td></tr><tr><th scope=\"row\">CNNs aur MLPs mein common</th><td>BERT aur Transformer feed-forward blocks mein common</td></tr></tbody></table></div><p><strong>Yaad rakho:</strong> GELU input ko smoothly weight karta hai; ye ReLU ki tarah sharp clipping nahi karta.</p><p><a href=\"https://images.openai.com/static-rsc-4/z7U_y_bZ0IotBcvgMsYFrOWnROr5Rn2MR-AU52N2adnztgJSWymlELrYrNUZMav5VKShDKOu_1Q0-Y1hLR2Sk6Ba1X-eJ4_w6bRuKYG32yfVnV-oQHOnEXmsL645LJJvTJi2UmOSt7glWaOjrYorsYEOVFXC0KdHz72RyZHewBM?purpose=inline\" target=\"_blank\" rel=\"noopener noreferrer\">Encoder Architecture: Bidirectional Transformers for Understanding Tasks - Interactive | Michael Brenndoerfer | Michael Brenndoerfer ↗</a></p>"
      ],
      [
        "What is SwiGLU, and how does its gated mechanism work?",
        "<p><strong>SwiGLU = Swish + Gated Linear Unit.</strong> Isme do learned branches ka element-wise multiplication hota hai:</p><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"SwiGLU(x)=(xW<sub>1</sub>)odot Swish(xW<sub>2</sub>)\"><mrow><mi>SwiGLU</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>(</mo><mi>x</mi><msub><mi>W</mi><mn>1</mn></msub><mo>)</mo><mo>⊙</mo><mi>Swish</mi><mo>(</mo><mi>x</mi><msub><mi>W</mi><mn>2</mn></msub><mo>)</mo></mrow></math><ul><li><strong>W<sub>1</sub>, W<sub>2</sub>:</strong> Learnable weight matrices hain.</li><li><strong>Swish / SiLU:</strong> Smooth activation hai; Swish(z) = z × sigmoid(z).</li><li><strong>⊙:</strong> Element-wise multiplication ko represent karta hai.</li></ul><ol><li>Same input do alag linear transformations se pass hota hai.</li><li>Ek branch learned features banati hai.</li><li>Doosri branch par Swish apply hota hai aur wo gate ki tarah features modulate karti hai.</li><li>Dono branches element-wise multiply hoti hain.</li></ol><p><strong>Use:</strong> Modern Transformer feed-forward networks, including LLaMA-family models, mein use hota hai.</p><p><strong>Yaad rakho:</strong> SwiGLU sirf ek scalar activation nahi; ye learned projections, smooth activation aur gating ka combination hai.</p><p><a href=\"https://images.openai.com/static-rsc-4/zD8IEd3dbufY-pMuZJPTR30fsLkXYE0b-vAgQgMkpYRYGqnvGK7DbXZqJznPKXfj3xtgiOjB2Wh1-qMXpzY5r14pyY4-WcQlSeDHX40-LnTC3Sa0103BVbFM0fQCZa7MkHg5J6lCg1SGNr9QToi_ny94n_LOCIA-2WuD6qOqFnU?purpose=inline\" target=\"_blank\" rel=\"noopener noreferrer\">T-one — открытая русскоязычная потоковая модель для телефонии / Хабр ↗</a></p>"
      ],
      [
        "How do Sigmoid, Tanh, ReLU, GELU, and SwiGLU compare?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Activation</th><th scope=\"col\">Output range</th><th scope=\"col\">Gradient behaviour</th><th scope=\"col\">Cost</th></tr></thead><tbody><tr><th scope=\"row\">Sigmoid</th><td>(0, 1)</td><td>Saturation mein vanishing ho sakta hai</td><td>Medium</td></tr><tr><th scope=\"row\">Tanh</th><td>(−1, 1)</td><td>Saturation mein vanishing ho sakta hai</td><td>Medium</td></tr><tr><th scope=\"row\">ReLU</th><td>[0, ∞)</td><td>Negative side par zero</td><td>Low</td></tr><tr><th scope=\"row\">GELU</th><td>Approximately (−0.17, ∞)</td><td>Smooth; vanishing ki guarantee nahi hatata</td><td>Medium–High</td></tr><tr><th scope=\"row\">SwiGLU</th><td>Input aur weights par depend karta hai</td><td>Gated aur smooth</td><td>High</td></tr></tbody></table></div><p><strong>Typical applications:</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Activation</th><th scope=\"col\">Applications</th></tr></thead><tbody><tr><th scope=\"row\">Sigmoid</th><td>Binary classification output probability</td></tr><tr><th scope=\"row\">Tanh</th><td>Traditional RNN hidden states</td></tr><tr><th scope=\"row\">ReLU</th><td>CNNs aur MLPs</td></tr><tr><th scope=\"row\">GELU</th><td>BERT aur Transformers</td></tr><tr><th scope=\"row\">SwiGLU</th><td>LLaMA aur modern LLMs</td></tr></tbody></table></div><p><strong>Yaad rakho:</strong> Koi ek activation har situation mein best nahi hota. Architecture, compute budget aur learning requirements dekh kar choose karo.</p>"
      ]
    ],
    "extraHTML": "<section class=\"activation-revision\"><button type=\"button\" class=\"activation-revision-toggle\" aria-expanded=\"false\" aria-controls=\"activation-revision-content\">Quick revision & interview self-test <span aria-hidden=\"true\">+</span></button><div id=\"activation-revision-content\" hidden><h3>Final Quick Revision – Remember These 5 Things</h3><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Activation</th><th scope=\"col\">Remember this</th></tr></thead><tbody><tr><th scope=\"row\">Sigmoid</th><td>0 aur 1 ke beech probability</td></tr><tr><th scope=\"row\">Tanh</th><td>Zero-centered; −1 se +1 ke beech</td></tr><tr><th scope=\"row\">ReLU</th><td>Negative = 0; positive unchanged</td></tr><tr><th scope=\"row\">GELU</th><td>ReLU jaisi, lekin smooth activation</td></tr><tr><th scope=\"row\">SwiGLU</th><td>Gating aur Swish ka combination</td></tr></tbody></table></div><form class=\"activation-quiz\"><h3>Interview Self-Test</h3><p>5 MCQs – Test your understanding</p><p class=\"quiz-status\" role=\"status\" aria-live=\"polite\">0/5 answered</p><fieldset data-correct=\"1\"><legend>1. Which activation function is zero-centered?</legend><label><input type=\"radio\" name=\"activation-quiz-0\" value=\"0\"> Sigmoid</label><label><input type=\"radio\" name=\"activation-quiz-0\" value=\"1\"> Tanh</label><label><input type=\"radio\" name=\"activation-quiz-0\" value=\"2\"> ReLU</label><label><input type=\"radio\" name=\"activation-quiz-0\" value=\"3\"> GELU</label><p class=\"quiz-feedback\" hidden>Tanh zero-centered hai aur output −1 se +1 ke beech hota hai.</p></fieldset><fieldset data-correct=\"2\"><legend>2. Which activation function suffers from the Dying ReLU problem?</legend><label><input type=\"radio\" name=\"activation-quiz-1\" value=\"0\"> Sigmoid</label><label><input type=\"radio\" name=\"activation-quiz-1\" value=\"1\"> Tanh</label><label><input type=\"radio\" name=\"activation-quiz-1\" value=\"2\"> ReLU</label><label><input type=\"radio\" name=\"activation-quiz-1\" value=\"3\"> SwiGLU</label><p class=\"quiz-feedback\" hidden>Pre-activations negative rehne par ReLU neuron inactive reh sakta hai.</p></fieldset><fieldset data-correct=\"0\"><legend>3. Which activation function is commonly associated with BERT?</legend><label><input type=\"radio\" name=\"activation-quiz-2\" value=\"0\"> GELU</label><label><input type=\"radio\" name=\"activation-quiz-2\" value=\"1\"> Sigmoid</label><label><input type=\"radio\" name=\"activation-quiz-2\" value=\"2\"> Tanh</label><label><input type=\"radio\" name=\"activation-quiz-2\" value=\"3\"> ReLU</label><p class=\"quiz-feedback\" hidden>BERT ke feed-forward network mein GELU use hota hai.</p></fieldset><fieldset data-correct=\"1\"><legend>4. What makes SwiGLU different?</legend><label><input type=\"radio\" name=\"activation-quiz-3\" value=\"0\"> Probability output</label><label><input type=\"radio\" name=\"activation-quiz-3\" value=\"1\"> Gating mechanism</label><label><input type=\"radio\" name=\"activation-quiz-3\" value=\"2\"> Only positive outputs</label><label><input type=\"radio\" name=\"activation-quiz-3\" value=\"3\"> Hard zero threshold</label><p class=\"quiz-feedback\" hidden>SwiGLU element-wise multiplication se learned features ko gate karta hai.</p></fieldset><fieldset data-correct=\"1\"><legend>5. Which activation is most likely to suffer from saturation-based vanishing gradients?</legend><label><input type=\"radio\" name=\"activation-quiz-4\" value=\"0\"> ReLU</label><label><input type=\"radio\" name=\"activation-quiz-4\" value=\"1\"> Sigmoid</label><label><input type=\"radio\" name=\"activation-quiz-4\" value=\"2\"> SwiGLU</label><label><input type=\"radio\" name=\"activation-quiz-4\" value=\"3\"> GELU</label><p class=\"quiz-feedback\" hidden>Sigmoid ki saturation regions mein derivatives bahut chhote hote hain.</p></fieldset><button type=\"submit\" class=\"primary-button\">Check answers</button><button type=\"reset\" class=\"notebook-secondary\">Reset quiz</button></form></div></section>"
  },
  {
    "title": "Forward pass - how information flows",
    "questions": [
      [
        "What is a forward pass, and how does information flow through a neural network?",
        "<p>Forward pass (jise <strong>forward propagation</strong> bhi kehte hain) ek aisa process hai jisme input data neural network ki saari layers se hokar gujarta hai taaki model ek prediction generate kar sake.</p><p><strong>Information ka flow kuch is tarah hota hai:</strong></p><ul><li><strong>Input Layer:</strong> Sabse pehle raw data (jaise Age, Cholesterol) input layer mein enter karta hai.</li><li><strong>Weight aur Bias Calculation:</strong> Data jab hidden layers mein jata hai, toh har connection par ek <strong>weight (W)</strong> multiply hota hai aur ek <strong>bias (b)</strong> add kiya jata hai:<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"z = w_1x_1+w_2x_2+b\"><mrow><mi>z</mi><mo>=</mo><msub><mi>w</mi><mn>1</mn></msub><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msub><mi>w</mi><mn>2</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>+</mo><mi>b</mi></mrow></math></li><li><strong>Activation Function:</strong> Har neuron par ek activation function (jaise <strong>Sigmoid</strong>) apply hota hai, jo output ko non-linear banata hai taaki complex patterns seekhe ja sake:<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"a = f(z)\"><mrow><mi>a</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>z</mi><mo>)</mo></mrow></math></li><li><strong>Output Layer:</strong> Ye process tab tak chalta hai jab tak data final layer tak na pahunch jaye, jahan network apni final prediction, jise <strong>y_hat (ŷ)</strong> kehte hain, produce karta hai.</li></ul><img src=\"forward-propagation.png\" alt=\"Forward Propagation diagram showing Input layer, Hidden layer, Activation, and Output layer\" style=\"max-width: 100%; border-radius: 8px; margin-top: 8px;\">"
      ],
      [
        "Does a forward pass update the model's weights?",
        "<p>Nahi. Forward pass normally sirf output calculate karta hai; learned weights ko apne aap update nahi karta.</p><ul><li><strong>Prediction:</strong> Current parameters use karke model evaluate hota hai.</li><li><strong>Loss:</strong> Prediction ko target se compare karke error calculate hota hai.</li><li><strong>Update:</strong> Backpropagation gradients nikalta hai; optimizer weights update karta hai.</li><li><strong>Nuance:</strong> Training forward pass mein kuch layers ka non-parameter state, jaise BatchNorm running statistics, update ho sakta hai.</li></ul><p><strong>Yaad rakho:</strong> Forward predict karta hai; optimizer learned weights update karta hai.</p>"
      ],
      [
        reviewLater("Why are intermediate activations saved during the forward pass in training, and how does inference mode differ?"),
        "<p>Training ke dauraan forward pass intermediate activations memory mein store karta hai kyunki backpropagation ko gradients calculate karne ke liye unki zaroorat padti hai.</p><ul><li><strong>Training:</strong> Har layer ke <code>z</code> aur <code>a</code> save hote hain (isliye training zyada GPU memory leti hai).</li><li><strong>Inference / Eval:</strong> Sirf final prediction chahiye hoti hai, isliye <code>torch.no_grad()</code> ke saath activations save nahi ki jaati aur Dropout/BatchNorm eval behaviour use karte hain.</li></ul><p><strong>Yaad rakho:</strong> Training forward pass memory mein activations rakhta hai; inference sirf output nikalta hai.</p>"
      ]
    ]
  },
  {
    "title": "Backpropagation - how gradients flow backward",
    "questions": [
      [
        "What is backpropagation, and how do gradients flow backward through a neural network?",
        "<p><strong>Backward propagation (or backpropagation)</strong> ek process hai jiske zariye neural network apne weights aur biases ko update karta hai taaki error (loss) ko kam kiya ja sake. Yeh forward propagation ke bilkul opposite kaam karta hai:</p><ul><li><strong>Loss Calculation:</strong> Sabse pehle, network ka jo final output (ŷ) aata hai, use actual target (y) ke sath compare karke 'Loss' calculate kiya jata hai.</li><li><strong>Chain Rule of Derivative:</strong> Network piche ki taraf jata hai (output layer se input layer ki taraf) aur calculate karta hai ki har weight ka loss mein kitna contribution tha. Iske liye 'Chain Rule of Derivative' ka use hota hai.</li><li><strong>Weight Update:</strong> Jab ye pata chal jata hai ki kis weight ko kitna change karna hai, toh Optimizer (jaise Gradient Descent) ka use karke weights ko adjust kiya jata hai:</li></ul><math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"w_new = w_old - eta times partial L over partial w\"><mrow><msub><mi>w</mi><mtext>new</mtext></msub><mo>=</mo><msub><mi>w</mi><mtext>old</mtext></msub><mo>−</mo><mi>η</mi><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mi>w</mi></mrow></mfrac></mrow></math><p><strong>Symbols:</strong> <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>η</mi></math> learning rate hai, <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>L</mi></math> loss hai, aur <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mi>w</mi></mrow></mfrac></math> loss ka gradient hai.</p>"
      ],
      [
        "What is the difference between backpropagation and an optimizer?",
        "<p>Backpropagation aur optimizer alag kaam karte hain: pehla gradients calculate karta hai, doosra update apply karta hai.</p><ul><li><strong>Backpropagation:</strong> Batata hai ki parameter badalne se loss kaise change hoga.</li><li><strong>Optimizer:</strong> Gradients ke basis par update choose aur apply karta hai.</li><li><strong>Order:</strong> Loss calculate karo → backpropagate karo → optimizer step lo.</li></ul><p><strong>Yaad rakho:</strong> Backprop direction ka signal calculate karta hai; optimizer us signal ke basis par step leta hai.</p>"
      ],
      [
        reviewLater("Why do we call zero_grad() before backward() in a training loop?"),
        "<p>PyTorch jaise frameworks mein gradients by default overwrite nahi hote, balki accumulate (add) hote jaate hain.</p><ul><li><strong>Without zero_grad():</strong> Pichhle batch ke gradients naye batch ke gradients mein jud jaayenge, jisse weight updates galat ho jaayenge.</li><li><strong>Exception:</strong> Gradient accumulation use karte waqt jaan-boojh kar kai mini-batches ke baad <code>zero_grad()</code> call kiya jaata hai.</li></ul><p><strong>Yaad rakho:</strong> Har naye optimizer step se pehle purane gradients clear karna zaroori hai.</p>"
      ]
    ]
  },
  {
    "title": "Weight initialization strategies",
    "questions": [
      [
        "What is weight initialization, and what are Xavier and He initialization?",
        "<p>Weight initialization ka matlab training shuru hone se pehle weights ki initial values choose karna hai.</p><ul><li><strong>Symmetry:</strong> Alag random weights hidden neurons ko alag features learn karne mein help karte hain. Identical zero weights se neurons identical reh sakte hain.</li><li><strong>Xavier:</strong> Fan-in aur fan-out ke basis par signal scale balance karta hai; tanh ya roughly linear activations ke liye common hai.</li><li><strong>He:</strong> ReLU-like rectification ko account karta hai, jahan negative inputs suppress hote hain.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Initialization</th><th scope=\"col\">Typical variance</th><th scope=\"col\">Typical match</th></tr></thead><tbody><tr><th scope=\"row\">Xavier / Glorot</th><td>2 / (fan_in + fan_out), optional gain adjustments se pehle</td><td>Tanh ya roughly linear activations</td></tr><tr><th scope=\"row\">He / Kaiming</th><td>ReLU ke liye fan-in mode mein 2 / fan_in</td><td>ReLU-like activations</td></tr></tbody></table></div><p><strong>Symbols:</strong> fan_in incoming connections ki count hai; fan_out outgoing connections ki count hai. Exact scaling activation aur initialization variant par depend karti hai.</p><p><strong>Yaad rakho:</strong> Appropriate scale ke random weights se start karo; identical hidden weights se nahi.</p>"
      ],
      [
        "Why can't we initialize all weights in a neural network to zero (Symmetry Breaking)?",
        "<p>Agar kisi hidden layer ke saare weights ko 0 (ya kisi ek hi constant value) se initialize karein, toh us layer ke saare neurons identical output aur identical gradients calculate karenge.</p><ul><li><strong>Symmetry problem:</strong> Har update ke baad sabhi neurons ke weights bilkul same rahenge.</li><li><strong>Result:</strong> Poori hidden layer ek single neuron ki tarah behave karegi aur alag-alag features nahi seekh paayegi (biases ko 0 rakhna theek hai, par weights random hone chahiye).</li></ul><p><strong>Yaad rakho:</strong> Weights ko random rakhna zaroori hai taaki har neuron alag pattern seekh sake.</p>"
      ],
      [
        "How do you choose between Xavier/Glorot and He/Kaiming initialization?",
        "<p>Choice is baat par depend karti hai ki layer ke baad kaunsa activation function use ho raha hai:</p><ul><li><strong>Xavier / Glorot:</strong> Jab activation <strong>Tanh, Sigmoid, ya Linear</strong> ho—kyunki yeh inputs aur outputs ka variance symmetric activations ke liye balanced rakhta hai.</li><li><strong>He / Kaiming:</strong> Jab activation <strong>ReLU, Leaky ReLU, ya GELU</strong> ho—kyunki ReLU aadhi values ko zero kar deta hai, isliye variance double (<code>2 / fan_in</code>) rakhna padta hai.</li></ul><p><strong>Yaad rakho:</strong> Sigmoid/Tanh ke liye Xavier; ReLU/GELU ke liye He initialization.</p>"
      ]
    ]
  },
  {
    "title": "Vanishing / exploding gradient problem",
    "questions": [
      [
        "What are vanishing and exploding gradients, and how do they affect learning?",
        "<p>Vanishing gradients bahut chhote ho jate hain; exploding gradients bahut bade ho jate hain. Dono learning ko affect karte hain.</p><ul><li><strong>Vanishing:</strong> Early layers ko tiny gradients milte hain, isliye wo bahut slowly learn kar sakti hain.</li><li><strong>Exploding:</strong> Bade gradients unstable updates, huge loss ya NaN/Inf values create kar sakte hain.</li><li><strong>Control:</strong> Suitable initialization aur architecture gradient flow improve karte hain; gradient clipping specifically bade gradients ko limit karta hai.</li></ul><p><strong>Yaad rakho:</strong> Bahut chhota gradient = weak learning signal; bahut bada gradient = unstable learning.</p>"
      ],
      [
        "What is the vanishing gradient problem, and what is its mathematical intuition?",
        "<p>Vanishing gradient problem ka mathematical intuition <strong>backward propagation</strong> ke waqt chain rule ke use se samajh aata hai:</p><ul><li><strong>Chain Rule ka role:</strong> Jab hum early weights (<code>W1</code>) ko update karte hain, toh humein loss function ka derivative nikalna padta hai with respect to that weight. Chain rule ke karan, ye derivative peeche ki layers tak multiply hota rehta hai:<math class=\"activation-equation\" xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\" aria-label=\"partial Loss over partial W1 equals chain rule product\"><mrow><mfrac><mrow><mo>∂</mo><mtext>Loss</mtext></mrow><mrow><mo>∂</mo><msub><mi>W</mi><mn>1</mn></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mo>∂</mo><mtext>Loss</mtext></mrow><mrow><mo>∂</mo><msub><mi>O</mi><mn>4</mn></msub></mrow></mfrac><mo>⋅</mo><mfrac><mrow><mo>∂</mo><msub><mi>O</mi><mn>4</mn></msub></mrow><mrow><mo>∂</mo><msub><mi>O</mi><mn>3</mn></msub></mrow></mfrac><mo>⋅</mo><mfrac><mrow><mo>∂</mo><msub><mi>O</mi><mn>3</mn></msub></mrow><mrow><mo>∂</mo><msub><mi>O</mi><mn>2</mn></msub></mrow></mfrac><mo>⋅</mo><mfrac><mrow><mo>∂</mo><msub><mi>O</mi><mn>2</mn></msub></mrow><mrow><mo>∂</mo><msub><mi>O</mi><mn>1</mn></msub></mrow></mfrac><mo>⋅</mo><mfrac><mrow><mo>∂</mo><msub><mi>O</mi><mn>1</mn></msub></mrow><mrow><mo>∂</mo><msub><mi>W</mi><mn>1</mn></msub></mrow></mfrac></mrow></math></li><li><strong>Sigmoid ka asar:</strong> Agar hum <strong>Sigmoid activation function</strong> use karte hain, toh uska derivative hamesha <code>0</code> aur <code>0.25</code> ke beech mein hota hai.</li><li><strong>Mathematical Shrinkage:</strong> Jab hum aise bahut saare chhote decimals (jo 1 se kam hain) ko layer-by-layer multiply karte hain, toh final result itna chhota (almost zero) ho jata hai ki gradient 'vanish' ho jata hai.</li><li><strong>Nateeja:</strong> Is wajah se starting ki layers (like <code>W1, W2</code>) ke liye update value effectively zero ho jati hai, jisse wo layers kuch seekh hi nahi paati aur low-level features capture nahi ho paate.</li></ul><p><strong>Real-Life Example:</strong> Bachpan mein hum ek game khelte the jisme ek person doosre ki back par Cat draw karta tha. Har person drawing ko samajhkar aage transfer karta tha. 10 logon ke baad Cat, Rectangle ban jaati thi. Similarly, Vanishing Gradient mein backpropagation ke dauraan gradient har layer mein chhota hota jaata hai.</p>"
      ],
      [
        reviewLater("Why do vanishing and exploding gradients happen in deep networks?"),
        "<p>Backpropagation mein chain rule ki wajah se har layer ke weights aur activation derivatives aapas mein lagataar multiply hote hain.</p><ul><li><strong>Vanishing cause:</strong> Agar har layer par factor <code>&lt; 1</code> ho (jaise Sigmoid ka max derivative 0.25), toh 10 layers ke baad gradient <code>0.25^10</code> yani lagbhag 0 ho jaata hai.</li><li><strong>Exploding cause:</strong> Agar weights bade hon aur har layer par factor <code>&gt; 1</code> ho (jaise 2.0), toh 10 layers ke baad gradient <code>2^10 = 1024</code> guna badh kar unstable ho jaata hai.</li></ul><p><strong>Yaad rakho:</strong> Deep layers mein numbers ka repeated multiplication ya toh signal ko maar deta hai ya explode kar deta hai.</p>"
      ],
      [
        reviewLater("How do you fix vanishing and exploding gradients in practice?"),
        "<p>Dono problems ko control karne ke liye modern deep learning mein yeh techniques use hoti hain:</p><ul><li><strong>Vanishing ke liye:</strong> ReLU/GELU activations use karein, He/Xavier initialization lagayein, BatchNorm/LayerNorm add karein, aur ResNet/Transformers ki tarah <strong>Skip (Residual) Connections</strong> use karein.</li><li><strong>Exploding ke liye:</strong> <strong>Gradient Clipping</strong> (max norm limit set karna) lagayein, learning rate kam karein, aur proper weight initialization use karein.</li></ul><p><strong>Yaad rakho:</strong> Skip connections + Normalization + ReLU/GELU vanishing rokte hain; Gradient Clipping exploding rokta hai.</p>"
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
  for (const [questionItem, answer] of topic.questions) {
    const questionText = typeof questionItem === 'string' ? questionItem : questionItem.text;
    const isReview = typeof questionItem === 'object' && questionItem.reviewLater;
    const detail = document.createElement('details');
    number++;
    const questionHtml = isReview
      ? `<span style="color: #ff4d4f; font-weight: 600;">${escapeText(questionText)}</span> <span style="display: inline-block; margin-left: 8px; padding: 2px 8px; font-size: 0.75em; font-weight: 600; color: #ff4d4f; background: rgba(255, 77, 79, 0.14); border: 1px solid rgba(255, 77, 79, 0.45); border-radius: 999px;">Review Later</span>`
      : escapeText(questionText);
    detail.innerHTML = `<summary><span class="q-number">${String(number).padStart(2, '0')}</span><span>${questionHtml}</span></summary><div class="answer">${answer}</div>`;
    section.append(detail);
    entries.push({ detail, section, topic: topic.title, text: `${topic.title} ${detail.textContent}`.toLowerCase() });
  }
  if (topic.extraHTML) section.insertAdjacentHTML('beforeend', topic.extraHTML);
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

// Activation revision interactions
const revisionToggle=document.querySelector('.activation-revision-toggle');
if(revisionToggle)revisionToggle.addEventListener('click',()=>{const content=document.getElementById('activation-revision-content');content.hidden=!content.hidden;revisionToggle.setAttribute('aria-expanded',String(!content.hidden));revisionToggle.querySelector('span').textContent=content.hidden?'+':'−';});
const activationQuiz=document.querySelector('.activation-quiz');
if(activationQuiz){
  const items=[...activationQuiz.querySelectorAll('fieldset')],status=activationQuiz.querySelector('.quiz-status');
  const clear=()=>items.forEach(item=>{item.querySelector('.quiz-feedback').hidden=true;item.removeAttribute('data-result');});
  activationQuiz.addEventListener('change',()=>{clear();status.textContent=items.filter(item=>item.querySelector('input:checked')).length+'/5 answered';});
  activationQuiz.addEventListener('submit',event=>{event.preventDefault();const answered=items.filter(item=>item.querySelector('input:checked')).length;if(answered<5){status.textContent=answered+'/5 answered. Answer all five questions before checking.';const missing=items.find(item=>!item.querySelector('input:checked'));missing.querySelector('input').focus();return;}let score=0;for(const item of items){const correct=item.querySelector('input:checked').value===item.dataset.correct;if(correct)score++;item.dataset.result=correct?'correct':'incorrect';const feedback=item.querySelector('.quiz-feedback');feedback.hidden=false;feedback.textContent=(correct?'Correct. ':'Incorrect. ')+feedback.textContent.replace(/^(Correct|Incorrect)\. /,'');}status.textContent=score+'/5 correct';});
  activationQuiz.addEventListener('reset',()=>{clear();status.textContent='0/5 answered';});
}
