const topics = [
    {
        "title":  "16.4 — Reinforcement Learning for LLMs",
        "questions":  [
                          [
                              "How does reinforcement learning apply to LLM training, and how do states, actions, policies, and rewards map to text generation?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How does the complete RLHF pipeline work, from supervised fine-tuning and human preference collection to reward modeling and PPO?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How is a reward model trained using chosen and rejected responses?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How does PPO use reward scores, advantage estimation, and KL divergence penalties to optimize an LLM?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "What is Direct Preference Optimization (DPO), and how does it optimize human preferences without a separate reward model or an explicit RL training loop?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "What is Reinforcement Learning from AI Feedback (RLAIF), and how does it differ from RLHF?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "What is Constitutional AI, and how does it use predefined principles, self-critique, and AI feedback to align models?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How do Process Reward Models (PRMs) and Outcome Reward Models (ORMs) differ in evaluating reasoning?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "What is Reinforcement Learning with Verifiable Rewards (RLVR), and how does it improve mathematical, coding, and reasoning capabilities?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How does GRPO enable reasoning-oriented model training, as demonstrated by DeepSeek-R1?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "What are reward hacking, reward model overoptimization, policy collapse, and reward sparsity, and how can they be mitigated?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ],
                          [
                              "How can reinforcement learning train AI agents to improve tool selection, planning, and multi-step task execution?",
                              "\u003cp\u003e\u003cem\u003eAnswer coming soon.\u003c/em\u003e\u003c/p\u003e"
                          ]
                      ]
    }
];

function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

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
  heading.innerHTML = `<span class="topic-number">${String(index + 1).padStart(2, '0')}</span>${escapeText(topic.title)}`;
  section.setAttribute('aria-labelledby', heading.id);
  section.append(heading);
  for (const [question, answer] of topic.questions) {
    const detail = document.createElement('details');
    number++;
    const isDoLater = /\(do later\)/i.test(question);
    if (isDoLater) {
      detail.style.borderColor = '#dc2626';
      detail.style.background = '#fef2f2';
    }
    detail.innerHTML = `<summary${isDoLater ? ' style="color:#b91c1c;"' : ''}><span class="q-number"${isDoLater ? ' style="background:#fee2e2;color:#b91c1c;"' : ''}>${String(number).padStart(2, '0')}</span><span>${escapeText(question)}</span></summary><div class="answer">${answer}</div>`;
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