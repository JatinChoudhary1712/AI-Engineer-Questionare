const topics = [
  {
    "title": "RNN - processing sequences one step at a time",
    "questions": [
      [
        "What is an RNN, and how does it process a sequence one step at a time?",
        "<p><strong>1. Real-Life Example: Kahani Sunna (Ya Book Padhna)</strong><br>Socho tumhara dost tumhe ek suspense story suna raha hai—ek baar mein sirf <strong>ek word</strong> bolke:<br><em>\"Raat... ko... kamre... mein... achanak... light... chali... gayi.\"</em></p><p>Jab tum <strong>\"gayi\"</strong> word sunte ho, toh tumhe uska matlab sirf us ek word se samajh nahi aata. Tumhare dimaag mein pichle saare words ka ek <strong>running summary</strong> chal raha hota hai (<em>\"raat hai, kamre mein light...\"</em>). Jaise hi naya word aata hai, tum us naye word ko apni purani memory ke saath jodte ho aur apni samajh update kar lete ho.</p><p><strong>2. Connection to RNN (Recurrent Neural Network)</strong><br>Normal neural networks (jaise CNN ya simple ANN) har input ko alag-alag dekhte hain—unke paas koi memory nahi hoti. Par <strong>RNN</strong> bilkul tumhare dimaag ki tarah kaam karta hai jab data ek <strong>sequence</strong> (order) mein aata hai, jaise text, audio, ya stock prices.</p><ul><li><strong>Naya word jo tumne suna</strong> = Current Input (<code>x_t</code>)</li><li><strong>Tumhare dimaag ki running summary</strong> = <strong>Hidden State</strong> (<code>h_t</code>) — yahi RNN ki memory hai.</li><li><strong>Tumhara dimaag jo har word pe same kaam kar raha hai</strong> = <strong>RNN Cell</strong> (<code>A</code>)</li></ul><figure><img src=\"rnn-unrolled.png\" alt=\"RNN architecture showing a recurrent loop on the left and the unrolled sequence x_1, x_2, ..., x_t passing through shared cell A to produce hidden states h_1, h_2, ..., h_t on the right.\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;border-radius:8px;background:#fff;margin:12px 0;\"></figure><p><strong>3. Technical Working (Simple Hinglish Mein)</strong><br>Upar wale diagram ko dekho. Left side mein ek loop hai, aur right side mein usi loop ko khol kar (unroll karke) dikhaya hai. RNN sequence ko step-by-step aise process karta hai:</p><ol><li><strong>Step 1:</strong> Pehla input (<code>x_1</code>) RNN cell <code>A</code> mein jaata hai. Cell usko process karke pehli memory banata hai, jise <strong>hidden state (<code>h_1</code>)</strong> kehte hain.</li><li><strong>Step 2:</strong> Ab jab doosra input (<code>x_2</code>) aata hai, toh cell <code>A</code> akela <code>x_2</code> nahi dekhta—woh <strong><code>x_2</code> aur pichli memory (<code>h_1</code>) dono</strong> ko ek saath leta hai, aur nayi updated memory (<code>h_2</code>) banata hai.</li><li><strong>Step 3 and onwards:</strong> Yeh loop tab tak chalta hai jab tak poora sequence khatam nahi ho jaata (<code>x_t → h_t</code>).</li></ol><p><strong>Sabse important baat:</strong> Har step par <strong>same RNN cell (<code>A</code>) aur same weights</strong> reuse hote hain. Naya cell nahi banta, bas wahi ek cell baar-baar apni purani memory lekar aage badhta hai. Isi \"baar-baar repeat hone\" ki wajah se iska naam <strong>Recurrent</strong> Neural Network hai.</p><p><strong>4. Analogy Kahan Match Karti Hai aur Kahan Differ?</strong></p><ul><li><strong>Matches:</strong><ul><li><strong>Order matters:</strong> <em>\"Kutta aadmi ko kaata\"</em> aur <em>\"Aadmi kutte ko kaata\"</em> mein words same hain par order alag hai—dono tumhara dimaag aur RNN is farq ko samajh sakte hain.</li><li><strong>Step-by-step memory update:</strong> Har naye step par purani jaankari + nayi jaankari milkar ek nayi samajh banati hai.</li></ul></li><li><strong>Differs Technically:</strong><ul><li><strong>Memory ki limit:</strong> Tumhara dimaag 50 page pehle ki koi important baat aaram se yaad rakh sakta hai. Par ek basic RNN apni poori memory ko ek <strong>fixed-size numbers ke vector (<code>h_t</code>)</strong> mein thoonsta rehta hai. Isliye agar sequence bahut lamba ho jaaye, toh shuruat ki baatein dheere-dheere fade hone lagti hain (jise technically <strong>vanishing gradient problem</strong> kehte hain—aur isi ko fix karne ke liye baad mein LSTM aur Transformers aaye).</li></ul></li></ul><p><strong>5. Interview-Friendly Explanation</strong></p><blockquote>\"An RNN (Recurrent Neural Network) is a neural network designed for sequential data like text or time-series. It processes inputs one time step at a time, maintaining a <strong>hidden state</strong> that acts as memory of previous steps. At each step <code>t</code>, the same set of weights takes the current input <code>x_t</code> and the previous hidden state <code>h_{t-1}</code> to compute the updated hidden state <code>h_t</code>, allowing the model to capture order and context.\"</blockquote><p><strong>6. Revision Notes (Copy to Notebook)</strong></p><ul><li><strong>RNN = Sequential Data + Memory:</strong> Processes sequences one step at a time using a <strong>hidden state (<code>h_t</code>)</strong> that carries context from previous steps.</li><li><strong>Weight Sharing:</strong> Every time step uses the <strong>same cell and weights</strong> (<code>x_t + h_{t-1} → h_t</code>).</li><li><strong>Main Limitation:</strong> Struggles to remember very old information in long sequences due to the <strong>vanishing gradient problem</strong>.</li></ul>"
      ],
      [
        "Why does an RNN reuse the same weights at every time step?",
        "<p>Shared weights apply the same sequence-processing rule at each position.</p><ul><li><strong>Consistency:</strong> Process each new input using the same learned transformation.</li><li><strong>Parameters:</strong> Avoid learning a separate parameter set for every position.</li><li><strong>Lengths:</strong> Apply that rule to sequences of different lengths, within practical constraints.</li></ul><p><strong>Remember:</strong> Same update rule, different time steps.</p>"
      ]
    ]
  },
  {
    "title": "Hidden state - memory across time steps",
    "questions": [
      [
        "What is a hidden state, and how does it carry information across time steps?",
        "<p>A hidden state is a learned numerical summary of the sequence processed so far.</p><ul><li><strong>Carry:</strong> Pass the state from one time step to the next.</li><li><strong>Combine:</strong> Update it using the previous summary and the current input.</li><li><strong>Limit:</strong> Its finite size and training dynamics can make distant details hard to preserve.</li></ul><p class=\"example\"><strong>Example:</strong> In next-word prediction, the state may carry subject information needed to choose a later verb.</p><p><strong>Remember:</strong> Hidden state is a changing summary, not a perfect transcript.</p>"
      ],
      [
        "Is a hidden state a perfect memory of earlier inputs?",
        "<p>A hidden state is a compressed learned summary, not an exact record of the full sequence.</p><ul><li><strong>Capacity:</strong> A fixed-size state cannot retain every possible detail.</li><li><strong>Learning:</strong> The objective determines which information is useful to preserve.</li><li><strong>Limits:</strong> Long sequences and weak gradients can make older details hard to retain.</li></ul><p><strong>Remember:</strong> A hidden state summarizes the past instead of storing it verbatim.</p>"
      ]
    ]
  },
  {
    "title": "Vanishing gradient in RNNs",
    "questions": [
      [
        "Why do basic RNNs struggle with vanishing gradients and long-term dependencies?",
        "<p>Basic RNN gradients can shrink through repeated backward multiplications across time steps.</p><ul><li><strong>Cause:</strong> Repeated small derivative factors can make gradients from distant steps tiny.</li><li><strong>Effect:</strong> Earlier inputs receive a weak learning signal, making long-range dependencies harder to learn.</li><li><strong>Alternatives:</strong> Gated models such as LSTMs and GRUs improve information flow but do not guarantee perfect memory.</li></ul><p><strong>Remember:</strong> A weak backward signal makes distant context hard to learn.</p>"
      ],
      [
        "How do LSTMs and GRUs help with long-term dependencies?",
        "<p>Gated recurrent models learn how to retain, replace, and expose state information.</p><ul><li><strong>Gates:</strong> Control information flow rather than replacing memory indiscriminately.</li><li><strong>LSTM:</strong> Provide an additive cell-state path that can preserve useful information.</li><li><strong>Limit:</strong> Gating helps learning but does not guarantee perfect long-term memory.</li></ul><p><strong>Remember:</strong> Gates help decide what to remember and what to change.</p>"
      ]
    ]
  },
  {
    "title": "LSTM - cell state, forget/input/output gates",
    "questions": [
      [
        "What is an LSTM, and what do its cell state, forget gate, input gate, and output gate do?",
        "<p>An LSTM is a gated recurrent network with a cell state designed to preserve information over time.</p><ul><li><strong>Cell state:</strong> Carries memory through an additive update path; the hidden state is the exposed output at each step.</li><li><strong>Forget gate:</strong> Controls how much previous cell memory is retained.</li><li><strong>Input gate:</strong> Controls how much new candidate information is written.</li><li><strong>Output gate:</strong> Controls how much of the transformed cell state is exposed as the hidden state.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>cell_new = forget_gate * cell_previous + input_gate * candidate; hidden_new = output_gate * tanh(cell_new)</code></p><p><strong>Remember:</strong> Forget old information selectively; write new information; expose useful memory.</p>"
      ],
      [
        "What is the cell state in an LSTM?",
        "<p>The cell state is the LSTM's internal memory, updated through gated retention and addition.</p><ul><li><strong>Old memory:</strong> The forget gate scales the previous cell state.</li><li><strong>New memory:</strong> The input gate scales the new candidate information.</li><li><strong>Hidden state:</strong> The output gate controls the exposed, transformed memory.</li></ul><p><strong>Remember:</strong> Cell state carries memory; hidden state exposes information.</p>"
      ],
      [
        "What does the forget gate do in an LSTM?",
        "<p>The forget gate controls how much previous cell memory is retained.</p><ul><li><strong>Near one:</strong> Keep most of the corresponding old memory value.</li><li><strong>Near zero:</strong> Remove most of that old contribution.</li><li><strong>Learning:</strong> Gate values depend on the current input and previous hidden state.</li></ul><p><strong>Remember:</strong> The forget gate selects how much old memory survives.</p>"
      ],
      [
        "What does the input gate do in an LSTM?",
        "<p>The input gate controls how much new candidate information enters the cell state.</p><ul><li><strong>Candidate:</strong> Compute proposed new memory values.</li><li><strong>Gate:</strong> Scale those values before adding them.</li><li><strong>Update:</strong> Combine the selected new information with retained old memory.</li></ul><p><strong>Remember:</strong> The input gate controls what gets written.</p>"
      ],
      [
        "What does the output gate do in an LSTM?",
        "<p>The output gate controls how much transformed cell memory becomes the hidden state.</p><ul><li><strong>Cell memory:</strong> Holds the internal information.</li><li><strong>Transformation:</strong> Apply tanh to the current cell state.</li><li><strong>Exposure:</strong> Multiply by output-gate values to form the hidden state.</li></ul><p><strong>Remember:</strong> The output gate controls what memory is exposed.</p>"
      ]
    ]
  },
  {
    "title": "GRU - simpler LSTM alternative",
    "questions": [
      [
        "What is a GRU, and how is it a simpler alternative to an LSTM?",
        "<p>A GRU is a gated recurrent network that uses one state and two main gates.</p><ul><li><strong>Update gate:</strong> Balances retaining previous state against using new candidate information.</li><li><strong>Reset gate:</strong> Controls how much previous state influences the candidate computation.</li><li><strong>Comparison:</strong> A standard GRU has fewer parameters than an LSTM of the same input and hidden sizes; neither always performs better.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Model</th><th scope=\"col\">Main gates</th><th scope=\"col\">State</th></tr></thead><tbody><tr><th scope=\"row\">LSTM</th><td>Forget, input, output</td><td>Cell state plus hidden state</td></tr><tr><th scope=\"row\">GRU</th><td>Reset, update</td><td>One hidden state</td></tr></tbody></table></div><p><strong>Remember:</strong> GRU combines memory and output in one gated state.</p>"
      ],
      [
        "What does the update gate do in a GRU?",
        "<p>The update gate balances retaining the previous hidden state against using a new candidate state.</p><ul><li><strong>Retention:</strong> Keep useful information from earlier steps.</li><li><strong>Replacement:</strong> Incorporate new candidate information.</li><li><strong>Convention:</strong> Equations may reverse which coefficient is called the update gate; the balancing role is the same.</li></ul><p><strong>Remember:</strong> The update gate decides how much state changes.</p>"
      ],
      [
        "What does the reset gate do in a GRU?",
        "<p>The reset gate controls how much previous state influences the new candidate computation.</p><ul><li><strong>Previous state:</strong> Supply context from earlier steps.</li><li><strong>Reset:</strong> Reduce selected old-state contributions when forming the candidate.</li><li><strong>Purpose:</strong> Let the candidate emphasize new information when old context is less useful.</li></ul><p><strong>Remember:</strong> Reset affects candidate construction, not a separate cell state.</p>"
      ]
    ]
  },
  {
    "title": "Bidirectional RNNs",
    "questions": [
      [
        "What is a bidirectional RNN, and when is it useful?",
        "<p>A bidirectional RNN processes an available sequence in both forward and backward directions.</p><ul><li><strong>Forward state:</strong> Encodes context from earlier positions.</li><li><strong>Backward state:</strong> Encodes context from later positions in the available sequence.</li><li><strong>Use:</strong> Useful when the full sequence is available; future tokens are unavailable in causal generation.</li></ul><p class=\"example\"><strong>Example:</strong> In named-entity recognition, surrounding words on both sides can help identify a person's name.</p><p><strong>Remember:</strong> Use both directions when both sides of the context are available.</p>"
      ],
      [
        "Why does a bidirectional RNN need the full input context?",
        "<p>Its backward direction uses later inputs that are unavailable during causal generation.</p><ul><li><strong>Forward direction:</strong> Process preceding inputs.</li><li><strong>Backward direction:</strong> Process later inputs in the available sequence.</li><li><strong>Use:</strong> Suitable for full-sequence analysis, but not for reading unknown future tokens.</li></ul><p><strong>Remember:</strong> Both directions require both sides of the context.</p>"
      ]
    ]
  },
  {
    "title": "Seq2Seq: encoder + decoder",
    "questions": [
      [
        "What is a Seq2Seq model, and what do its encoder and decoder do?",
        "<p>A Seq2Seq model uses an encoder to represent an input sequence and a decoder to generate an output sequence.</p><ol><li><strong>Encode:</strong> Read the source sequence and form useful representations.</li><li><strong>Decode:</strong> Generate output tokens using the encoded information and previous output context.</li><li><strong>Attention:</strong> Let the decoder use different source positions instead of only one fixed-size summary.</li></ol><p class=\"example\"><strong>Example:</strong> A translation encoder reads an English sentence; its decoder generates the corresponding French sentence.</p><p><strong>Remember:</strong> Encoder reads the source; decoder writes the target.</p>"
      ],
      [
        "What does a Seq2Seq encoder do?",
        "<p>The encoder converts an input sequence into representations the decoder can use.</p><ul><li><strong>Read:</strong> Process the source tokens or observations.</li><li><strong>Represent:</strong> Encode useful information in hidden states.</li><li><strong>Transfer:</strong> Supply a summary or accessible encoder states to the decoder.</li></ul><p><strong>Remember:</strong> The encoder reads and represents the source.</p>"
      ],
      [
        "What does a Seq2Seq decoder do?",
        "<p>The decoder generates the output sequence using source information and output context.</p><ul><li><strong>Conditioning:</strong> Receive encoded input information.</li><li><strong>Generation:</strong> Predict output tokens step by step.</li><li><strong>Attention:</strong> Optionally select a different weighted source context at each step.</li></ul><p><strong>Remember:</strong> The decoder writes the target from the encoded source.</p>"
      ]
    ]
  },
  {
    "title": "Beam search decoding",
    "questions": [
      [
        "What is beam search, and how does it differ from choosing one word greedily at each step?",
        "<p>Beam search keeps several promising partial output sequences instead of one greedy choice.</p><ul><li><strong>Greedy:</strong> At each step, keep only the highest-scoring next-token choice.</li><li><strong>Beam:</strong> Expand several partial sequences and keep a limited number of the best candidates.</li><li><strong>Tradeoff:</strong> A wider search costs more and may find higher-scoring outputs, but does not guarantee better text.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Decoding</th><th scope=\"col\">Candidates retained</th><th scope=\"col\">Tradeoff</th></tr></thead><tbody><tr><th scope=\"row\">Greedy</th><td>One partial sequence</td><td>Fast, but commits early</td></tr><tr><th scope=\"row\">Beam search</th><td>Several partial sequences</td><td>Broader search with more computation; quality is not guaranteed</td></tr></tbody></table></div><p><strong>Remember:</strong> Greedy follows one path; beam search keeps several paths open.</p>"
      ],
      [
        "What is greedy decoding?",
        "<p>Greedy decoding chooses the highest-scoring next token at each generation step.</p><ul><li><strong>Choice:</strong> Keep a single continuation at each step.</li><li><strong>Speed:</strong> Avoid maintaining several alternative sequences.</li><li><strong>Limit:</strong> A locally best choice can prevent a better overall sequence.</li></ul><p><strong>Remember:</strong> Greedy decoding commits to one path immediately.</p>"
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
