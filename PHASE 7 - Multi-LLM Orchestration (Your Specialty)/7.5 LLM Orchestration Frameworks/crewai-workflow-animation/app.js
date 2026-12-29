(() => {
  const root = document.getElementById('crew-demo');
  if (!root) return;
  const q = (s) => root.querySelector(s);
  const agents = ['researcher', 'writer'].map(name => {
    const el = q('[data-agent="' + name + '"]');
    return {el, status: el.querySelector('[data-status]'), progress: el.querySelector('[data-progress]'), detail: el.querySelector('[data-detail]')};
  });
  const play = q('[data-play]'), reset = q('[data-reset]');
  const connectors = ['context','report'].map(name => q('[data-connector="' + name + '"]'));
  const report = q('[data-report]'), live = q('[data-live]');
  const duration = 9000;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let elapsed = 0, playing = false, last = null, frame = null;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  function updateAgent(agent, t, start, end, pending, active, done) {
    const p = clamp((t - start) / (end - start));
    const state = t >= end ? 'done' : t >= start && (t > 0 || playing) ? 'running' : 'waiting';
    agent.el.dataset.state = state;
    agent.status.textContent = state === 'done' ? '✓ Complete' : state === 'running' ? (playing ? '● Running' : 'Ⅱ Paused') : 'Waiting';
    agent.progress.style.width = (p * 100) + '%';
    agent.detail.textContent = state === 'done' ? done : state === 'running' ? active[Math.min(active.length - 1, Math.floor(p * active.length))] : pending;
  }
  function updateConnector(el, start, end) {
    const state = elapsed >= end ? 'done' : elapsed >= start ? 'running' : 'waiting';
    el.dataset.state = state;
    el.querySelector('.cw-packet').style.transform = 'translateY(' + (reduceMotion ? 8 : clamp((elapsed - start) / (end - start)) * 18) + 'px)';
  }
  function render() {
    updateAgent(agents[0], elapsed, 0, 3300, 'Ready to start', ['Analyzing the task…','Collecting market insights…','Preparing research findings…'], 'Research findings ready');
    updateConnector(connectors[0], 3300, 4500);
    q('[data-context]').textContent = elapsed >= 4500 ? '✓ Research context received' : elapsed >= 3300 ? 'Passing research context…' : 'Research output passed as context';
    updateAgent(agents[1], elapsed, 4500, 7800, 'Awaiting research context', ['Reading research context…','Drafting structured report…','Reviewing final response…'], 'Report drafted successfully');
    updateConnector(connectors[1], 7800, 9000);
    const complete = elapsed >= duration;
    report.dataset.state = complete ? 'done' : 'waiting';
    q('[data-report-state]').textContent = complete ? '✓ Complete' : 'Pending';
    q('[data-report-content]').hidden = !complete;
    const progress = Math.round(elapsed / duration * 100);
    q('[data-overall]').style.width = progress + '%';
    q('.cw-overall').setAttribute('aria-valuenow',progress);
    q('[data-clock]').textContent = (elapsed / 1000).toFixed(1) + 's / 9.0s';
    const status = complete ? 'Workflow completed' : elapsed === 0 && !playing ? 'Ready to execute' : !playing ? 'Workflow paused' : elapsed < 3300 ? 'Researcher working' : elapsed < 4500 ? 'Passing context to writer' : elapsed < 7800 ? 'Writer working' : 'Delivering final output';
    if (live.textContent !== status) live.textContent = status;
    play.textContent = playing ? 'Ⅱ Pause' : complete ? '↻ Replay' : elapsed ? '▶ Resume' : '▶ Run crew';
  }
  function tick(now) {
    if (!playing) return;
    if (last !== null) elapsed = Math.min(duration, elapsed + Math.max(0, now - last));
    last = now;
    if (elapsed >= duration) { playing = false; last = null; frame = null; }
    render();
    if (playing) frame = requestAnimationFrame(tick);
  }
  function pause() { playing = false; if (frame !== null) cancelAnimationFrame(frame); frame = null; last = null; }
  play.addEventListener('click', () => {
    if (playing) { pause(); render(); return; }
    if (elapsed >= duration) elapsed = 0;
    playing = true; last = null; render(); frame = requestAnimationFrame(tick);
  });
  reset.addEventListener('click', () => { pause(); elapsed = 0; render(); });
  render();
})();
