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
        "<p><strong>1. Core components of LangChain</strong></p><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Component</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Purpose</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Analogy</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Chain</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Executes a predefined sequence of operations</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Assembly line</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Agent</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Dynamically decides which action to take</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Decision-maker</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Tool</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Performs a specific external operation</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Employee's equipment</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Memory</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Retains relevant information across interactions</td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Notebook</td></tr></tbody></table></div><p><strong>2. Chains</strong><br/>A chain connects multiple components into a predefined workflow, where the output of one step becomes the input of another.</p><p style=\"font-size:13px;color:#475569;margin-bottom:6px;\"><strong>Example:</strong> Resume analysis system.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:8px 0 14px;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;min-width:230px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Resume Input</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Extract Information</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#ffffff;\">LLM Analysis</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Structured JSON Output</div><div style=\"font-size:12px;color:#64748b;margin-top:8px;\">The developer defines the execution flow in advance.</div></div><p><strong>3. Agents</strong><br/>An agent is an LLM-powered system that dynamically decides which tools to use, what actions to perform and when to return a response. <strong>Example:</strong> AI recruitment assistant.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:8px 0 14px;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 18px;font-weight:600;font-size:13px;\">User Query</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:10px;padding:9px 22px;color:#ffffff;\"><div style=\"font-weight:700;font-size:14px;\">LLM Agent</div><div style=\"font-size:11.5px;opacity:0.9;\">Decides which action to take</div></div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 4px;font-weight:700;color:#64748b;\"><div>↓</div><div>↓</div><div>↓</div></div><div style=\"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;\"><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:9px 6px;font-size:12.5px;font-weight:600;\">🗄️<br/>SQL Tool</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:9px 6px;font-size:12.5px;font-weight:600;\">🔍<br/>Search Tool</div><div style=\"background:#f8fafc;border:1px solid #cbd5e1;border-radius:9px;padding:9px 6px;font-size:12.5px;font-weight:600;\">✉️<br/>Email Tool</div></div><div style=\"font-size:12px;color:#64748b;margin-top:8px;\">Tool results are returned to the agent, which decides its next action.</div></div><p><strong>4. Tools</strong><br/>Tools are callable functions that allow an LLM or agent to interact with external systems and perform operations beyond text generation.</p><ul><li>SQL database query</li><li>Web search</li><li>Calculator</li><li>Email sending</li><li>CRM API</li><li>Document retrieval</li></ul><p><strong>5. Memory</strong><br/>Memory allows an application to retain and retrieve relevant information from previous interactions.</p><ul><li><strong>User:</strong> My name is Jatin.</li><li><strong>User:</strong> What is my name?</li><li><strong>AI:</strong> Your name is Jatin.</li></ul><div style=\"overflow-x:auto;margin:10px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Memory type</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Purpose</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Short-term memory</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Maintains conversation or session context</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>Long-term memory</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Retains information across sessions</td></tr></tbody></table></div><p><strong>6. How They Work Together</strong></p><ul><li><strong>Agent</strong> decides what needs to be done.</li><li><strong>Memory</strong> provides previous conversation context.</li><li><strong>Tool</strong> retrieves candidate data.</li><li><strong>Chain</strong> processes and summarizes the retrieved data.</li></ul><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:12px 0;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;min-width:190px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 16px;font-weight:600;font-size:13px;\">User Query</div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;\"><div style=\"background:#2563eb;border:1.5px solid #1d4ed8;border-radius:9px;padding:8px 16px;color:#ffffff;\"><div style=\"font-weight:700;font-size:13px;\">Agent</div><div style=\"font-size:11px;opacity:0.9;\">Decision-making</div></div><span style=\"font-weight:700;color:#475569;font-size:16px;\">⇄</span><div style=\"background:#0d9488;border:1.5px solid #0f766e;border-radius:9px;padding:8px 16px;color:#ffffff;\"><div style=\"font-weight:700;font-size:13px;\">Memory</div><div style=\"font-size:11px;opacity:0.9;\">Previous context</div></div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 14px;\"><div style=\"font-weight:700;font-size:13px;\">SQL Tool</div><div style=\"font-size:11.5px;color:#475569;\">Fetch matching candidates from database</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"background:#f8fafc;border:1.5px solid #94a3b8;border-radius:10px;padding:12px;\"><div style=\"font-weight:700;font-size:13.5px;margin-bottom:8px;\">Summarization Chain</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:6px;font-size:12.5px;font-weight:600;\">Extract Profiles</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:6px;font-size:12.5px;font-weight:600;\">Generate Summaries</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"background:#ffffff;border:1px solid #cbd5e1;border-radius:7px;padding:6px;font-size:12.5px;font-weight:600;\">Format Results</div></div><div style=\"color:#64748b;font-weight:700;margin:4px 0;\">↓</div><div style=\"display:inline-block;min-width:190px;background:#16a34a;border:1.5px solid #15803d;border-radius:8px;padding:8px 18px;font-weight:700;font-size:13.5px;color:#ffffff;\">Final Response</div></div>"
      ],
      [
        "How do LLM chains, sequential chains, conversational chains, and retrieval chains work?",
        "<p><strong>1. LLM Chain</strong><br/>An LLM chain is a basic workflow that combines a prompt template, an LLM and optionally an output parser to generate a response.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">User Input</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Prompt Template</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#ffffff;\">LLM</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Output Parser</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f0fdf4;border:1.5px solid #22c55e;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#166534;\">Final Response</div></div><p><strong>Example:</strong> Resume summarization.</p><pre><code class=\"language-python\">chain = prompt | llm | output_parser\n\nchain.invoke({\"resume\": resume_text})</code></pre><p><strong>Analogy:</strong> A machine that takes raw material and produces a finished product.</p><p><strong>2. Sequential Chain</strong><br/>A sequential chain connects multiple chains in a predefined order, where the output of one chain becomes the input of the next.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;min-width:240px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Candidate Resume</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:240px;background:#eff6ff;border:1.5px solid #93c5fd;border-radius:9px;padding:8px 14px;\"><div style=\"font-weight:700;font-size:13px;color:#1d4ed8;\">Chain 1</div><div style=\"font-size:12.5px;color:#0f172a;\">Extract skills</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:240px;background:#eff6ff;border:1.5px solid #93c5fd;border-radius:9px;padding:8px 14px;\"><div style=\"font-weight:700;font-size:13px;color:#1d4ed8;\">Chain 2</div><div style=\"font-size:12.5px;color:#0f172a;\">Evaluate candidate</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:240px;background:#eff6ff;border:1.5px solid #93c5fd;border-radius:9px;padding:8px 14px;\"><div style=\"font-weight:700;font-size:13px;color:#1d4ed8;\">Chain 3</div><div style=\"font-size:12.5px;color:#0f172a;\">Generate interview questions</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:240px;background:#f0fdf4;border:1.5px solid #22c55e;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#166534;\">Final Interview Questions</div></div><pre><code class=\"language-python\">chain = extraction_chain | evaluation_chain | question_chain</code></pre><p><strong>Analogy:</strong> A factory assembly line where each worker performs a specific task before passing the product to the next worker.</p><p><strong>Key point:</strong> The execution order is predefined by the developer rather than dynamically decided by an agent.</p><p><strong>3. Conversational Chain</strong><br/>A conversational chain maintains conversation history and uses it alongside the current user query to generate context-aware responses.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;\"><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 16px;font-weight:600;font-size:13px;\">Current Query</div><span style=\"font-weight:700;color:#475569;\">+</span><div style=\"background:#0d9488;border:1.5px solid #0f766e;border-radius:8px;padding:7px 16px;font-weight:700;font-size:13px;color:#ffffff;\">Message History</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Prompt Template</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#ffffff;\">LLM</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Response</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:220px;background:#f0fdfa;border:1.5px solid #0d9488;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#0f766e;\">Update Message History</div></div><p><strong>Example:</strong></p><div style=\"overflow-x:auto;margin:8px 0;\"><table style=\"width:100%;border-collapse:collapse;background:#ffffff;color:#0f172a;font-size:13.5px;border:1px solid #cbd5e1;\"><thead><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Turn</th><th style=\"border:1px solid #cbd5e1;padding:8px 12px;text-align:left;\">Conversation</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>User</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">Who is Virat Kohli?</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>AI</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">He is an Indian cricketer.</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>User</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">When was he born?</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\"><strong>AI</strong></td><td style=\"border:1px solid #cbd5e1;padding:8px 12px;\">5 November 1988.</td></tr></tbody></table></div><p>The chain understands that &quot;he&quot; refers to Virat Kohli because it has access to the previous conversation. <strong>Analogy:</strong> Talking to a person who remembers what you discussed earlier.</p><p><strong>4. Retrieval Chain</strong><br/>A retrieval chain retrieves relevant information from an external knowledge source and provides it to the LLM before generating a response. It is commonly used to implement <strong>Retrieval-Augmented Generation (RAG)</strong>.</p><div style=\"background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:10px 0;color:#0f172a;text-align:center;\"><div style=\"display:inline-block;min-width:220px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">User Query</div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;\"><div style=\"background:#0d9488;border:1.5px solid #0f766e;border-radius:8px;padding:8px 20px;font-weight:700;font-size:13px;color:#ffffff;\">Retriever</div><span style=\"font-weight:700;color:#475569;font-size:16px;\">⇄</span><div style=\"background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:8px 18px;font-weight:600;font-size:13px;\">🗄️ Vector Database</div></div><div style=\"color:#64748b;font-weight:700;margin:3px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Relevant Documents</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;\">Query + Retrieved Context</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#2563eb;border:1.5px solid #1d4ed8;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#ffffff;\">LLM</div><div style=\"color:#64748b;font-weight:700;margin:2px 0;\">↓</div><div style=\"display:inline-block;min-width:230px;background:#f0fdf4;border:1.5px solid #22c55e;border-radius:8px;padding:7px 14px;font-weight:700;font-size:13px;color:#166534;\">Grounded Response</div></div><p><strong>Example:</strong> Employee policy chatbot.</p><ul><li>User asks about the company's notice period.</li><li>Retriever searches company policy documents.</li><li>Relevant passages are retrieved.</li><li>The LLM generates an answer using those passages.</li></ul><p><strong>Analogy:</strong> An open-book exam where you find the relevant information before answering a question.</p>"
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
