window.RECALL_INFERENCE_BUGS = [
  {
    group: "Crash recovery and durability",
    items: [
      { num: 1, title: "Dangling tool call after a crash", ref: "workers#507, #630", example: "The agent calls `run_tests` and the process crashes before the result is saved. On restart, the history has a tool call with no result, and the provider API rejects every later request with \"tool_use without tool_result\".", fix: "On resume, detect orphaned calls and insert a synthetic \"interrupted\" result." },
      { num: 2, title: "Resume raced worker boot", ref: "#507", example: "The harness restarts and immediately resumes a turn that calls `fs::read`. The fs worker hasn't registered yet, so the call fails with \"function not found\".", fix: "Wait for readiness or registration before resuming, and retry on \"not found\"." },
      { num: 3, title: "No durable queue for turns", ref: "#464", example: "A turn gets stuck mid-run when a worker dies. Nothing owns it, so it shows \"running\" for three days.", fix: "Put turns on a durable queue with visibility timeouts and a reaper that fails stuck ones." },
      { num: 4, title: "Startup sweep reran a doomed call", ref: "", example: "A tool call always crashes the process (say, it OOMs). Every boot, the sweep retries it, crashes again, and the system never comes up.", fix: "Count attempts and mark the call failed after N tries." },
      { num: 5, title: "Parent waits forever on a dead child", ref: "", example: "A parent spawns a sub-agent that gets OOM-killed. The parent keeps waiting for a completion message that never arrives.", fix: "Heartbeats or liveness checks, and notify the parent when a child dies." },
      { num: 6, title: "Child death silent by construction", ref: "#552", example: "A child crashes and the parent just sees no output, so it assumes the child is still thinking.", fix: "Emit an explicit \"child failed\" event with the error." },
      { num: 7, title: "Cleanup timeout logged as a no-op", ref: "#1108", example: "Failure cleanup times out after 30s and logs \"cleanup skipped\". An operator reads that as \"nothing needed cleaning\" and never notices leaked resources.", fix: "Log timeouts as errors, separate from \"nothing to do\"." }
    ]
  },
  {
    group: "Streaming and provider handling",
    items: [
      { num: 8, title: "Cut stream treated as a successful empty turn", ref: "#878", example: "The network drops mid tool-call stream, the partial args parse as `null`, and the turn ends as \"success\" with no action taken.", fix: "Treat an incomplete stream as an error and retry." },
      { num: 9, title: "Connection close treated as done", ref: "#878", example: "A provider closes the socket early because of a load balancer timeout. The harness thinks the answer is complete and shows half a response.", fix: "Require the provider's explicit end-of-message event." },
      { num: 10, title: "Large tool call with incomplete args, then re-emitted", ref: "#1123", example: "The model writes a big file via a tool call. The harness executes with half the args, then the full call arrives and runs again.", fix: "Buffer and execute only once the call is complete." },
      { num: 11, title: "Keepalive pings counted as activity", ref: "", example: "The provider stalls mid-response but keeps sending pings, so the idle timer resets forever and the turn hangs.", fix: "Count only real content deltas as activity." },
      { num: 12, title: "120s idle guard never fired, 300s kill was opaque", ref: "", example: "A turn hangs for 5 minutes, then dies with \"killed\" and no reason. The user has no idea whether it was the provider or the harness.", fix: "Fix the guard's activity tracking and return a specific timeout error." },
      { num: 13, title: "No read timeout on upstream clients", ref: "", example: "The provider accepts the request and never responds. The client waits indefinitely and ties up a worker.", fix: "Set connect and read timeouts." },
      { num: 14, title: "Websocket reset loop every 2.8s", ref: "", example: "The worker connects, gets reset, reconnects, and repeats, so no work gets done and the logs fill up.", fix: "Find the cause of the reset (such as a handshake or limit mismatch) and add exponential backoff." }
    ]
  },
  {
    group: "Concurrency and state",
    items: [
      { num: 15, title: "Lock-order deadlock", ref: "#973", example: "The parent holds lock A and wants B to retask a child, while the child holds B and wants A to finish. Both wait forever.", fix: "Acquire locks in one global order, or avoid nested locks." },
      { num: 16, title: "CI passed by scheduling luck", ref: "#973", example: "The deadlock test passes 99 runs and hangs on the 100th.", fix: "Write deterministic tests that force the interleaving." },
      { num: 17, title: "Stop button overwritten by a stale write", ref: "#313", example: "The user clicks stop, state becomes \"stopped\", then the in-flight step finishes and writes \"running\" back.", fix: "Version or fence writes so a stop can't be overwritten." },
      { num: 18, title: "Double approval ran a shell command twice", ref: "", example: "The user approves from two tabs. Both approvals wake the turn, and `rm -rf build && deploy` executes twice.", fix: "Make approval consumption atomic (compare-and-set)." },
      { num: 19, title: "Approval hook registered 171 times", ref: "#797", example: "Each reconnect registers the hook again because the instance count lagged, so one approval request fires 171 times.", fix: "Idempotent registration keyed by a stable id." },
      { num: 20, title: "Resuming only the first duplicate hook", ref: "#797", example: "There are 3 duplicate hooks. Resuming clears the first and the turn stays blocked on the other two.", fix: "Resolve all matching hooks, or dedupe first." },
      { num: 21, title: "Registrations lost on runtime reload", ref: "#666", example: "Worker A's functions disappear after the runtime reloads worker B.", fix: "Scope registrations to the owning worker." },
      { num: 22, title: "Stop command vanished after reconnect", ref: "", example: "After a network blip, the stop function is no longer registered, so the user can't cancel a runaway agent.", fix: "Replay registrations on reconnect." },
      { num: 23, title: "One-character id collision dropped a message", ref: "", example: "Ids `msg_abc1` and `msg_abcl` get treated as equal by a lossy normalization, and the second message is silently discarded.", fix: "Use exact comparison or proper unique ids, and error on collision." },
      { num: 24, title: "Two components persisted a registration token", ref: "", example: "Component A and component B each store their own copy and they drift apart. Restarting doesn't help because each reloads its own stale copy.", fix: "One source of truth for the token." },
      { num: 25, title: "Two runtimes on one port", ref: "", example: "Two instances both bind the port, so function ownership flaps back and forth until one is OOM-killed.", fix: "Fail at startup if the port is taken, with a single owner." }
    ]
  },
  {
    group: "Poison messages and payload size",
    items: [
      { num: 26, title: "18MB directory listing wedged the runtime", ref: "#1175", example: "The agent runs `ls -R /` and the 18MB result is stored and sent to the model. The runtime chokes and stays broken after restart.", fix: "Cap and truncate tool output." },
      { num: 27, title: "Poison message reflushed on every reconnect", ref: "#1175", example: "The bad message sits in the outbox and is retried on every reconnect, failing each time.", fix: "Drop or quarantine messages after repeated failure." },
      { num: 28, title: "Queue redelivered the poison", ref: "#1175", example: "The queue does its job and redelivers the unprocessable message forever.", fix: "Max delivery count and a dead-letter queue." },
      { num: 29, title: "Wake notification cut JSON at 600 chars", ref: "#1167", example: "The notification payload is `[{\"id\":1,...},{\"id\":2,\"na` and the receiver can't parse it.", fix: "Truncate structurally, or send an id and fetch the details." },
      { num: 30, title: "10MB session log replayed under a mutex", ref: "#1119", example: "Resuming a long session replays the log synchronously while holding the lock, and every other request blocks for seconds.", fix: "Replay outside the lock, streamed or paginated." },
      { num: 31, title: "Null serialized as \"no result\"", ref: "", example: "A tool legitimately returns `null`. The SDK sees `undefined`, thinks the call isn't done, and loops forever.", fix: "Distinguish null from absent in the wire format." }
    ]
  },
  {
    group: "Context, tokens and cost",
    items: [
      { num: 32, title: "Cached tokens double-billed", ref: "#740", example: "A provider reports 10k tokens total, 8k of them cached. The harness counts 10k plus 8k and shows 18k.", fix: "Read each provider's usage schema correctly." },
      { num: 33, title: "File reads counted twice", ref: "#552", example: "A 50k-token file is counted once as a tool result and again as context, so the harness thinks it has overflowed the window and compacts for no reason.", fix: "Dedupe token accounting." },
      { num: 34, title: "Compaction returned empty context", ref: "#552", example: "The summarizer fails quietly and the agent wakes up with no memory of the task.", fix: "Validate the compaction output before replacing the history." },
      { num: 35, title: "\"Compaction succeeded\" after a 5M-char hook result", ref: "", example: "After 16 compactions, a hook injects 5M characters. The log says \"compaction succeeded\" even though the context is still impossibly large.", fix: "Cap hook output and check that compaction actually shrank the context." },
      { num: 36, title: "Unknown model fell to an 8k window", ref: "", example: "A new model name isn't in the table, so it gets an 8k default. Sub-agents have only about 6k usable and fail constantly.", fix: "Fail loudly on unknown models, or look up the real limits." },
      { num: 37, title: "14-token prompt difference broke the cache", ref: "", example: "A timestamp or ordering difference in the first-turn system prompt means the cache is written twice every session.", fix: "Make the prompt byte-stable." },
      { num: 38, title: "79% of tool schema tokens were prose", ref: "", example: "Every request pays for long tool descriptions that mostly repeat themselves.", fix: "Trim descriptions and move the detail into docs." },
      { num: 39, title: "Small results immortal in context", ref: "", example: "Hundreds of 1.5k-char results are never pruned, so the context always starts at 63k–76k tokens.", fix: "Let small old results be pruned or summarized too." },
      { num: 40, title: "41% more tokens, mostly repeated cache reads", ref: "#1123", example: "The same context is re-sent many times by redundant re-emits.", fix: "Remove the redundant round trips." },
      { num: 41, title: "Sub-agents didn't inherit reasoning effort", ref: "", example: "The parent runs at low effort, but children default to high and take 32 min and $1.16 where 18 min and $0.50 would score the same.", fix: "Propagate settings from parent to child." }
    ]
  },
  {
    group: "Agent behavior and reliability",
    items: [
      { num: 42, title: "Retry budget of 1", ref: "#552", example: "A task is 95% done, one transient API error hits, and the single retry is already spent, so the whole turn dies.", fix: "A larger budget, or reset it on progress." },
      { num: 43, title: "Turn limit reported as \"completed\"", ref: "", example: "Five sub-agents hit their max turns mid-task. The parent sees \"completed\" and reports success on unfinished work.", fix: "A distinct \"limit reached\" status." },
      { num: 44, title: "Malformed deny rule failed open", ref: "", example: "A typo in a rule meant to block `rm -rf` makes the parser skip it, so the command is allowed.", fix: "Fail closed: reject the config or deny everything." },
      { num: 45, title: "`sleep 60` as a wait primitive", ref: "", example: "The agent has no way to say \"wake me when the build finishes\", so it runs `sleep 60` repeatedly.", fix: "Add a completion or wake trigger." },
      { num: 46, title: "48% of root turns were status polls", ref: "", example: "The agent keeps asking \"is the child done yet?\" and burns a model call each time.", fix: "Event-driven notification instead of polling." },
      { num: 47, title: "Agent restarted its own host process", ref: "", example: "The agent decides a restart would help and kills the process running its own turn.", fix: "Block self-targeting commands in code." },
      { num: 48, title: "\"Confirm before restart\" only in the prompt", ref: "", example: "The model forgets or ignores the instruction and restarts the service anyway.", fix: "Enforce confirmation with a code-level gate." }
    ]
  },
  {
    group: "Observability and limits",
    items: [
      { num: 49, title: "Span per token plus a state write per event", ref: "#205", example: "A 2,000-token response creates 2,000 spans and 2,000 database writes.", fix: "Batch events and sample spans." },
      { num: 50, title: "140 polls a second gave 29.7k spans in one trace", ref: "", example: "Generated code loops on `get_state()` and each call creates a span. The trace becomes unusable.", fix: "Rate-limit or sample spans." },
      { num: 51, title: "Quadratic trace cache eviction under a shared lock", ref: "", example: "The cache grows and each eviction scans everything while holding a lock every thread needs. The process freezes and needs `kill -9`.", fix: "O(1) or amortized eviction, and keep the lock short." },
      { num: 52, title: "761MB of traces in a quiet session", ref: "", example: "The agent sits idle but still writes about 20MB a minute of traces, which fills the disk.", fix: "Retention limits and size caps." },
      { num: 53, title: "Dependency graph limit of 64 edges", ref: "iii#2006", example: "The agent's graph has 65 edges, and installing it fails with a limit error.", fix: "Raise or remove the limit, or give a clearer error." }
    ]
  }
];
