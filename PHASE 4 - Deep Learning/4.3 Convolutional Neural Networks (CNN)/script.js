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
        "<p><strong>LeNet-5</strong>, introduced by Yann LeCun in 1998, is one of the earliest and most foundational Convolutional Neural Network (CNN) architectures, originally designed for handwritten digit recognition (like MNIST and bank cheques). It takes a <code>32×32</code> grayscale image and passes it through alternating Convolutional and Average Pooling layers to extract spatial features hierarchically, followed by <strong>Fully Connected (FC)</strong> layers to classify the image into 10 classes. It established the core blueprint—<code>Conv → Pool → FC</code>—that almost all modern CNNs still follow.</p><img src=\"lenet-5.png\" alt=\"LeNet-5 architecture showing convolution, pooling, and dense/fully connected layers\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><p><strong>1. Real-Life Example: Post Office ki Assembly Line</strong><br>Socho ek purane zamane ka post office hai jahan roz hazaaron chithiyan (letters) aati hain, aur har chithi par haath se pin code likha hota hai. Ek akela insaan itne saare gande handwriting wale numbers padh kar thak jayega.</p><p>Toh wahan ek 4-step ki team (assembly line) banayi jaati hai jo ek handwritten number (maan lo <code>7</code>) ko pehchanti hai:</p><ul><li><strong>Pehla banda (Line Detector):</strong> Yeh number ko gaur se dekhta hai aur sirf choti-choti cheezein note karta hai — \"Upar ek seedhi horizontal line hai, aur neeche ek tedhi (slant) line ja rahi hai.\"</li><li><strong>Doosra banda (Summary Maker):</strong> Yeh extra details hata kar ek chota, clean summary bana deta hai taaki agar number thoda tedha-medha ya hila hua bhi ho, toh farq na pade.</li><li><strong>Teesra banda (Shape Detector):</strong> Yeh un choti lines ko jod kar dekhta hai — \"Achha, upar ki seedhi line aur neeche ki tedhi line milkar ek sharp corner bana rahi hain!\"</li><li><strong>Chautha banda (Final Judge):</strong> Yeh saare clues padhta hai aur final stamp laga deta hai: \"Yeh pakka 7 hai!\"</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Analogy (Post Office)</th><th scope=\"col\">Actual CNN Component</th><th scope=\"col\">Function</th></tr></thead><tbody><tr><th scope=\"row\">Pehla banda – Line Detector</th><td>Convolutional Layer</td><td>Basic features detect karta hai, jaise edges, horizontal aur slant lines.</td></tr><tr><th scope=\"row\">Doosra banda – Summary Maker</th><td>Pooling Layer</td><td>Feature map ka size reduce karta hai aur important features retain karta hai.</td></tr><tr><th scope=\"row\">Teesra banda – Shape Detector</th><td>Deeper Convolutional Layers</td><td>Basic features ko combine karke complex shapes aur patterns detect karta hai.</td></tr><tr><th scope=\"row\">Chautha banda – Final Judge</th><td>Fully Connected Layer + Softmax</td><td>Extracted features ke basis par classification karta hai aur predict karta hai ki number <code>7</code> hai.</td></tr></tbody></table></div>"
      ],
      [
        "What is AlexNet known for?",
        "<p><strong>AlexNet (2012) — Definition:</strong> AlexNet is a deep Convolutional Neural Network (CNN) architecture that won the ImageNet competition in 2012 by classifying images into 1,000 categories, marking a major breakthrough in modern deep learning.</p><p><strong>1. Real-Life Analogy: Post Office to Mega-Warehouse</strong><br>Pichli baar humne LeNet ko ek chote post office ki tarah samjha tha, jo black-and-white images mein sirf 0–9 tak ke numbers pehchanta tha. Ab socho Amazon ka ek Mega-Warehouse:</p><ul><li>Sirf 10 numbers nahi, balki 1,000 different categories ke colorful products pehchanne hain.</li><li>Choti team ki jagah ek badi aur deep team chahiye (More Layers).</li><li>Kaam jaldi karne ke liye powerful machines chahiye (GPUs).</li><li>Training ke time randomly kuch workers ko chhutti di jaati hai, taaki team kisi particular worker par zyada depend na kare (Dropout).</li></ul><p>AlexNet isi Mega-Warehouse ki tarah kaam karta hai.</p><p><strong>2. AlexNet Architecture</strong><br><em>8 learnable layers · 5 Convolutional + 3 Fully Connected · ~60M parameters</em></p><img src=\"alexnet.png\" alt=\"AlexNet architecture showing 5 convolutional layers, overlapping max pooling, 3 fully connected layers, and 1000-class Softmax\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Component</th><th scope=\"col\">Working</th></tr></thead><tbody><tr><th scope=\"row\">Input Layer</th><td>Colorful RGB image accept karti hai.</td></tr><tr><th scope=\"row\">5 Convolutional Layers</th><td>Edges, textures se lekar complex shapes detect karti hain.</td></tr><tr><th scope=\"row\">Max Pooling</th><td>Strongest features retain karke spatial dimensions reduce karti hai.</td></tr><tr><th scope=\"row\">Flatten</th><td>Feature maps ko 9,216 values ke vector mein convert karta hai.</td></tr><tr><th scope=\"row\">3 Fully Connected Layers</th><td>Extracted features ke basis par classification karti hain.</td></tr><tr><th scope=\"row\">Softmax</th><td>1,000 categories ki probabilities deta hai.</td></tr></tbody></table></div><p><strong>3. Four Key Innovations</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Innovation</th><th scope=\"col\">Definition</th><th scope=\"col\">Benefit</th></tr></thead><tbody><tr><th scope=\"row\">ReLU</th><td>An activation function defined as <code>max(0, x)</code>.</td><td>Reported experiment mein Tanh se 6× faster training.</td></tr><tr><th scope=\"row\">GPU Training</th><td>Parallel computation using GPUs.</td><td>2 GPUs par 60M parameters train kiye.</td></tr><tr><th scope=\"row\">Dropout</th><td>Randomly deactivating neurons during training.</td><td>Overfitting kam karta hai.</td></tr><tr><th scope=\"row\">Data Augmentation</th><td>Increasing data diversity by transforming existing samples.</td><td>Images flip aur crop karke generalization improve karta hai.</td></tr></tbody></table></div>"
      ],
      [
        "What is VGG's main design idea?",
        "<p><strong>VGG (Visual Geometry Group) — 2014</strong></p><p><strong>1. Real-Life Analogy:</strong> Socho ek group photo mein tumhe apna dost dhundhna hai.</p><ul><li><strong>Bada magnifying glass:</strong> Ek baar mein bada area examine karna.</li><li><strong>Chhota magnifying glass:</strong> Pehle aankh, naak, baal identify karna, phir in features ko combine karke poora chehra pehchanna.</li></ul><p>VGG second approach follow karta hai — <strong>small filters + deeper layers</strong>.</p><p><strong>2. Core Idea:</strong> AlexNet jaise models bade filters (<code>11×11</code>, <code>5×5</code>) use karte the. VGG ne large filters ki jagah multiple <code>3×3</code> convolution filters stack kiye.</p><img src=\"vgg-receptive-field.png\" alt=\"Receptive field in convolutional networks showing how stacked 3x3 layers cover a larger region\" style=\"max-width: 100%; border-radius: 8px; margin: 8px 0;\"><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Stacked filters</th><th scope=\"col\">Receptive field</th></tr></thead><tbody><tr><td>One 3×3</td><td>3×3</td></tr><tr><td>Two 3×3</td><td>5×5</td></tr><tr><td>Three 3×3</td><td>7×7</td></tr></tbody></table></div><p><strong>3. Why Small Filters?</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Property</th><th scope=\"col\">One 5×5</th><th scope=\"col\">Two 3×3</th></tr></thead><tbody><tr><th scope=\"row\">Receptive field</th><td>5×5</td><td>5×5</td></tr><tr><th scope=\"row\">Weights (single channel)</th><td>25</td><td>18</td></tr><tr><th scope=\"row\">ReLU activations</th><td>1</td><td>2</td></tr><tr><th scope=\"row\">Non-linearity</th><td>Less</td><td>More</td></tr><tr><th scope=\"row\">Feature learning</th><td>Simpler</td><td>More complex</td></tr></tbody></table></div><p><strong>Benefits:</strong> 28% fewer convolution weights (assuming equal channel counts) and more non-linearity, allowing richer feature learning.</p><p><strong>4. VGG-16 Architecture</strong></p><ul><li><strong>Input:</strong> <code>224 × 224 × 3</code></li><li><code>2 × Conv (3×3) + ReLU</code> (64 filters) → Max Pooling (<code>2×2</code>) → <code>112 × 112 × 64</code></li><li><code>2 × Conv (3×3) + ReLU</code> (128 filters) → Max Pooling (<code>2×2</code>) → <code>56 × 56 × 128</code></li><li><code>3 × Conv (3×3) + ReLU</code> (256 filters) → Max Pooling (<code>2×2</code>) → <code>28 × 28 × 256</code></li><li><code>3 × Conv (3×3) + ReLU</code> (512 filters) → Max Pooling (<code>2×2</code>) → <code>14 × 14 × 512</code></li><li><code>3 × Conv (3×3) + ReLU</code> (512 filters) → Max Pooling (<code>2×2</code>) → <code>7 × 7 × 512</code></li><li>Flatten → FC (<code>4096 → 4096 → 1000</code>) → Softmax → Prediction</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Component</th><th scope=\"col\">Configuration</th></tr></thead><tbody><tr><th scope=\"row\">Kernel</th><td>3×3</td></tr><tr><th scope=\"row\">Stride / Padding</th><td>1 / 1</td></tr><tr><th scope=\"row\">Activation</th><td>ReLU</td></tr><tr><th scope=\"row\">Max Pooling</th><td>2×2, stride 2</td></tr><tr><th scope=\"row\">Weight layers</th><td>13 Conv + 3 FC = 16</td></tr><tr><th scope=\"row\">Parameters</th><td>~138 million</td></tr></tbody></table></div><p><strong>5. Analogy vs Actual Working</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Analogy</th><th scope=\"col\">Technical concept</th></tr></thead><tbody><tr><td>Small magnifying glass</td><td>3×3 kernel</td></tr><tr><td>Eyes, nose, hair</td><td>Feature extraction</td></tr><tr><td>Combining details</td><td>Stacked convolution layers</td></tr><tr><td>Recognizing friend</td><td>Classification</td></tr></tbody></table></div><p><strong>Difference:</strong> Magnifying glass original photo dekhta hai, jabki VGG ki har layer previous layer ke feature maps process karti hai.</p><p><strong>6. Advantages &amp; Limitations</strong></p><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Advantages</th><th scope=\"col\">Limitations</th></tr></thead><tbody><tr><td>Simple, uniform architecture</td><td>Large model size</td></tr><tr><td>Fewer weights per equivalent receptive field</td><td>High memory consumption</td></tr><tr><td>More non-linearity</td><td>Computationally expensive</td></tr><tr><td>Rich feature extraction</td><td>Slow training</td></tr></tbody></table></div><p><strong>7. Interview Answer:</strong> VGG is a deep CNN that replaces large convolution kernels with stacked <code>3×3</code> kernels to achieve the same receptive field with fewer convolution parameters and more non-linearity.</p><p><strong>Key Takeaway:</strong> <strong>VGG = Small Filters + Deep Network + Uniform Architecture.</strong> Small filters individual convolution blocks ko efficient banate hain, lekin poora VGG model lightweight nahi hai.</p>"
      ],
      [
        "What is ResNet's main design idea?",
        "<p><strong>1. Real-Life Example: Essay Ko Baar-Baar Rewrite Karna vs. Sirf Edits Karna</strong><br>Socho tumhare school mein 20 bachhon ki ek line hai, aur sabko milkar ek 1-page ka essay better banana hai:</p><ul><li><strong>Normal Tarika (Bina Shortcut):</strong> Student 1 essay padhta hai, use chhupa deta hai, aur poora essay apni yaaddasht se dubara likh kar Student 2 ko deta hai. Aise karte-karte jab baat Student 20 tak pahunchti hai, toh original story hi bigad jaati hai ya gayab ho jaati hai.</li><li><strong>Smart Tarika (Shortcut ke saath):</strong> Har student ko <strong>original essay ki copy</strong> seedha mil jaati hai. Unhe poora essay dubara nahi likhna—bas usmein <strong>chhote-chhote changes ya improvements</strong> add karne hain. Agar kisi student ko kuch change nahi karna, toh woh bas original copy aage pass kar deta hai.</li></ul><p><strong>2. ResNet Se Direct Connection:</strong> <strong>ResNet (Residual Network)</strong> ka main design idea bilkul yahi Smart Tarika hai. ResNet se pehle jab log bahut deep networks (jaise 50 ya 100 layers) banate the, toh model better hone ke bajaye aur kharab perform karne lagta tha. ResNet ke creators ne ek simple shortcut introduce kiya jise <strong>Skip Connection</strong> (ya Residual Connection) kehte hain: <em>\"Har layer ko poora output zero se mat sikhao. Original input ko seedha aage pass karo, aur layer ko sirf 'difference' (residual) seekhne do.\"</em></p><p><strong>3. Technically Yeh Kaise Kaam Karta Hai?</strong><br>Input <code>x</code> do raaston se jaata hai: ek raasta normal layers se hokar guzarta hai (jo changes <code>F(x)</code> nikalta hai), aur doosra <strong>identity</strong> path seedha <code>x</code> ko jump karwa kar aakhir mein jod deta hai, jisse final output <code>x + F(x)</code> banta hai:</p><ol><li><strong>Zero Se Seekhne Ki Zaroorat Nahi:</strong> Agar kisi layer ki zaroorat nahi hai, toh model aasani se <code>F(x) = 0</code> kar deta hai. Isse output seedha <code>x + 0 = x</code> reh jaata hai—yani extra layers lagane se model kabhi kharab nahi hota.</li><li><strong>Signal Khota Nahi (Solves Vanishing Gradient):</strong> Training ke waqt backpropagation mein error ka signal is shortcut highway se bina kamzor hue pehli layer tak seedha pahunch jaata hai. Isi wajah se 50, 101, ya 152 layers tak ke deep models aasani se train ho paate hain.</li></ol><p><strong>4. Analogy Kahan Match Karti Hai aur Kahan Differ?</strong></p><ul><li><strong>Kahan Match Karti Hai:</strong> Original cheez ko safe rakhna aur har step par sirf chhota improvement (residual) add karna—taaki information 50–100 steps ke baad bhi kharab na ho.</li><li><strong>Kahan Differ Karti Hai:</strong> Real life mein essay par edits likhna ek one-way kaam hai. Par ResNet mein yeh shortcut <strong>two-way highway</strong> hai—aage jaate waqt data (<code>x</code>) ko bachata hai, aur training mein peeche aate waqt gradients (feedback) ko bina weak hue pichhli layers tak pahunchata hai.</li></ul><p><strong>5. Interview-Friendly Explanation:</strong> ResNet's core design idea is <strong>residual learning using skip (shortcut) connections</strong>. Instead of forcing layers to learn an entire underlying mapping <code>H(x)</code> from scratch, ResNet lets them learn only the residual difference <code>F(x) = H(x) - x</code>, outputting <code>F(x) + x</code>. This allows gradients to flow directly through the network during backpropagation, solving the vanishing gradient and degradation problems so we can train ultra-deep networks effectively.</p><p><strong>6. Notebook Revision Notes:</strong></p><ul><li><strong>Core Idea:</strong> Har block mein <strong>Skip Connection</strong> lagao taaki output <code>x + F(x)</code> bane—layer poora output nahi, sirf <em>change (residual)</em> seekhti hai.</li><li><strong>Why it works:</strong> Extra layers model ko kharab nahi karti (<code>F(x) = 0</code> rakhna aasan hai) aur backpropagation mein gradients bina kamzor hue pehli layer tak pahunch jaate hain.</li><li><strong>Result:</strong> Vanishing gradient / degradation problem solve hui, aur 50–152+ layers ke ultra-deep CNNs train karna possible ho gaya.</li></ul>"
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
