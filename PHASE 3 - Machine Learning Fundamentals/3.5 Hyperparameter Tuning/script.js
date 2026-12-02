const reviewLater = (text) => `<span style="color: #ff4d4f; font-weight: 600;">${text}</span> <span style="display: inline-block; margin-left: 8px; padding: 2px 8px; font-size: 0.75em; font-weight: 600; color: #ff4d4f; background: rgba(255, 77, 79, 0.14); border: 1px solid rgba(255, 77, 79, 0.45); border-radius: 999px;">Review Later</span>`;

const topics = [
  {
    "title": "Grid search and random search",
    "questions": [
      [
        "What is hyperparameter tuning, and how is it different from learning weights?",
        "<p>Model ko train karne se pehle hum jo external settings (jaise learning rate, epochs, ya batch size) fix karte hain, unhe <strong>Hyperparameters</strong> kehte hain. Alag-alag settings ke combinations (jaise Grid Search ya Random Search) try karke sabse best accuracy dene wala setup dhoondhna hi <strong>Hyperparameter Tuning</strong> kehlata hai.</p><p><strong>Learning Weights (Parameters) Se Yeh Kaise Alag Hai?</strong></p><ul><li><strong>Kaun Set Karta Hai:</strong> Weights model training ke dauran data se khud seekhta hai (algorithms jaise Gradient Descent ki madad se), jabki Hyperparameters hum training shuru hone se pehle khud set karte hain.</li></ul>"
      ],
      [
        "How does grid search choose configurations?",
        "<p>Yeh ek automated hyperparameter tuning technique hai jo manually alag-alag settings try karne ke bajaye ek grid (table) banati hai aur Cross-Validation (CV) ke saath best combination dhoondhti hai.</p><p><strong>Configurations Kaise Choose Karta Hai? (Step-by-Step)</strong></p><ol><li><strong>Grid Setup:</strong> Hum hyperparameters ki list dete hain (jaise <code>C = [1, 10]</code> aur <code>kernel = ['linear', 'rbf']</code>).</li><li><strong>Exhaustive Search (Brute-Force):</strong> Yeh har possible pair banata hai—jaise <code>(1, 'linear')</code>, <code>(1, 'rbf')</code>, <code>(10, 'linear')</code>, <code>(10, 'rbf')</code>—aur kisi ko nahi chhodta.</li><li><strong>Cross-Validation (CV):</strong> Har pair ko data ke alag-alag hisson (folds) par train aur validate karta hai taaki overfitting na ho.</li><li><strong>Winner Selection:</strong> Har pair ka average validation score nikalta hai, aur jiska score sabse high hota hai, use <code>best_params_</code> ke roop mein select kar leta hai.</li></ol>"
      ],
      [
        "How does random search differ from grid search?",
        "<p><strong>Randomized Search CV</strong> bilkul Grid Search CV ki tarah hi kaam karta hai, bas isme search karne ka tarika thoda alag hota hai. Iska main purpose bhi best hyperparameters dhoondhna hi hai.</p><p><strong>Random Search CV kaise kaam karta hai?</strong></p><ol><li><strong>Randomized Search:</strong> Grid Search ke ulat, jo har possible combination check karta hai, Random Search CV randomly kuch specific combinations select karta hai. Ye poore grid ko search karne ke bajaye ek subset par focus karta hai.</li><li><strong>Iteration Count:</strong> Isme aapko 'iterations' yaani <code>n_iter</code> define karna padta hai, jo batata hai ki kitne random combinations ko check karna hai.</li><li><strong>Cross-Validation:</strong> Ye bhi Grid Search ki tarah cross-validation ka use karta hai taaki har selected combination ki performance ko validate kiya ja sake.</li><li><strong>Kyun use karein?</strong> Jab aapke paas bohot saare combinations hon (jaise 2000 combinations), tab Grid Search bohot time le sakta hai. Aisi situation mein Random Search CV ko use karna better hota hai kyunki ye computation load kam kar deta hai aur time bachata hai.</li></ol>"
      ],
      [
        reviewLater("How many model fits does a grid search require?"),
        "<p>Grid-search training cost equals the number of configurations times the number of folds.</p><ol><li><strong>Configurations:</strong> Multiply the number of choices for each hyperparameter.</li><li><strong>Cross-validation:</strong> Multiply configuration count by the fold count.</li><li><strong>Refit:</strong> Training the selected model on all development data adds another fit.</li></ol><div class=\"formula\">\\[N_{\\mathrm{fits}}=\\left(\\prod_{j=1}^{p}m_j\\right)k\\]</div><p class=\"example\"><strong>Example:</strong> Three learning rates, four batch sizes, two layer counts, and five folds require 3 x 4 x 2 x 5 = 120 fits, plus one refit if enabled.</p><p><strong>Remember:</strong> Count combinations, multiply by folds, then include refitting.</p>"
      ],
      [
        "When should I use grid search versus random search?",
        "<p>Use <strong>Grid Search</strong> when you have a small dataset, few hyperparameters (2–3), and discrete values, allowing an exhaustive check of every combination. Use <strong>Random Search</strong> when tuning many hyperparameters (4+) or continuous ranges on large models, as it finds strong configurations much faster within a fixed compute budget.</p>"
      ],
      [
        reviewLater("Which data should tuning use, and how do I avoid leakage?"),
        "<p>Tuning should fit on training folds and select using validation folds, leaving test data untouched.</p><ul><li><strong>Preprocessing:</strong> Fit learned transformations inside each training fold.</li><li><strong>Selection:</strong> Compare hyperparameters using development-data results.</li><li><strong>Final evaluation:</strong> Use an untouched test set after choosing the procedure.</li></ul><p><strong>Remember:</strong> Training fits, validation chooses, test evaluates.</p>"
      ],
      [
        reviewLater("How do I run grid search and random search in scikit-learn?"),
        "<p>Run GridSearchCV and RandomizedSearchCV with the same data splits and scoring metric.</p><ol><li><strong>Prepare:</strong> Separate development data from a held-out test set.</li><li><strong>Search:</strong> Fit both search objects on development data with matching cross-validation folds.</li><li><strong>Select:</strong> Compare development results before using the final test data.</li></ol><pre><code class=\"language-python\">from sklearn.datasets import load_iris\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import (\n    train_test_split, StratifiedKFold,\n    GridSearchCV, RandomizedSearchCV)\n\nX, y = load_iris(return_X_y=True)\nX_dev, X_test, y_dev, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\ncv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)\nspace = {\"max_depth\": [2, 4, None],\n         \"min_samples_leaf\": [1, 3]}\nmodel = RandomForestClassifier(n_estimators=50, random_state=42)\n\nsearches = [\n    GridSearchCV(model, space, cv=cv, scoring=\"accuracy\"),\n    RandomizedSearchCV(model, space, n_iter=4, cv=cv,\n                       scoring=\"accuracy\", random_state=42),\n]\nfor search in searches:\n    search.fit(X_dev, y_dev)\n    print(type(search).__name__, search.best_params_,\n          search.best_score_)\n# Pick the procedure using development results before testing.</code></pre><p><strong>Remember:</strong> Search on development data, never on the final test set.</p><p><a href=\"https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html\" target=\"_blank\" rel=\"noopener noreferrer\">GridSearchCV</a> / <a href=\"https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html\" target=\"_blank\" rel=\"noopener noreferrer\">RandomizedSearchCV</a></p>"
      ]
    ]
  },
  {
    "title": "Bayesian optimization",
    "questions": [
      [
        "What is Bayesian optimization in hyperparameter tuning?",
        "<p>Bayesian optimization uses results from earlier trials to choose promising configurations.</p><ul><li><strong>History:</strong> Learn from evaluated settings and their validation scores.</li><li><strong>Model:</strong> Estimate which unexplored settings may perform well.</li><li><strong>Balance:</strong> Trade off promising regions against uncertain regions.</li></ul><p><strong>Remember:</strong> Use past trials to choose the next expensive trial.</p>"
      ],
      [
        "What are the surrogate model and acquisition function?",
        "<p>A surrogate estimates validation performance; an acquisition function chooses where to evaluate next.</p><ul><li><strong>Surrogate:</strong> A cheaper model of the relationship between settings and scores.</li><li><strong>Acquisition:</strong> Ranks candidates using predicted performance and uncertainty.</li><li><strong>Variants:</strong> Gaussian processes are common, while TPE uses a different density-based approach.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Concept</th><th scope=\"col\">Explanation</th></tr></thead><tbody><tr><th scope=\"row\">Surrogate</th><td>A cheaper model of the relationship between settings and scores.</td></tr><tr><th scope=\"row\">Acquisition</th><td>Ranks candidates using predicted performance and uncertainty.</td></tr><tr><th scope=\"row\">Variants</th><td>Gaussian processes are common, while TPE uses a different density-based approach.</td></tr></tbody></table></div><p><strong>Remember:</strong> Surrogate predicts; acquisition proposes.</p>"
      ],
      [
        "What is exploration versus exploitation in tuning?",
        "<p>Exploitation tests promising known regions; exploration investigates uncertain regions.</p><ul><li><strong>Exploitation:</strong> Refine settings near configurations that already performed well.</li><li><strong>Exploration:</strong> Try less-known areas that could contain better configurations.</li><li><strong>Balance:</strong> Using only one strategy can miss good results or waste trials.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Concept</th><th scope=\"col\">Explanation</th></tr></thead><tbody><tr><th scope=\"row\">Exploitation</th><td>Refine settings near configurations that already performed well.</td></tr><tr><th scope=\"row\">Exploration</th><td>Try less-known areas that could contain better configurations.</td></tr><tr><th scope=\"row\">Balance</th><td>Using only one strategy can miss good results or waste trials.</td></tr></tbody></table></div><p><strong>Remember:</strong> Exploit what looks good; explore what is uncertain.</p>"
      ],
      [
        "Why can Bayesian optimization help when training is expensive?",
        "<p>Bayesian optimization can reduce expensive model fits by choosing trials using previous results.</p><ul><li><strong>Benefit:</strong> Spend trials on configurations with a promising improvement opportunity.</li><li><strong>Overhead:</strong> Fitting the surrogate and selecting candidates also cost computation.</li><li><strong>Limits:</strong> Noise, poor search bounds, or a tiny budget can reduce its advantage.</li></ul><p><strong>Remember:</strong> Smarter trial selection can help, but improvement is not guaranteed.</p>"
      ],
      [
        "How does TPE differ from independent random sampling?",
        "<p>TPE guides new samples using parameter distributions from better and remaining trials.</p><ol><li><strong>Partition:</strong> Separate observed trials according to their objective values.</li><li><strong>Model:</strong> Estimate parameter distributions associated with the two groups.</li><li><strong>Suggest:</strong> Favor candidates associated with the better group; early trials may be random.</li></ol><p><strong>Remember:</strong> TPE learns where successful trials tend to occur.</p><p><a href=\"https://optuna.readthedocs.io/en/stable/reference/samplers/generated/optuna.samplers.TPESampler.html\" target=\"_blank\" rel=\"noopener noreferrer\">Reference: Optuna TPESampler</a></p>"
      ],
      [
        "How do I tune a model using Optuna TPE?",
        "<p>Use an Optuna objective that trains and validates a fresh model for every trial.</p><ol><li><strong>Suggest:</strong> Sample hyperparameters using the trial object.</li><li><strong>Evaluate:</strong> Return mean cross-validation performance with consistent folds.</li><li><strong>Optimize:</strong> Set the objective direction correctly and keep the final test data untouched.</li></ol><pre><code class=\"language-python\">import optuna\nfrom sklearn.datasets import load_iris\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import (\n    train_test_split, StratifiedKFold, cross_val_score)\n\nX, y = load_iris(return_X_y=True)\nX_dev, X_test, y_dev, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\ncv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)\n\ndef objective(trial):\n    model = RandomForestClassifier(\n        n_estimators=50, random_state=42,\n        max_depth=trial.suggest_int(\"max_depth\", 2, 10),\n        min_samples_leaf=trial.suggest_int(\"min_samples_leaf\", 1, 5))\n    return cross_val_score(\n        model, X_dev, y_dev, cv=cv, scoring=\"accuracy\").mean()\n\nstudy = optuna.create_study(\n    direction=\"maximize\", sampler=optuna.samplers.TPESampler(seed=42))\nstudy.optimize(objective, n_trials=20)\nprint(study.best_params, study.best_value)\n# X_test and y_test remain untouched during tuning.</code></pre><p><strong>Remember:</strong> Each trial returns a validation score, not a test-set score.</p>"
      ]
    ]
  },
  {
    "title": "Learning rate, batch size, epochs, and layers",
    "questions": [
      [
        "What do learning rate, batch size, epochs, and layers control?",
        "<div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Hyperparameter</th><th scope=\"col\">Kya Control Karta Hai?</th><th scope=\"col\">Simple Analogy (Padhai Karna)</th></tr></thead><tbody><tr><th scope=\"row\">Learning Rate (\\(\\alpha\\))</th><td>Har step par model apne weights ko kitna bada ya chhota update karega. Zyada bada ho toh model best answer miss kar sakta hai; bahut chhota ho toh training bahut slow ho jaati hai.</td><td>Har galti ke baad tum apni strategy mein kitna bada badlav laate ho.</td></tr><tr><th scope=\"row\">Batch Size</th><td>Weights ko ek baar update karne se pehle model ek saath kitne training examples dekhega.</td><td>Ek baar mein kitne pages padh kar tum apna self-test lete ho (jaise 32 pages ka ek batch).</td></tr><tr><th scope=\"row\">Epochs</th><td>Model poore training dataset ko total kitni baar shuru se aakhir tak padhega.</td><td>Poori kitaab (syllabus) ko shuru se end tak kitni baar revise karna.</td></tr><tr><th scope=\"row\">Layers</th><td>Neural network ki depth (gehraai) aur complexity—kitne stages mein data se patterns extract honge.</td><td>Kitne levels ke teachers/experts se file check hokar final decision banta hai.</td></tr></tbody></table></div>"
      ],
      [
        "What does batch size change during training?",
        "<p>Batch size yeh control karta hai ki ek weight update se pehle model kitne samples dekhega.</p><ul><li><strong>Chhota batch size:</strong> Zyada frequent updates karta hai, kam RAM leta hai, aur noisy gradients se better generalization deta hai.</li><li><strong>Bada batch size:</strong> GPU par training fast karta hai, par zyada memory aur overfitting ka risk badhata hai.</li></ul>"
      ],
      [
        "What is an epoch, and how is it different from a training step?",
        "<p><strong>Epoch Kya Hai?</strong><br>Jab model poore training dataset ko ek baar shuru se aakhir tak dekh leta hai, toh use <strong>1 Epoch</strong> kehte hain. (Jaise ek poori kitaab ko ek baar cover-to-cover padh lena).</p><p><strong>Note:</strong> One forward propagation + one backward propagation (on all training examples) = <strong>1 Epoch</strong>.</p><p><strong>Training Step (Iteration) Kya Hai?</strong><br>Model poora data ek saath nahi padhta, balki chhote-chhote batches mein padhta hai. Ek single batch ko process karke weights ko ek baar update karna <strong>1 Training Step</strong> kehlata hai. (Jaise kitaab ka ek chapter padh kar notes update karna).</p>"
      ],
      [
        "How do layer count and layer width affect a neural network?",
        "<p>Layer neurons ka ek group hoti hai jo input data ko process karke agle stage tak bhejti hai. <strong>Analogy (Factory Assembly Line):</strong> Jaise ek factory mein alag-alag departments hote hain—pehla department raw material cut karta hai, doosra assemble karta hai, aur teesra paint karta hai—waise hi har layer data se ek naya pattern nikalti hai.</p><p><strong>3 Main Types:</strong></p><ul><li><strong>Input Layer:</strong> Jahan se raw data network mein enter karta hai.</li><li><strong>Hidden Layers:</strong> Beech ki layers jahan saari asli calculation aur pattern-learning hoti hai.</li><li><strong>Output Layer:</strong> Jo final prediction ya result deti hai (jaise \"Cat\" ya \"Dog\").</li></ul><p><strong>Layer Count (Depth):</strong></p><ul><li><strong>Meaning:</strong> Network mein total kitni Hidden Layers hain (network kitna gehra hai).</li><li><strong>Impact:</strong> Depth badhane se model complex aur step-by-step patterns seekh pata hai (jaise pehli layer lines dekhe, agli shapes, aur aakhri poora chehra).</li></ul><p><strong>Layer Width Kya Control Karti Hai?</strong></p><ul><li><strong>Meaning:</strong> Ek single layer ke andar kitne neurons (nodes) hain (layer kitni chaudi hai).</li><li><strong>Impact:</strong> Width badhane se model ek hi stage par zyada alag-alag features aur variations ko yaad rakh sakta hai.</li></ul><img src=\"layers-depth-width.jpg\" alt=\"Layer, Depth aur Width diagram\" style=\"max-width: 100%; border-radius: 8px; margin-top: 8px;\">"
      ],
      [
        reviewLater("How many updates occur for 1,000 examples, batch size 128, and 10 epochs?"),
        "<p>With 1,000 examples, batch size 128, and 10 epochs, ordinary training makes 80 updates if partial batches are kept.</p><ol><li><strong>Batches:</strong> Round 1000 divided by 128 upward to get eight batches per epoch.</li><li><strong>Total:</strong> Eight updates per epoch times ten epochs gives 80 updates.</li><li><strong>Conditions:</strong> The last batch has 104 examples; dropping it or accumulating gradients changes the count.</li></ol><div class=\"formula\">\\[\\text{steps per epoch}=\\lceil1000/128\\rceil=8\\]\\[\\text{total updates}=8\\times10=80\\]</div><p><strong>Remember:</strong> State the batching assumptions before counting updates.</p>"
      ],
      [
        reviewLater("Why search learning rates on a logarithmic scale?"),
        "<p>Search learning rates logarithmically because useful values often differ by orders of magnitude.</p><ul><li><strong>Range:</strong> Values such as 0.0001, 0.001, and 0.01 test multiplicative changes.</li><li><strong>Sampling:</strong> A log-uniform range gives equal opportunity to each order of magnitude.</li><li><strong>Bounds:</strong> Choose limits appropriate to the optimizer, architecture, and data.</li></ul><p><strong>Remember:</strong> Explore powers of ten before fine-tuning nearby values.</p>"
      ],
      [
        reviewLater("Why should batch size and learning rate be tuned together?"),
        "<p>Tune batch size and learning rate together because batch size changes gradient noise and update frequency.</p><ul><li><strong>Noise:</strong> Different batch sizes produce different gradient estimates.</li><li><strong>Updates:</strong> Larger batches mean fewer updates per epoch for the same data.</li><li><strong>Comparison:</strong> Equal epoch counts do not guarantee equal update counts or compute.</li></ul><p><strong>Remember:</strong> Changing the batch changes the training dynamics.</p>"
      ],
      [
        reviewLater("How should maximum epochs interact with hyperparameter tuning?"),
        "<p>Maximum epochs is a training cap that should work with a consistent early-stopping policy.</p><ul><li><strong>Budget:</strong> Allow enough time for useful learning.</li><li><strong>Fairness:</strong> Slow-learning configurations can look poor if stopped prematurely.</li><li><strong>Reporting:</strong> Record actual epochs or updates alongside validation scores.</li></ul><p><strong>Remember:</strong> A maximum is a cap, not a requirement to train that long.</p><p><a href=\"https://keras.io/api/models/model_training_apis/\" target=\"_blank\" rel=\"noopener noreferrer\">Reference: Keras training APIs</a></p>"
      ]
    ]
  },
  {
    "title": "Early stopping",
    "questions": [
      [
        "What is early stopping, and what does it monitor?",
        "<p>Yeh ek regularization technique hai jo model ki training ko automatically rok (stop) deti hai jab model unseen data par improve karna band kar deta hai—chahe aapne zyada epochs hi kyun na set kiye hon.</p><p><strong>Main Purpose:</strong> Model ko Overfitting se bachana aur extra training time/compute save karna.</p>"
      ],
      [
        reviewLater("Why monitor validation loss rather than only training loss?"),
        "<p>Validation loss helps reveal overfitting that falling training loss can hide.</p><ul><li><strong>Training trend:</strong> Training loss can continue decreasing as the model fits training details.</li><li><strong>Validation trend:</strong> Rising validation loss signals worse performance on held-out examples.</li><li><strong>Separation:</strong> Keep validation outside gradient updates and never early-stop on the final test set.</li></ul><p><strong>Remember:</strong> Training loss shows fitting; validation loss helps judge generalization.</p>"
      ],
      [
        reviewLater("What do patience, min_delta, and mode mean?"),
        "<p>Patience, min_delta, and mode define when an early-stopping monitor counts improvement.</p><ul><li><strong>patience:</strong> Number of monitored epochs without improvement to tolerate.</li><li><strong>min_delta:</strong> Minimum qualifying improvement; in Keras this is an absolute change.</li><li><strong>mode:</strong> Use min for metrics such as loss and max for metrics such as accuracy.</li></ul><p><strong>Remember:</strong> Patience waits; min_delta sets significance; mode sets direction.</p>"
      ],
      [
        reviewLater("When would patience = 2 stop this validation-loss sequence?"),
        "<p>For losses 0.60, 0.50, 0.51, 0.52, patience two stops after epoch four under the stated settings.</p><ol><li><strong>Best:</strong> Epoch two has the lowest loss, 0.50.</li><li><strong>Wait:</strong> Epochs three and four fail to improve with min_delta zero and mode min.</li><li><strong>Restore:</strong> If best-weight restoration is enabled, retain epoch two's weights.</li></ol><p><strong>Remember:</strong> Two consecutive non-improving epochs after the best trigger stopping.</p>"
      ],
      [
        reviewLater("Why restore the best weights instead of keeping the final weights?"),
        "<p>Restoring best weights returns the checkpoint with the best monitored result, which may precede the final epoch.</p><ul><li><strong>Patience window:</strong> Training can continue after the best epoch.</li><li><strong>Selection:</strong> The final weights can be worse than an earlier checkpoint.</li><li><strong>Configuration:</strong> Set restore_best_weights=True explicitly when using this Keras option.</li></ul><p><strong>Remember:</strong> Last trained is not always best validated.</p>"
      ],
      [
        reviewLater("How is early stopping different from reducing the learning rate?"),
        "<p>Early stopping ends training; learning-rate reduction continues training with smaller updates.</p><ul><li><strong>Early stopping:</strong> Stop after the monitored metric stalls.</li><li><strong>Learning-rate reduction:</strong> Lower the update size to allow further refinement.</li><li><strong>Combination:</strong> Give the lower learning rate time to help before stopping.</li></ul><div class=\"table-wrap\"><table><thead><tr><th scope=\"col\">Concept / approach</th><th scope=\"col\">Explanation</th></tr></thead><tbody><tr><th scope=\"row\">Early stopping</th><td><strong>ends training</strong> when the monitored metric stalls.</td></tr><tr><th scope=\"row\">Learning-rate reduction</th><td>makes smaller updates and <strong>allows training to continue</strong>. These can be combined; give the reduced learning rate enough time to affect <strong>validation performance</strong> before stopping.</td></tr></tbody></table></div><p><strong>Remember:</strong> Stopping ends the run; rate reduction changes how it continues.</p>"
      ],
      [
        reviewLater("How do I apply early stopping to a small Keras network?"),
        "<p>Apply early stopping by passing a configured callback to model fitting.</p><ol><li><strong>Prepare:</strong> Split training and validation data and fit scaling only on training data.</li><li><strong>Configure:</strong> Monitor validation loss with a suitable patience and best-weight restoration.</li><li><strong>Fit:</strong> Set a maximum epoch budget and pass the callback with validation data.</li></ol><pre><code class=\"language-python\">import keras\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nkeras.utils.set_random_seed(42)\nX, y = make_classification(\n    n_samples=800, n_features=20, random_state=42)\nX_train, X_val, y_train, y_val = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\nscaler = StandardScaler().fit(X_train)\nX_train = scaler.transform(X_train)\nX_val = scaler.transform(X_val)\n\nmodel = keras.Sequential([\n    keras.Input(shape=(20,)),\n    keras.layers.Dense(32, activation=\"relu\"),\n    keras.layers.Dense(16, activation=\"relu\"),\n    keras.layers.Dense(1, activation=\"sigmoid\"),\n])\nmodel.compile(optimizer=keras.optimizers.Adam(learning_rate=1e-3),\n              loss=\"binary_crossentropy\")\nstop = keras.callbacks.EarlyStopping(\n    monitor=\"val_loss\", mode=\"min\", patience=5,\n    min_delta=1e-4, restore_best_weights=True)\nhistory = model.fit(\n    X_train, y_train, validation_data=(X_val, y_val),\n    batch_size=32, epochs=100, callbacks=[stop], verbose=0)\nprint(\"Epochs run:\", len(history.history[\"loss\"]))</code></pre><p><strong>Remember:</strong> Monitor held-out validation performance and restore the best checkpoint.</p><p><a href=\"https://keras.io/api/callbacks/early_stopping/\" target=\"_blank\" rel=\"noopener noreferrer\">Reference: Keras EarlyStopping</a></p>"
      ]
    ]
  }
];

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
  heading.innerHTML = `<span class="topic-number">0${index + 1}</span>${topic.title}`;
  section.setAttribute('aria-labelledby', heading.id);
  section.append(heading);
  for (const [question, answer] of topic.questions) {
    const detail = document.createElement('details');
    number++;
    detail.innerHTML = `<summary><span class="q-number">${String(number).padStart(2, '0')}</span><span>${question}</span></summary><div class="answer">${answer}</div>`;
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

// Deferred KaTeX scripts execute before this file, after the HTML is parsed.
if (typeof renderMathInElement === 'function') {
  renderMathInElement(document.querySelector('main'), {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ],
    throwOnError: false
  });
} else {
  document.querySelector('#math-status').hidden = false;
}
