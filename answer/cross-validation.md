# Cross-Validation

> **Highlight = quick revision.** Sirf highlighted lines padho, poora crux mil jayega. Site par brackets mat dikhao.
> `[[d: ]]` definition = yellow · `[[f: ]]` formula = blue · `[[e: ]]` example = green · `[[i: ]]` important = pink

**Pehle yeh 5 words samjho**

| Word | Simple matlab |
|---|---|
| Fold | Data ka ek barabar tukda |
| Development data | Test set chhodkar baaki saara data |
| Validation | Practice exam: isse best model ya setting chunte hain |
| Test set | Final exam: sirf end mein ek baar use hota hai |
| Hyperparameter | Setting jo hum chunte hain, jaise tree ki depth |

---

## 1. What is cross-validation, and how does k-fold work?

**Definition:** [[d: **Cross-validation** repeats training and validation on different portions of the development data.]] It helps compare models without relying on just one validation split.

**Analogy:** Ek hi mock test se student ko judge karoge toh luck ka role bada hai. 5 alag mock tests ka average zyada bharosemand hai.

**How k-fold works:**
1. Divide the development data into k folds.
2. [[i: Train on k − 1 folds and evaluate on the remaining fold.]]
3. Repeat k times, so each fold is used for validation once.
4. Summarize the scores, often with their mean and standard deviation.

**After selection:** refit the chosen pipeline on all the development data. Folds wale k models sirf checking ke liye the.

> [[i: Keep a final test set outside this process.]] Test set dekh kar setting chuni toh woh final exam nahi raha.

---

## 2. Can you explain 5-fold cross-validation with an example?

**Definition:** [[d: In **5-fold**, each of the 5 runs trains on 4 folds (80%) and validates on the remaining fold (20%).]]

**Analogy:** 5 doston ke group mein har round ek dost examiner banta hai aur baaki 4 padhate hain. 5 rounds mein sab ek-ek baar examiner ban jaate hain.

**Example:** With 1,000 development examples, split them into five folds of 200. Each run trains on 800 and validates on 200, using a different validation fold each time.

```text
[[f: Scores: 0.80, 0.82, 0.79, 0.84, 0.85 → Mean = 0.82]]
```

- Each example is used for validation once and training four times.
- [[e: Sirf run 5 dekhte toh model 0.85 ka lagta, sirf run 3 dekhte toh 0.79 ka. Average 0.82 zyada sahi tasveer hai.]]

[[i: Report variability too, not only the mean.]] Fold scores are correlated, kyunki unka training data overlap karta hai. Isliye standard deviation apne aap confidence interval nahi ban jaata.

---

## 3. How should I choose k?

**Definition:** [[d: **k** is the number of folds, and also the number of times the model is trained in one cross-validation.]]

**Analogy:** Kitne mock tests dein? 2 se sahi andaza nahi milta, 1,000 mein time khatam. 5 ya 10 mein kaam ho jaata hai.

[[i: **5 or 10** are common starting points.]] More folds use a larger fraction of data for each training run but require more computation.

```text
[[f: Training share = (k − 1) ÷ k]]
```

| k | Training data | Runs | Kab lein |
|---|---|---|---|
| 5 | 80% | 5 | Normal start, ya training slow ho |
| 10 | 90% | 10 | Data kam ho aur compute ho |
| n (leave-one-out) | All but one example | n | Bahut chhota data; expensive ho sakta hai |

**Choose k based on:**
1. **Dataset size:** data kam hai toh bada k har run mein zyada training data deta hai.
2. **Compute budget:** ek training 2 ghante ki hai toh k = 10 matlab 20 ghante.
3. **Split constraints:** stratified folds need enough examples of rare classes. [[e: Fraud ke sirf 6 examples hain toh 10 folds mein kam se kam 4 folds bina fraud ke rahenge.]]

> More folds do not guarantee a more reliable estimate.

---

## 4. When is ordinary k-fold inappropriate?

**Definition:** [[d: Ordinary k-fold can give misleading results when observations are **dependent** (related) or **ordered** in time.]]

**Analogy:** Exam se pehle student ko wahi sawaal dikh jaayein toh high marks ka koi matlab nahi. Galat split mein bhi jawab ka hint training mein aa jaata hai. Ise **data leakage** kehte hain.

| Data kaisa hai | Use this | Example |
|---|---|---|
| Related records, and you want to evaluate new groups | **Group-aware folds** | Patient A ke saare scans ek hi fold mein |
| Forecasting | **Time-aware or rolling splits** | Jan–Mar par train, April par check |
| Classification with uneven classes | **Stratified folds** | Data mein 10% fraud, toh har fold mein lagbhag 10% |

[[e: Forecasting mein future par train karke past predict mat karo.]]

[[i: Preprocessing must still be fitted separately inside each training fold.]] Poore data par scaling karke folds banaye toh validation ki jaankari training mein aa jaati hai. scikit-learn mein `Pipeline` yeh sambhaal leta hai.

---

## 5. What is nested cross-validation?

**Definition:** [[d: **Nested cross-validation** separates tuning from evaluation: an **inner loop** selects hyperparameters, while an **outer loop** evaluates the entire selection procedure.]]

**Analogy:** School practice tests se best student chunta hai (inner loop). Phir bahar ka examiner naye paper se test leta hai (outer loop). School apne hi paper ke marks dikhaye toh woh thode badhe hue lagenge.

**Why it is needed:** 50 settings mein se sabse high score wali chuni, toh woh score thoda luck se bhi high ho sakta hai. [[i: Nested CV reduces the optimistic bias of reporting the same score that was used to choose the best configuration.]]

**In each outer round:**
1. Set one outer fold aside.
2. Run inner cross-validation on the rest and pick the best setting.
3. Train again on all of the rest with that setting.
4. Score it on the fold you set aside.

**The cost is more training runs.** 5 outer folds, 3 inner folds, 10 settings:

```text
[[f: Total trainings = (5 × 3 × 10) + 5 = 155]]
```

Aakhri + 5: har outer round mein best setting se ek baar dobara training.

> Har outer round alag setting chun sakta hai. Score ek setting ka nahi, poore chunne ke tareeke ka hai. Final model ke liye wahi tuning poore development data par chalao.

---

## 30-second revision

1. **Cross-validation:** ek split par bharosa nahi, kai splits ka average.
2. **5-fold:** 5 runs, har baar 80% train aur 20% check.
3. **k:** 5 ya 10 se shuru karo.
4. **Related ya time wala data:** group ya time split lo.
5. **Nested:** inner loop chunta hai, outer loop score deta hai.
