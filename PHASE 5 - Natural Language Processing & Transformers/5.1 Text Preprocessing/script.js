const topics = [
  {
    "title": "Tokenization - words, subwords, characters",
    "questions": [
      [
        "What is tokenization in NLP?",
        "<p><strong>Tokenization</strong> is the process of breaking raw text into smaller units called <strong>tokens</strong>, which can be words, subwords, or characters. These tokens are mapped to numerical IDs for further processing by NLP models.</p><figure><img src=\"tokenization-flow.png\" alt=\"Tokenization pipeline: Text Input ('the cat chased the mouse') -> Tokenized Text -> Token IDs -> Table Lookup -> Word Embeddings.\" loading=\"lazy\" style=\"display:block;max-width:100%;height:auto;border-radius:8px;background:#fff;margin:12px 0;\"></figure><ul><li><strong>Words:</strong> Use whole words as units when the tokenizer supports them.</li><li><strong>Subwords:</strong> Split words into reusable pieces to balance vocabulary size and coverage.</li><li><strong>Characters:</strong> Use individual characters, usually producing longer sequences.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Unit</th><th scope=\"col\">Example idea</th><th scope=\"col\">Tradeoff</th></tr></thead><tbody><tr><th scope=\"row\">Word</th><td>Whole vocabulary words</td><td>Larger vocabulary, unfamiliar-word issues</td></tr><tr><th scope=\"row\">Subword</th><td>Reusable pieces inside words</td><td>Balance sequence length and vocabulary</td></tr><tr><th scope=\"row\">Character</th><td>Individual characters</td><td>Small inventory, longer sequences</td></tr></tbody></table></div><p><strong>Remember:</strong> A token is a processing unit, not necessarily a word.</p>"
      ],
      [
        "How do word, subword, and character tokenization differ?",
        "<p>Word, Subword aur Character tokenization mein main difference text ko kis level par divide kiya jata hai:</p><ul><li><strong>Word:</strong> Poore word ko ek token banata hai (easy to interpret, par unfamiliar/OOV words handle nahi kar paata).</li><li><strong>Subword:</strong> Word ko chhote, frequently occurring parts mein divide karta hai (vocabulary size aur sequence length ke beech best balance).</li><li><strong>Character:</strong> Har individual character ko ek token banata hai (tiny vocabulary, par sequences bahut lambi ho jaati hain).</li></ul><figure><img src=\"tokenization-levels.jpg\" alt=\"Comparison of Word, Subword, and Character tokenization on 'I love playing' (3, 4, and 14 tokens).\" loading=\"lazy\" style=\"display:block;max-width:480px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><p><strong>Remember:</strong> Smaller units improve coverage but often lengthen sequences.</p>"
      ]
    ]
  },
  {
    "title": "Lowercasing, punctuation removal, whitespace normalization",
    "questions": [
      [
        "What is text normalization?",
        "<p><strong>Text normalization</strong> is the process of converting raw text into a standardized and consistent format. It reduces unnecessary variations in text and improves consistency during NLP processing. Common techniques include <strong>lowercasing</strong>, <strong>contraction expansion</strong>, <strong>stemming</strong>, and <strong>lemmatization</strong>.</p><ul><li><strong>Case:</strong> Lowercasing can merge words that differ only in capitalization. <em>(e.g., <code>\"Apple\"</code>, <code>\"APPLE\"</code> → <code>\"apple\"</code>)</em></li><li><strong>Punctuation:</strong> Remove it only if the task does not need its information. <em>(e.g., <code>\"Hello, world!\"</code> → <code>\"Hello world\"</code>)</em></li><li><strong>Whitespace:</strong> Standardize spaces or line breaks when their differences are irrelevant. <em>(e.g., <code>\"hello   world\\n\"</code> → <code>\"hello world\"</code>)</em></li></ul><p><strong>Remember:</strong> Normalize what is irrelevant; preserve what carries meaning.</p>"
      ],
      [
        "Should every NLP pipeline lowercase text and remove punctuation?",
        "<p><strong>No, every NLP pipeline should not lowercase text and remove punctuation.</strong> Ye task aur model ki requirements par depend karta hai. Lowercasing aur punctuation removal kabhi noise reduce karte hain, lekin kabhi important semantic information bhi destroy kar dete hain.</p><ul><li><strong>Meaning:</strong> Capitalization and punctuation can change interpretation.</li><li><strong>Pretrained models:</strong> Follow the checkpoint's tokenizer rather than cleaning blindly.</li><li><strong>Validation:</strong> Compare preprocessing choices on representative examples.</li></ul><p class=\"example\"><strong>Example:</strong> Removing punctuation from C++ or lowercasing a named entity can discard information the task needs.</p><p><strong>Remember:</strong> Cleaning is a task-dependent choice, not a universal checklist.</p>"
      ]
    ]
  },
  {
    "title": "Stopword removal - when to and when not to",
    "questions": [
      [
        "What are stopwords, and why might we remove them?",
        "<p><strong>Stopwords</strong> aise commonly occurring words hote hain jo kuch NLP tasks mein relatively kam useful information provide karte hain. Inhe remove karne ka purpose important words par focus karna aur unnecessary processing reduce karna hota hai.</p><ul><li><strong>Examples:</strong> <code>is</code>, <code>am</code>, <code>the</code>, <code>a</code>, <code>an</code>, <code>of</code>, <code>in</code>, <code>and</code>.</li><li><strong>Traditional uses:</strong> Removal may help some keyword-search or bag-of-words tasks.</li><li><strong>Decision:</strong> Frequency alone does not prove a word is irrelevant.</li></ul><p><strong>Remember:</strong> A common word can still carry important information.</p>"
      ],
      [
        "When should we keep stopwords?",
        "<p><strong>Stopwords should be retained</strong> when they contribute to semantic meaning, context, negation, or grammatical structure. Context-sensitive NLP tasks and modern Transformer-based models generally benefit from preserving stopwords.</p><figure><img src=\"stopwords-keep-example.png\" alt=\"Stopword removal example: 'Flight from Delhi to Mumbai' and 'Flight to Delhi from Mumbai' both collapse to 'Flight Delhi Mumbai' when 'from' and 'to' are removed, losing travel direction.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><ul><li><strong>Negation:</strong> Removing <code>not</code> can reverse a sentiment statement.</li><li><strong>Sequence models:</strong> Pretrained language models usually expect natural text with function words.</li><li><strong>Tasks:</strong> Translation, routing, and grammatical analysis depend on words that a stopword list may remove.</li></ul><p><strong>Remember:</strong> Keep small words when the meaning depends on them.</p>"
      ]
    ]
  },
  {
    "title": "Stemming vs Lemmatization",
    "questions": [
      [
        "What is the difference between stemming and lemmatization?",
        "<p><strong>Stemming</strong> reduces words to their base form using rule-based trimming, which may produce non-dictionary words. <strong>Lemmatization</strong> uses linguistic and grammatical analysis to produce valid dictionary forms.</p><div style=\"margin:14px 0;padding:20px 18px;border-radius:14px;background:#18181b;color:#f4f4f5;font-family:Inter,system-ui,sans-serif;text-align:center;\"><div style=\"font-size:13px;color:#d4d4d8;margin-bottom:10px;\">Input words</div><div style=\"display:flex;justify-content:center;gap:8px;flex-wrap:wrap;\"><span style=\"padding:6px 14px;border-radius:8px;background:#27272a;border:1px solid #3f3f46;font-size:13.5px;font-weight:600;color:#fafafa;\">studies</span><span style=\"padding:6px 14px;border-radius:8px;background:#27272a;border:1px solid #3f3f46;font-size:13.5px;font-weight:600;color:#fafafa;\">studying</span><span style=\"padding:6px 14px;border-radius:8px;background:#27272a;border:1px solid #3f3f46;font-size:13.5px;font-weight:600;color:#fafafa;\">studied</span></div><div style=\"width:2px;height:14px;background:#71717a;margin:0 auto;\"></div><div style=\"width:52%;height:14px;margin:0 auto;border-top:2px solid #71717a;border-left:2px solid #71717a;border-right:2px solid #71717a;\"></div><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px;align-items:stretch;\"><div style=\"display:flex;flex-direction:column;align-items:center;\"><div style=\"font-size:15px;font-weight:700;color:#fafafa;\">Stemming</div><div style=\"font-size:12.5px;color:#a1a1aa;margin-top:2px;\">Rule-based reduction</div><div style=\"font-size:18px;color:#a1a1aa;line-height:1.2;margin:6px 0;\">↓</div><div style=\"width:100%;padding:16px 12px;border-radius:12px;background:#fde8d7;color:#18181b;\"><div style=\"font-size:24px;font-weight:800;line-height:1.2;\">studi</div><div style=\"font-size:12.5px;color:#3f3f46;margin-top:4px;\">Not a dictionary word</div></div></div><div style=\"display:flex;flex-direction:column;align-items:center;\"><div style=\"font-size:15px;font-weight:700;color:#fafafa;\">Lemmatization</div><div style=\"font-size:12.5px;color:#a1a1aa;margin-top:2px;\">Linguistic analysis</div><div style=\"font-size:18px;color:#a1a1aa;line-height:1.2;margin:6px 0;\">↓</div><div style=\"width:100%;padding:16px 12px;border-radius:12px;background:#dcfce7;color:#18181b;\"><div style=\"font-size:24px;font-weight:800;line-height:1.2;\">study</div><div style=\"font-size:12.5px;color:#3f3f46;margin-top:4px;\">Valid dictionary word</div></div></div></div><div style=\"font-size:12px;color:#a1a1aa;margin-top:14px;\">Example using Porter stemming and verb lemmatization.</div></div><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Method</th><th scope=\"col\">How it works</th><th scope=\"col\">Typical output</th></tr></thead><tbody><tr><th scope=\"row\">Stemming</th><td>Apply string-cutting rules</td><td>A stem that may not be a dictionary word</td></tr><tr><th scope=\"row\">Lemmatization</th><td>Use linguistic information and vocabulary</td><td>A dictionary base form</td></tr></tbody></table></div><p><strong>Remember:</strong> A stem is a rule-based shortcut; a lemma is a linguistic base form.</p>"
      ],
      [
        "Why can grammatical context matter for lemmatization?",
        "<p class=\"example\"><strong>Analogy:</strong> Imagine koi tumhe sirf <code>\"bank\"</code> word bolta hai. Tumhe nahi pata ki woh paise wale bank ki baat kar raha hai ya river bank ki—lekin poora sentence sunne par meaning clear ho jata hai. Similarly, lemmatizer grammatical context ki help se word ka correct base form identify karta hai.</p><ul><li><strong>Part of speech:</strong> The same spelling can belong to different grammatical categories.</li><li><strong>Ambiguity:</strong> <code>Saw</code> can be a noun (<code>saw</code>) or a past-tense verb with lemma <code>see</code>.</li><li><strong>Tools:</strong> A lemmatizer's result depends on its language resources and supplied context.</li></ul><p><strong>Remember:</strong> The right base form may require knowing how the word is used.</p>"
      ]
    ]
  },
  {
    "title": "Sentence segmentation",
    "questions": [
      [
        "What is sentence segmentation?",
        "<p><strong>Sentence Segmentation</strong>, also known as <strong>Sentence Boundary Detection (SBD)</strong>, NLP ki ek process hai jisme continuous text ya paragraph ko individual sentences mein divide kiya jata hai.</p><p class=\"example\"><strong>Real-Life Analogy — Cutting a Chocolate Bar:</strong> Imagine tumhare paas ek badi chocolate bar hai, jisme multiple blocks bane hue hain. Tum chocolate ko randomly todne ke bajaye, uski marked boundaries par todte ho, taaki har block complete rahe. Similarly, sentence segmentation text mein sentence boundaries identify karke complete sentences ko separate karti hai.</p><figure><img src=\"sentence-segmentation.png\" alt=\"Sentence segmentation example: 'I love AI. Python is amazing. NLP is interesting.' split via Sentence Boundary Detection into 3 individual sentences.\" loading=\"lazy\" style=\"display:block;max-width:520px;width:100%;height:auto;border-radius:8px;margin:12px 0;\"></figure><ul><li><strong>Purpose:</strong> Break documents into units for later processing.</li><li><strong>Cues:</strong> Use punctuation, abbreviations, and learned or rule-based context.</li><li><strong>Uses:</strong> Support document analysis, sentence embeddings, and sentence-level evaluation.</li></ul><p><strong>Remember:</strong> Sentence segmentation decides where one sentence ends and the next begins.</p>"
      ],
      [
        "Why is splitting on every period unreliable for sentence segmentation?",
        "<p>A period does not always mark the end of a sentence.</p><ul><li><strong>Abbreviations:</strong> Dr. and similar forms can occur inside a sentence.</li><li><strong>Numbers:</strong> Decimal points are not sentence boundaries.</li><li><strong>Context:</strong> Quotations and language-specific conventions need appropriate handling.</li></ul><p><strong>Remember:</strong> A period is a clue, not a complete boundary rule.</p>",
        true
      ]
    ]
  },
  {
    "title": "Handling special tokens: URLs, emails, hashtags",
    "questions": [
      [
        "How should a preprocessing pipeline handle URLs, emails, and hashtags?",
        "<p>Choose whether to preserve, replace, or split these patterns according to the task.</p><ul><li><strong>Preserve:</strong> Keep exact values when they carry useful information.</li><li><strong>Replace:</strong> Use consistent placeholders when only the pattern matters.</li><li><strong>Hashtags:</strong> Consider whether the marker, text, or both matter for the task.</li></ul><p><strong>Remember:</strong> Handle patterns intentionally instead of deleting them blindly.</p>",
        true
      ],
      [
        "Why might we replace a URL with a placeholder?",
        "<p>A placeholder can retain the presence of a link without treating every address as a separate feature.</p><ul><li><strong>Generalization:</strong> Merge many task-irrelevant link strings.</li><li><strong>Information:</strong> Keep that a URL occurred in the message.</li><li><strong>Limitation:</strong> Replacement loses address details that could matter for phishing or domain analysis.</li></ul><p><strong>Remember:</strong> A placeholder keeps the pattern but removes its specific value.</p>",
        true
      ]
    ]
  },
  {
    "title": "Unicode and encoding issues (utf-8)",
    "questions": [
      [
        "What is the difference between Unicode and UTF-8?",
        "<p><strong>Unicode</strong> ek universal character standard hai jo har supported character ko ek unique numerical identity deta hai, jise <strong>code point</strong> kehte hain.</p><p><strong>UTF-8 (Unicode Transformation Format – 8-bit)</strong> ek encoding method hai jo Unicode code points ko <strong>bytes</strong> mein convert karta hai, taaki computers unhe store aur transmit kar sakein.</p><p class=\"example\"><strong>Analogy:</strong> Imagine ek school mein har student ka unique roll number hai:<br>• <strong>Unicode:</strong> Har student ko unique roll number assign karna.<br>• <strong>UTF-8:</strong> Us roll number ko ek predefined format mein register mein record karna.</p><pre><code class=\"language-python\"># Standard-library example: choose the known encoding explicitly.\nfrom pathlib import Path\n\n# text = Path('document.txt').read_text(encoding='utf-8')\ntext = 'Hello'\nraw_bytes = text.encode('utf-8')\nassert raw_bytes.decode('utf-8') == text</code></pre><p><strong>Remember:</strong> Unicode describes characters; UTF-8 stores them as bytes.</p>"
      ],
      [
        "What causes garbled text or decoding errors?",
        "<p>Encoding mismatches and damaged byte sequences can make text unreadable or invalid.</p><ul><li><strong>Mismatch:</strong> Decoding bytes with the wrong encoding can produce incorrect characters.</li><li><strong>Errors:</strong> Invalid byte sequences can raise exceptions instead of yielding text.</li><li><strong>Handling:</strong> Use the correct encoding and inspect errors rather than silently discarding data.</li></ul><p><strong>Remember:</strong> Decode with the right encoding before cleaning the text.</p>",
        true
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
  for (const [question, answer, later] of topic.questions) {
    const detail = document.createElement('details');
    if (later) detail.className = 'question-later';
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
