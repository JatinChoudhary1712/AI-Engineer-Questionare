# Bias–Variance Tradeoff

> **Highlight = quick revision.** Sirf highlighted lines padho, poora crux mil jayega. Site par brackets mat dikhao.
> `[[d: ]]` definition = yellow · `[[f: ]]` formula = blue · `[[e: ]]` example = green · `[[i: ]]` important = pink

**Pehle yeh 6 words samjho**

| Word | Simple matlab |
|---|---|
| Model | Program jo examples se seekh kar andaza lagata hai |
| Training data | Woh examples jinse model seekhta hai |
| New data | Examples jo model ne pehle nahi dekhe |
| Validation data | New data jisse hum best model ya setting chunte hain (practice exam) |
| Test data | New data jo sirf end mein ek baar check karte hain (final exam) |
| Error | Model ka andaza sahi jawab se kitna door hai |

---

## 1. What is bias, and how does it relate to variance?

**Definition:** [[d: **Bias** means the model is too simple, so it keeps making the same kind of mistake.]] [[d: **Variance** means the model changes its answers a lot when it learns from slightly different data.]]

**Analogy:** Ek teer chalane wale ka har teer left mein lagta hai: yeh **bias** hai (har baar same galti). Doosre ka teer kabhi left, kabhi right, kabhi upar jaata hai: yeh **variance** hai (koi bharosa nahi).

**Example:** Ghar ka price batana hai. Model har ghar ke liye bolta hai "₹50 lakh". Ab ek bada ghar lo jiska asli price ₹90 lakh hai. [[e: Model is ghar ke liye har baar lagbhag ₹40 lakh kam bolega, chahe use kisi bhi data par train karo.]] Model size dekhta hi nahi. Yeh **high bias** hai.

| | High bias | High variance |
|---|---|---|
| Model kaisa hai | Bahut simple | Bahut complex |
| Problem | Pattern seekha hi nahi | Examples ko ratt liya |
| Naam | Underfitting | Overfitting |

**High bias kaise theek karein:**
1. Thoda zyada complex model lo.
2. Behtar features do, jaise ghar ka size aur location.
3. Regularization kam karo (question 4 dekho).

[[i: Sirf zyada data dene se high bias aam taur par theek nahi hota.]]

**Dono ka rishta:** model ko complex banao toh bias aam taur par kam hota hai, lekin variance badh jaata hai.

> Yahan "bias" ka matlab maths wali galti hai, logon ke saath bhedbhav nahi.

**Yaad rakho:** Bias = har baar same galti. Variance = har baar alag jawab.

### Diagram prompt

```text
Make an interactive diagram that explains bias and variance to a beginner.

Show the same 7 dots (they form a hill shape) in three panels side by side:
- "High bias": a straight line.
- "Good fit": a smooth curve that follows the overall shape.
- "High variance": a wiggly curve that passes through every dot.

Nothing moves until I click or type a command.
- Click and drag the ends of the straight line to tilt it. Show the gap from
  each dot to the line as a red dashed line, and show the total error.
- Click "Draw curves" to draw the other two curves.
- Click "New data": move every dot slightly, at random, and fit all three again.
  Keep the old lines in light grey. The straight line barely changes, and the
  wiggly curve changes a lot.
- Click any dot to see its error in words.
- Commands: "try line", "draw curves", "new data", "show error", "reset".

Below the diagram, show one sentence that says what just happened.
Lesson: however I tilt the straight line, the error never becomes small (bias).
When the data changes, the wiggly curve changes the most (variance).

Style: simple, sleek, minimal. White cards, thin grey borders, little colour.
One self-contained HTML file. No libraries. Works with mouse, touch and keyboard.
```

---

## 2. What is variance in machine learning?

**Definition:** [[d: **Variance** is how much a model's prediction changes when it learns from a different set of examples.]]

**Analogy:** Ek student sirf jo paper mila wahi ratta hai. Use doosra paper milta toh uske jawab alag hote. Samajh kuch nahi, bas ratta. Yahi **high variance** hai.

**Example:** Asli price ₹80 lakh hai. Ek type ke model ko 3 alag datasets par train kiya.

| Model | Try 1 | Try 2 | Try 3 | Matlab |
|---|---|---|---|---|
| A | ₹79 L | ₹81 L | ₹80 L | Low variance (stable) |
| B | ₹55 L | ₹110 L | ₹75 L | High variance (unstable) |

**Table mein kya dekhein:** B ka average bhi ₹80 L hai, yaani asli price. Toh [[e: B ka **bias kam** hai, lekin **variance zyada** hai.]] Ek akele andaze par bharosa nahi kar sakte.

**Kaise pehchanein:**
- **Seedha sign:** [[i: alag data par train karo toh jawab bahut badal jaate hain.]]
- **Warning sign:** training data par bahut achha, new data par kharab. Yeh overfitting ka sign hai, pakka proof nahi.

**Kaise theek karein:**
1. Zyada examples do.
2. Model ko simple banao.
3. Regularization lagao (question 4 dekho).
4. Kai models ka average lo, jaise random forest.

**Yaad rakho:** High variance = ratta maara, samjha nahi.

### Diagram prompt

```text
Make an interactive dartboard diagram that explains bias and variance.

Show four dartboards:
"Low bias, low variance", "Low bias, high variance",
"High bias, low variance", "High bias, high variance".
The centre is the correct answer. Each dot is one model trained on new data.

Nothing moves until I click or type a command.
- Click "Train one model": one dot lands on every board.
- Click a board to make it big and see a one-line explanation.
- Click a dot to see how far it is from the centre.
- After 5 dots, draw a small cross at the average of the dots on each board.
  Cross far from centre = bias. Dots far from each other = variance.
- Commands: "train", "train 5", "explain overfitting",
  "explain underfitting", "reset". Space bar also trains one model.

Style: simple, sleek, minimal. White cards, thin grey borders, little colour.
One self-contained HTML file. No libraries. Works with mouse, touch and keyboard.
```

---

## 3. What is the bias–variance tradeoff?

**Definition:** [[d: When you make a model more complex, bias usually goes down but variance goes up.]] The **tradeoff** means finding the middle point where the error on new data is smallest.

**Analogy:** Chai mein cheeni. Bilkul nahi toh pheeki, bahut zyada toh peene layak nahi. Beech ki matra sabse achhi. Model ki complexity bhi aisi hi hai.

**Example numbers** (sirf samajhne ke liye):

| Model | Training error | New data error | Kya hua |
|---|---|---|---|
| Bahut simple | 30% | 32% | Underfitting |
| Beech wala | 8% | 10% | **Best** |
| Bahut complex | 1% | 25% | Overfitting |

[[e: Sabse complex model ka training error sabse kam hai, phir bhi woh best nahi hai.]]

**Formula:**

```text
[[f: Average error on new data = Bias² + Variance + Noise]]
```

- **Noise:** data ki apni randomness. Koi model ise hata nahi sakta.
- Yeh formula number predict karne wale (squared error) problems ke liye hai.
- Bahut bade models mein graph ki shape alag bhi ho sakti hai.

**Interview mein bolo:** "A very simple model underfits and a very complex model overfits. [[i: I choose the one with the lowest validation error, not the lowest training error.]]"

**Yaad rakho:** Model ko validation data ke score se chuno, training score se nahi.

### Diagram prompt

```text
Make an interactive graph that explains the bias-variance tradeoff.

X axis: model complexity (simple to complex). Y axis: error.
Draw three curves: Bias² (falls), Variance (rises), Total error (U shape).
Also draw a flat line for Noise.
At every point, Total error must equal Bias² + Variance + Noise exactly.
Mark the lowest point of Total error as "sweet spot". Calculate it, do not guess.
Write "example shape, not real data" in small text.

Nothing moves until I click, drag or type a command.
- Drag a vertical slider, or click anywhere on the graph, to pick a complexity.
- At that point show the three values and one label:
  "Underfitting", "Sweet spot" or "Overfitting".
- Beside the graph, show a small plot of dots with the fitted line changing:
  straight, then a good curve, then a very wiggly one.
- Click a curve name to highlight only that curve and explain it in one line.
- Commands: "simple", "best", "complex", "play", "pause", "reset".
  Left and right arrow keys move the slider.

Style: simple, sleek, minimal. White cards, thin grey borders, little colour.
One self-contained HTML file. No libraries. Works with mouse, touch and keyboard.
```

---

## 4. How does regularization affect bias and variance?

**Definition:** [[d: **Regularization** is a penalty that stops a model from becoming too complex.]] [[i: More regularization usually means less variance but more bias.]]

**Analogy:** Bacche par rules. Koi rule nahi toh kuch bhi karega. Bahut zyada rules toh darr ke kuch seekh hi nahi paayega. Thode sahi rules se achha seekhta hai.

**λ (lambda)** batata hai ki rok kitni tez hai.

| λ | Model kya karta hai | Result |
|---|---|---|
| Bahut kam | Har dot ke peeche bhaagta hai | High variance |
| Sahi | Asli pattern pakadta hai | **Best** |
| Bahut zyada | Flat line ban jaata hai: har input par lagbhag average hi bolta hai | High bias |

**Common types:**
- **L2 (Ridge):** saare weights ko chhota karta hai.
- **L1 (Lasso):** kuch weights ko bilkul zero kar deta hai, yaani bekaar features hat jaate hain.
- **Dropout:** training ke time neural network ke kuch neurons random band karta hai.

> **Weight** matlab model kisi input ko kitni importance deta hai.

**Kaise chunein:** alag-alag λ try karo aur **validation data** par best wala rakho. [[i: Test data se mat chuno.]]

**Yaad rakho:** Regularization model ko shaant karta hai. Zyada lagaya toh kuch seekhega hi nahi.

### Diagram prompt

```text
Make an interactive diagram that shows what regularization does.

Show dots with a fitted curve, and a slider for lambda from 0 to large.

Nothing moves until I click, drag or type a command.
- Moving the slider changes the curve smoothly: very wiggly, then smooth,
  then almost flat.
- Show two bars that change with the slider: "Bias²" and "Variance".
  Calculate them, do not invent them: make 50 random datasets from one known
  curve, fit each with the current lambda (ridge regression on polynomial
  features, without penalising the intercept), and compare.
  Bias² = average squared gap between the mean fit and the known curve.
  Variance = average spread of the 50 fits around their mean.
- Show a label: "Too little", "Just right" or "Too much".
- Click "Add new data": add new dots and show the error on them, so I can
  see which lambda works best on data the model has not seen.
- Commands: "lambda 0", "just right", "lambda max", "add data", "reset".
  Left and right arrow keys move the slider.

Style: simple, sleek, minimal. White cards, thin grey borders, little colour.
One self-contained HTML file. No libraries. Works with mouse, touch and keyboard.
```

---

## 30-second revision

1. **Bias:** model bahut simple, same input par same galti baar-baar.
2. **Variance:** model bahut sensitive, data badla toh jawab badla.
3. **Tradeoff:** ek kam karte hain toh doosra aksar badhta hai. Beech ka point chuno.
4. **Regularization:** variance ghataata hai, bias thoda badhaata hai.
