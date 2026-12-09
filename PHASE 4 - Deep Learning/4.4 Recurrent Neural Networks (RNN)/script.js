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
        "<p>An RNN reuses the same weights (<code>W_xh</code>, <code>W_hh</code>, <code>W_hy</code>) across all time steps—a concept called <strong>parameter sharing</strong>—for three main reasons:</p><ol><li>it allows the model to handle <strong>variable-length sequences</strong>,</li><li>it enables <strong>generalization across positions</strong> (a pattern learned at one time step is recognized at any other), and</li><li>it drastically <strong>reduces the number of parameters</strong>, preventing overfitting and making training efficient.</li></ol><p><strong>1. Real-Life Example: Hindi ya English Padhna</strong><br>Socho tumhe yeh do sentences padhne hain:</p><ul><li><em>\"<strong>Barish</strong> aaj subah hui.\"</em> (Word #1)</li><li><em>\"Mujhe lagta hai shaam ko <strong>barish</strong> hogi.\"</em> (Word #6)</li></ul><p>Kya tumhare dimaag mein <strong>\"Word #1 samajhne ke liye alag brain\"</strong> aur <strong>\"Word #6 samajhne ke liye alag brain\"</strong> hota hai? Nahi! Tumhara <strong>wahi ek dimaag</strong> aur <strong>wahi same language rules</strong> har word par lagte hain—chahe <em>\"barish\"</em> pehle number par aaye ya chhathe number par.</p><p><strong>2. Connection to RNN (Weight Sharing)</strong><br>RNN mein <strong>weights</strong> bilkul tumhare dimaag ke un \"language rules\" ki tarah hote hain. Har time step par naye weights banane ke bajaye, RNN <strong>same weights</strong> (<code>W_xh</code>, <code>W_hh</code>, <code>W_hy</code>) ko baar-baar reuse karta hai.</p><figure><img src=\"rnn-shared-weights.png\" alt=\"Unrolled Recurrent Neural Network (RNN) architecture showing shared weights W_xh, W_hh, and W_hy reused across time steps t-1, t, and t+1.\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;border-radius:8px;background:#fff;margin:12px 0;\"></figure><p><strong>3. Technical Working (Simple Hinglish Mein)</strong><br>Diagram mein dekho: Time Step <code>t-1</code>, <code>t</code>, aur <code>t+1</code>—teeno jagah exact same teen weights use ho rahe hain:</p><ul><li><code>W_xh</code>: Naye input (<code>x_t</code>) ko samajhne ke liye</li><li><code>W_hh</code>: Purani memory (<code>h_{t-1}</code>) ko aage le jaane ke liye</li><li><code>W_hy</code>: Output (<code>y_t</code>) nikaalne ke liye</li></ul><p>RNN aisa <strong>3 main reasons</strong> ki wajah se karta hai:</p><ol><li><strong>Kisi bhi length ka sequence handle ho jaata hai:</strong> Koi sentence 3 words ka ho sakta hai aur koi 30 words ka. Agar har position ke liye alag weights hote, toh model sirf fixed length ke sentences hi padh paata. Same weights hone se RNN kitne bhi steps tak loop chala sakta hai.</li><li><strong>Ek jagah seekha pattern har jagah kaam aata hai (Generalization):</strong> Agar RNN ne training mein seekha ki <em>\"not good\"</em> negative hota hai jab woh sentence ke shuruat mein aaye, toh same weights ki wajah se woh <em>\"not good\"</em> ko sentence ke end mein bhi pehchan lega.</li><li><strong>Parameters bahut kam rehte hain:</strong> Agar 100 words ke sentence ke liye 100 alag-alag weight sets hote, toh model bahut bhaari (heavy) ho jaata, training slow hoti, aur model data ko ratta maarne lagta (overfitting).</li></ol><p><strong>4. Analogy Kahan Match Karti Hai aur Kahan Differ?</strong></p><ul><li><strong>Matches:</strong><ul><li><strong>Position se farq nahi padta:</strong> Jaise tum ek word ka matlab sentence mein kahin bhi samajh lete ho, waise hi RNN same weights se kisi bhi time step par pattern pakad leta hai.</li><li><strong>Flexible length:</strong> Chahe chhota sentence ho ya lamba paragraph, same rules sab par chalte hain.</li></ul></li><li><strong>Differs Technically:</strong><ul><li><strong>Exact same math:</strong> Tumhara dimaag context ke hisaab se apna dhyan aur rules thoda badal leta hai, par RNN har step par <strong>bilkul same fixed numbers (matrices)</strong> se multiply karta hai.</li><li><strong>Side effect (Vanishing/Exploding Gradients):</strong> Training ke waqt jab wahi same weight (<code>W_hh</code>) baar-baar khud se multiply hota hai (jaise <code>0.5 × 0.5 × 0.5...</code> ya <code>2 × 2 × 2...</code>), toh gradients ya toh bahut chhote ho jaate hain (vanish) ya bahut bade (explode).</li></ul></li></ul><p><strong>5. Interview-Friendly Explanation</strong></p><blockquote>\"An RNN reuses the same weights (<code>W_xh</code>, <code>W_hh</code>, <code>W_hy</code>) across all time steps—a concept called <strong>parameter sharing</strong>—for three main reasons: it allows the model to handle <strong>variable-length sequences</strong>, it enables <strong>generalization across positions</strong> (a pattern learned at one time step is recognized at any other), and it drastically <strong>reduces the number of parameters</strong>, preventing overfitting and making training efficient.\"</blockquote><p><strong>6. Revision Notes (Copy to Notebook)</strong></p><ul><li><strong>Weight Sharing in RNN:</strong> Same weights (<code>W_xh</code>, <code>W_hh</code>, <code>W_hy</code>) are used at every time step.</li><li><strong>3 Big Benefits:</strong> Handles <strong>variable-length</strong> inputs, <strong>generalizes</strong> patterns across any position, and keeps <strong>parameter count low</strong>.</li><li><strong>Trade-off:</strong> Repeatedly multiplying the same <code>W_hh</code> across many steps causes <strong>vanishing/exploding gradients</strong>.</li></ul>"
      ]
    ]
  },
  {
    "title": "Hidden state - memory across time steps",
    "questions": [
      [
        "What is a hidden state, and how does it carry information across time steps?",
        "<p><strong>1. Real-Life Analogy: Sticky Note Pass Karna</strong><br>Socho tum aur tumhare dost ek mystery game khel rahe ho jahan har kisi ko ek naya clue milta hai, par baat karne ke bajaye sirf ek <strong>chhote sticky note</strong> par summary likh kar agle dost ko pass kar sakte ho. Har dost purana sticky note + apna naya clue mila kar ek <strong>updated summary</strong> aage bhejta hai—yahi sticky note poori team ki memory hai.</p><ul><li><strong>Purana sticky note</strong> = Previous Hidden State (<code>h_{t-1}</code>)</li><li><strong>Naya clue</strong> = Current Input (<code>x_t</code>)</li><li><strong>Updated sticky note</strong> = New Hidden State (<code>h_t</code>)</li></ul><p><strong>2. Technical Working</strong><br>Hidden state numbers ki ek <strong>fixed-size vector</strong> hoti hai (isliye isse \"hidden\" kehte hain kyunki yeh network ke andar context sambhalti hai). Har time step par yeh 3 steps mein update hoti hai:</p><ol><li><strong>Purani memory filter karo:</strong> <code>W_h * h_{t-1}</code> decide karta hai pichle context mein se kitna aage le jaana hai.</li><li><strong>Naya input samjho:</strong> <code>W_x * x_t</code> naye input mein se important features nikalta hai.</li><li><strong>Combine + <code>tanh</code>:</strong> Dono ko bias <code>b</code> ke saath add karke <code>tanh</code> se pass kiya jaata hai (values <code>-1</code> se <code>+1</code> ke beech control rakhne ke liye):</li></ol><p class=\"formula\"><strong>Formula:</strong> <code>h_t = tanh(W_h * h_{t-1} + W_x * x_t + b)</code></p><p>Jo naya vector <code>h_t</code> banta hai, wahi agle time step ke liye <code>h_{t-1}</code> ban jaata hai—isi chain se information aage travel karti hai.</p><p><strong>3. Key Limitation (Why Older Info Fades)</strong><br>Sticky note ki tarah hidden state ka size <strong>fixed</strong> hota hai, aur basic RNN mein har step par poora <code>h_t</code> overwrite/recalculate hota hai—isliye lambe sequences mein shuruat ki info dheere-dheere fade ho jaati hai.</p><p><strong>4. Interview-Friendly Explanation</strong></p><blockquote>\"A <strong>hidden state (<code>h_t</code>)</strong> is a fixed-size vector that acts as an RNN's working memory, storing a compressed summary of previous inputs. At each time step <code>t</code>, the RNN combines the previous hidden state <code>h_{t-1}</code> and current input <code>x_t</code> using learned weights and <code>tanh</code> to produce <code>h_t</code>, which is passed forward to the next step.\"</blockquote><p><strong>5. Revision Notes</strong></p><ul><li><strong>Hidden State (<code>h_t</code>):</strong> Fixed-size vector acting as the RNN's memory across time steps.</li><li><strong>Update Rule:</strong> <code>h_t = tanh(W_h * h_{t-1} + W_x * x_t + b)</code>, passed directly to step <code>t+1</code>.</li><li><strong>Limitation:</strong> Fixed size + full overwrite at every step causes older context to fade in long sequences.</li></ul>"
      ],
      [
        "Is a hidden state a perfect memory of earlier inputs?",
        "<p><strong>No</strong>, a hidden state is not a perfect memory. It is a <strong>lossy, fixed-size compressed summary</strong> of past inputs. Because the entire vector is overwritten at every time step and suffers from vanishing gradients during training, basic RNNs retain recent context well but gradually lose older information in long sequences.</p><p><strong>1. Real-Life Example: Ek Chhota Whiteboard</strong><br>Socho tumhare paas ek chhota sa pocket whiteboard hai, aur class mein teacher 1 ghante se lagatar points bol rahi hain:</p><ul><li>Shuru ke 3–4 points tum aaram se poora likh lete ho.</li><li>Jaise hi board bhar jaata hai, naye points likhne ke liye tumhe purane points mitane padte hain ya unhe bahut chhota karke summarize karna padta hai.</li><li>Class khatam hote-hote, aakhri 5 minute ki baatein board par bilkul saaf likhi hongi, par pehle 5 minute ki exact baat lagbhag gayab ho chuki hogi.</li></ul><p><strong>2. Connection to Hidden State (<code>h_t</code>)</strong><br>RNN ka hidden state (<code>h_t</code>) bilkul usi chhote whiteboard ki tarah hai. Woh purane inputs ko word-by-word yaad nahi rakhta—bas unka ek rough nichod (summary) aage le jaata hai, jismein naye inputs zyada clear rehte hain aur purane inputs dheere-dheere fade ho jaate hain.</p><p><strong>3. Technical Working (Simple Hinglish Mein)</strong><br>Hidden state perfect memory kyun nahi ban paati? Iske 3 simple reasons hain:</p><ol><li><strong>Fixed-size limit (Jagah fixed hai):</strong> Hidden state ek fixed-size vector (numbers ki ek fixed list) hoti hai. Chahe sentence 5 words ka ho ya 500 words ka, saari jaankari usi chhoti list mein fit karni padti hai—isliye exact details kho jaati hain.</li><li><strong>Har step par overwrite:</strong> Har naye step par RNN purane <code>h_{t-1}</code> aur naye input <code>x_t</code> ko mix karke poora <code>h_t</code> dobara likh deta hai. Baar-baar mix hone se purani info dilute (halki) hoti chali jaati hai.</li><li><strong>Vanishing Gradient (Purane steps seekh nahi paate):</strong> Training ke time jab galti (error) peeche ki taraf travel karti hai, toh same weights baar-baar multiply hone se signal bahut chhota ho jaata hai.</li></ol>"
      ]
    ]
  },
  {
    "title": "Vanishing gradient in RNNs",
    "questions": [
      [
        "Why do basic RNNs struggle with vanishing gradients and long-term dependencies?",
        "<p><strong>1. Real-Life Example: Chinese Whisper Game (Kaana-Phoosi)</strong><br>Socho tumhare school mein 10 bachche ek line mein baithe hain aur <strong>Chinese Whisper</strong> khel rahe hain.</p><ul><li><strong>Player 1</strong> ek secret message shuru karta hai: <em>\"Aaj shaam ko <strong>France</strong> ki flight hai.\"</em></li><li>Woh Player 2 ke kaan mein dheere se bolta hai, Player 2 aage Player 3 ko bolta hai... har bachche ke paas jaate-jaate aawaz thodi aur <strong>dheemi (weak)</strong> hoti jaati hai.</li><li><strong>Player 10</strong> tak pahunchte-pahunchte aawaz itni halki ho jaati hai ki use samajh hi nahi aata ki shuruat mein <code>France</code> bola gaya tha.</li></ul><p>Iska ulta socho: agar <strong>Player 10</strong> ne galti kar di aur use peeche feedback bhejna hai ki <em>\"Player 1, tumne shuruat mein galat bola tha, isse theek karo\"</em>—toh peeche jaate-jaate bhi har step par aawaz aadhi hoti jaayegi, aur <strong>Player 1 tak koi feedback pahunchega hi nahi</strong>.</p><p><strong>2. Connection to Basic RNN</strong><br>Basic RNN mein bhi bilkul yahi Chinese Whisper game chalta hai:</p><ul><li><strong>Line mein baithe bachche</strong> = RNN ke <strong>Time Steps</strong> (<code>t_1, t_2, ..., t_10</code>).</li><li><strong>Message jo aage pass ho raha hai</strong> = <strong>Hidden State</strong> (memory).</li><li><strong>Peeche bheja gaya feedback jo har step par dheema ho raha hai</strong> = <strong>Vanishing Gradient</strong> (training ke time galti sudharne wala signal).</li><li><strong>Player 1 aur Player 10 ka connection toot jaana</strong> = <strong>Long-Term Dependency Problem</strong> (shuruat ke words aur bahut baad wale words ko link na kar paana).</li></ul><p><strong>3. Technical Working (Simple Hinglish Mein)</strong><br>Maan lo RNN ko yeh sentence complete karna hai: <em>\"Main <strong>France</strong> mein pala-badha hoon... [beech mein 40 words] ... isliye main fluent <strong>____</strong> bolta hoon.\"</em> Sahi answer (<code>French</code>) dene ke liye, RNN ko 40 steps peeche <code>France</code> ko yaad rakhna padega. Par training ke time (jise <strong>Backpropagation Through Time</strong> kehte hain) yeh gadbad hoti hai:</p><ol><li><strong>Baar-baar multiplication:</strong> Jab error (gradient) last word se pehle word tak peeche travel karta hai, toh har ek step par woh <strong>same weight (<code>W_hh</code>)</strong> aur <strong><code>tanh</code> ke derivative</strong> se multiply hota hai.</li><li><strong>Numbers ka chhota hote jaana:</strong> Agar yeh numbers <code>1</code> se chhote hain (maan lo <code>0.5</code>), toh 20 steps peeche jaate-jaate signal aise shrink hota hai: <code>0.5 × 0.5 × 0.5 ... (20 times) ≈ 0.000001 ≈ 0</code>.</li><li><strong>Learning ruk jaati hai:</strong> Shuruat ke steps (<code>France</code>) tak gradient lagbhag <strong>zero</strong> pahunchta hai. Zero gradient ka matlab hai <strong>zero weight update</strong>—toh RNN kabhi seekh hi nahi paata ki <code>France</code> aur <code>French</code> aapas mein jude hue hain.</li></ol><p><strong>4. Analogy Kahan Match Karti Hai aur Kahan Differ?</strong></p><ul><li><strong>Matches:</strong><ul><li><strong>Har step par signal loss:</strong> Jaise Chinese Whisper mein har player ke baad message kamzor hota hai, waise hi RNN mein har time step ke baad gradient weak hota jaata hai.</li><li><strong>Paas ki baat yaad, door ki bhool:</strong> Player 9 ko Player 10 ka feedback mil jaata hai (short-term dependency kaam karti hai), par Player 1 tak kuch nahi pahunchta (long-term dependency fail).</li></ul></li><li><strong>Differs Technically:</strong><ul><li><strong>Garble vs. Shrink:</strong> Real Chinese Whisper mein words <em>badal</em> jaate hain (jaise <em>\"France\"</em> ka <em>\"dance\"</em> ban jaana). RNN mein gradient badalta nahi, balki math ki wajah se <strong>shrink hokar zero</strong> ho jaata hai.</li><li><strong>Exploding Gradient:</strong> Real game mein aawaz kabhi dhamake jitni tez nahi hoti. Par RNN mein agar weight <code>1</code> se bada ho (jaise <code>2</code>), toh 20 steps mein <code>2^20</code> bankar gradient <strong>explode</strong> ho sakta hai aur training crash kar sakti hai.</li></ul></li></ul><p><strong>5. Interview-Friendly Explanation</strong></p><blockquote>\"Basic RNNs suffer from <strong>vanishing gradients</strong> because during Backpropagation Through Time (BPTT), the gradient is repeatedly multiplied by the same recurrent weight matrix (<code>W_hh</code>) and the <code>tanh</code> derivative (<code>≤ 1</code>) at every time step. Over long sequences, multiplying values less than 1 causes the gradient to shrink exponentially toward zero—much like a fading signal in Chinese Whispers. Because early time steps receive almost no gradient updates, the network fails to learn <strong>long-term dependencies</strong>.\"</blockquote><p><strong>6. Revision Notes (Copy to Notebook)</strong></p><ul><li><strong>Chinese Whisper Analogy:</strong> Just like a whispered message fades down a long line of players, the error signal (<strong>gradient</strong>) shrinks at every time step in an RNN.</li><li><strong>Vanishing Gradient Cause:</strong> Repeatedly multiplying by the same weight (<code>W_hh &lt; 1</code>) and <code>tanh</code> derivative during BPTT shrinks gradients exponentially toward <code>0</code> (and if <code>W_hh &gt; 1</code>, it causes <strong>exploding gradients</strong>).</li><li><strong>Impact &amp; Fix:</strong> Early steps get almost zero updates, breaking <strong>long-term dependencies</strong>—fixed by <strong>LSTM / GRU</strong> (gates + memory highway) or <strong>Transformers</strong> (self-attention).</li></ul>"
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
