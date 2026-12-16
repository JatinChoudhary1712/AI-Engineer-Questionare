(() => {
  'use strict';

  const MAX_VOCAB = 24;

  // Pure encoding logic
  const buildVocabulary = (text) => {
    const tokens = text.trim().split(/\s+/).filter(Boolean);
    const seen = new Set();
    const vocab = [];
    for (const tok of tokens) {
      if (!seen.has(tok)) {
        seen.add(tok);
        vocab.push(tok);
      }
    }
    const truncated = vocab.length > MAX_VOCAB;
    return {
      vocab: truncated ? vocab.slice(0, MAX_VOCAB) : vocab,
      totalUnique: vocab.length,
      truncated
    };
  };

  const buildOneHotVector = (vocabSize, activeIndex) =>
    Array.from({ length: vocabSize }, (_, idx) => (idx === activeIndex ? 1 : 0));

  const buildIdentityMatrix = (vocabSize) =>
    Array.from({ length: vocabSize }, (_, r) => buildOneHotVector(vocabSize, r));

  const computeStats = (vocabSize) => {
    if (vocabSize === 0) {
      return {
        vocabSize: 0,
        dims: 0,
        active: 0,
        inactive: 0,
        sparsity: '0.0%',
        matrixDims: '0 × 0'
      };
    }
    const totalElements = vocabSize * vocabSize;
    const zeroElements = totalElements - vocabSize;
    const sparsityPct = ((zeroElements / totalElements) * 100).toFixed(1);
    return {
      vocabSize,
      dims: vocabSize,
      active: 1,
      inactive: vocabSize - 1,
      sparsity: `${sparsityPct}%`,
      matrixDims: `${vocabSize} × ${vocabSize}`
    };
  };

  // State
  const state = {
    text: 'I love machine learning',
    selectedToken: 'love'
  };

  // Elements
  const sentenceInput = document.getElementById('ohe-sentence');
  const truncNote = document.getElementById('ohe-trunc-note');
  const statVocabTop = document.getElementById('stat-vocab-top');
  const vocabSummary = document.getElementById('ohe-vocab-summary');
  const vocabGrid = document.getElementById('ohe-vocab-grid');
  const vectorText = document.getElementById('ohe-vector-text');
  const vectorStrip = document.getElementById('ohe-vector-strip');
  const matrixWrap = document.getElementById('ohe-matrix-wrap');
  const stVocab = document.getElementById('st-vocab');
  const stDims = document.getElementById('st-dims');
  const stActive = document.getElementById('st-active');
  const stInactive = document.getElementById('st-inactive');
  const stSparsity = document.getElementById('st-sparsity');
  const stMatrix = document.getElementById('st-matrix');
  const explanation = document.getElementById('ohe-explanation');

  const syncEmbedHeight = () => {
    try {
      if (window.frameElement) {
        window.frameElement.style.height = `${document.documentElement.scrollHeight + 2}px`;
      }
    } catch {}
  };

  if (window.self !== window.top) {
    document.body.classList.add('is-embedded');
    try {
      const syncFromParent = () => {
        const pTheme = window.parent.document.documentElement.dataset.theme;
        if (pTheme) document.documentElement.dataset.theme = pTheme;
      };
      syncFromParent();
      window.parent.addEventListener('recall:theme', syncFromParent);
    } catch {}
  }
  window.addEventListener('resize', syncEmbedHeight);

  const getSnapshot = () => {
    const { vocab, totalUnique, truncated } = buildVocabulary(state.text);
    if (!vocab.length) {
      state.selectedToken = '';
    } else if (!vocab.includes(state.selectedToken)) {
      state.selectedToken = vocab[0];
    }
    const selectedIndex = vocab.indexOf(state.selectedToken);
    const vector = selectedIndex >= 0 ? buildOneHotVector(vocab.length, selectedIndex) : [];
    const matrix = buildIdentityMatrix(vocab.length);
    const stats = computeStats(vocab.length);
    return { vocab, totalUnique, truncated, selectedIndex, vector, matrix, stats };
  };

  const selectToken = (tok) => {
    state.selectedToken = tok;
    render();
  };

  const render = () => {
    const { vocab, totalUnique, truncated, selectedIndex, vector, matrix, stats } = getSnapshot();

    statVocabTop.textContent = String(stats.vocabSize);
    vocabSummary.textContent = `${stats.vocabSize} unique token${stats.vocabSize === 1 ? '' : 's'}`;
    if (truncated) {
      truncNote.hidden = false;
      truncNote.textContent = `Showing first ${MAX_VOCAB} of ${totalUnique} unique tokens to keep the matrix readable.`;
    } else {
      truncNote.hidden = true;
    }

    // Vocabulary buttons
    vocabGrid.replaceChildren();
    if (!vocab.length) {
      const empty = document.createElement('div');
      empty.className = 'ohe-empty';
      empty.textContent = 'Enter a sentence above to build a vocabulary.';
      vocabGrid.append(empty);
    } else {
      vocab.forEach((tok, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ohe-token-btn';
        btn.setAttribute('role', 'option');
        const active = idx === selectedIndex;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-selected', String(active));

        const w = document.createElement('span');
        w.className = 'ohe-token-word';
        w.textContent = tok;

        const i = document.createElement('span');
        i.className = 'ohe-token-idx';
        i.textContent = `idx ${idx}`;

        btn.append(w, i);
        btn.addEventListener('click', () => selectToken(tok));
        vocabGrid.append(btn);
      });
    }

    // One-hot vector strip
    vectorText.textContent = `[${vector.join(', ')}]`;
    vectorStrip.replaceChildren();
    if (!vocab.length) {
      const empty = document.createElement('div');
      empty.className = 'ohe-empty';
      empty.textContent = 'No vector available for empty vocabulary.';
      vectorStrip.append(empty);
    } else {
      vocab.forEach((tok, idx) => {
        const cell = document.createElement('div');
        cell.className = 'ohe-vec-cell';

        const topTok = document.createElement('span');
        topTok.className = 'ohe-vec-tok';
        topTok.textContent = tok;
        topTok.title = tok;

        const valBox = document.createElement('span');
        valBox.className = 'ohe-vec-val';
        const isOne = vector[idx] === 1;
        valBox.classList.toggle('is-one', isOne);
        valBox.textContent = String(vector[idx]);

        const idxEl = document.createElement('span');
        idxEl.className = 'ohe-vec-idx';
        idxEl.textContent = String(idx);

        cell.append(topTok, valBox, idxEl);
        vectorStrip.append(cell);
      });
    }

    // Complete V x V matrix
    matrixWrap.replaceChildren();
    if (!vocab.length) {
      const empty = document.createElement('div');
      empty.className = 'ohe-empty';
      empty.textContent = 'Matrix will appear once tokens are entered.';
      matrixWrap.append(empty);
    } else {
      const table = document.createElement('table');
      table.className = 'ohe-matrix';

      const thead = document.createElement('thead');
      const headRow = document.createElement('tr');
      const corner = document.createElement('th');
      corner.scope = 'col';
      corner.textContent = 'Token \\ Dim';
      headRow.append(corner);
      vocab.forEach((tok, cIdx) => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = `${tok} (${cIdx})`;
        headRow.append(th);
      });
      thead.append(headRow);
      table.append(thead);

      const tbody = document.createElement('tbody');
      vocab.forEach((tok, rIdx) => {
        const tr = document.createElement('tr');
        tr.className = 'ohe-matrix-row';
        tr.tabIndex = 0;
        if (rIdx === selectedIndex) tr.classList.add('is-selected');

        const rowHead = document.createElement('th');
        rowHead.scope = 'row';
        rowHead.textContent = `${tok} [${rIdx}]`;
        tr.append(rowHead);

        matrix[rIdx].forEach((val) => {
          const td = document.createElement('td');
          td.className = val === 1 ? 'ohe-cell-one' : 'ohe-cell-zero';
          td.textContent = String(val);
          tr.append(td);
        });

        tr.addEventListener('click', () => selectToken(tok));
        tr.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectToken(tok);
          }
        });
        tbody.append(tr);
      });
      table.append(tbody);
      matrixWrap.append(table);
    }

    // Statistics
    stVocab.textContent = String(stats.vocabSize);
    stDims.textContent = String(stats.dims);
    stActive.textContent = String(stats.active);
    stInactive.textContent = String(stats.inactive);
    stSparsity.textContent = stats.sparsity;
    stMatrix.textContent = stats.matrixDims;

    // Educational explanation
    if (!vocab.length) {
      explanation.textContent = 'Type a sentence to see how each unique token maps to a binary one-hot vector.';
    } else {
      explanation.textContent = `The token '${state.selectedToken}' is located at index ${selectedIndex} in a vocabulary of ${stats.vocabSize} token${stats.vocabSize === 1 ? '' : 's'}. Therefore, its one-hot vector contains 1 at index ${selectedIndex} and 0 at all other positions.`;
    }

    requestAnimationFrame(syncEmbedHeight);
  };

  sentenceInput.addEventListener('input', () => {
    state.text = sentenceInput.value;
    render();
  });

  render();
})();
