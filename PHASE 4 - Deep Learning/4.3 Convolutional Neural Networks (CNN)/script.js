const topics = [
  {
    "title": "Convolution operation - feature detection",
    "questions": [
      [
        "What is a convolution operation, and how does a CNN use it to detect features?",
        "<p>A <strong>convolution operation</strong> is a mathematical operation where a small matrix of learnable weights, called a <strong>filter</strong> or <strong>kernel</strong>, slides over an input image and computes the dot product (element-wise multiplication and sum) at each position to produce a <strong>feature map</strong>.</p><p>A CNN uses multiple such filters across layers to automatically detect hierarchical features—starting from low-level patterns like edges and textures in early layers, and combining them into high-level objects like faces or shapes in deeper layers.</p><img src=\"convolution-operation.jpg\" alt=\"Convolution operation showing Source Layer, Convolutional Kernel, dot product calculation, and Destination Layer\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><p><strong>Real-Life Analogy (Stencil / Cardboard Cutout):</strong></p><ul><li>Socho tumhare paas ek bahut badi drawing hai aur tumhe usme se saari vertical (seedhi khadi) lines dhundhni hain—jaise ped ke tane ya building ke corners.</li><li>Ab tum ek chota sa cardboard ka tukda lete ho aur usme beech mein ek vertical line ka cutout (stencil) bana dete ho. Tum is stencil ko drawing ke top-left corner par rakhte ho, aur dheere-dheere left se right, aur phir neeche slide karte ho.</li><li>Jahan drawing mein vertical line hoti hai, wo stencil ke cutout se perfectly match ho jati hai—tum ek naye paper par wahan high score (jaise <code>10</code>) likh dete ho.</li><li>Jahan koi vertical line nahi hoti, wahan match nahi hota—tum low score (jaise <code>0</code>) likh dete ho.</li><li>Poori drawing scan karne ke baad, tumhare naye paper par ek map ban jata hai jo exactly batata hai ki original drawing mein vertical lines kahan-kahan hain.</li></ul>"
      ],
      [
        "What is a convolution filter or kernel?",
        "<p><strong>1. Real-Life Analogy (Magic Chashma):</strong><br>Socho tumhare paas 3 alag-alag magic chashme (glasses) hain aur tum apne kamre ko dekh rahe ho:</p><ul><li><strong>Chashma 1</strong> pehno toh kamre mein sirf borders aur kinare (edges) chamak kar dikhte hain, baaki sab gayab.</li><li><strong>Chashma 2</strong> pehno toh poora kamra thoda blur (dhundhla) dikhta hai.</li><li><strong>Chashma 3</strong> pehno toh sirf gol cheezein (circles) highlight ho jati hain.</li></ul><p><strong>2. Technical Connection:</strong></p><ul><li><strong>Magic Chashma</strong> = Convolution Filter / Kernel</li><li><strong>Chashme ke glass ki setting</strong> = Weights (filter ke andar ke numbers)</li><li><strong>Jo detail highlight hui</strong> = Feature (edges, blur, corners, textures)</li></ul><img src=\"convolution-operation.jpg\" alt=\"Convolution filter and kernel sliding over source layer\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><ul><li><strong>Kernel:</strong> A kernel is a small matrix of learnable numbers (weights), usually <code>3×3</code> or <code>5×5</code>. It scans an image to identify patterns like edges, lines, and textures.</li><li><strong>Filter:</strong> A filter is a collection of kernels. It covers all input channels (RGB has 3 channels).</li><li><strong>Sliding:</strong> The kernel moves across the image, performing calculations at each position to extract features.</li><li><strong>Learning:</strong> Initially, weights are random. CNN improves them through backpropagation and optimization.</li></ul><p><strong>Remember:</strong> Kernel = 2D matrix. Filter = 3D stack of kernels.</p>"
      ],
      [
        "How do early and deeper CNN features differ?",
        "<p><strong>Real-Life Analogy (Lego Blocks):</strong><br>Socho tum Lego blocks se ek car bana rahe ho:</p><ul><li><strong>Level 1 (Shuruat):</strong> Tumhare paas sirf basic pieces hain—chote-chote seedhe bricks, gol pieces, aur corners. Ye pieces bahut simple aur common hain; inse car bhi ban sakti hai, ghar bhi, aur robot bhi.</li><li><strong>Level 2 (Beech mein):</strong> Tum in basic bricks ko jod kar parts banate ho—jaise 4 pahiye (wheels), ek windshield, aur do headlights.</li><li><strong>Level 3 (Aakhir mein):</strong> Tum un saare parts ko ek sath jodte ho, aur ab saaf dikhta hai ki ye ek poori car hai.</li></ul><p>Bilkul isi tarah CNN bhi kisi photo ko pehle chote basic tukdo mein dekhta hai, aur phir dheere-dheere unhe jod kar poora object samajhta hai.</p><img src=\"cnn-hierarchical-features.jpg\" alt=\"Successive CNN layers learning deeper intermediate representations from edges to parts to objects\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><ol><li><strong>Early Layers (Low-Level Features):</strong> Initial CNN layers detect simple patterns like edges, corners, lines, and colour gradients.</li><li><strong>Receptive Field:</strong> It means the portion of the original image a neuron can observe. Early layers have a smaller receptive field.</li><li><strong>Deeper Layers (High-Level Features):</strong> Deeper layers combine simple features to recognize complex patterns like eyes, faces, cars, and other objects.</li><li><strong>Hierarchical Learning:</strong> CNN gradually moves from simple features to complex features, building a better understanding of the image.</li></ol>"
      ]
    ]
  },
  {
    "title": "Pooling layers - spatial downsampling",
    "questions": [
      [
        "What is pooling, and how do max pooling and average pooling reduce spatial size?",
        "<p>Convolution ke baad jo Feature Map banta hai, wo aksar bahut bada hota hai. Agar hum use aise hi aage bhej dein, toh computer ko bahut zyada calculation karni padegi. Pooling us feature map ka size chota (reduce) kar deta hai, par important features ko bacha kar rakhta hai.</p><p><strong>Pooling</strong> is a downsampling operation that reduces the height and width of feature maps while retaining important information.</p><ul><li><strong>Max Pooling:</strong> Selects the maximum value from each region to preserve the strongest features.</li><li><strong>Average Pooling:</strong> Calculates the average value of each region to retain overall information.</li></ul><p><strong>Pooling Window &amp; Stride:</strong></p><ul><li><strong>Window:</strong> Region being processed, commonly <code>2×2</code>.</li><li><strong>Stride:</strong> Number of steps the window moves, commonly <code>2</code>.</li></ul><p><strong>Benefits of Pooling:</strong></p><ul><li>Reduces computational cost.</li><li>Helps reduce overfitting.</li><li>Provides slight translation invariance (recognizes features despite small shifts).</li></ul>"
      ],
      [
        "What is max pooling?",
        "<p><strong>1. Max Pooling:</strong> Max Pooling reduces feature map dimensions by selecting the highest value from each pooling window.</p><p><strong>2. How it works:</strong> It examines a small region (commonly <code>2×2</code>) and selects the maximum value, discarding the remaining values.</p><p><strong>3. Purpose:</strong></p><ul><li>Preserves strongest features.</li><li>Removes weaker activations.</li><li>Reduces spatial dimensions.</li><li>Helps reduce computational cost.</li></ul><p><strong>Remember:</strong> Max Pooling = Select maximum value from each window to preserve prominent features.</p>"
      ],
      [
        "What is average pooling?",
        "<p><strong>1. Average Pooling:</strong> Average Pooling reduces feature map dimensions by calculating the average value within each pooling window.</p><p><strong>2. How it works:</strong> It examines a small region (commonly <code>2×2</code>), adds all values and divides by the total number of values.</p><p><strong>3. Purpose:</strong></p><ul><li>Retains overall information.</li><li>Produces smoother feature representations.</li><li>Reduces spatial dimensions.</li><li>Helps reduce computational cost.</li></ul><p><strong>Remember:</strong> Average Pooling = Calculates the mean of each window to preserve overall feature information.</p>"
      ]
    ]
  },
  {
    "title": "CNN architectures: LeNet, AlexNet, VGG, ResNet",
    "questions": [
      [
        "What are LeNet, AlexNet, VGG, and ResNet, and what is the main idea of each?",
        "<p>LeNet, AlexNet, VGG, and ResNet are CNN families with different approaches to learning visual features.</p><ul><li><strong>LeNet and AlexNet:</strong> LeNet is an early digit-recognition CNN; AlexNet popularized deeper CNN training with ReLU and GPUs.</li><li><strong>VGG:</strong> Builds deeper networks mainly by stacking small 3-by-3 convolutions.</li><li><strong>ResNet:</strong> Uses residual shortcuts to make very deep networks easier to optimize.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Architecture</th><th scope=\"col\">Main idea</th></tr></thead><tbody><tr><th scope=\"row\">LeNet</th><td>Early convolution-and-pooling network for digit recognition</td></tr><tr><th scope=\"row\">AlexNet</th><td>Large-scale deep CNN with ReLU, dropout, and GPU training</td></tr><tr><th scope=\"row\">VGG</th><td>Deep stacks of small 3-by-3 convolution filters</td></tr><tr><th scope=\"row\">ResNet</th><td>Residual shortcuts improve optimization of very deep networks</td></tr></tbody></table></div><p><strong>Remember:</strong> LeNet: early CNN; AlexNet: deep breakthrough; VGG: small filters; ResNet: shortcuts.</p>"
      ],
      [
        "What is LeNet?",
        "<p>LeNet is an early convolutional neural-network family associated with handwritten digit recognition.</p><ul><li><strong>Convolutions:</strong> Detect local image patterns.</li><li><strong>Downsampling:</strong> Reduce the spatial representation between stages.</li><li><strong>Prediction:</strong> Combine learned features to classify the input.</li></ul><p><strong>Remember:</strong> LeNet is a foundational example of a CNN for digits.</p>"
      ],
      [
        "What is AlexNet known for?",
        "<p>AlexNet helped popularize deep CNNs through strong large-scale image-classification results.</p><ul><li><strong>Depth:</strong> Use multiple convolutional and fully connected layers.</li><li><strong>Training:</strong> Use ReLU activations and GPU computation.</li><li><strong>Regularization:</strong> Use techniques including dropout and data augmentation.</li></ul><p><strong>Remember:</strong> AlexNet demonstrated the practical power of deep CNN training.</p>"
      ],
      [
        "What is VGG's main design idea?",
        "<p>VGG builds deep CNNs mainly by stacking small 3-by-3 convolution filters.</p><ul><li><strong>Small filters:</strong> Reuse a simple convolutional building block.</li><li><strong>Depth:</strong> Stacked layers cover larger effective image regions.</li><li><strong>Non-linearity:</strong> Activations between convolutions enable richer transformations.</li></ul><p><strong>Remember:</strong> VGG favors simple small filters stacked deeply.</p>"
      ],
      [
        "What is ResNet's main design idea?",
        "<p>ResNet uses residual connections to make very deep networks easier to optimize.</p><ul><li><strong>Block:</strong> Add a learned transformation to a shortcut representation.</li><li><strong>Identity:</strong> The shortcut can carry the original input when shapes match.</li><li><strong>Benefit:</strong> Improve information and gradient flow through deep networks.</li></ul><p class=\"formula\"><strong>Formula:</strong> <code>output = F(input) + input</code></p><p><strong>Remember:</strong> ResNet learns corrections around shortcut paths.</p>"
      ]
    ]
  },
  {
    "title": "Transfer learning with CNNs",
    "questions": [
      [
        "What is transfer learning with a pretrained CNN?",
        "<p>CNN transfer learning reuses features learned on a source task for a new image task.</p><ol><li><strong>Reuse:</strong> Start with a pretrained feature extractor rather than random weights.</li><li><strong>Adapt:</strong> Replace the prediction head to match the new labels and train it.</li><li><strong>Fine-tune:</strong> Optionally unfreeze some pretrained layers with a smaller learning rate and validate the result.</li></ol><p class=\"example\"><strong>Example:</strong> For a small flower dataset, reuse a pretrained CNN and train a new flower-classification head.</p><p><strong>Remember:</strong> Reuse visual features, then adapt the task-specific head.</p>"
      ],
      [
        "What do you replace when adapting a pretrained CNN to new classes?",
        "<p>Usually keep the pretrained feature extractor and replace the final prediction head.</p><ul><li><strong>Backbone:</strong> Reuse learned visual representations.</li><li><strong>New head:</strong> Set its output size to match the target labels.</li><li><strong>Training:</strong> Fit the head first and optionally fine-tune selected backbone layers.</li></ul><p><strong>Remember:</strong> Reuse the features; adapt the output layer.</p>"
      ]
    ]
  },
  {
    "title": "Applications: image classification, object detection",
    "questions": [
      [
        "What are image classification and object detection, and how do their outputs differ?",
        "<p>Image classification labels an image; object detection identifies individual objects and their locations.</p><ul><li><strong>Classification:</strong> Usually returns image-level labels or scores without object locations.</li><li><strong>Detection:</strong> Returns a class, location such as a bounding box, and confidence for each detected object.</li><li><strong>Use:</strong> Detection supports locating and counting instances; classification alone usually does not.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Task</th><th scope=\"col\">Typical output</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Classification</th><td>Image-level class scores or labels</td><td>This image contains a dog</td></tr><tr><th scope=\"row\">Detection</th><td>One class, location, and confidence per detected object</td><td>Two dogs with two bounding boxes</td></tr></tbody></table></div><p><strong>Remember:</strong> Classification says what is present; detection also says where.</p>"
      ],
      [
        "What is image classification?",
        "<p>Image classification assigns image-level labels or scores to an input image.</p><ul><li><strong>Input:</strong> Receive an entire image.</li><li><strong>Output:</strong> Predict the category or categories associated with it.</li><li><strong>Limit:</strong> A label alone does not locate each object instance.</li></ul><p><strong>Remember:</strong> Classification answers what is in the image.</p>"
      ],
      [
        "What is object detection?",
        "<p>Object detection predicts the classes and locations of individual objects in an image.</p><ul><li><strong>Class:</strong> Identify what each detected object is.</li><li><strong>Location:</strong> Commonly return a bounding box for each object.</li><li><strong>Confidence:</strong> Report a score for each detection.</li></ul><p><strong>Remember:</strong> Detection answers what objects are present and where they are.</p>"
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
