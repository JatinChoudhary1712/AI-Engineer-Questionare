# Evaluation Metrics

> **Highlight = quick revision.** Site par brackets mat dikhao.
> `[[d: ]]` definition = yellow · `[[f: ]]` formula = blue · `[[e: ]]` example = green · `[[i: ]]` important = pink

---

## 1. What do classification metrics measure, and what are TP, TN, FP, and FN?

**Definition:** [[d: **Classification metrics** measure the different kinds of correct predictions and mistakes a classifier makes.]] Accuracy, precision, recall and F1 are all built from four counts.

**Analogy:** Airport ka security scanner socho. Bag mein sach mein khatra ho aur alarm baje, ya na baje. Bag safe ho aur alarm baje, ya na baje. Bas yahi 4 cases hain.

First define the **positive class**, the thing you are looking for, such as "fraud".

| | Actually positive | Actually negative |
|---|---|---|
| **Predicted positive** | True positive (TP) | False positive (FP) |
| **Predicted negative** | False negative (FN) | True negative (TN) |

[[i: A false positive (FP) is a false alarm. A false negative (FN) is a missed positive case.]]

Naam padhne ka tareeka: doosra shabd batata hai model ne kya **bola**, pehla batata hai woh **sahi** tha ya nahi.

---

## 2. What is accuracy, and when is it misleading?

**Definition:** [[d: **Accuracy** is the fraction of all predictions that are correct.]]

**Analogy:** Agar 100 din mein sirf 1 din baarish hoti hai, toh "aaj baarish nahi hogi" roz bolne wala 99% sahi hoga. Lekin woh kisi kaam ka nahi.

```text
[[f: Accuracy = (TP + TN) ÷ (TP + TN + FP + FN)]]
```

**Example:** 1,000 transactions mein 990 legitimate hain aur 10 fraud. Model har baar "legitimate" bolta hai. [[e: Accuracy 99% aati hai, lekin ek bhi fraud nahi pakda jaata.]]

**Kab useful hai:** jab classes lagbhag balanced hon aur dono galtiyon ka nuksaan milta-julta ho.

---

## 3. What is precision?

**Definition:** [[d: **Precision** answers: of the examples predicted positive, how many were actually positive?]]

**Analogy:** Machuare ne jaal daala. Jaal mein jo aaya, usmein kitni machhli hai aur kitna kachra? Yahi precision hai.

```text
[[f: Precision = TP ÷ (TP + FP)]]
```

**Example:** 50 emails spam flag hui aur unmein 40 sach mein spam hain. [[e: Precision = 40 ÷ 50 = 80%.]]

**Kab priority dein:** jab false alarm (FP) mehenga ho, jaise zaroori email ko spam mein daal dena.

---

## 4. What is recall?

**Definition:** [[d: **Recall** answers: of all the actual positives, how many did the model find?]] It is also called **sensitivity** or **true positive rate**.

**Analogy:** Talaab mein 100 machhliyan hain. Jaal mein kitni aayi? Jo chhoot gayi, woh recall kam karti hain.

```text
[[f: Recall = TP ÷ (TP + FN)]]
```

**Example:** 100 fraud transactions hain aur model 80 pakadta hai. [[e: Recall = 80 ÷ 100 = 80%.]]

**Kab priority dein:** jab miss karna (FN) mehenga ho, jaise bimari ya fraud. Saath mein false positives bhi check karo.

---

## 5. What is the F1 score?

**Definition:** [[d: **F1** is the harmonic mean of precision and recall. It is high only when both are high.]]

**Analogy:** Gaadi ke do pahiye. Ek bada aur ek chhota ho toh gaadi theek nahi chalti. F1 chhote pahiye ki taraf jhukta hai.

```text
[[f: F1 = 2 × Precision × Recall ÷ (Precision + Recall)]]
```

```text
[[f: F1 = 2TP ÷ (2TP + FP + FN)]]
```

**Example:** Precision 0.80 aur recall 0.50. Normal average 0.65 hota, lekin [[e: F1 lagbhag 0.615 aata hai.]]

[[i: F1 ignores true negatives and does not know your business costs.]] Use it when precision and recall both matter.

---

## 6. Can you calculate all threshold-based metrics from one example?

**Definition:** [[d: **Threshold-based metrics** are calculated from the TP, FP, FN and TN counts at one fixed decision cut-off.]]

**Analogy:** Ek hi report card se percentage, best subject aur rank nikalna. Numbers wahi hain, sawaal alag hain.

Suppose TP = 40, FP = 10, FN = 20 and TN = 130, for 200 predictions.

| Metric | Calculation | Result |
|---|---|---|
| Accuracy | (40 + 130) ÷ 200 | 85% |
| Precision | 40 ÷ (40 + 10) | 80% |
| Recall | 40 ÷ (40 + 20) | 66.7% |
| F1 | 80 ÷ (80 + 10 + 20) | 72.7% |
| False positive rate | 10 ÷ (10 + 130) | 7.1% |

[[i: You cannot get ROC-AUC from this one confusion matrix.]] ROC-AUC needs the prediction scores across many thresholds.

---

## 7. How does the decision threshold affect precision and recall?

**Definition:** [[d: The **threshold** is the score at or above which a classifier predicts positive, for example 0.5.]]

**Analogy:** Security guard kitna shakki hai. Bahut shakki guard sabko rokega: chor kam chhootenge, lekin aam log bhi pareshaan honge.

| Change | What happens |
|---|---|
| **Lower** the threshold | More positives are predicted. [[i: Recall cannot go down]], and false positives may go up. |
| **Raise** the threshold | Fewer positives are predicted. Recall cannot go up, and precision often improves. |

Precision is **not guaranteed** to rise or fall smoothly.

[[i: Choose the threshold using validation data and the costs of the task.]]

---

## 8. What are the ROC curve and AUC-ROC?

**Definition:** [[d: The **ROC curve** plots true positive rate against false positive rate across all thresholds. **AUC-ROC** is the area under this curve.]]

**Analogy:** Ek fraud aur ek normal transaction randomly uthao. Model fraud ko zyada score de, iska chance kitna hai? Wahi AUC hai. Barabar score aaye toh aadha point.

```text
[[f: TPR = Recall = TP ÷ (TP + FN)]]
```

```text
[[f: FPR = FP ÷ (FP + TN)]]
```

| AUC | Matlab |
|---|---|
| 1 | Perfect ranking |
| 0.5 | Random ranking jaisa |
| Below 0.5 | Random se bhi kharab, ya score ki direction ulti hai |

Compute it from scores or probabilities, not from hard class labels. [[i: AUC measures ranking, not probability calibration.]] Calibration matlab: model 0.8 bole toh sach mein 80% baar sahi ho.

---

## 9. Is AUC-ROC enough for an imbalanced dataset?

**Definition:** [[d: An **imbalanced dataset** has far more examples of one class than the other.]] There, AUC-ROC alone is **not** enough.

**Analogy:** 1% galat alarm chhota lagta hai. Lekin 10,000 logon mein yeh 100 bekasoor log hain.

Same TPR (80%) and FPR (1%), do alag datasets. Dono mein 100 positives hain:

| | 100 negatives | 10,000 negatives |
|---|---|---|
| True positives | 80 | 80 |
| False positives | 1 | 100 |
| Precision | 98.8% | 44.4% |

[[e: ROC point bilkul same rehta hai, lekin precision 98.8% se 44.4% gir jaati hai.]]

**Yeh bhi dekho:**
1. [[i: The precision–recall curve and average precision.]]
2. The confusion matrix.
3. Precision and recall at the threshold you will deploy.

**Average precision** and trapezoidal PR-AUC are calculated differently, so do not treat them as the same number.

---

## 10. What if a metric has a zero denominator?

**Definition:** [[d: A metric is **undefined** when the number it divides by is zero.]]

**Analogy:** Kisi ne exam diya hi nahi, toh uska percentage kya? 0 bolna bhi galat, 100 bhi. Pehle batao kya maana hai.

| Metric | Undefined when |
|---|---|
| Precision | There are no predicted positives (TP + FP = 0) |
| Recall | There are no actual positives (TP + FN = 0) |
| F1 | TP, FP and FN are all zero |
| Binary ROC-AUC | The evaluation set has only one class |

Libraries may return zero, NaN or a warning, depending on settings. [[i: State your convention and check the class counts.]]

---

## 11. How do macro, micro, and weighted averages differ?

**Definition:** [[d: In multiclass problems, each class gets its own score, and these **averages** combine the scores into one number.]] Each class is treated as positive and all others as negative.

**Analogy:** School ke 2 sections: ek mein 90 bachche, doosre mein 10. Macro dono sections ko barabar vote deta hai. Weighted bade section ko zyada. Micro sab bachchon ko ek saath gin leta hai.

| Average | How | Effect |
|---|---|---|
| **Macro** | Every class counts equally | [[i: Shows rare-class performance]] |
| **Weighted** | Weighted by each class's number of actual examples | Common classes dominate |
| **Micro** | Pool TP, FP and FN first, then calculate | Every example counts equally |

**Example (recall):** class A has 90 examples with recall 0.90. Class B has 10 examples with recall 0.20. [[e: Macro = 0.55, weighted = 0.83, micro = 0.83.]] Macro batata hai ki class B kharab hai.

In single-label multiclass over all classes, micro precision, recall and F1 equal accuracy. Macro F1 is the mean of the per-class F1 scores, not the F1 of macro precision and macro recall.

---

## 12. How do I choose the right evaluation metric?

**Definition:** [[d: The right metric is the one that matches the **real cost of mistakes** in your task.]]

**Analogy:** Bukhaar naapne ke liye thermometer lete ho, weighing machine nahi. Pehle pata karo naapna kya hai.

| Your goal | Use |
|---|---|
| Overall correctness, balanced classes and similar error costs | Accuracy |
| Limit false alarms | Precision, often with a minimum recall |
| Catch positive cases | Recall, often with a precision or capacity limit |
| Balance precision and recall | F1 |
| Compare ranking across thresholds | ROC-AUC, plus PR metrics for rare positives |

[[i: These are classification metrics. Regression usually needs MAE or RMSE.]] MAE average galti hai, aur RMSE badi galtiyon ko zyada saza deta hai.

Also report results per class or per group, not only one overall number.

---

## 30-second revision

1. **FP:** false alarm. **FN:** miss.
2. **Precision:** jo pakda usmein kitna sahi. **Recall:** jitna tha usmein kitna pakda.
3. **F1:** dono ka harmonic mean.
4. **ROC-AUC:** ranking. Rare positives ke liye PR bhi dekho.
5. **Metric:** galti ke nuksaan se chuno.
