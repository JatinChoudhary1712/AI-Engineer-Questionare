// Runs in the document head so a saved theme is applied before content paints.
(() => {
  'use strict';
  // Preserve saved progress when the first four neural-network questions are reorganized.
  try {
    const migrationKey='recall.neuron-questions.v1';
    if(!localStorage.getItem(migrationKey)) {
      const oldTitles=['What are a neuron, a perceptron, and a multilayer perceptron (MLP)?','What is an artificial neuron?','What is a perceptron?','What is an MLP, and what do hidden layers do?'];
      const newTitles=['What is the difference between an artificial neuron, a perceptron, and an MLP?',oldTitles[1],oldTitles[2],'What is a multilayer perceptron (MLP)?'];
      const hash=text=>{let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return(h>>>0).toString(36);};
      for(const storageKey of ['recall.reviewed.v1','recall.bookmarks.v1']) {
        const raw=localStorage.getItem(storageKey);if(!raw)continue;const values=JSON.parse(raw);
        if(!values||typeof values!=='object'||Array.isArray(values))continue;
        oldTitles.forEach((title,i)=>{const oldKey='4.1:'+hash(title),newKey='4.1:'+hash(newTitles[i]);if(values[oldKey]===true){values[newKey]=true;if(oldKey!==newKey)delete values[oldKey];}});
        localStorage.setItem(storageKey,JSON.stringify(values));
      }
      const position=JSON.parse(localStorage.getItem('recall.position.v1')||'null');
      if(position?.chapterId==='4.1') {
        const index=position.question?oldTitles.indexOf(position.question):['question-01','question-02','question-03','question-04'].indexOf(position.questionId);
        if(index>=0){position.questionId=['question-04','question-01','question-02','question-03'][index];position.question=newTitles[index];localStorage.setItem('recall.position.v1',JSON.stringify(position));}
      }
      localStorage.setItem(migrationKey,'done');
    }
  } catch { /* Reading remains available if storage is disabled or malformed. */ }
  // Keep reviews, bookmarks, and resume aligned with the expanded activation notes.
  try {
    if(!localStorage.getItem('recall.activation-questions.v1')) {
      const mapping=[{"oldQuestion":"What are activation functions, and what are the basic differences between Sigmoid, Tanh, ReLU, GELU, and SwiGLU?","newQuestion":"What are activation functions, and why are they needed in neural networks?","oldId":"question-05","newId":"question-05"},{"oldQuestion":"What is the sigmoid activation function?","newQuestion":"What is the Sigmoid activation function, and what are its mathematical properties and limitations?","oldId":"question-06","newId":"question-07"},{"oldQuestion":"What is the tanh activation function?","newQuestion":"What is the Tanh activation function, and how does it differ from Sigmoid?","oldId":"question-07","newId":"question-08"},{"oldQuestion":"What is ReLU?","newQuestion":"What is the ReLU activation function, how does it work, and what is the Dying ReLU problem?","oldId":"question-08","newId":"question-09"},{"oldQuestion":"What is GELU?","newQuestion":"What is GELU, and how does its behaviour differ from ReLU?","oldId":"question-09","newId":"question-10"},{"oldQuestion":"What is SwiGLU?","newQuestion":"What is SwiGLU, and how does its gated mechanism work?","oldId":"question-10","newId":"question-11"}];
      const hash=text=>{let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return(h>>>0).toString(36);};
      for(const storageKey of ['recall.reviewed.v1','recall.bookmarks.v1']) {
        const raw=localStorage.getItem(storageKey);if(!raw)continue;const values=JSON.parse(raw);if(!values||typeof values!=='object'||Array.isArray(values))continue;
        for(const item of mapping){const oldKey='4.1:'+hash(item.oldQuestion),newKey='4.1:'+hash(item.newQuestion);if(values[oldKey]===true){values[newKey]=true;if(oldKey!==newKey)delete values[oldKey];}}
        localStorage.setItem(storageKey,JSON.stringify(values));
      }
      const position=JSON.parse(localStorage.getItem('recall.position.v1')||'null');
      if(position?.chapterId==='4.1') {
        const match=mapping.find(item=>position.question?item.oldQuestion===position.question:item.oldId===position.questionId);
        if(match){position.questionId=match.newId;position.question=match.newQuestion;}
        else {const number=Number(position.questionId?.replace('question-',''));if(number>=11&&number<=20)position.questionId='question-'+String(number+4).padStart(2,'0');}
        localStorage.setItem('recall.position.v1',JSON.stringify(position));
      }
      localStorage.setItem('recall.activation-questions.v1','done');
    }
  } catch { /* Keep learning available when storage is unavailable. */ }
  window.RecallQuestionProgress = (values, questions) => {
    for (const {key, previousKey} of questions || []) {
      if (previousKey && values[previousKey] === true) {
        values[key] = true;
        delete values[previousKey];
      }
    }
    return values;
  };
  const key = 'recall.theme.v1';
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'dark' || value === 'light' || value === 'eye' || value === 'system';
  let selected = 'system';
  try {
    const stored = localStorage.getItem(key);
    if (valid(stored)) selected = stored;
  } catch { /* Use device preference when storage is unavailable. */ }
  const resolve = value => (value === 'dark' || value === 'light' || value === 'eye') ? value : (preference.matches ? 'dark' : 'light');
  const apply = () => {
    const resolved = resolve(selected);
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themeMode = selected;
    document.documentElement.style.colorScheme = resolved === 'dark' ? 'dark' : 'light';
    window.dispatchEvent(new Event('recall:theme'));
  };
  let activeTransition = null;
  window.RecallTheme = {
    get current() { return document.documentElement.dataset.theme; },
    get mode() { return selected; },
    set(value, originEl) {
      if (!valid(value)) return;
      const prevResolved = document.documentElement.dataset.theme;
      const nextResolved = resolve(value);
      const commit = () => {
        selected = value;
        try { localStorage.setItem(key, value); } catch { /* The selection still works for this visit. */ }
        apply();
      };
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || prevResolved === nextResolved || typeof document.startViewTransition !== 'function') {
        if (activeTransition) { try { activeTransition.skipTransition(); } catch {} activeTransition = null; }
        commit();
        return;
      }
      if (activeTransition) {
        try { activeTransition.skipTransition(); } catch {}
        activeTransition = null;
      }
      const target = originEl || document.querySelector('.topbar-theme') || document.activeElement;
      let x = window.innerWidth / 2;
      let y = 0;
      if (target && typeof target.getBoundingClientRect === 'function') {
        const rect = target.getBoundingClientRect();
        if (rect.width > 0 || rect.height > 0) {
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        }
      }
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const transition = document.startViewTransition(() => {
        commit();
      });
      activeTransition = transition;
      transition.finished.finally(() => {
        if (activeTransition === transition) activeTransition = null;
      });
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 550,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      }).catch(() => {});
    }
  };
  preference.addEventListener('change', () => { if (selected === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    selected = valid(event.newValue) ? event.newValue : 'system';
    apply();
  });
  apply();

  // Global font-size adjuster (A- / reset / A+), saved across pages.
  const fsKey = 'recall.fontScale.v1';
  const fsMin = 70;
  const fsMax = 130;
  const fsStep = 5;
  let fontScale = 100;
  try {
    const saved = Number(localStorage.getItem(fsKey));
    if (Number.isFinite(saved) && saved >= fsMin && saved <= fsMax) fontScale = saved;
  } catch { /* Default to 100% if storage is unavailable. */ }

  const scaleElementFonts = () => {
    const ratio = fontScale / 100;
    document.documentElement.style.fontSize = fontScale === 100 ? '' : `${fontScale}%`;
    const scope = document.querySelectorAll('body *:not(#recall-fs-widget):not(#recall-fs-widget *):not(svg):not(svg *)');
    scope.forEach(el => {
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      if (!el.dataset.recallBaseFs) {
        // Only record elements that actually declare an inline font-size or sit inside .answer
        const hasInline = el.style && el.style.fontSize;
        if (!hasInline) return;
        const px = parseFloat(getComputedStyle(el).fontSize);
        if (Number.isFinite(px) && px > 0) el.dataset.recallBaseFs = String(px);
      }
      if (el.dataset.recallBaseFs) {
        el.style.fontSize = fontScale === 100
          ? `${el.dataset.recallBaseFs}px`
          : `${(parseFloat(el.dataset.recallBaseFs) * ratio).toFixed(2)}px`;
      }
    });
  };

  const applyFontScale = () => {
    document.documentElement.style.zoom = '';
    scaleElementFonts();
    const label = document.getElementById('recall-fs-label');
    if (label) label.textContent = `${fontScale}%`;
  };
  applyFontScale();

  const mountFontControls = () => {
    if (document.getElementById('recall-fs-widget')) return;
    const bar = document.createElement('div');
    bar.id = 'recall-fs-widget';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Text size controls');
    bar.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:9999;display:inline-flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(15,23,42,0.88);color:#f8fafc;border:1px solid rgba(148,163,184,0.35);box-shadow:0 4px 16px rgba(15,23,42,0.22);backdrop-filter:blur(8px);font-family:system-ui,-apple-system,sans-serif;font-size:12px;line-height:1;';

    const mkBtn = (text, title, onClick) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = text;
      btn.title = title;
      btn.style.cssText = 'border:none;background:transparent;color:#f8fafc;font:inherit;font-weight:700;padding:6px 10px;border-radius:999px;cursor:pointer;transition:background 0.15s ease;';
      btn.addEventListener('mouseenter', () => { btn.style.background = 'rgba(255,255,255,0.16)'; });
      btn.addEventListener('mouseleave', () => { btn.style.background = 'transparent'; });
      btn.addEventListener('click', onClick);
      return btn;
    };

    const setScale = next => {
      fontScale = Math.max(fsMin, Math.min(fsMax, next));
      try { localStorage.setItem(fsKey, String(fontScale)); } catch {}
      applyFontScale();
    };

    const minus = mkBtn('A−', 'Decrease text size', () => setScale(fontScale - fsStep));
    const reset = mkBtn(`${fontScale}%`, 'Reset text size to 100%', () => setScale(100));
    reset.id = 'recall-fs-label';
    reset.style.minWidth = '44px';
    reset.style.fontWeight = '600';
    const plus = mkBtn('A+', 'Increase text size', () => setScale(fontScale + fsStep));

    bar.append(minus, reset, plus);
    (document.querySelector('.recall-sidebar') || document.body).appendChild(bar);
  };

  if (document.body) mountFontControls();
  else document.addEventListener('DOMContentLoaded', () => { mountFontControls(); applyFontScale(); }, { once: true });

  window.addEventListener('storage', event => {
    if (event.key !== fsKey) return;
    const saved = Number(event.newValue);
    fontScale = (Number.isFinite(saved) && saved >= fsMin && saved <= fsMax) ? saved : 100;
    applyFontScale();
  });
})();

// Adds an "i" button to each diagram that says what the diagram shows.
(() => {
  'use strict';
  const CSS = '.dg-hint{display:flex;flex-direction:column;align-items:flex-end;gap:6px;margin:0 0 6px;text-align:left}'
    + '.dg-hint button{width:22px;height:22px;padding:0;border-radius:50%;border:1px solid #d4d4d8;background:#fff;color:#52525b;font:italic 600 13px/1 Georgia,serif;cursor:pointer}'
    + '.dg-hint button:hover,.dg-hint button[aria-expanded="true"]{background:#f4f4f5;color:#09090b}'
    + '.dg-hint p{align-self:stretch;margin:0!important;padding:8px 10px;border:1px solid #e4e4e7;border-radius:8px;background:#f4f4f5;color:#27272a;font:400 12.5px/1.55 Inter,system-ui,sans-serif}'
    + '.dg-hint p[hidden]{display:none}';
  function hint(target, text) {
    if (target.dataset.hinted || !text) return;
    target.dataset.hinted = '1';
    const box = document.createElement('div');
    box.className = 'dg-hint';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'i';
    button.title = 'What this diagram shows';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-expanded', 'false');
    const note = document.createElement('p');
    note.textContent = 'This diagram shows: ' + text;
    note.hidden = true;
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      note.hidden = !note.hidden;
      button.setAttribute('aria-expanded', String(!note.hidden));
    });
    box.append(button, note);
    target.before(box);
  }
  function scan() {
    document.querySelectorAll('svg[role="img"]').forEach(svg => {
      // Skip small icons: real diagrams have a wide viewBox.
      if ((svg.viewBox?.baseVal?.width || 0) < 300) return;
      hint(svg, svg.getAttribute('aria-label') || svg.querySelector('title')?.textContent);
    });
    document.querySelectorAll('.answer iframe[title], .topic-panel-answer iframe[title]').forEach(frame => hint(frame, frame.title));
    document.querySelectorAll('ol.cl-flow').forEach(list => {
      const topic = list.closest('dialog')?.querySelector('h2, h3')?.textContent || 'this topic';
      hint(list, 'the main steps of ' + topic + ', in order from top to bottom.');
    });
  }
  function start() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.append(style);
    let queued = false;
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    };
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
    queue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
