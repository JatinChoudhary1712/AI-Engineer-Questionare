const topics = [
  {
    "title": "7.5.1 LangChain (7 Questions)",
    "questions": [
      [
        "What is LangChain, what problem does it solve, and why use it instead of directly calling an LLM API?",
        "<p><strong>1. Definition:</strong> <strong>LangChain</strong> is an open-source framework for developing LLM-powered applications by connecting language models with external data, prompts, tools and application workflows. It provides standardized components so developers don't have to build everything from scratch.</p><p><strong>2. Analogy:</strong> Imagine an LLM as an intelligent employee:</p><ul><li><strong>LLM:</strong> The brain that understands and generates responses.</li><li><strong>LangChain:</strong> The infrastructure that connects the employee to databases, documents, tools and other services.</li></ul><p>LangChain helps transform an LLM into a functional AI application.</p><p><strong>3. What problem does LangChain solve?</strong><br/>Directly calling an LLM API is simple, but building a production-grade AI application introduces additional complexity.</p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Problem</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">LangChain solution</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Managing dynamic prompts</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Prompt templates</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Connecting external data</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Retrievers and document loaders</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Switching LLM providers</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Standardized model interfaces</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Executing external functions</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Tool calling</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Managing conversation history</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Message history and state management</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Extracting structured responses</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Structured output and output parsers</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Building multi-step workflows</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Chains and agent integrations</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Monitoring LLM applications</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">LangSmith integration</td></tr></tbody></table></div><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:14px 0;color:#0f172a;text-align:center;\"><div style=\"text-align:left;font-weight:700;font-size:13.5px;margin-bottom:8px;\">Direct LLM API</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13.5px;\">User Query</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:9px;padding:9px 16px;font-weight:700;font-size:13.5px;color:#ffffff;\">LLM API</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13.5px;\">Response</div><hr style=\"border:none;border-top:1px solid #e2e8f0;margin:16px 0;\"/><div style=\"text-align:left;font-weight:700;font-size:13.5px;margin-bottom:8px;\">LangChain-based RAG application</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13.5px;\">User Query</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f0fdfa;border:1.5px solid #0d9488;border-radius:12px;padding:12px 14px;\"><div style=\"font-weight:700;font-size:13.5px;color:#0f766e;margin-bottom:8px;\">LangChain</div><div style=\"background:#ffffff;border:1px solid #99f6e4;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Retriever → Vector Database</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #99f6e4;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Prompt + Retrieved Context</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#2563eb;border:1px solid #1d4ed8;border-radius:8px;padding:8px;font-weight:700;font-size:13px;color:#ffffff;\">LLM API</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #99f6e4;border-radius:8px;padding:8px;font-weight:600;font-size:13px;\">Output Parser</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 16px;font-weight:600;font-size:13.5px;\">Response</div></div><div style=\"background:#fffbeb;border-left:4px solid #f59e0b;border-radius:8px;padding:11px 14px;margin:12px 0;color:#78350f;\"><strong>Important:</strong> LangChain does not provide any fundamental capability that cannot be implemented using direct LLM APIs. It primarily reduces development effort through abstractions, integrations and reusable components.</div>"
      ],
      [
        "What are chains, agents, tools, and memory in LangChain, and how do they work together?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do LLM chains, sequential chains, conversational chains, and retrieval chains work?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does LangChain manage conversation history, short-term memory, and long-term memory?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do LangChain agents select, execute, and handle failures in tools?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is LCEL, and how do Runnables support sequential execution, parallel execution, batching, and streaming?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does LangSmith help with tracing, debugging, evaluation, latency, and token consumption monitoring?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "7.5.2 LangGraph (8 Questions)",
    "questions": [
      [
        "What is LangGraph, what does it add over LangChain, and when should you use it?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do nodes, edges, shared state, and state reducers work in LangGraph?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does LangGraph support conditional branching, parallel execution, cyclic workflows, and retries?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you build multi-agent workflows using supervisor patterns, agent handoffs, and subgraphs?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does human-in-the-loop work using interrupts, approvals, and workflow resumption?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do persistence, checkpointing, thread IDs, and durable execution work?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does LangGraph manage memory across executions and conversations?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does streaming work in LangGraph?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "7.5.3 LlamaIndex (4 Questions)",
    "questions": [
      [
        "What is LlamaIndex, and how does it simplify building RAG applications?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do data connectors, documents, nodes, chunking, and ingestion pipelines work?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do vector, summary, and knowledge graph indexes differ, and how do retrievers and query engines use them?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does LlamaIndex handle complex queries through sub-question decomposition, and when should you choose it over LangChain?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "7.5.4 CrewAI (3 Questions)",
    "questions": [
      [
        "What is CrewAI, and how do agents, roles, goals, backstories, tasks, and crews work together?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does CrewAI handle task decomposition, delegation, tool integration, and sequential versus hierarchical execution?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "What is the difference between CrewAI Crews and Flows, and when should you choose CrewAI over LangGraph?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "7.5.5 AutoGen (3 Questions)",
    "questions": [
      [
        "What is AutoGen, and how do AssistantAgent, UserProxyAgent, and conversation-driven multi-agent systems work?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do group chats, agent selection, code execution, and human intervention work in AutoGen?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How does AutoGen differ from LangGraph and CrewAI, and when should you use it?",
        "<p><em>Answer coming soon.</em></p>"
      ]
    ]
  },
  {
    "title": "7.5.6 Production Architecture (3 Questions)",
    "questions": [
      [
        "How do you choose between direct LLM APIs, LangChain, LangGraph, LlamaIndex, CrewAI, and AutoGen for a production application?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you make an LLM orchestration workflow reliable through retries, timeouts, checkpointing, error handling, and human approval?",
        "<p><em>Answer coming soon.</em></p>"
      ],
      [
        "How do you test, evaluate, monitor, and optimize a production multi-agent system?",
        "<p><em>Answer coming soon.</em></p>"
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
