(() => {
  'use strict';

  // Pure N-gram logic
  const tokenize = (text) => text.trim().split(/\s+/).filter(Boolean);

  const computeWindows = (tokens, n) => {
    if (!tokens.length || n < 1 || n > tokens.length) return [];
    const windows = [];
    for (let i = 0; i <= tokens.length - n; i++) {
      windows.push({
        index: i,
        start: i,
        end: i + n - 1,
        gram: tokens.slice(i, i + n).join(' ')
      });
    }
    return windows;
  };

  const computeCount = (totalTokens, n) => Math.max(0, totalTokens - n + 1);

  // State
  const state = {
    text: 'I love machine learning',
    n: 2,
    isCustom: false,
    activeStep: -1, // -1 means show all windows equally
    playing: false,
    speedMs: 850,
    timerId: null
  };

  // Elements
  const sentenceInput = document.getElementById('sentence-input');
  const tabButtons = [...document.querySelectorAll('.tab-btn')];
  const customWrap = document.getElementById('custom-n-wrap');
  const customInput = document.getElementById('custom-n-input');
  const btnPlay = document.getElementById('btn-play');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnReset = document.getElementById('btn-reset');
  const speedSelect = document.getElementById('speed-select');
  const windowsList = document.getElementById('windows-list');
  const stepIndicator = document.getElementById('step-indicator');
  const ngramChips = document.getElementById('ngram-chips');
  const statTokens = document.getElementById('stat-tokens');
  const statNgrams = document.getElementById('stat-ngrams');
  const formulaTotal = document.getElementById('formula-total');
  const formulaExpr = document.getElementById('formula-expr');

  // Sync embedded state, parent theme, and auto-resize iframe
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

  const stopPlayback = () => {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.playing = false;
    btnPlay.textContent = 'Play';
  };

  const getData = () => {
    const tokens = tokenize(state.text);
    const n = Math.max(1, Math.floor(Number(state.n) || 1));
    const windows = computeWindows(tokens, n);
    const total = computeCount(tokens.length, n);
    return { tokens, n, windows, total };
  };

  const render = () => {
    const { tokens, n, windows, total } = getData();

    statTokens.textContent = String(tokens.length);
    statNgrams.textContent = String(total);
    formulaTotal.textContent = String(total);
    formulaExpr.textContent = `max(0, ${tokens.length} − ${n} + 1) = ${total}`;

    if (state.activeStep >= windows.length) {
      state.activeStep = windows.length ? windows.length - 1 : -1;
    }

    stepIndicator.textContent =
      windows.length === 0
        ? '0 windows'
        : state.activeStep === -1
          ? `Showing all ${windows.length} windows`
          : `Step ${state.activeStep + 1} of ${windows.length}`;

    windowsList.replaceChildren();
    if (!tokens.length) {
      const msg = document.createElement('div');
      msg.className = 'empty-notice';
      msg.textContent = 'Enter a sentence above to generate tokens and sliding windows.';
      windowsList.append(msg);
    } else if (!windows.length) {
      const msg = document.createElement('div');
      msg.className = 'empty-notice';
      msg.textContent = `N (${n}) is larger than the number of tokens (${tokens.length}). Reduce N or add more words.`;
      windowsList.append(msg);
    } else {
      windows.forEach((win, idx) => {
        const row = document.createElement('div');
        row.className = 'window-row';
        if (state.activeStep !== -1) {
          row.classList.add(idx === state.activeStep ? 'is-current' : 'is-dimmed');
        }

        const strip = document.createElement('div');
        strip.className = 'tokens-strip';
        tokens.forEach((tok, tokIdx) => {
          const box = document.createElement('span');
          box.className = 'token-box';
          if (tokIdx >= win.start && tokIdx <= win.end) {
            box.classList.add('is-active');
          }
          box.textContent = tok;
          strip.append(box);
        });

        const caption = document.createElement('div');
        caption.className = 'window-caption';
        caption.innerHTML = `Window ${idx + 1}: <strong>${escapeHtml(win.gram)}</strong>`;

        row.append(strip, caption);
        windowsList.append(row);
      });
    }

    ngramChips.replaceChildren();
    if (!windows.length) {
      const none = document.createElement('span');
      none.className = 'step-indicator';
      none.textContent = 'No N-grams generated.';
      ngramChips.append(none);
    } else {
      windows.forEach((win) => {
        const chip = document.createElement('span');
        chip.className = 'ngram-chip';
        chip.textContent = win.gram;
        ngramChips.append(chip);
      });
    }

    btnPrev.disabled = windows.length === 0;
    btnNext.disabled = windows.length === 0;
    btnPlay.disabled = windows.length === 0;
    requestAnimationFrame(syncEmbedHeight);
  };

  const escapeHtml = (str) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const stepNext = () => {
    const { windows } = getData();
    if (!windows.length) return;
    if (state.activeStep === -1) {
      state.activeStep = 0;
    } else if (state.activeStep < windows.length - 1) {
      state.activeStep += 1;
    } else if (state.playing) {
      stopPlayback();
      return;
    } else {
      state.activeStep = 0;
    }
    render();
  };

  const stepPrev = () => {
    const { windows } = getData();
    if (!windows.length) return;
    stopPlayback();
    state.activeStep = state.activeStep <= 0 ? windows.length - 1 : state.activeStep - 1;
    render();
  };

  const startPlayback = () => {
    const { windows } = getData();
    if (!windows.length) return;
    if (state.activeStep >= windows.length - 1 || state.activeStep === -1) {
      state.activeStep = 0;
      render();
    }
    state.playing = true;
    btnPlay.textContent = 'Pause';
    state.timerId = setInterval(stepNext, state.speedMs);
  };

  // Events
  sentenceInput.addEventListener('input', () => {
    state.text = sentenceInput.value;
    state.activeStep = -1;
    stopPlayback();
    render();
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopPlayback();
      state.activeStep = -1;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      const val = btn.dataset.n;
      if (val === 'custom') {
        state.isCustom = true;
        customWrap.hidden = false;
        state.n = Math.max(1, Math.min(20, Number(customInput.value) || 4));
      } else {
        state.isCustom = false;
        customWrap.hidden = true;
        state.n = Number(val);
      }
      render();
    });
  });

  customInput.addEventListener('input', () => {
    if (!state.isCustom) return;
    stopPlayback();
    state.activeStep = -1;
    state.n = Math.max(1, Math.min(20, Number(customInput.value) || 1));
    render();
  });

  btnPlay.addEventListener('click', () => {
    if (state.playing) stopPlayback();
    else startPlayback();
  });

  btnNext.addEventListener('click', () => {
    stopPlayback();
    stepNext();
  });

  btnPrev.addEventListener('click', stepPrev);

  btnReset.addEventListener('click', () => {
    stopPlayback();
    state.activeStep = -1;
    render();
  });

  speedSelect.addEventListener('change', () => {
    state.speedMs = Number(speedSelect.value) || 850;
    if (state.playing) {
      stopPlayback();
      startPlayback();
    }
  });

  render();
})();
