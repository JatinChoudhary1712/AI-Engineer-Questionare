const topics = [
  {
    "title": "What is pretraining and why it matters",
    "questions": [
      [
        "What is pretraining, and why is it useful for downstream tasks?",
        "<p><strong>1. General Definition</strong><br><strong>Pretraining:</strong> Model ko ek bade general dataset par train karna, taaki wo basic patterns, language aur relationships seekh sake.<br><strong>Downstream Task:</strong> Pretrained model ko kisi specific kaam ke liye use karna, jaise sentiment analysis, spam detection ya question answering.</p><p><strong>2. Real-Life Analogy: School vs Job Training</strong><br>Socho tum ek customer support executive banna chahte ho:</p><ul><li><strong>Pretraining:</strong> School mein 12 saal tak English, grammar aur general knowledge seekhna.</li><li><strong>Fine-tuning:</strong> Company mein customer emails handle karne ki specific training lena.</li><li><strong>Downstream Task:</strong> Customers ke emails ka reply karna.</li></ul><p>Tumhe har nayi job ke liye ABCD se padhna shuru nahi karna padta. Yahi pretraining ka main benefit hai.</p><p><strong>3. Technical Working</strong></p><figure><img src=\"pretraining-flow.png\" alt=\"Pretraining flow: Large General Dataset -> Pretraining -> Pretrained Model -> Fine-tuning -> Downstream Task.\" loading=\"lazy\" style=\"display:block;max-width:360px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><p><strong>4. Why Pretraining Matters</strong></p><ul><li><strong>Less data:</strong> Kam task-specific training data chahiye.</li><li><strong>Less computation:</strong> Zero se training nahi karni padti.</li><li><strong>Faster training:</strong> Model ko basic patterns pehle se pata hain.</li><li><strong>Better performance:</strong> Existing knowledge ki wajah se generally better results milte hain.</li></ul><p><strong>5. Interview-Friendly Answer</strong></p><blockquote>\"Pretraining is the process of training a model on a large general-purpose dataset to learn reusable patterns and representations. This knowledge can then be transferred to downstream tasks, reducing training time, computational cost, and labeled data requirements.\"</blockquote><p><strong>Remember:</strong> Pretraining builds knowledge, fine-tuning specializes knowledge, and downstream tasks apply that knowledge. Fine-tuning is optional when the model can perform the task directly through prompting.</p>"
      ],
      [
        "Does a pretrained model always outperform training from scratch?",
        "<p><strong>1. General Definition</strong><br><strong>No, a pretrained model does not always outperform a model trained from scratch.</strong> Its performance depends on how relevant its previously learned knowledge is to the downstream task.</p><p><strong>2. Real-Life Analogy</strong><br>Socho do logon ko car chalana sikhana hai:</p><ul><li><strong>Person A (Pretrained):</strong> Pehle se bike chalana jaanta hai. Traffic rules aur road sense pata hai.</li><li><strong>Person B (From Scratch):</strong> Driving ka koi experience nahi hai.</li></ul><p>Person A generally jaldi seekhega. Lekin agar uski purani driving habits galat hain, toh Person B better driver ban sakta hai.</p><p><strong>3. Technical Understanding</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Pretraining performs better when</th><th scope=\"col\">Training from scratch may perform better when</th></tr></thead><tbody><tr><td>Task-specific data kam ho</td><td>Sufficient training data ho</td></tr><tr><td>Pretraining data relevant ho</td><td>Pretraining data unrelated ho</td></tr><tr><td>Limited compute available ho</td><td>Sufficient compute available ho</td></tr><tr><td>Learned features useful hon</td><td>Completely different features required hon</td></tr></tbody></table></div><p>Jab pretrained knowledge naye task ki performance improve karne ke bajaye kharab kar deta hai, ise <strong>Negative Transfer</strong> kehte hain.</p><p><strong>4. Interview-Friendly Answer</strong></p><blockquote>\"No. Pretraining generally improves performance and reduces training costs, but when the source and target domains are significantly different, negative transfer may occur. In such cases, training from scratch with sufficient data and compute may perform better.\"</blockquote><p><strong>Remember:</strong> Pretraining provides a head start, not a guarantee of better performance.</p>"
      ]
    ]
  },
  {
    "title": "Fine-tuning vs feature extraction",
    "questions": [
      [
        "What is the difference between fine-tuning and feature extraction?",
        "<p><strong>1. General Definition</strong><br>Pretrained model ko kisi naye (downstream) task par use karne ke <strong>do main tareeke</strong> hote hain:</p><ul><li><strong>Feature Extraction:</strong> Pretrained model ke weights ko <strong>freeze (lock)</strong> kar diya jata hai taaki wo sirf input se useful <strong>features</strong> (patterns/embeddings) nikal kar de, aur sirf uske upar ek naya chhota classifier/model train kiya jata hai.</li><li><strong>Fine-Tuning:</strong> Pretrained model ke kuch ya saare layers ko <strong>unfreeze (unlock)</strong> karke naye dataset par thoda aur train kiya jata hai, taaki model ke khud ke weights bhi naye task ke hisaab se update ho sakein.</li></ul><p><strong>2. Real-Life Analogy: Experienced Chef Ko Naye Restaurant Mein Laana</strong><br>Socho tumne ek naya restaurant khola hai aur ek <strong>experienced chef</strong> (pretrained model) ko hire kiya hai jo basic Indian cooking mein master hai:</p><ul><li><strong>Feature Extraction (Chef ka style lock hai):</strong> Tum chef ko bolte ho, <em>\"Aap apni purani recipe se bas basic gravy aur chopped ingredients (features) taiyar kar do—apna style bilkul mat badlo. Uske upar final toppings aur tadka mera naya assistant (new model) lagayega.\"</em> Yahan chef khud kuch naya nahi seekh raha.</li><li><strong>Fine-Tuning (Chef khud bhi adapt karta hai):</strong> Tum chef ko bolte ho, <em>\"Aapka purana experience kamaal ka hai, par hamare naye menu ke hisaab se aap khud bhi apni cooking technique ko thoda adjust aur practice kar lo.\"</em> Yahan chef khud apni skills ko naye task ke liye update kar raha hai.</li></ul><p><strong>3. Technical Working in Simple Hinglish</strong><br>Dono mein pretrained model se start karte hain, par aage ka process alag hota hai:</p><ol><li><strong>Feature Extraction:</strong><ul><li>Pretrained model ki aakhri prediction layer hata di jati hai aur baaki saare layers <strong>freeze</strong> (<code>requires_grad = False</code>) kar diye jaate hain.</li><li>Naya data is frozen model se guzarta hai aur beech ki layers se <strong>features</strong> (numbers/vectors) nikalte hain.</li><li>In features ko lekar ek <strong>naya chhota model</strong> (jaise Logistic Regression ya ek simple linear layer) train kiya jata hai.</li><li><strong>Kab use karein:</strong> Jab naya dataset <strong>chhota</strong> ho, compute kam ho, ya naya task purane pretraining task se kaafi milta-julta ho.</li></ul></li><li><strong>Fine-Tuning:</strong><ul><li>Pretrained model ke upar nayi task-specific layer lagayi jati hai, aur model ke <strong>purane layers (ya last ke kuch layers) ko unfreeze</strong> kar diya jata hai.</li><li>Backpropagation poore unfrozen network mein chalta hai, aur <strong>chhote learning rate</strong> se weights ko dheere-dheere update kiya jata hai—taaki purani knowledge destroy na ho aur naya task bhi acche se seekh le.</li><li><strong>Kab use karein:</strong> Jab naya dataset <strong>bada</strong> ho ya domain thoda alag ho (jaise general text se medical ya legal text), jahan highest accuracy chahiye.</li></ul></li></ol><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Feature</th><th scope=\"col\">Feature Extraction</th><th scope=\"col\">Fine-Tuning</th></tr></thead><tbody><tr><th scope=\"row\">Pretrained weights</th><td>Frozen (change nahi hote)</td><td>Unfrozen (update hote hain)</td></tr><tr><th scope=\"row\">Speed &amp; Compute</th><td>Bahut fast, kam GPU chahiye</td><td>Slow, zyada compute lagta hai</td></tr><tr><th scope=\"row\">Data requirement</th><td>Chhote dataset par bhi safe</td><td>Zyada data chahiye (warna overfitting)</td></tr><tr><th scope=\"row\">Accuracy potential</th><td>Good baseline</td><td>Usually higher (task-specific adaptation)</td></tr></tbody></table></div><p><strong>4. Interview-Friendly Explanation</strong></p><blockquote>\"In transfer learning, feature extraction freezes the pretrained model's weights and uses its intermediate representations as fixed inputs to train only a new task-specific head, making it fast and effective for small datasets. Fine-tuning unfreezes some or all of the pretrained layers and updates their weights on the downstream dataset—typically with a low learning rate—allowing the representations themselves to adapt to the new domain for higher accuracy at a higher computational cost.\"</blockquote>"
      ],
      [
        "What is feature extraction with a pretrained model?",
        "<p><strong>1. General Definition</strong><br><strong>Feature Extraction with a Pretrained Model</strong> ka matlab hai kisi pehle se trained neural network (jaise ResNet ya BERT) ke <strong>weights ko freeze (lock)</strong> kar dena, uski aakhri prediction layer hata dena, aur usse sirf apne naye data se <strong>useful features (numerical vectors/embeddings)</strong> nikalne ke liye use karna—jin par phir ek naya chhota classifier ya model train kiya jata hai.</p><p><strong>2. Real-Life Analogy: Detective Ki Report Par Judge Ka Faisla</strong><br>Socho tumhe kisi naye case ka faisla karna hai, aur tumne ek <strong>experienced detective</strong> (pretrained model) ki madad li hai:</p><ul><li>Detective saalon se hazaron cases dekh chuka hai, isliye use pata hai ki crime scene se <strong>kaunse clues (features)</strong> important hain—jaise fingerprints, footprints, ya timeline.</li><li>Wo naye case mein khud kuch naya seekhne ya apna tareeka badalne nahi jaata (<strong>weights frozen</strong>). Wo bas raw evidence dekhta hai aur ek <strong>clean clue list (feature vector)</strong> bana kar de deta hai.</li><li>Ab <strong>naya judge (tumhara naya classifier)</strong> sirf us clue list ko padhkar final decision leta hai.</li></ul><p><strong>3. Technical Working in Simple Hinglish</strong><br>Feature extraction 3 simple steps mein hota hai:</p><ol><li><strong>Final Layer Hatao (Chop the Head):</strong> Pretrained model (jaise ImageNet par trained CNN) ki aakhri layer (<code>FC8</code>, jo 1000 classes predict karti thi) ko hata diya jata hai, kyunki tumhare naye task ki classes alag hongi (jaise sirf \"Cat vs Dog\" ya \"Defective vs OK\").</li><li><strong>Baaki Layers Freeze Karo:</strong> Pretrained model ki bachi hui layers (<code>C1</code> se <code>FC7</code> tak) ko <strong>freeze</strong> kar diya jata hai—matlab training ke dauran unke weights bilkul update nahi hote.</li><li><strong>Features Nikalo aur Naya Model Train Karo:</strong><ul><li>Jab tum apna naya data is frozen model se pass karte ho, toh wo raw image ya text ko ek rich <strong>feature vector</strong> (e.g., <code>4096-d</code> feature vector) mein badal deta hai.</li><li>Phir in extracted vectors ko lekar ek simple naya model (jaise Logistic Regression, SVM, ya ek chhoti linear layer) train kiya jata hai.</li></ul></li></ol><p><strong>Ye kab sabse useful hota hai?</strong></p><ul><li>Jab tumhare paas <strong>labeled data kam</strong> ho (chhote dataset par poora model train karne se overfitting ho sakti hai).</li><li>Jab <strong>GPU / compute limited</strong> ho, kyunki frozen layers par backpropagation nahi chalani padti—isliye training bahut fast hoti hai.</li><li>Jab naya task purane pretraining domain se kaafi milta-julta ho (jaise general photos se naye objects classify karna).</li></ul><p><strong>4. Interview-Friendly Explanation</strong></p><blockquote>\"Feature extraction with a pretrained model is a transfer learning technique where you remove the model's original task-specific output head, freeze all remaining pretrained weights, and pass your new dataset through the network to obtain fixed intermediate representations (feature vectors or embeddings). You then train only a lightweight new classifier or regressor on top of those extracted features, which is fast, computationally cheap, and reduces overfitting on small datasets.\"</blockquote>"
      ],
      [
        "What is fine-tuning?",
        "<p><strong>1. General Definition</strong><br><strong>Fine-tuning</strong> ek transfer learning technique hai jisme hum ek <strong>pehle se trained (pretrained) model</strong> ko lete hain aur uske existing weights ko apne <strong>specific task ke dataset</strong> par thoda aur train (update) karte hain—taaki wo general knowledge ke saath-saath hamare exact kaam mein bhi expert ban jaye.</p><p><strong>2. Real-Life Analogy: MBBS Doctor Ka Heart Specialist Banna</strong><br>Socho ek doctor hai jisne pehle <strong>MBBS</strong> (Pretraining) complete ki hai. Use poori human body, medicines, aur basic ilaj ki strong samajh hai. Ab wo <strong>Cardiologist (Heart Specialist)</strong> banna chahta hai:</p><ul><li>Wo apni purani MBBS ki padhai bhoolkar zero se shuru nahi karta.</li><li>Wo apni existing knowledge ko base banata hai aur ab <strong>sirf heart se jude patients aur cases</strong> par extra focused training karta hai.</li><li>Is training se uski purani skills thodi aur sharp aur <strong>heart-specific</strong> ho jaati hain.</li></ul><p>Yahan <strong>MBBS = Pretrained Model</strong>, aur <strong>Cardiology ki extra training = Fine-tuning</strong> hai.</p><p><strong>3. Technical Working in Simple Hinglish</strong><br>Fine-tuning mein hum zero se model nahi banate—hum ek <strong>Pretrained Model</strong> (jaise GPT, BERT, ya ResNet) se shuru karte hain aur 3 main cheezein karte hain:</p><ol><li><strong>Task-Specific Data Dena:</strong> Model ko hamare specific kaam ka chhota <strong>labeled dataset</strong> diya jata hai (jaise customer reviews + sentiment labels, ya medical Q&amp;A pairs).</li><li><strong>Weights Update Karna (Unfreezing):</strong> Model ki layers ko unfreeze karke backpropagation chalayi jati hai, taaki model ke internal weights (memory) naye task ke patterns ke hisaab se adjust ho sakein:<ul><li><strong>Full Fine-Tuning:</strong> Model ke saare weights update hote hain.</li><li><strong>Partial / Parameter-Efficient Fine-Tuning (jaise LoRA):</strong> Sirf aakhri kuch layers ya chhote extra adapters update hote hain, jisse GPU aur time dono bachte hain.</li></ul></li><li><strong>Low Learning Rate Use Karna:</strong> Fine-tuning mein weights ko <strong>bahut chhote steps (low learning rate)</strong> mein update kiya jata hai. Agar steps bahut bade honge, toh model apni purani useful general knowledge bhool sakta hai (ise <em>catastrophic forgetting</em> kehte hain).</li></ol><p><strong>4. Interview-Friendly Explanation</strong></p><blockquote>\"Fine-tuning is a transfer learning process where a pretrained model's weights are further trained on a smaller, task-specific dataset so it adapts its learned representations to a particular downstream task. Unlike training from scratch, it starts from rich pretrained weights and typically uses a low learning rate to preserve general knowledge while specializing—either by updating all parameters (full fine-tuning) or a small subset of parameters (such as top layers or PEFT methods like LoRA).\"</blockquote>"
      ]
    ]
  },
  {
    "title": "Freezing layers",
    "questions": [
      [
        "What does freezing a layer mean, and why do we freeze pretrained layers?",
        "<p><strong>1. General Definition</strong><br><strong>Freezing a layer</strong> ka matlab hai neural network ki kisi layer ke weights (parameters) ko lock kar dena, <mark style=\"background-color:rgba(255, 221, 0, 0.28);color:inherit;border-radius:3px;padding:0.1em 0.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone;\">(taaki training ke dauran backpropagation unhe change ya update na kar sake.)</mark> Layer forward pass mein apna kaam normal karti rehti hai, par uske andar ki seekhi hui values fix rehti hain.</p><p><strong>2. Real-Life Analogy: Ghar Ka Foundation Lock Rakhna</strong><br>Socho tumne ek mazboot ghar kharida hai jiski neev (foundation), pillars, aur walls bilkul solid bani hui hain. Ab tumhe us ghar ko apne hisaab se office banana hai:</p><ul><li>Tum foundation aur pillars ko tod kar dobara nahi banate—unhe waise ka waisa lock (freeze) rehne dete ho kyunki wo har building ke liye same aur zaroori hote hain.</li><li>Tum sirf andar ka interior, paint, aur furniture (aakhri layers) badalte ho taaki wo tumhare office ke kaam ke hisaab se fit ho jaye.</li></ul><p><strong>3. Hum pretrained layers ko freeze kyun karte hain?</strong></p><ul><li><strong>Purani Useful Knowledge Bachane Ke Liye:</strong> Early layers pehle se general, reusable features (edges, shapes, language patterns) seekh chuki hoti hain—freezing catastrophic forgetting se bachata hai.</li><li><strong>Overfitting Rokne Ke Liye:</strong> Chhote downstream dataset par kam trainable parameters hone se model ratta nahi maarta.</li><li><strong>Training Fast aur Sasti Hoti Hai:</strong> Frozen layers par gradients compute/store nahi karne padte, isliye training speed badhti hai aur GPU memory bachti hai.</li></ul><pre><code class=\"language-python\">import torch\n\nbackbone = torch.nn.Linear(4, 8)  # Substitute your pretrained backbone.\nfor parameter in backbone.parameters():\n    parameter.requires_grad_(False)\n\nhead = torch.nn.Linear(8, 2)\nmodel = torch.nn.Sequential(backbone, torch.nn.ReLU(), head)\noptimizer = torch.optim.Adam(head.parameters(), lr=0.001)</code></pre><p><strong>4. Interview-Friendly Explanation</strong></p><blockquote>\"Freezing a layer means locking its weights during training (e.g., setting <code>requires_grad = False</code>) so that backpropagation does not update them, even though data still flows through the layer during the forward pass. We freeze early pretrained layers because they already capture general, reusable features; keeping them fixed prevents catastrophic forgetting, reduces overfitting on small downstream datasets, and significantly lowers training time and GPU memory usage.\"</blockquote>"
      ],
      [
        "Why use a smaller learning rate for pretrained layers?",
        "<p>Smaller updates can adapt pretrained features while reducing the risk of disrupting useful representations.</p><ul><li><strong>Existing knowledge:</strong> The weights already encode reusable patterns.</li><li><strong>Update size:</strong> Large changes may overwrite those patterns unnecessarily.</li><li><strong>Validation:</strong> Choose learning rates based on target performance rather than a fixed universal rule.</li></ul><p><strong>Remember:</strong> Adapt useful weights gently, then validate.</p>"
      ]
    ]
  },
  {
    "title": "ImageNet moment for NLP",
    "questions": [
      [
        "What does the ImageNet moment for NLP refer to, and which models helped establish it?",
        "<p>The ImageNet moment for NLP refers to the rise of broadly reusable pretrained language representations.</p><ul><li><strong>ELMo:</strong> Made contextual word representations from a pretrained language model useful across tasks.</li><li><strong>ULMFiT and GPT:</strong> Helped establish language-model pretraining followed by task adaptation.</li><li><strong>BERT:</strong> Made bidirectional transformer pretraining and fine-tuning widely influential; the phrase describes a transition, not one official event.</li></ul><p><strong>Remember:</strong> Large-scale pretraining became a reusable starting point for language tasks.</p><p><a href=\"https://arxiv.org/abs/1802.05365\" target=\"_blank\" rel=\"noopener noreferrer\">ELMo paper</a> / <a href=\"https://arxiv.org/abs/1801.06146\" target=\"_blank\" rel=\"noopener noreferrer\">ULMFiT paper</a> / <a href=\"https://arxiv.org/abs/1810.04805\" target=\"_blank\" rel=\"noopener noreferrer\">BERT paper</a></p>"
      ],
      [
        "What do ELMo and BERT have in common at a basic level?",
        "<p>Both reuse language representations learned from large text collections to help downstream tasks.</p><ul><li><strong>Pretraining:</strong> Learn reusable patterns from text before the target task.</li><li><strong>Context:</strong> Represent words using their surrounding context.</li><li><strong>Difference:</strong> ELMo uses a bidirectional language-model representation; BERT uses a pretrained transformer encoder.</li></ul><p><strong>Remember:</strong> Both transfer contextual language knowledge, through different architectures.</p><p><a href=\"https://arxiv.org/abs/1802.05365\" target=\"_blank\" rel=\"noopener noreferrer\">ELMo paper</a> / <a href=\"https://arxiv.org/abs/1801.06146\" target=\"_blank\" rel=\"noopener noreferrer\">ULMFiT paper</a> / <a href=\"https://arxiv.org/abs/1810.04805\" target=\"_blank\" rel=\"noopener noreferrer\">BERT paper</a></p>"
      ]
    ]
  },
  {
    "title": "Using HuggingFace pretrained models",
    "questions": [
      [
        "How do you use a pretrained HuggingFace model and tokenizer for a downstream task?",
        "<p>Use a tokenizer matched to a pretrained checkpoint and a model head suited to the downstream task.</p><ol><li><strong>Load:</strong> Select a compatible tokenizer and a task-specific model or pipeline.</li><li><strong>Prepare:</strong> Tokenize text into the input tensors expected by the checkpoint.</li><li><strong>Adapt:</strong> A task-tuned checkpoint can predict directly; a new or changed task head needs training on labeled data.</li></ol><pre><code class=\"language-python\"># Requires torch, transformers, and a first-time checkpoint download.\nfrom transformers import pipeline\n\nclassifier = pipeline(\n    'sentiment-analysis',\n    model='distilbert/distilbert-base-uncased-finetuned-sst-2-english',\n    device=-1,\n)\nprint(classifier('This course is useful.'))\n# This checkpoint is already fine-tuned for English sentiment classification.\n# A new label set requires training an appropriate task head.</code></pre><p><strong>Remember:</strong> Match tokenizer, checkpoint, and task head before making predictions.</p><p><a href=\"https://huggingface.co/docs/transformers/tasks/sequence_classification\" target=\"_blank\" rel=\"noopener noreferrer\">Hugging Face text classification</a></p>"
      ],
      [
        "Why must a tokenizer match the pretrained model?",
        "<p>A pretrained model expects token IDs and input conventions compatible with its training vocabulary.</p><ul><li><strong>Vocabulary:</strong> The tokenizer maps text pieces to the IDs the model understands.</li><li><strong>Formatting:</strong> Special tokens and other input conventions must match.</li><li><strong>Loading:</strong> Use the tokenizer associated with the checkpoint unless compatibility is established.</li></ul><p><strong>Remember:</strong> Correct model weights need compatible tokenization.</p><p><a href=\"https://huggingface.co/docs/transformers/tasks/sequence_classification\" target=\"_blank\" rel=\"noopener noreferrer\">Hugging Face text classification</a></p>"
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
