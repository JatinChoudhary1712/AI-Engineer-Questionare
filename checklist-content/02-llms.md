# LLMs

Section id: `llms`
Read `00-DIAGRAM-GUIDE.md` first.

## Tokenization

**Definition:** Tokenization splits text into small pieces called tokens and gives each piece a number. The model only ever sees those numbers.

**Analogy:** Lego ki tarah socho. Har word ke liye alag block banana impossible hai, isliye thode common blocks rakhte hain. "unbelievable" ek block nahi, shayad "un" + "believ" + "able" se banta hai.

**How it works:**
1. The tokenizer has a fixed vocabulary, built earlier from a large amount of text.
2. Common words usually get one token. Rare words are split into pieces.
3. Each piece is replaced by its ID from the vocabulary.
4. The model predicts the next ID, and the tokenizer turns IDs back into text.

**Example:** "I love tokenization" might become `I`, ` love`, ` token`, `ization`: 3 words but 4 tokens. The exact split depends on the model.

**Common mistake:** Assuming one word equals one token. Hindi text, code and unusual names often use many more tokens than simple English, so they cost more and fill the context faster.

**One-liner:** A tokenizer turns text into numbered pieces, and those pieces decide both your cost and how much text fits.

**Diagram brief**
- Type: Flow, top to bottom
- Shows: one sentence becomes pieces, and each piece becomes a number
- Draw: Row 1, one wide box "I love tokenization". Row 2, four boxes: "I", "love", "token", "ization". Row 3, a number under each: 40, 3021, 11241, 2065. Row 4, one wide box "Model". Arrows between rows.
- Highlight: the "token" and "ization" boxes together, labelled "one word, two tokens"
- Caption: The IDs are made up for illustration. Each model has its own vocabulary.

## Transformer Architecture

**Definition:** A transformer is a neural network built from repeated blocks. In each block, tokens first share information with each other, then each token is processed on its own.

**Analogy:** Group project ki meeting. Pehle sab ek doosre ki baat sunte hain (attention), phir har koi apni seat par jaakar us par sochta hai (feed-forward). Yeh round kai baar chalta hai, aur har round ke baad samajh gehri hoti hai.

**How it works:**
1. Each token becomes a vector, and information about its position is added.
2. Self-attention lets each token collect information from other tokens.
3. A feed-forward network processes each token separately.
4. Residual connections add each step's input back to its output, so earlier information is not lost.
5. After many blocks, the last token's vector is turned into a probability for every possible next token.

**Example:** For "The capital of France is", the final vector gives "Paris" a high probability. The model outputs it, adds it to the input and repeats.

**Common mistake:** Saying every transformer has an encoder and a decoder. The original 2017 design had both, but most chat models are decoder-only. BERT is encoder-only.

**One-liner:** A transformer repeats two steps, share information and then process it, until it can predict the next token.

**Diagram brief**
- Type: Stack, read from top to bottom
- Shows: the repeated block has two parts, and it sits between embeddings and prediction
- Draw: "Tokens + position" → a large frame holding "Self-attention: tokens share" and "Feed-forward: each token alone" → "Next-token probabilities". Put "× N blocks" on the frame's right edge.
- Highlight: "Self-attention"
- Caption: Residual connections and normalisation surround both parts. They are left out to keep the picture simple.

## Self-Attention

**Definition:** Self-attention lets each token decide which other tokens matter to it, then build a new meaning for itself from a weighted mix of them.

**Analogy:** Library socho. Query tumhara sawaal hai, Key har kitaab ka label hai, aur Value kitaab ke andar ka content. Jis label ka tumhare sawaal se zyada match, uska content zyada padhte ho.

**How it works:**
1. Each token creates three vectors: Query (what am I looking for?), Key (what do I contain?) and Value (what will I pass on?).
2. A token's Query is compared with every Key to give scores.
3. Scores are scaled down and passed through softmax, so they add up to 1.
4. The token's output is the sum of all Values, each multiplied by its weight.
5. In GPT-style models, a causal mask hides later tokens, because the model must not see the future.

**Example:** In "The cat slept because it was tired", the token "it" may give most of its weight to "cat". Its new vector then carries the meaning of "cat".

**Common mistake:** Thinking attention weights fully explain why a model answered as it did. They show how information was mixed at one point, not the whole reason.

**One-liner:** Each token asks a question, matches it against every key, and takes a weighted mix of the values.

**Diagram brief**
- Type: Map
- Shows: "it" looks back at earlier words and takes most from "cat"
- Draw: One row of boxes: "The", "cat", "slept", "because", "it". Curved lines above, from "it" to each earlier word. Thickness and labels: The 0.05, cat 0.70, slept 0.10, because 0.05, and a small loop on "it" 0.10.
- Highlight: the "cat" box and its line
- Caption: Weights are illustrative and add up to 1. "was tired" is hidden because those tokens come later.

## Context Windows

**Definition:** The context window is the maximum number of tokens a model can work with in one call. It includes your instructions, the history, any documents and, for most models, the answer too.

**Analogy:** Study table jaisa hai. Table par jitni kitaabein aa sakti hain, bas utni hi dekh sakte ho. Nayi kitaab rakhni hai toh purani hatani padegi. Aur table bahut bhar gayi toh kaam ki cheez dhoondhna bhi mushkil.

**How it works:**
1. Every request sends everything the model needs, because the model does not remember earlier calls.
2. All parts share the same limit.
3. If the total is too large, the API returns an error or your app must cut something.
4. So you keep fixed rules, summarise old messages, fetch only useful documents and reserve room for the answer.

**Example:** With a 100,000-token window: instructions 2,000 + documents 60,000 + history 20,000 + space for the answer 8,000 = 90,000. Only 10,000 tokens are left.

**Common mistake:** Filling the window because it is available. Long inputs cost more, take longer, and models can miss facts buried in the middle.

**One-liner:** The context window is the model's desk, so I put only the useful things on it and leave space for the answer.

**Diagram brief**
- Type: Stack
- Shows: everything competes for one fixed space
- Draw: One tall container labelled "100,000 tokens". Inside, touching bars to scale: "Instructions 2k", "Documents 60k", "History 20k", "Answer 8k", "Free 10k" (dashed border). Write the Instructions label beside its bar, because the bar is thin.
- Highlight: "Answer 8k", labelled "reserve this first"
- Caption: Sizes are an example. Real limits vary by model.

## Temperature and Top-p

**Definition:** Both settings control how the next token is picked. Temperature makes the probabilities sharper or flatter. Top-p removes unlikely tokens by keeping only the smallest group whose probabilities add up to p.

**Analogy:** Restaurant mein order karna. Low temperature matlab hamesha apni favourite dish. High temperature matlab nayi dishes ko bhi chance. Top-p matlab menu se woh items hata dena jo lagbhag koi order nahi karta.

**How it works:**
1. The model gives every token a raw score.
2. Scores are divided by the temperature, then turned into probabilities.
3. Top-p sorts tokens from most to least likely and keeps them until the total reaches p.
4. One token is picked at random from those left, according to probability.

**Example:** Three tokens have scores 2.0, 1.0 and 0.1. At temperature 0.5 their probabilities are 86%, 12% and 2%. At 1.0 they are 66%, 24% and 10%. At 2.0 they are 50%, 30% and 19%. With temperature 1.0 and top-p 0.9, only the first two remain.

**Common mistake:** Believing temperature 0 makes answers correct or always identical. It picks the most likely token, which can still be wrong, and small differences between runs can remain. Some reasoning models do not let you change these settings.

**One-liner:** Temperature changes how bold the choice is; top-p changes how many choices are allowed.

**Diagram brief**
- Type: Bars, in three side-by-side groups
- Shows: the same three tokens go from one clear winner to a close race
- Draw: Groups titled "T = 0.5", "T = 1.0" and "T = 2.0". Each has bars A, B, C with values 86/12/2, 66/24/10 and 50/30/19. All groups use the same scale.
- Highlight: bar A in the "T = 0.5" group
- Caption: Low temperature means safe and repetitive. High temperature means varied and riskier. Values are rounded.

## Prompt Engineering

**Definition:** Prompt engineering is writing, testing and improving the instructions given to a model so it does the task reliably.

**Analogy:** Naye intern ko bolo "report bana do", toh kuch bhi aa sakta hai. Bolo "sales data se, manager ke liye, 5 bullet points mein, sabse bada problem pehle", toh kaam sahi aayega. Intern wahi hai, brief badla hai.

**How it works:**
1. Say what the task is and who the result is for.
2. Give the facts the model needs, clearly separated from the instructions.
3. Describe the output: format, length and what to do when information is missing.
4. Add examples if the format or judgement is hard to explain.
5. Test on a set of real inputs, change one thing and compare the results.

**Example:** Weak: "Summarise this." Better: "Summarise this support ticket for an engineer in 3 bullets: the problem, what was tried, and the next step. If a step is missing, write 'not stated'."

**Common mistake:** Judging a prompt by one good answer. A prompt is ready only when it works on many inputs, including strange ones.

**One-liner:** A good prompt gives the goal, the context and the output format, and it is proven on test cases.

**Diagram brief**
- Type: Loop
- Shows: prompting is a test cycle, not one clever sentence
- Draw: "Write: goal, context, format" → "Run on 20 real inputs" → "Read the failures" → "Change one thing", with a return arrow to "Run" labelled "until it passes". From "Read the failures", a side arrow to "Ship" labelled "good enough".
- Highlight: "Read the failures"
- Caption: Most improvement comes from studying what went wrong.

## System Prompts

**Definition:** A system prompt is a set of instructions from the developer that applies to the whole conversation. It defines the assistant's role, rules and tone.

**Analogy:** Call centre ki training. Employee ko pehle din bata dete hain: kaise baat karni hai, kya promise nahi karna. Customer har call par badalta hai, training wahi rehti hai.

**How it works:**
1. The developer writes the system prompt, and the app sends it with every request.
2. The user's message is sent separately.
3. Models are trained to give system instructions higher priority than user messages.
4. The reply should follow both, and system rules should win if they conflict.

**Example:** System: "You help with billing only. If asked about anything else, direct the user to support." User: "Write me a poem." A good reply politely says it can only help with billing.

**Common mistake:** Treating it as a security wall. Users can sometimes extract it or talk the model out of it. Never put passwords in it, and enforce permissions such as "only admins can refund" in code.

**One-liner:** The system prompt guides behaviour; code enforces security.

**Diagram brief**
- Type: Flow, top to bottom with two inputs
- Shows: guidance goes through the prompt, but real permission checks happen in code after the model
- Draw: "System prompt: role and rules" and "User message" side by side, both pointing to "Model" → "Requested action" → "Permission check in code" → "Run". Add a side arrow from the check to "Block".
- Highlight: "Permission check in code"
- Caption: The model can be persuaded. The code check cannot be talked out of its rule.

## Few-shot Prompting

**Definition:** Few-shot prompting means putting a few solved examples in the prompt so the model can copy the pattern. With no examples it is called zero-shot.

**Analogy:** Chhote bhai ko form bharna samjhane ke do tareeke hain: 10 rules batao, ya do bhare hue form dikha do. Form dikhana zyada jaldi samajh aata hai.

**How it works:**
1. Write the instruction.
2. Add a few input and output pairs in exactly the format you want.
3. Add the new input in the same format, with the output left empty.
4. The model continues the pattern. Its weights do not change, so the learning lasts only for that request.

**Example:** "Payment failed twice" → `billing`. "App closes on login" → `bug`. "Please add dark mode" → `feature`. New input: "I was charged after cancelling" → the model answers `billing`.

**Common mistake:** Using examples that are all alike. If every example is `billing`, the model leans towards `billing`. Cover each label and include a difficult case.

**One-liner:** Show the pattern a few times, and the model continues it.

**Diagram brief**
- Type: Stack
- Shows: the prompt is solved pairs followed by one unsolved pair
- Draw: Two columns headed "Message" and "Label". Rows: "Payment failed twice" | "billing"; "App closes on login" | "bug"; "Please add dark mode" | "feature"; a divider; "I was charged after cancelling" | "billing" in a dashed box.
- Highlight: the final "billing" cell, labelled "model fills this"
- Caption: The model copies the format as well as the decision.

## DSPy (Program, Don't Prompt)

**Definition:** DSPy is a Python framework from Stanford. You describe a task as typed inputs and outputs and write normal code around it. DSPy builds the prompt and can improve it automatically using examples and a score.

**Analogy:** Normal prompting mein tum cook ko har step khud samjhate ho aur baar-baar shabd badalte ho. DSPy mein tum batate ho "yeh samaan, yeh dish, aur taste aise check hoga". Phir system alag-alag recipe try karke sabse acchi rakh leta hai.

**How it works:**
1. A signature says what goes in and what comes out.
2. A module chooses how to solve it, such as `Predict`, `ChainOfThought` or `ReAct`.
3. A metric scores each output.
4. An optimizer tries different instructions or examples and keeps what scores best.
5. You save the optimized program and use it in your app.

**Example:** To extract events from emails, you declare `email` as input and `event_name` and `date` as outputs. With sample emails and a metric that checks the date, the optimizer can search for better instructions.

**Common mistake:** Thinking no prompt is used. The model still receives one, but DSPy writes it. And without good examples and a fair metric, the optimizer will improve the wrong thing.

**One-liner:** In DSPy I define the task and the score, and the framework searches for the prompt.

**Diagram brief**
- Type: Compare, two columns
- Shows: who does the prompt tweaking in each approach
- Draw: Left, "Prompting by hand": "You write the prompt" → "You read outputs" → "You reword it", with a return arrow. Right, "DSPy": "You write signature + metric" → "Optimizer tries prompts" → "Best score is kept", with a return arrow from the third box to the second.
- Highlight: "Optimizer tries prompts"
- Caption: You still need test examples. Each optimization run also costs model calls.

## Structured Outputs

**Definition:** Structured output means the model replies in a fixed shape that code can read, usually JSON that matches a schema.

**Analogy:** Khaali paper par "apne baare mein likho" bologe toh har koi alag likhega. Form doge jisme Naam, Umar, City ke box hain, toh computer bhi padh lega. Lekin koi form mein galat umar bhi likh sakta hai!

**How it works:**
1. You define a schema: field names, types and allowed values.
2. You send it with the request.
3. With strict support, the provider blocks tokens that would break the schema. With a plain "reply in JSON" instruction, the model only tries to follow it.
4. Your code parses the reply, checks the values and retries or rejects if needed.

**Example:** Schema: `category` is one of `billing`, `bug`, `feature`; `urgent` is true or false. Reply: `{"category": "billing", "urgent": true}`. Code can route the ticket without reading a paragraph.

**Common mistake:** Believing valid JSON means correct data. `{"age": 250}` can match a schema and still be nonsense. Also handle refusals and replies cut off by the token limit.

**One-liner:** The schema guarantees the shape; my validation checks the meaning.

**Diagram brief**
- Type: Flow with a branch
- Shows: there are two separate checks, shape and meaning
- Draw: "Model reply" → "Right shape? (schema)" → "Makes sense? (your rules)" → "Use in code". From each check, an arrow labelled "no" to one shared box "Retry or reject".
- Highlight: "Makes sense? (your rules)", with the small note "age 250 fails here"
- Caption: A schema cannot know that an age of 250 is impossible unless you add a rule.

## Prompt Caching

**Definition:** Prompt caching lets a provider save its work on the beginning of a prompt and reuse it when a later request starts with exactly the same tokens.

**Analogy:** Teacher har sawaal se pehle poora chapter dobara nahi padhta. Chapter ek baar padh liya, ab sirf naya sawaal sunna hai. Lekin chapter ka pehla page badal gaya toh phir shuru se padhna padega.

**How it works:**
1. The first request processes the whole prompt and saves the work for the prefix.
2. A later request is compared from its first token.
3. The matching beginning is reused. Everything after the first difference is processed normally.
4. The saved work expires after a period set by the provider.

**Example:** A 10,000-token manual plus a 200-token question. Suppose cached tokens cost 10% of the normal price. The input is then billed like 1,000 + 200 = 1,200 tokens instead of 10,200: about 88% less.

**Common mistake:** Mixing it up with saving answers. Prompt caching reuses the reading of the input; the model still writes a new answer. Also, some providers charge extra to create the cache, so it helps only if you reuse it.

**One-liner:** Same beginning, work done once: cheaper input and a faster first token.

**Diagram brief**
- Type: Compare, two rows
- Shows: the second request processes only the new part
- Draw: Row "Request 1": long bar "Manual 10,000 · process", short bar "Question A 200 · process". Row "Request 2": long dashed bar "Manual 10,000 · reuse", short bar "Question B 200 · process". Use the same widths in both rows.
- Highlight: "Manual 10,000 · reuse"
- Caption: The prefix must match exactly. The short bar is drawn wider than scale so its label fits.

## Cache-friendly Prompt Order

**Definition:** This means arranging a prompt so that parts that never change come first and parts that change come last. It lets prompt caching reuse as much as possible.

**Analogy:** Form ki 100 photocopy karni hai. Common text upar print karo aur naam ki jagah neeche chhodo. Agar naam sabse upar hai aur wahi se sab alag ho jaata hai, toh har copy dobara banani padegi.

**How it works:**
1. Put tool definitions and system instructions first.
2. Put long reference documents next.
3. Add conversation history, with new messages only at the end.
4. Put the new question, current time and user-specific details last.
5. Keep order and spacing identical every time.

**Example:** Starting a prompt with "Current time: 10:42:07" changes the first line on every call, so nothing after it can be reused. Moving the time to the end makes the whole prefix reusable.

**Common mistake:** Changing the list of tools in the middle of a conversation, or building JSON whose key order varies. Both can quietly break the cache. Check the cached-token count in the API response.

**One-liner:** Stable things first, changing things last.

**Diagram brief**
- Type: Compare, two columns of stacked bars
- Shows: one changing line at the top ruins reuse of everything below it
- Draw: Left, "Breaks the cache": "Time 10:42:07", "Instructions", "Documents", "Question", with a bracket beside all four: "processed again". Right, "Keeps the cache": "Instructions", "Documents", "Time 10:42:07", "Question", with a bracket beside the first two: "reused", and beside the last two: "processed".
- Highlight: both "Time 10:42:07" bars
- Caption: Matching stops at the first token that differs.

## Token Pricing

**Definition:** Most LLM APIs charge for the tokens you send and the tokens the model writes. The two have different rates, normally quoted per million tokens.

**Analogy:** Auto meter jaisa. Jaane ka rate alag, aane ka rate alag, aur aane wala mehenga. Agent ke case mein har stop par meter pichla poora raasta bhi dobara ginta hai.

**How it works:**
1. Count input tokens and multiply by the input rate.
2. Count output tokens and multiply by the output rate, which is usually higher.
3. Apply the discount for cached input, if any.
4. Add all calls needed for one user task, not just one call.

**Example:** Suppose input costs $1 and output $5 per million tokens. A call with 3,000 in and 500 out costs $0.003 + $0.0025 = $0.0055. At 100,000 calls that is $550.

**Common mistake:** Estimating an agent as one call. Each step resends the history. Five steps starting at 2,000 tokens and growing by 1,000 send 2k + 3k + 4k + 5k + 6k = 20,000 input tokens, not 2,000.

**One-liner:** Cost is input plus output at their own rates, added over every call in the task.

**Diagram brief**
- Type: Bars
- Shows: the input bill grows at every agent step because history is sent again
- Draw: Five horizontal bars: "Step 1 · 2k", "Step 2 · 3k", "Step 3 · 4k", "Step 4 · 5k", "Step 5 · 6k", to scale. In each bar, mark the last 1k of steps 2–5 as "new" and the rest as "sent again". Under them: "Total 20k".
- Highlight: "Total 20k"
- Caption: Example numbers. Caching can make the repeated part cheaper.

## Token Estimation

**Definition:** Token estimation is working out roughly how many tokens a request will use before you send it, so you can predict cost and stay inside the limit.

**Analogy:** Trip se pehle petrol ka andaza. Distance dekh kar lagbhag bata sakte ho, lekin asli number trip ke baad meter hi batata hai.

**How it works:**
1. For a quick guess in English, use about 4 characters or three-quarters of a word per token.
2. For a better count, use the tokenizer or counting tool for that exact model.
3. Add instructions, history, tool definitions and the maximum answer length.
4. After the call, compare with the usage numbers returned by the API.

**Example:** A 1,500-word English article is about 1,500 ÷ 0.75 = 2,000 tokens. Add 500 for instructions and 800 for the answer, and plan for about 3,300.

**Common mistake:** Using the English rule for Hindi, code or JSON, or using one model's tokenizer for another. The count can be far off.

**One-liner:** Guess with the 4-character rule, count with the real tokenizer, and trust the API's usage number.

**Diagram brief**
- Type: Flow, left to right
- Shows: three methods, each more accurate than the last
- Draw: "Rule of thumb: words ÷ 0.75" → "Model's tokenizer: count first" → "API usage: actual number". Under them, a thin line from "rough" to "exact". Small notes: "planning", "before sending", "after sending".
- Highlight: "API usage: actual number"
- Caption: Bills use the provider's count, not your estimate.

## Hallucinations

**Definition:** A hallucination is an answer that sounds confident but is false, or is not supported by the information the model was given.

**Analogy:** Exam mein ek student ko jawab nahi pata, lekin khaali chhodne par zero milega. Toh full confidence se kuch likh deta hai. Handwriting sundar hai, jawab galat hai.

**How it works:**
1. The model is trained to continue text in a likely way, not to look facts up.
2. When knowledge is missing or weak, a likely-sounding continuation still exists.
3. Nothing in the text itself warns you, because the tone stays confident.
4. You reduce it by giving sources, allowing "I don't know" and checking claims against those sources.

**Example:** Asked for research papers on a narrow topic, a model may invent a title with real-looking authors and a year. Looking it up in a paper database shows that it does not exist.

**Common mistake:** Saying RAG removes hallucinations. It reduces them, but the model can still misread a source, or the search can return the wrong one. Low temperature does not fix it either.

**One-liner:** The model optimises for likely text, not truth, so I give it sources and check its claims.

**Diagram brief**
- Type: Branch
- Shows: missing knowledge still produces an answer unless the system adds an exit
- Draw: "Question" → "Does the model have the fact?" Yes → "Correct answer likely". No → two paths: "No safeguards" → "Confident guess"; "Sources + allowed to say no" → "Says it does not know".
- Highlight: "Confident guess"
- Caption: Both answers can sound equally sure. Safeguards lower the risk but do not remove it.

## Grounding with IDs

**Definition:** Grounding with IDs means giving every source an ID, asking the model to cite those IDs, and letting code check that each cited ID was really supplied.

**Analogy:** Court mein "kisi ne bola tha" nahi chalta. "Exhibit B" bolna padta hai. Clerk pehle dekhta hai ki Exhibit B file mein hai ya nahi, phir judge padhta hai ki usme wahi likha hai ya nahi.

**How it works:**
1. Your app labels each retrieved passage, for example `S1`, `S2`, `S3`.
2. The prompt asks for an ID after each claim.
3. Code compares the cited IDs with the list it sent and rejects unknown ones.
4. A second check decides whether the passage actually supports the claim.
5. Code turns valid IDs into real links.

**Example:** You send `S1` and `S2`. The model writes "Refunds take 7 days [S2]" and "Shipping is free [S5]". `S5` was never sent, so code rejects that claim at once.

**Common mistake:** Stopping after the ID check. `S2` can be real but say "14 days". Also, do not ask the model to write URLs, because it can invent them. Let code add them.

**One-liner:** IDs let code catch fake sources, but a real ID still needs a check that it supports the claim.

**Diagram brief**
- Type: Flow with two checks
- Shows: an invented source fails the first check, and a real but wrong source fails the second
- Draw: "Claim + ID" → "Was this ID sent?" → "Does the text support it?" → "Show with link". "No" from check 1 goes to "Reject: S5 was never sent". "No" from check 2 goes to "Reject: S2 says 14 days".
- Highlight: "Does the text support it?"
- Caption: The first check is simple code. The second needs a person or a judge model.

## Model Selection

**Definition:** Model selection is choosing the model that does your task well enough at a cost, speed and privacy level you can accept.

**Analogy:** Gaadi kharidna. Sabse fast car sabse acchi nahi hoti. Daily office ke liye mileage dekhte ho, pahaad ke liye power. Aur brochure nahi, test drive decide karta hai.

**How it works:**
1. Write down must-haves: languages, image input, context size, where data may go.
2. Remove models that fail a must-have.
3. Set a quality bar, such as "90% correct on our 100 test cases".
4. Run the remaining models on your own test cases.
5. Among those that pass, choose by cost and speed. Repeat when new models appear.

**Example:** On your tests, Large scores 95%, Medium 92% and Small 81%, with a bar of 90%. Medium passes and costs less than Large, so it wins. The extra 3% matters only if those errors are expensive.

**Common mistake:** Choosing from a public leaderboard. It measures other people's tasks, and your data, language and format may give a different order.

**One-liner:** I set a quality bar on my own tests and choose the cheapest model that clears it.

**Diagram brief**
- Type: Bars with a limit line
- Shows: two models pass, and the cheaper of them is chosen
- Draw: Bars "Large 95%", "Medium 92%", "Small 81%". A vertical dashed line at 90% labelled "quality bar". Cost notes at the right: "$$$", "$$", "$". Start the axis at 0.
- Highlight: "Medium 92%", labelled "pick this"
- Caption: Example scores. Test on your own task.

## KV Cache

**Definition:** The KV cache stores the attention Keys and Values of tokens already processed. When writing the next token, the model reuses them instead of calculating them again.

**Analogy:** Meeting ke notes. Har naye point par poori meeting ki recording dobara nahi sunte, notes dekh lete ho. Lekin meeting jitni lambi, notes utne mote.

**How it works:**
1. The model processes the prompt and saves the Key and Value of every token in every layer.
2. For a new token, it calculates a Query, Key and Value for that token only.
3. The new Query is compared with all saved Keys.
4. The new Key and Value are added to the cache, and the process repeats.

**Example:** Llama 3 8B has 32 layers, 8 KV heads and a head size of 128. With 2-byte numbers, one token needs 2 × 32 × 8 × 128 × 2 = 131,072 bytes, or 128 KB. A chat of 8,192 tokens needs about 1 GB, for a single user.

**Common mistake:** Confusing it with prompt caching. A KV cache works inside one generation. Prompt caching keeps part of that work so that other requests can reuse it.

**One-liner:** The KV cache spends memory to avoid repeated work, and that memory often limits how many users fit on a GPU.

**Diagram brief**
- Type: Compare, two rows
- Shows: without the cache every old token is calculated again; with it only one is
- Draw: Five small squares in each row: "The", "cat", "sat", "on", "the". Row "Without cache": all five solid, label "calculate 5". Row "With cache": first four dashed, label "reuse 4"; last solid, label "calculate 1".
- Highlight: the last square in the "With cache" row
- Caption: The cache grows by one entry for every new token.

## Chain of Thought

**Definition:** Chain of thought means the model writes out intermediate steps before its final answer, instead of answering immediately.

**Analogy:** Maths exam ka rough work. Seedha answer likhne mein galti hoti hai. Step likhne par agla step pichle step ko dekh kar banta hai.

**How it works:**
1. The prompt asks for steps, or the model is trained to produce them.
2. Each written step becomes part of the context.
3. Later tokens can use those results, so a hard jump becomes several small ones.
4. The final answer comes at the end, ideally in a separate field that is easy to read.

**Example:** "3 boxes have 12 pens each. I give away 10. How many are left?" Steps: 3 × 12 = 36, then 36 − 10 = 26. Answer: 26.

**Common mistake:** Treating the steps as proof of how the model really decided. They can look sensible while the answer came from something else. Also, asking a reasoning model to "think step by step" often adds little, because it already does.

**One-liner:** Writing the steps gives the model its own intermediate results to build on, at the cost of more tokens.

**Diagram brief**
- Type: Compare, two rows
- Shows: one big jump versus two small steps
- Draw: Row "Direct": "3 boxes × 12, minus 10" → a long arrow → "Answer?". Row "Step by step": the same question → "3 × 12 = 36" → "36 − 10 = 26" → "26".
- Highlight: "3 × 12 = 36", labelled "now in the context"
- Caption: Each step is written down, so the next step can use it.

## Reasoning Models

**Definition:** Reasoning models are LLMs trained to spend extra tokens working through a problem before giving the final answer.

**Analogy:** Rapid-fire quiz aur chess mein fark hai. Quiz mein turant jawab chahiye. Chess mein ruk kar do-teen chaal aage sochna padta hai. Har sawaal chess nahi hota.

**How it works:**
1. The model receives the question.
2. It produces reasoning tokens: trying an approach, checking it and sometimes changing direction.
3. It then writes the final answer.
4. Many APIs let you set the effort. Reasoning is usually billed as output, even if you see only a summary or nothing.

**Example:** Finding why a program fails only when two users click together needs several ideas to be tested, so a reasoning model helps. Changing a date from `2027-01-02` to `2 January 2027` does not.

**Common mistake:** Using maximum effort everywhere. It is slower and costs more, often with no gain on easy tasks. Also leave enough output tokens, or the limit may be used up before the answer appears.

**One-liner:** I pay for thinking time only when the problem needs several steps.

**Diagram brief**
- Type: Compare, two bars split into parts
- Shows: most of the time and tokens can go to thinking before any answer appears
- Draw: Row "Standard model": short bar "Answer". Row "Reasoning model": long bar "Thinking", then short bar "Answer" of the same size. Below, an arrow labelled "time and output tokens".
- Highlight: "Thinking"
- Caption: Not to scale. The thinking part may be hidden from you but is usually still billed.

## Multimodal Inputs

**Definition:** A multimodal model can take in more than one kind of input, such as text with images, audio, video or documents.

**Analogy:** Doctor ko phone par "haath mein laal nishaan hai" bolna ek baat hai. Photo bhej dena alag baat hai. Photo ke saath sawaal bhi likho, tabhi doctor ko pata chalega ki kya dekhna hai.

**How it works:**
1. An image is divided into small patches. Audio is divided into short time pieces.
2. An encoder turns each piece into vectors.
3. These vectors sit in the same sequence as the text tokens.
4. The model attends across all of them and usually writes a text answer.

**Example:** You send a photo of a receipt and ask for the total as JSON. The model finds the printed amount and returns `{"total": 842.50}`. Your code should compare the total with the sum of the items.

**Common mistake:** Sending a tiny or blurry image and trusting the result. Models can misread small text, count objects wrongly or confuse left and right. Images also use tokens, so they cost money and context space.

**One-liner:** Images and audio become vectors next to the text, so one model can reason over all of them.

**Diagram brief**
- Type: Flow with two inputs joining
- Shows: picture and text end up in the same sequence
- Draw: Top left "Receipt photo" → "Image patches". Top right "What is the total?" → "Text tokens". Both point to one row of eight small squares, the first five marked "image" and the last three "text" → "Model" → "total: 842.50".
- Highlight: the row of eight squares, labelled "one shared sequence"
- Caption: This is the common design. Details differ between models.

## Open vs Closed Models

**Definition:** Open-weight models can be downloaded and run on hardware you choose. Closed models are available only through the owner's service or its partners.

**Analogy:** Ghar par khana banana aur restaurant. Ghar par masala tumhare control mein, lekin gas, bartan aur safai bhi tumhari. Restaurant mein bas order karo, lekin recipe badal gayi toh kuch nahi kar sakte.

**How it works:**
1. With an open model, you get the weights and run them yourself or pay a host.
2. You control the version, can fine-tune freely within the licence, and can keep data on your own servers.
3. With a closed model, you send requests to an API and the provider handles hardware, scaling and updates.
4. You compare quality, total cost, privacy, skills in your team and the licence.

**Example:** A hospital that cannot send records outside its network may run an open model internally. A two-person startup testing an idea will usually move faster with a closed API.

**Common mistake:** Saying "open" means free and open source. GPUs and engineers cost money, and many open-weight licences have limits or do not share the training data. Also, using a closed API does not automatically mean your data is used for training. Read the terms.

**One-liner:** Open gives control and responsibility; closed gives convenience and dependence.

**Diagram brief**
- Type: Compare, two columns
- Shows: who is responsible for each layer
- Draw: Columns "Open, self-hosted" and "Closed API". Matching rows: "Your app", "Model version", "Servers and GPUs", "Scaling and updates". Left: all four marked "you". Right: the first "you", the other three "provider".
- Highlight: the "Servers and GPUs" row in the left column
- Caption: A hosted open model sits between the two: open weights, someone else's servers.

## Free LLM APIs

**Definition:** Free LLM APIs let you call a model without paying, within limits on requests, tokens or available models. They are meant for learning and small experiments.

**Analogy:** Gym ka free trial. Machine try karne ke liye perfect hai. Lekin competition ki taiyari trial pass par nahi hoti, kyunki kabhi bhi time limit lag sakti hai.

**How it works:**
1. You create an account and an API key.
2. You call the model as usual, but the provider counts your use per minute or per day.
3. Beyond the limit, you usually get error 429.
4. Your app waits and tries again, uses another model or moves to a paid plan.

**Example:** If a free plan allows 10 requests a minute, a loop over 100 documents needs at least about 10 minutes. Sending all 100 together makes most of them fail.

**Common mistake:** Sending private or customer data. Some free plans allow the provider to use your inputs to improve its products. Read the data terms first, and keep the key out of GitHub.

**One-liner:** Free tiers are for learning and demos; real users need known limits, support and data terms.

**Diagram brief**
- Type: Branch
- Shows: what happens to a request once the free quota is used
- Draw: "Request" → "Quota left?" Yes → "Answer". No → "Error 429" → three small boxes: "Wait and retry", "Use another model", "Upgrade".
- Highlight: "Error 429"
- Caption: Limits change often. Check the provider's current page.

## Fine-tuning with LoRA

**Definition:** LoRA adapts a model by adding small trainable matrices next to its original weights. The original weights stay frozen.

**Analogy:** Chashma lagana. Aankh ka operation nahi karna, bas ek patla lens aage laga diya aur dikhna badal gaya. Padhne ke liye ek chashma, dhoop ke liye doosra, aankh wahi.

**How it works:**
1. Freeze the original weight matrix.
2. Add two thin matrices, A and B, whose product has the same shape as the original.
3. Train only A and B on your examples.
4. When running, add their effect to the original output, or merge them into the weights.
5. Keep several adapters for one base model and swap them by task.

**Example:** A 4,096 × 4,096 matrix has about 16.8 million numbers. With rank 8, A and B together have 2 × 4,096 × 8 = 65,536. That is about 0.4% of the original.

**Common mistake:** Using fine-tuning to add facts that change, such as prices. Use RAG for those. Fine-tuning is better for steady behaviour: a tone, a format or a narrow skill.

**One-liner:** LoRA freezes the big model and trains a tiny add-on, so adapting it is cheap and easy to swap.

**Diagram brief**
- Type: Flow with two parallel paths
- Shows: a large frozen matrix and a tiny trained path are added together
- Draw: "Input" splits into two. Top: a large square "Original weights · frozen · 16.8M". Bottom: two thin rectangles "A" and "B", labelled "trained · 65.5k". Both meet at "+" → "Output".
- Highlight: the A and B pair
- Caption: Example for one 4,096 × 4,096 matrix with rank 8.

## QLoRA

**Definition:** QLoRA is LoRA on top of a base model stored in 4-bit form. It lets you fine-tune a larger model with much less GPU memory.

**Analogy:** Moti textbook ka compressed PDF phone mein rakh liya, aur apne notes alag full-quality notebook mein likh rahe ho. Book choti jagah mein aa gayi, notes saaf hain.

**How it works:**
1. Load the base model with its weights stored in 4 bits, and freeze them.
2. Add LoRA matrices in higher precision.
3. During each calculation, 4-bit weights are temporarily converted to higher precision.
4. Training updates only the LoRA matrices.
5. Afterwards, test the combination you will actually deploy.

**Example:** A 7-billion-parameter model needs about 14 GB for weights at 16 bits, but about 3.5 GB at 4 bits. Training still needs extra memory for adapters, activations and the optimizer.

**Common mistake:** Thinking the training itself happens in 4 bits. Only the frozen base is stored that way; the adapters use higher precision. QLoRA can also be slower than LoRA because of the conversion, so use LoRA if memory is not a problem.

**One-liner:** QLoRA shrinks the frozen model to 4 bits and trains small high-precision adapters on top.

**Diagram brief**
- Type: Compare, two bars
- Shows: adapters stay the same and only the base model shrinks
- Draw: Row "LoRA": long bar "Base model · 16-bit · 14 GB", then a tiny bar "Adapters". Row "QLoRA": bar one quarter as long, "Base · 4-bit · 3.5 GB", then the same tiny bar "Adapters". Write adapter labels outside the bars.
- Highlight: "Base · 4-bit · 3.5 GB"
- Caption: Weights of a 7B model only. Training needs more memory than shown.

## Quantization

**Definition:** Quantization stores a model's numbers with fewer bits. The model takes less memory and often runs faster, with some loss of accuracy.

**Analogy:** Price ₹499.87 ko ₹500 bolna. Yaad rakhna aasaan, aur kaam chal jaata hai. Lekin har cheez ko nearest ₹1000 par round karoge toh hisaab bigad jayega.

**How it works:**
1. Take a group of weights and find its range.
2. Divide that range into a fixed number of levels: 256 for 8 bits, 16 for 4 bits.
3. Store each weight as its nearest level, plus a scale to convert back.
4. During use, convert back or calculate directly with the smaller numbers.
5. Test quality again on your own task.

**Example:** Memory for the weights of a 7-billion-parameter model: 16 bits = 14 GB, 8 bits = 7 GB, 4 bits = 3.5 GB.

**Common mistake:** Assuming 4 bits is always four times faster. Memory falls clearly, but speed depends on the hardware and software. Also remember the KV cache: it needs its own memory and does not shrink just because the weights did.

**One-liner:** Fewer bits per number means a smaller model, and I check my evals to see whether the rounding hurt.

**Diagram brief**
- Type: Bars
- Shows: halving the bits halves the memory
- Draw: "16-bit · 14 GB", "8-bit · 7 GB", "4-bit · 3.5 GB", to scale. To the right of each, a small note: "original", "usually close", "test carefully".
- Highlight: "4-bit · 3.5 GB"
- Caption: Weights of a 7B model only. The KV cache and other memory are extra.

## Distillation

**Definition:** Distillation trains a smaller student model to copy the outputs of a larger teacher model.

**Analogy:** Topper apne notes junior ko deta hai. Junior ne poori library nahi padhi, lekin us subject ka exam accha de deta hai. Dusra subject poochoge toh fas jayega. Aur topper ke notes mein galti hai toh junior bhi wahi likhega.

**How it works:**
1. Collect inputs that look like your real task.
2. Let the teacher answer them, and remove bad answers.
3. Train the student on these answers. If available, also use the teacher's probabilities, which show how close the other options were.
4. Compare student and teacher on test cases neither was trained on.
5. Deploy the student where it meets the bar.

**Example:** A large model labels 50,000 support tickets. A small model is trained on them. It now handles everyday tickets at a lower cost, and unclear ones still go to the large model.

**Common mistake:** Confusing it with quantization. Quantization stores the same model with fewer bits. Distillation trains a different, smaller model. Also check the teacher's terms, as some providers do not allow training competing models on their outputs.

**One-liner:** The teacher's answers become the student's training data, so a small model becomes good at one job.

**Diagram brief**
- Type: Flow, left to right
- Shows: knowledge moves from a big model to a small one through its answers
- Draw: Large box "Teacher" → "50,000 answers" → "Remove bad ones" → small box "Student" → "Everyday tickets". Draw the Teacher box clearly larger than the Student box. Add a dashed arrow from "Student" back to "Teacher", labelled "unclear cases".
- Highlight: "Student"
- Caption: The student copies the teacher's mistakes too, which is why bad answers are removed first.
