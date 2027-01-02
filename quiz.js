(() => {
  'use strict';
  const phases = window.RECALL_ROADMAP.phases;
  const $ = id => document.getElementById(id);
  // textContent only: generated text often contains code such as <div> or a < b.
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const phaseSelect = $('phase'), chapterSelect = $('chapter'), status = $('status'), result = $('result');
  for (const p of phases) {
    phaseSelect.add(new Option(p.id === 'capstone' ? p.title : `Phase ${p.id} — ${p.title}`, p.id));
  }
  const fillChapters = () => {
    const phase = phases.find(p => String(p.id) === phaseSelect.value);
    chapterSelect.replaceChildren(...phase.chapters.map(c => new Option(c.title, c.id)));
  };
  phaseSelect.addEventListener('change', fillChapters);

  // Remember the last selection.
  const fields = ['phase', 'chapter', 'count', 'difficulty', 'language'];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('recall.quiz.v1')) || {}; } catch { /* ignore */ }
  const restore = id => { if ([...$(id).options].some(o => o.value === saved[id])) $(id).value = saved[id]; };
  restore('phase'); fillChapters(); fields.slice(1).forEach(restore);

  const showStatus = (text, isError = false) => {
    status.hidden = !text;
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  };

  // Starts an empty quiz and returns a function that adds one question card to it.
  function startQuiz(title) {
    let answered = 0, correct = 0, total = 0;
    const score = el('p', 'quiz-card quiz-score');
    const updateScore = () => {
      score.textContent = `${title}: ${correct} / ${total} correct (${answered} answered)`;
    };
    result.replaceChildren(score);
    return q => {
      const number = total++;
      const card = el('article', 'quiz-card');
      const explain = el('p', 'quiz-explain');
      explain.hidden = true;
      const buttons = q.options.map((option, i) => {
        const button = el('button', 'quiz-option', `${'ABCD'[i]}.  ${option}`);
        button.type = 'button';
        button.onclick = () => {
          const right = i === q.answerIndex;
          answered++;
          if (right) correct++;
          buttons.forEach(b => { b.disabled = true; });
          buttons[q.answerIndex].classList.add('is-correct');
          if (!right) button.classList.add('is-wrong');
          explain.textContent = `${right ? 'Correct.' : `Wrong, sahi answer ${'ABCD'[q.answerIndex]} hai.`} ${q.explanation}`;
          explain.hidden = false;
          updateScore();
        };
        return button;
      });
      card.append(el('h2', '', `${number + 1}. ${q.question}`), ...buttons, explain);
      score.before(card);
      updateScore();
    };
  }

  // Calls onMessage for each line of the server's response as it arrives.
  async function readLines(response, onMessage) {
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return;
      const lines = (buffer + value).split('\n');
      buffer = lines.pop();
      lines.filter(Boolean).forEach(line => onMessage(JSON.parse(line)));
    }
  }

  $('setup').addEventListener('submit', async event => {
    event.preventDefault();
    const input = Object.fromEntries(fields.map(id => [id, $(id).value]));
    try { localStorage.setItem('recall.quiz.v1', JSON.stringify(input)); } catch { /* ignore */ }

    const button = $('generate');
    button.disabled = true;
    result.replaceChildren();
    showStatus('Questions ban rahe hain, thoda wait karo...');
    const noServer = 'Quiz server nahi chal raha. Project folder mein "node server.js" chalao aur http://localhost:8080/quiz.html kholo.';
    try {
      if (location.protocol === 'file:') throw new Error(noServer);
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseId: input.phase, chapterId: input.chapter, count: Number(input.count), difficulty: input.difficulty, language: input.language })
      }).catch(() => { throw new Error(noServer); });
      if (!response.ok) {
        const data = await response.json().catch(() => { throw new Error(noServer); });
        throw new Error(data.error);
      }
      let add, total = 0, ready = 0, finished = false;
      await readLines(response, message => {
        if (message.type === 'title') { add = startQuiz(message.title); total = message.total; }
        else if (message.type === 'question') { add(message.question); showStatus(`${++ready} / ${total} questions ready...`); }
        else if (message.type === 'done') finished = true;
        else if (message.type === 'error') throw new Error(message.error);
      }).catch(error => {
        throw error instanceof TypeError ? new Error('Connection beech mein toot gaya. Dobara generate karo.') : error;
      });
      if (!finished) throw new Error('Quiz poora nahi aaya. Dobara generate karo.');
      showStatus('');
    } catch (error) {
      showStatus(error.message, true);
    } finally {
      button.disabled = false;
    }
  });
})();
