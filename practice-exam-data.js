/* Scenario questions written for this site. Source IDs identify questions reviewed for coverage. */
(function (root) {
  'use strict';
  const scenarios = {
    support: { en: 'Customer support', nb: 'Kundestøtte' },
    code: { en: 'Code generation', nb: 'Kodegenerering' },
    research: { en: 'Multi-agent research', nb: 'Forskning med flere agenter' },
    dev: { en: 'Developer productivity', nb: 'Utviklerproduktivitet' },
    ci: { en: 'Continuous integration', nb: 'Kontinuerlig integrasjon' },
    extract: { en: 'Structured extraction', nb: 'Strukturert datauttrekk' }
  };
  const objectives = {
    '1.1': 'Agent loops and execution state',
    '1.2': 'Coordinator and worker responsibilities',
    '1.3': 'Delegation, inputs, and agent configuration',
    '1.4': 'Workflow gates and handoffs',
    '1.5': 'Hooks and deterministic controls',
    '1.6': 'Decomposition and workflow design',
    '1.7': 'Resuming and branching sessions',
    '2.1': 'Tool descriptions and interfaces',
    '2.2': 'Structured errors and recovery',
    '2.3': 'Tool access and selection',
    '2.4': 'MCP servers, clients, and resources',
    '2.5': 'File and search tools',
    '3.1': 'Project instructions and scope',
    '3.2': 'Skills and commands',
    '3.3': 'Path-scoped rules',
    '3.4': 'Planning and execution',
    '3.5': 'Iteration and verification',
    '3.6': 'Claude Code in CI',
    '4.1': 'Concrete prompt and review criteria',
    '4.2': 'Examples and counterexamples',
    '4.3': 'Schemas and structured responses',
    '4.4': 'Validation and targeted retries',
    '4.5': 'Batch processing',
    '4.6': 'Independent and multi-pass review',
    '5.1': 'Conversation state and continuity',
    '5.2': 'Escalation and ambiguity',
    '5.3': 'Reporting failures across agents',
    '5.4': 'Context in large codebases',
    '5.5': 'Human review and calibration',
    '5.6': 'Provenance and conflicting evidence'
  };
  const source = (title, url, publisher = 'Anthropic') => ({ title, url, publisher });
  const sources = {
    agents: source('Building effective agents', 'https://www.anthropic.com/research/building-effective-agents'),
    research: source('How we built our multi-agent research system', 'https://www.anthropic.com/research/multi-agent-research-system'),
    contextEngineering: source('Effective context engineering for AI agents', 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents'),
    toolOverview: source('Tool use with Claude', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview'),
    stops: source('Stop reasons and fallback', 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons'),
    sdk: source('Agent SDK overview', 'https://code.claude.com/docs/en/agent-sdk/overview'),
    subagents: source('Subagents in the SDK', 'https://code.claude.com/docs/en/agent-sdk/subagents'),
    sessions: source('Work with sessions', 'https://code.claude.com/docs/en/agent-sdk/sessions'),
    tools: source('Define tools', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools'),
    results: source('Handle tool calls', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls'),
    parallel: source('Parallel tool use', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use'),
    mcpArchitecture: source('MCP architecture overview', 'https://modelcontextprotocol.io/docs/learn/architecture', 'Model Context Protocol'),
    mcpTools: source('MCP tools specification · 2025-06-18', 'https://modelcontextprotocol.io/specification/2025-06-18/server/tools', 'Model Context Protocol'),
    mcp: source('Connect Claude Code to tools via MCP', 'https://code.claude.com/docs/en/mcp'),
    memory: source('How Claude remembers your project', 'https://code.claude.com/docs/en/memory'),
    settings: source('Settings files and precedence', 'https://code.claude.com/docs/en/settings'),
    skills: source('Extend Claude with skills', 'https://code.claude.com/docs/en/skills'),
    hooks: source('Hooks reference', 'https://code.claude.com/docs/en/hooks'),
    permissions: source('Configure permissions', 'https://code.claude.com/docs/en/permissions'),
    practices: source('Best practices for Claude Code', 'https://code.claude.com/docs/en/best-practices'),
    cli: source('Claude Code CLI reference', 'https://code.claude.com/docs/en/cli-reference'),
    prompting: source('Prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'),
    structured: source('Structured outputs', 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs'),
    strict: source('Strict tool use', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use'),
    evaluations: source('Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'),
    batches: source('Batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing'),
    context: source('Context windows', 'https://platform.claude.com/docs/en/build-with-claude/context-windows'),
    compaction: source('Compaction overview', 'https://platform.claude.com/docs/en/build-with-claude/compaction'),
    citations: source('Citations', 'https://platform.claude.com/docs/en/build-with-claude/citations'),
    hallucinations: source('Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'),
    guide: source('Anthropic exam guide v1.1 (PDF)', 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf'),
    certprep: source('CertPrep Academy question bank', 'https://www.certprep.academy/questions', 'CertPrep Academy'),
    paluch: source('Szymon Paluch practice questions', 'https://github.com/hculap/claude-certified-architect-practice-exam/blob/main/questions/ccar-f.md', 'Szymon Paluch'),
    codeSubagents: source('Configure custom subagents', 'https://code.claude.com/docs/en/sub-agents'),
    sdkPermissions: source('Agent SDK permission modes', 'https://code.claude.com/docs/en/agent-sdk/permissions'),
    sdkHooks: source('Agent SDK hooks', 'https://code.claude.com/docs/en/agent-sdk/hooks'),
    mcpResources: source('MCP resources and URI templates', 'https://modelcontextprotocol.io/specification/2025-06-18/server/resources', 'Model Context Protocol'),
    mcpServer: source('Build an MCP server', 'https://modelcontextprotocol.io/docs/develop/build-server', 'Model Context Protocol'),
    mcpClient: source('Build an MCP client', 'https://modelcontextprotocol.io/docs/develop/build-client', 'Model Context Protocol'),
    messages: source('Messages API', 'https://platform.claude.com/docs/en/api/messages/create'),
    headless: source('Run Claude Code programmatically', 'https://code.claude.com/docs/en/headless'),
    webSearch: source('Web search tool responses and citations', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool')
  };
  const domains = [
    { id: 1, weight: 27, name: 'Agentic Architecture & Orchestration', short: { en: 'Agents & orchestration', nb: 'Agenter og orkestrering' }, description: { en: 'Choose the right architecture, control the agent loop, and delegate with clear boundaries.', nb: 'Velg riktig arkitektur, styr agentløkken og deleger med tydelige rammer.' }, topics: ['Agent loops', 'Workflow patterns', 'Multi-agent systems', 'Agent SDK', 'Sessions'] },
    { id: 2, weight: 18, name: 'Tool Design & MCP Integration', short: { en: 'Tools & MCP', nb: 'Verktøy og MCP' }, description: { en: 'Design tools Claude can select correctly and connect them through MCP.', nb: 'Lag verktøy Claude kan velge riktig, og koble dem til med MCP.' }, topics: ['Tool design', 'Tool results', 'Parallel tools', 'MCP architecture', 'MCP configuration'] },
    { id: 3, weight: 20, name: 'Claude Code Configuration & Workflows', short: { en: 'Claude Code workflows', nb: 'Arbeidsflyter i Claude Code' }, description: { en: 'Use project instructions, skills, hooks, permissions, and repeatable development workflows.', nb: 'Bruk prosjektinstruksjoner, skills, hooks, tillatelser og gjentakbare utviklingsflyter.' }, topics: ['Project memory', 'Settings', 'Skills', 'Hooks', 'Permissions', 'Development workflows', 'CI & CLI'] },
    { id: 4, weight: 20, name: 'Prompt Engineering & Structured Output', short: { en: 'Prompts & structured output', nb: 'Prompter og strukturerte svar' }, description: { en: 'Write clear prompts, constrain output, evaluate quality, and process work in batches.', nb: 'Skriv tydelige prompter, strukturer svar, mål kvalitet og behandle oppgaver i batch.' }, topics: ['Prompt design', 'Structured outputs', 'Strict tool use', 'Evaluations', 'Batch processing'] },
    { id: 5, weight: 15, name: 'Context Management & Reliability', short: { en: 'Context & reliability', nb: 'Kontekst og pålitelighet' }, description: { en: 'Keep the right context, preserve evidence, and recover from failures.', nb: 'Behold riktig kontekst, ta vare på kilder og håndter feil.' }, topics: ['Context windows', 'Compaction', 'Citations & grounding', 'Error handling'] }
  ];
  const questions = [];
  const words = value => value ? value.split(' ') : [];
  // Keep published IDs and option indices stable. Saved attempts and shared results use them.
  function add(id, objective, scenario, docs, prompt, options, correct, explanation, certprep = '', paluch = '') {
    questions.push({
      id, domain: Number(objective[0]), objective, scenario, docs, prompt, options, correct, explanation,
      certprep: words(certprep), paluch: words(paluch).map(Number)
    });
  }

  add("1-01", "1.1", "support", ["stops", "results"],
    "A parcel agent produces a courteous closing sentence and a client-tool request for the delivery scan in the same response. Which signal should drive the next step?",
    ["Treat the last text block as the final response and save any requested work for a later user turn.",
     "Dispatch the request when stop_reason is tool_use, return its result, and treat end_turn as natural completion.",
     "Continue whenever any content block is present and stop only when the API returns an empty content list.",
     "Schedule another request whenever usage shows output tokens remain, even after a natural end to the turn."],
    [1], "A response can contain both text and tool_use blocks. Branch on the protocol stop reason and handle other reasons, such as max_tokens, as their own cases.",
    "G-1.1-cs-001 G-1.1-research-201", "1 29");

  add("1-02", "1.1", "support", ["stops","guide"],
    "Opening a claim requires three dependent tool calls. The host stops after two model turns and forwards the last text as a completed claim. What should govern normal completion?",
    ["Launch all three dependent calls together using values guessed from the initial request.",
     "Keep the turn cutoff as the completion signal and increase the second turn’s token allowance.",
     "Stop when the assistant first produces a text block, even if it also requests a tool.",
     "Continue requested tool calls until end_turn. Treat any separately enforced budget limit as interrupted work."],
    [3], "Use the API stop reason for normal control flow. An operational limit can bound work, but reaching it means the claim may be incomplete.",
    "G-1.1-cs-003");

  add("1-03", "1.1", "support", ["results"],
    "A trace shows tool_use with the exact published name reserve_replacement, but the host never invokes the reservation function. The other tools work. Where should you investigate first?",
    ["The host’s dispatcher that maps advertised names to executable functions.",
     "The result formatter that turns a completed reservation into a user-facing message.",
     "The tool description that determines whether the model chooses a replacement.",
     "The system prompt section that determines whether replacement is preferable to a refund."],
    [0], "The model already selected the advertised tool. The host must dispatch the call to its implementation and return a result for the request ID.",
    "G-1.1-cs-004");

  add("1-04", "1.1", "support", ["agents", "toolOverview"],
    "A customer asks whether an accessory fits their device. The compatibility service requires an exact model code, and neither the message nor the account has it. What should the agent do next?",
    ["Infer the most likely code from recent product sales and call the compatibility service with that code.",
     "Call the service with a wildcard and send the customer the most frequent match.",
     "Ask the customer for the missing model code before running the lookup.",
     "Return setup instructions for the latest device in the product family."],
    [2], "The next action should resolve the missing prerequisite. A guessed required input can make a well-formed lookup return confidently irrelevant results.",
    "G-1.1-cs-005");

  add("1-05", "1.1", "research", ["results", "parallel"],
    "Claude asks for two independent catalog lookups in one assistant message. The second finishes first. Which two properties must the follow-up to the Messages API have?",
    ["Each tool result carries the tool_use_id of the request that produced it.",
     "The newer result uses the first request ID because its callback ran first.",
     "Results appear in a fresh assistant message with the role of the original tool requests.",
     "The next user message contains a result for each requested call.",
     "A single result block combines both payloads under the faster request’s ID."],
    [0, 3], "Return both result blocks in the next user message and correlate by ID. Completion order gives the host no basis for reassigning results.",
    "G-1.1-cs-201 G-1.1-research-002 G-1.1-research-004");

  add("1-06", "1.1", "research", ["messages", "results"],
    "An API worker sends the transcript of one search round, then asks Claude to decide if it needs additional search. The worker omits tools because it sent the catalog on the preceding call. What should the worker change?",
    ["Add the previous HTTP request ID as a user message to reconnect to the prior tool catalog.",
     "Repeat each available tool’s name in a system prompt while continuing to omit the tools parameter.",
     "Provide the active tool definitions again on every new request where tools must be available.",
     "Send an empty tools array and rely on existing tool_use IDs in the transcript to register the tools."],
    [2], "Messages API calls are independent. The transcript carries conversation state and the tools field defines what tools are available for the new response.",
    "G-1.1-research-003");

  add("1-07", "1.1", "dev", ["agents", "sdk"],
    "A developer assistant receives open-ended requests to diagnose why small data transforms went wrong. Inputs and clues differ each time, and engineers want to refine the direction after an initial finding. Which setup fits?",
    ["Give the assistant inspection tools, a diagnostic goal, and an early checkpoint for engineer feedback.",
     "Run the same sequence of inspections on every request and show the whole transcript when the sequence ends.",
     "Require the engineer to list each tool call and its arguments before the assistant can inspect anything.",
     "Use a fixed search-and-summarize chain and ask for feedback only after an automatic patch is applied."],
    [0], "An agent can choose the next inspection based on observations and adapt to feedback. A checkpoint lets the engineer redirect the investigation before more work or edits occur.",
    "G-1.1-devprod-001 G-1.1-devprod-202");

  add("1-08", "1.1", "dev", ["agents", "practices"],
    "An assistant updates references after moving dashboard assets. It reports completion whenever its edit tool returns success, even when the generated dashboard still has broken references. Which workflow change most directly verifies the actual outcome?",
    ["Require it to summarize each requested edit immediately before making it.",
     "Retry every successful edit once to confirm that the tool behaves consistently.",
     "Read the affected files before editing, then run the existing link checks and use their results to decide whether to continue.",
     "Replace the edit tool with a full-file write and treat the write status as the acceptance check."],
    [2], "Execution success confirms that a tool operation ran. A read-back, build, or link check gives the agent evidence about whether it achieved the goal.",
    "G-1.1-devprod-002 G-1.1-research-202");

  add("1-09", "1.2", "research", ["research"],
    "A research coordinator asks every worker for evidence on the entire brief. Their reports overlap on common sources, and none covers standards or trade publications. Which adjustment addresses the cause?",
    ["Merge duplicate sources after every worker returns and keep the assignments unchanged.",
     "Expand the coordinator’s synthesis prompt with a longer list of writing criteria.",
     "Start another general search worker and let it choose its own reading list.",
     "Assign complementary coverage areas, including standards and trade publications, and check the combined reports against the brief."],
    [3], "The coordinator owns coverage. Distinct work assignments resolve overlap and give uncovered parts of the brief an explicit owner.",
    "G-1.2-devprod-201 G-1.2-research-002 G-1.2-research-005 OS-07");

  add("1-10", "1.2", "research", ["research", "agents"],
    "A documentation assistant sends simple requests for a known release date through search, analysis, and synthesis. Users experience the latency of every stage even when the search result settles the question. What should change?",
    ["Run all the same stages concurrently, including synthesis, and retain the first response.",
     "Let the coordinator route by the work each request requires and skip specialist stages with no role.",
     "Keep the full pipeline and swap the search and synthesis models for smaller variants.",
     "Always call synthesis first and use search only when synthesis emits an empty report."],
    [1], "Routing saves work when some stages are unnecessary. The coordinator can use a lightweight lookup path while preserving the richer workflow for questions that actually need it.",
    "G-1.2-research-004");

  add("1-11", "1.2", "research", ["research", "agents"],
    "A synthesis grade sometimes passes on the first round. Other reports still lack an important source after three rounds. The coordinator currently runs three rounds and then publishes regardless. Which loop should replace it?",
    ["Publish on acceptance, make targeted follow-ups for concrete gaps, and escalate or report unresolved gaps when the budget is exhausted.",
     "Stop after three rounds but select the most detailed draft from the three, regardless of the reason for rejection.",
     "Ask the synthesizer to rephrase the draft whenever a gap is found, using the existing source set.",
     "Run a new broad search on every iteration and publish the latest draft when the time limit arrives."],
    [0], "Acceptance ends unnecessary work. Targeted delegation addresses a specific evidence gap, and an iteration limit prevents indefinite retries. Unresolved gaps remain visible.",
    "G-1.2-research-003 G-1.2-research-202");

  add("1-12", "1.2", "research", ["guide", "research"],
    "A source-analysis worker needs another search pass. The team wants one place to log which searches are dispatched and to enforce time and access limits. How should workers request follow-up?",
    ["Give analysts credentials for the search worker and use a nightly job to combine their logs.",
     "Publish open requests to a shared writable scratch file and let any worker claim them.",
     "Have the analyst report evidence gaps to the coordinator, which owns dispatch and records the follow-up.",
     "Ask the analysis worker to silently restart itself with a general search role whenever it finds a gap."],
    [2], "Hub-and-spoke delegation keeps tool routing, observability, and error handling in the coordinator. Analysts can describe missing evidence without taking over dispatch.",
    "", "27");

  add("1-13", "1.3", "research", ["subagents", "research"],
    "A worker must check a claim against a specific policy excerpt already found by the coordinator. It receives only the task title and checks a different policy. What should the next delegation include?",
    ["A conversation ID and a request to infer which policy the coordinator favored.",
     "The entire main transcript, including the author’s preferred conclusion and every preliminary search.",
     "A uniform instruction to repeat all earlier workers’ searches before evaluating any claim.",
     "The claim, the relevant excerpt or accessible locator, and the verification criteria in the worker’s input."],
    [3], "A new worker needs its own task inputs. Providing relevant facts and the original evidence makes the check reproducible and avoids sharing irrelevant reasoning.",
    "G-1.2-research-201 G-1.3-cs-201 G-1.3-research-001", "5 22 38");

  add("1-14", "1.3", "dev", ["subagents","guide"],
    "Every invocation of a migration audit worker must apply the same release checklist, even on a fresh task with no prior history. Where should the coordinator establish that standing requirement?",
    ["Include the checklist and acceptance criteria in the worker’s configured system prompt.",
     "Put the checklist only in the coordinator’s past conversation and pass the worker a task label.",
     "Mention the checklist in the worker’s display name and depend on its default behavior.",
     "Require the worker to ask another worker for the checklist during each audit."],
    [0], "A worker definition establishes repeatable role instructions. Pass task-specific evidence separately at invocation time.");

  add("1-15", "1.3", "research", ["subagents","guide"],
    "A policy researcher hands a synthesis worker a long passage containing findings, footnotes, and dates. The worker attaches several findings to the wrong edition. What should the handoff format preserve?",
    ["One plain-text concatenation in which the synthesis worker infers where metadata begins.",
     "Distinct fields for each finding, its document and edition, and the section or page supporting it.",
     "The source metadata in a separate report passed after the synthesis has already been generated.",
     "A merged document title for all editions and one shared publication date."],
    [1], "Explicit handoff fields distinguish evidence from its metadata. The synthesis worker can then identify which edition supports each finding.");

  add("1-16", "1.3", "research", ["subagents", "research"],
    "A source-discovery worker and a claim verifier were created with the same system instructions. They interpret their jobs differently on every run. What should the coordinator define for each role?",
    ["One long shared system prompt and a different model for each role.",
     "A common tool menu and an instruction to reuse whichever sources the other role prefers.",
     "A distinct AgentDefinition with role criteria, a routing description, and the tools its task needs.",
     "A single shared session that changes its role based on the last tool to finish."],
    [2], "A definition gives the coordinator a reliable routing signal and gives each worker its own instructions and capabilities.",
    "G-1.3-research-201");

  add("1-17", "1.3", "research", ["research", "subagents"],
    "An evidence worker must find a trustworthy baseline for an unfamiliar market. Approved sources vary by country. What should the coordinator put in the assignment?",
    ["An exact query and fixed sequence of websites copied from the last country’s playbook.",
     "The number of URLs to return and a request to use the top search results.",
     "The preferred conclusion and the minimum number of citations that should support it.",
     "The target question, acceptable evidence and scope, and the output needed by synthesis, with search strategy left to the worker."],
    [3], "A worker can adapt its investigation when the brief fixes the goal, evidence criteria, and output contract without dictating queries that may be unsuitable.",
    "G-1.3-research-202");

  add("1-18", "1.3", "research", ["subagents", "guide"],
    "Four independent registry checks are issued by a coordinator, one worker request per model turn. Each waits for the prior result. How can the design reduce the wall-clock delay?",
    ["Emit the worker requests together and run them concurrently, passing the relevant shared inputs and a distinct assignment to each.",
     "Append every registry request to the same worker’s transcript and await a single answer after it checks them in order.",
     "Wait for the result of the quickest check and let it decide what all four workers should search for.",
     "Send separate result-only messages to the coordinator before dispatching the other checks."],
    [0], "Independent work does not need the preceding worker’s result. Multiple invocations in the same turn allow concurrency and preserve scoping for each worker.",
    "G-1.4-cs-002 G-1.4-cs-203", "23");

  add("1-19", "1.3", "research", ["subagents"],
    "A coordinator lists a configured bibliography subagent but keeps attempting its work inline. The runtime restricts the available tools to Read and Grep. What capability does the coordinator need to delegate?",
    ["The worker’s own Grep permission added to the parent’s list a second time.",
     "A project-scoped skill that contains the complete bibliography worker’s output.",
     "Access to the subagent invocation tool, called Agent in current tool-use blocks and Task in older releases.",
     "A Write tool so the coordinator can save the worker’s name as a session checkpoint."],
    [2], "Defining a worker gives the runtime a role to instantiate. The coordinator’s tool access must also let it invoke that role. Anthropic’s SDK documentation distinguishes Agent and Task naming.",
    "", "24");

  add("1-20", "1.4", "support", ["guide", "sdkHooks"],
    "A subscription assistant sometimes activates a transfer after seeing a customer type “approved.” Company policy requires an approval record for that exact account and transfer. What enforcement should run before committing the transfer?",
    ["Require the prompt to quote the policy and include a worked example of a correctly approved transfer.",
     "Check trusted workflow state for the matching approval and reject the operation when that record is absent.",
     "Start the transfer immediately and read the approval record in a success hook before replying.",
     "Have a second model interpret the customer’s message and vote on whether it constitutes approval."],
    [1], "A deterministic prerequisite reads trustable state before the side effect. A typed assertion, model agreement, or inspection after execution cannot supply the required approval.",
    "G-1.4-cs-001 G-1.4-cs-201 OS-01");

  add("1-21", "1.4", "support", ["guide", "agents"],
    "A human operator taking over a repair ticket cannot open the bot chat. Which handoff fields should the assistant provide?",
    ["The ticket’s final message and the last tool name, with a request to reconstruct the remaining context.",
     "The entire raw tool log, sorted by timestamp, with no separate case summary.",
     "The bot’s prediction of the likely outcome and a confidence score without any verification details.",
     "The verified case identifiers, issue, evidence, interventions tried, and the decision still needed."],
    [3], "A structured handoff gives the operator the current state of the case and a concrete next action without relying on access to the original conversation.",
    "", "2");

  add("1-22", "1.5", "support", ["hooks","guide"],
    "An agent may issue free replacements up to a fixed quantity. Requests above that limit require a human decision. Which two behaviors should its policy interception implement?",
    ["Inspect the requested quantity before the replacement tool can run.",
     "Allow the tool to run and attach a supervisor note after it succeeds.",
     "Block requests above the limit and direct the agent to the human approval path.",
     "Increase the evidence threshold in the prompt and leave execution unrestricted.",
     "Reject all replacement requests regardless of quantity."],
    [0, 2], "Pre-execution interception enforces the limit deterministically. The human route covers requests outside the agent’s authority.",
    "G-1.4-devprod-001 G-1.4-devprod-201 G-1.5-cs-001 G-1.5-cs-002 G-1.5-cs-004", "3");

  add("1-23", "1.4", "support", ["agents","guide"],
    "A customer reports both a damaged parcel and a missing loyalty credit. Each issue can be investigated independently using the same verified account. What should the assistant do?",
    ["Treat the first issue as the primary concern and ask the customer to open a second ticket.",
     "Investigate both concerns independently with the verified account context, then combine their outcomes in one reply.",
     "Investigate the loyalty issue only after a replacement is issued, regardless of what the damage investigation shows.",
     "Run two investigations against different guessed accounts to avoid transferring context."],
    [1], "Separate independent concerns and share verified case facts across investigations. Synthesize the results into one coherent response.");

  add("1-24", "1.5", "support", ["hooks"],
    "An auditor needs to see every attempted request to issue a replacement, even if a permission rule denies it. The existing audit runs only on successful calls. Which event should record attempts?",
    ["Stop, with a count of actions mentioned by the assistant in its final turn.",
     "PostToolUseFailure alone, so the successful actions can be inferred from audit gaps.",
     "UserPromptSubmit, recording the customer’s claim as the planned tool operation.",
     "PreToolUse for the replacement tool, logging the request before execution."],
    [3], "An attempt begins before permission and execution finish. PreToolUse is an appropriate point to log the requested action, with later events available for recording actual outcomes.",
    "G-1.5-cs-003");

  add("1-25", "1.5", "dev", ["hooks","guide"],
    "An engineering assistant has a house style for naming exports and a firm rule that it may never write to archived releases. How should those two requirements be implemented?",
    ["Put naming guidance in project instructions and enforce the archive boundary before a write tool executes.",
     "Require the user to approve every naming decision and check archived files only after writing.",
     "Put both rules only in the coding prompt and trust the model’s confidence score.",
     "Block all writes and rely on a reviewer to infer both requirements from the diff."],
    [0], "Conventions can guide judgment through instructions. A mandatory boundary needs deterministic enforcement before the side effect.");

  add("1-26", "1.5", "support", ["hooks"],
    "A catalog lookup is allowed to complete, but the assistant needs a reminder immediately afterward when the returned model has entered end-of-service. Where should the application supply this condition?",
    ["In a request hook that runs before the catalog service has supplied the product’s status.",
     "In a stop hook after the final customer-facing message has already been produced.",
     "In PostToolUse, checking the completed lookup and adding context for the following model step.",
     "In the operation’s generic description, which lists every possible product status without inspecting this result."],
    [2], "PostToolUse has access to the result and can add contextual feedback. That preserves the completed lookup while preparing the assistant to act on what it learned.",
    "G-1.5-cs-202 G-1.5-research-001");

  add("1-27", "1.5", "support", ["hooks", "sdkHooks"],
    "Two lookup services represent membership tiers as machine codes and localized names. Before the current model sees either result, the team wants both converted to a single enum. Where should normalization occur if the servers cannot change?",
    ["In each final answer template after the model has decided which tier applies.",
     "At the tool-result boundary, with deterministic parsing and a PostToolUse replacement value of the expected shape.",
     "In a larger model’s prompt, asking it to derive both services’ enum conventions from their responses.",
     "In a PreToolUse approval message based only on the input account number."],
    [1], "Result interception can replace heterogeneous values with a checked representation before model reasoning. The current hook documentation names updatedToolOutput and also documents the MCP-specific field.",
    "", "4");

  add("1-28", "1.6", "research", ["agents","guide"],
    "A document workflow must classify each source before it can choose the right extraction schema. Which ordering preserves the dependency while keeping independent work efficient?",
    ["Chain classification and extraction for each document, and process independent documents in parallel.",
     "Run classification and extraction simultaneously for every document and keep the first record produced.",
     "Apply a single extraction schema to the entire collection, then use classification only when formatting results.",
     "Classify the first document and reuse that schema for every subsequent document."],
    [0], "Make each dependent step consume its predecessor’s output. Independent documents can still use separate parallel paths.");

  add("1-29", "1.5", "dev", ["hooks","guide"],
    "A release check must reject a tag aimed at a branch other than the verified release branch. Read and test operations must keep working. Where should the check run?",
    ["After the tag is created, so it can compare the branch and attempt to undo a mismatched tag.",
     "On each user prompt, using the branch mentioned in the request instead of the action’s arguments.",
     "At session start, using the branch selected at that moment for all future operations.",
     "Before tag creation, scoped to the tag action and checking its actual target against the verified branch."],
    [3], "Scope the deterministic guard to the operation that can violate the rule. Inspect the actual target before the command runs.",
    "G-1.5-devprod-005");

  add("1-30", "1.7", "dev", ["sessions","guide"],
    "A developer resumes a dependency investigation. Its module map is still reliable, but two known adapters changed since the prior run. How should the investigation continue?",
    ["Reuse all earlier tool results without rereading the changed files.",
     "Resume the session, identify the changed adapters, and ask the agent to recheck those files and affected dependencies.",
     "Clear all prior analysis and scan unrelated modules again before looking at the adapters.",
     "Fork the old session and let the new branch treat its copied tool results as current."],
    [1], "Targeted reanalysis preserves useful history while replacing observations known to be stale.");

  add("1-31", "1.6", "support", ["agents"],
    "Three self-service actions each follow a mandated sequence. Customers can also write a free-form request that may need open-ended investigation. How should the team design these paths?",
    ["Use fixed ordered workflows for known actions and model-directed exploration for the open-ended path.",
     "Let one unconstrained agent infer the order of every mandated step from the customer’s language.",
     "Create one chain for all requests so the open-ended path visits the same mandated steps.",
     "Run every step of the known paths in parallel and use the first available conclusion."],
    [0], "Fixed sequences fit predictable steps with dependencies. Open-ended investigations benefit from choosing the next action based on what the agent finds.",
    "G-1.6-cs-001 G-1.6-cs-201 G-1.6-devprod-003 G-1.6-research-001");

  add("1-32", "1.6", "dev", ["agents", "research"],
    "A migration planner is trying to assign workers before it knows which modules exist or share conventions. The list of modules differs across deployments. What should drive its assignments?",
    ["One worker for every directory name from a reference deployment, even if a directory is absent.",
     "A flat prompt asking every worker to inspect the whole repository independently.",
     "An initial inventory of modules and dependencies, followed by scoped exploration based on what the inventory reveals.",
     "One fixed schema-review phase run after the workers have selected their own components."],
    [2], "Dynamic decomposition bases the subtasks on actual boundaries and dependencies. An early mapping pass gives the coordinator the evidence it needs to assign work intelligently.",
    "G-1.6-devprod-002", "25 37");

  add("1-33", "1.6", "research", ["agents"],
    "A research flow has a hard rule to ignore duplicate URLs and records published before a verified date. Search results already have normalized URLs and valid dates. How should the analysis stage receive the eligible set?",
    ["Ask the analyst to remember both filters while reading every result.",
     "Use a second model to mark ineligible entries only after analysis has cited them.",
     "Let the final renderer remove old citations while leaving the supporting claims untouched.",
     "Filter by date and URL in application code between search and analysis."],
    [3], "The filter is a predictable computation over structured fields. Running it between stages keeps reproducible input to the model and avoids spending tokens on excluded records.",
    "G-1.6-research-003");

  add("1-34", "1.6", "research", ["agents"],
    "Five independent rubric checks each require a detailed prompt and touch the same research report. Reviewers want predictable coverage and low elapsed time. How should the work be dispatched?",
    ["Put all five instructions and the full trace of earlier drafts in a single prompt and ask for one grade.",
     "Run one independent grading request per dimension in parallel and combine the outputs in code.",
     "Run each criterion after the prior one and pass the previous score into the next request.",
     "Ask a routing model to choose the most relevant criterion and grade only that one."],
    [1], "Independent dimensions can run concurrently with focused prompts. A deterministic aggregation step preserves coverage of all criteria.",
    "G-1.6-research-002");

  add("1-35", "1.7", "ci", ["headless", "sessions"],
    "A workflow launches separate Claude Code sessions for several packages. Each package’s follow-up job must continue the exact corresponding investigation. What should the workflow save and use?",
    ["The latest session with --continue, shared among all package jobs in that checkout.",
     "Each package’s last natural-language answer as a label for a fresh session.",
     "Each initial run’s JSON session_id, linked to the package and passed to --resume in its follow-up job.",
     "The process ID of the initial CLI invocation so the scheduler can reconnect after it exits."],
    [2], "The session ID identifies the stored conversation. Persisting it alongside the workflow key prevents concurrent jobs from confusing their sessions. The follow-up also needs access to the saved session state.",
    "G-1.7-devprod-001 G-1.7-research-201");

  add("1-36", "1.7", "research", ["sessions", "guide"],
    "Two reviewers want to try independent editorial strategies using the same collected evidence. Both need the original conversation for context, and neither should add messages to the other’s branch. How should the workflow start them?",
    ["Fork independent sessions from the evidence-gathering checkpoint.",
     "Resume the same session from two clients with different instructions and let their turns interleave.",
     "Start two empty sessions, using the same session name and the initial topic as their only common context.",
     "Before switching strategies, compact the first reviewer’s conversation and use that summary for the second."],
    [0], "A fork preserves the starting history and creates a separate session identity. Apply filesystem isolation too if the branches must edit the same files independently.",
    "", "26");

  add("1-37", "1.7", "research", ["sessions", "contextEngineering", "guide"],
    "Last month’s search run cached many now-invalid product links in its conversation. A report refresh should reuse its chosen methodology and recheck the evidence. What approach gives the cleanest starting point?",
    ["Resume the complete old transcript and ask it to rephrase the prior report in the present tense.",
     "Continue the session after removing its last response while retaining the earlier tool results.",
     "Fork the old conversation and keep its raw search findings as evidence for the new report.",
     "Start a fresh session with a concise summary of the methodology and explicitly fetch current evidence."],
    [3], "When earlier findings are broadly stale, preserving only durable decisions avoids reintroducing old observations. Targeted reanalysis can be enough when only a few known files or sources changed.",
    "", "28 39");

  add("2-01", "2.1", "support", ["tools", "guide"],
    "A subscription assistant sometimes starts a cancellation when a customer only wants an update on an existing request. The two operations are reliable when called correctly, but both have short, similar descriptions. What is the most proportionate first fix?",
    ["Add examples to the system prompt showing when to initiate a cancellation and when to check its progress.",
     "Add a classifier that chooses which cancellation tool to expose on each turn based on the customer’s intent.",
     "Combine the operations behind one tool that accepts a mode and dispatches to the existing handlers.",
     "Clarify each tool’s purpose, expected inputs, and boundary with the other operation."],
    [3], "The ambiguity is in the tool definitions, so clarify them first. Examples can help with harder cases. A classifier adds a routing component, and a combined tool moves the same distinction into a mode argument.",
    "G-2.1-cs-001 G-2.1-devprod-001 G-2.1-research-001 G-2.1-research-002 G-2.4-devprod-002 OS-02", "33 42");

  add("2-02", "2.1", "support", ["tools", "mcpTools"],
    "A tool’s string field id receives customer numbers and shipment numbers, but only the carrier’s tracking number works. What should the interface change first?",
    ["Accept any string beginning with a number and let the carrier infer the system it came from.",
     "Name the field tracking_number and describe its namespace and format with a valid example.",
     "Keep the field ambiguous and have the service retry the value against a customer database.",
     "List the accepted format only in the final confirmation, after the lookup completes."],
    [1], "Types describe the shape. Descriptive fields communicate the expected identifier namespace, unit, or exact matching rule before the agent supplies arguments.",
    "G-2.1-cs-201 G-2.1-cs-202 G-2.1-devprod-002 G-4.3-extract-002");

  add("2-03", "2.1", "dev", ["mcpServer", "mcpTools"],
    "An MCP search tool publishes an input schema that accepts arbitrary text for a page size, although the operation only accepts small positive integers. Where should the team declare and check that constraint?",
    ["In the advertised input schema and the tool’s input validation.",
     "In the MIME type of the search results, which the client reads after the call.",
     "In the server’s name, so the agent can infer the expected argument type from it.",
     "In a model-generated interpretation step after the text reaches the database adapter."],
    [0], "Describe the accepted values in the tool’s schema and enforce them when the tool receives an argument. The contract applies regardless of implementation language.",
    "G-2.1-devprod-201");

  add("2-04", "2.1", "support", ["tools", "guide"],
    "A generic adjust_account tool can schedule a renewal, waive a fee, or add a credit, depending on a mode argument. These actions have different authorizers and audit fields, and calls are being misclassified. Which redesign best exposes those distinctions?",
    ["Add previous mode choices to the account history so the model can copy common values.",
     "Ask the model to infer the mode from the requested amount and validate only the generated prose.",
     "Expose purpose-specific operations with their own required arguments, descriptions, and authorization checks.",
     "Replace the mode with a flexible note and let the adapter infer the operation from that note."],
    [2], "Separate interfaces make materially different operations and their policies explicit. Each can validate the fields appropriate to its own purpose.",
    "", "6");

  add("2-05", "2.2", "research", ["results", "mcpTools"],
    "An MCP source lookup times out. Its warning is returned as ordinary document text, so Claude quotes it as evidence. How should the server and host represent that failure?",
    ["Set isError in the MCP result and preserve it as an error on the corresponding Claude tool_result, with a clear timeout message.",
     "A standard success block with an empty heading and the timeout as its first paragraph.",
     "An assistant-only text block that says the API itself is temporarily unavailable.",
     "A new tool_use ID generated for the timeout so it can be handled as an independent request."],
    [0], "The MCP isError flag identifies a failed tool execution. When the host translates the result for the Messages API, it should preserve that meaning using is_error and correlate the result with the original tool request.",
    "G-2.2-cs-001 G-2.2-research-201");

  add("2-06", "2.2", "support", ["mcpTools", "guide"],
    "The account service can return no matching subscriptions, time out, or refuse an operation under a published policy. Which response design gives an MCP client enough information to act correctly?",
    ["Use one retryable error for all three conditions because none returned a subscription.",
     "Return successful empty results in all three cases and let the assistant infer the reason.",
     "Use a retryable timeout category, a nonretryable policy category, and a successful empty result for a completed search.",
     "Categorize each condition by the number of items returned and retry cases below a threshold."],
    [2], "No matches can be a successful query. A temporary backend failure and a business rule denial need different recovery decisions, so distinguish them using the result status and structured details.",
    "G-2.2-cs-002 G-2.2-cs-201", "7 8");

  add("2-07", "2.2", "research", ["mcpTools", "guide"],
    "A paper-fetch tool receives an ID that fails its documented format. The server is healthy, and the agent can consult the catalog for a valid ID. How should the tool describe the failure?",
    ["Mark it as a transient error and suggest retrying the identical request after a delay.",
     "Return a success response containing a blank document that the agent can fill later.",
     "Mark it as a permission problem and tell the agent to request a new credential.",
     "Identify the invalid ID as an input error, state the expected value, and let the agent revise the call."],
    [3], "Validation failures tell the caller what to correct. Repeating unchanged input is unlikely to help even when a corrected request can succeed.",
    "G-2.2-research-001 G-2.2-research-202");

  add("2-08", "2.2", "research", ["results", "parallel"],
    "A parallel set of source lookups produces one timeout and two successful documents. The client’s error handler throws for the entire set, leaving no results in the conversation. What should change?",
    ["Retry the full set with identical calls and drop the first two successes.",
     "Collect outcomes per request and return both success blocks plus an error block for the failed lookup.",
     "Choose one successful result to stand in for all three requests so the loop stays simple.",
     "Return the two successful blocks and omit the failed lookup from the next message."],
    [1], "Isolate failures at the call level. Every requested call needs a response, and the model can retain successful evidence while deciding how to handle the failure.",
    "G-2.2-research-101");

  add("2-09", "2.3", "research", ["subagents", "sdkPermissions"],
    "A report writer sends every verification request back through its coordinator, adding a round trip each time. Most are checks against cited material, and some resolve a fact the next paragraph depends on. A few require finding new sources. How should the team reduce latency while keeping broad research under the coordinator’s control?",
    ["Give the writer a scoped source-verification tool and keep new-source research with the coordinator.",
     "Have the writer collect verification requests while drafting and send them in one batch before finalizing.",
     "Allow the writer to use the research worker’s search tools and log every call for the coordinator.",
     "Have the research worker collect extra facts from every source in anticipation of follow-up checks."],
    [0], "The scoped tool avoids handoffs for the common case. Batching delays checks needed during drafting, sharing broad search bypasses the coordinator’s control, and prefetching can spend effort on facts that the writer never needs.",
    "G-1.3-devprod-202 OS-09", "30");

  add("2-10", "2.3", "extract", ["tools"],
    "A pipeline already knows which extractor a document needs. Its interactive helper, by contrast, sometimes can answer without a tool. The model and request settings support forced choices. Which two configurations meet these needs?",
    ["Use any for the pipeline while advertising several extractors and expecting a specific one.",
     "Use a named tool choice for the already-selected extractor.",
     "Use none in the interactive helper so it retains the ability to call tools when uncertain.",
     "Use auto when the helper may choose between answering and calling a tool.",
     "Force the same extractor anywhere a document is mentioned, including tool-free helper turns."],
    [1, 3], "A named tool choice selects a particular tool; any guarantees some tool when supported. auto allows the model to answer directly or select an appropriate tool.",
    "", "31 32 60");

  add("2-11", "2.4", "dev", ["mcpArchitecture", "mcpServer", "mcpClient"],
    "Three teams need access to a private parts catalog plus a ticket tracker that already has an approved MCP integration. They want to maintain only one implementation of the parts lookup. What should they build?",
    ["A different application-native parts wrapper for each team and a replacement for the existing tracker integration.",
     "One reusable MCP server for the private catalog and client connections to it and the approved tracker server.",
     "One shared system prompt with the catalog schema, leaving each application to recreate the executable lookup.",
     "A resource containing the parts database credentials, which the assistant reads to run each lookup directly."],
    [1], "An MCP server can publish operations for multiple clients, and the client can translate discovered tool schemas and calls for the model. Reuse approved integrations with the behavior and permissions you need.",
    "G-2.4-cs-001 G-2.4-cs-202 G-2.4-research-201");

  add("2-12", "2.4", "support", ["mcpResources", "mcpTools"],
    "The support host needs to load a stable service policy when a case opens and later let the model schedule an authorized appointment. Which MCP primitives fit?",
    ["Publish the policy as a prompt and appointments as a resource the model edits.",
     "Expose both as resources and encode the appointment’s side effect in its URI.",
     "Publish the policy document as a resource and the scheduling operation as a tool.",
     "Expose both as prompts and have the host interpret the generated completion as a booking."],
    [2], "The policy is addressable data the application can read. Scheduling is an operation with arguments and side effects, so expose it as an appropriately authorized tool.",
    "G-2.4-cs-101", "41");

  add("2-13", "2.4", "research", ["mcpResources","guide"],
    "A research application needs the list of available report sections and the text of a section selected by its identifier. Which two read interfaces make this catalog easy for the host to use?",
    ["A resource that lists sections and their identifiers.",
     "Individually addressable section resources, which can share a URI template.",
     "One mutable resource whose meaning depends on the last user to access it.",
     "A discovery tool that guesses a section from a partial report title every time.",
     "A separate model conversation to discover the address of every section."],
    [0, 1], "A catalog lets the host discover what exists. Addressable resources let it retrieve only the relevant material.",
    "G-2.4-cs-201 G-2.4-research-002");

  add("2-14", "2.4", "dev", ["mcp","tools","guide"],
    "Claude keeps using literal repository search to find calls to dynamically registered handlers. An existing MCP tool already resolves those registrations, but its description only says “searches code.” What should the team change?",
    ["Hide the tool’s result schema and require it for every repository task.",
     "Delete all built-in file search capabilities from the project.",
     "Describe which registrations the MCP tool can trace, what input it needs, and what results it returns.",
     "Rename the server without changing how its tool capability is described."],
    [2], "An actionable description tells the agent when specialized MCP search is a better fit than literal matching.");

  add("2-15", "2.4", "dev", ["mcpResources", "mcpClient"],
    "In a custom host, a developer selects a policy from the MCP resource list. Claude receives only its URI and cannot describe the latest policy. What part is missing?",
    ["Adding the URI to the model’s stop sequences so it can recognize resource syntax.",
     "Switching the resource to a prompt without adding any content-loading logic to the host.",
     "Assuming the Messages API can connect to any listed resource automatically.",
     "Reading the resource through the MCP client and passing its content to the model as relevant context."],
    [3], "Resource discovery and resource reading are separate operations. A custom host can attach the returned content to the new request so the model has evidence to reason over.",
    "G-2.4-devprod-001 G-2.4-research-202");

  add("2-16", "2.4", "dev", ["mcp","guide"],
    "The project already defines a shared documentation integration. An engineer wants to try a second, experimental service across personal projects without changing anyone else’s setup. Which configuration fits?",
    ["Add the experimental server at user scope and leave the documentation server in project scope.",
     "Commit both services in project configuration so the team can choose whether to use them.",
     "Move the shared service to the engineer’s user configuration and place the experiment in the shared project file.",
     "Replace the shared documentation server temporarily because Claude Code can load only one server."],
    [0], "Project-scoped servers can be shared across a team. A user-scoped server can coexist with them without becoming part of the shared configuration.");

  add("2-17", "2.4", "research", ["mcpTools","mcpClient","guide"],
    "A research host connects to an MCP server and wants Claude to use its available citation and document tools. It currently exposes only server names. What should the host provide before the first tool-using request?",
    ["Names of servers alone so the model can derive the argument schemas from prior knowledge.",
     "A static list of operation names without inputs or capabilities.",
     "The discovered tool definitions from the connected servers, including descriptions and input schemas.",
     "The latest tool output as a substitute for the server’s tool definitions."],
    [2], "Tool discovery supplies the actual interfaces. The host can expose tools from multiple connections in the same available catalog.",
    "G-2.4-research-001");

  add("2-18", "2.4", "dev", ["mcp"],
    "A Claude Code user has tools from a documentation server but no tools from the team’s issue tracker. No issue-tracker server is configured in the current project or user environment. What step adds it without disturbing the other integration?",
    ["Replace the documentation server with the issue server because only one external server can connect per session.",
     "Register the issue-tracker server at the appropriate scope and check its connection and tool availability.",
     "Change the model so it automatically discovers organization servers by their product names.",
     "Copy the desired tool names to CLAUDE.md and restart without registering another server."],
    [1], "Claude Code connects to each registered server. Registration and connection health are the first things to verify if a server’s entire tool set is missing.",
    "G-2.4-devprod-101 G-2.4-devprod-201");

  add("2-19", "2.3", "extract", ["tools","guide"],
    "Every intake request must produce a tool call. Several classifiers are available and the correct one depends on the document. The model and request settings support required tool use. Which setting matches the requirement?",
    ["auto, because a well-written prompt makes calls mandatory.",
     "none, so the model can select a classifier by returning its name in plain text.",
     "Force a single classifier regardless of the incoming document.",
     "any, so the model must call a tool and can choose which one."],
    [3], "any requires a tool call while leaving the selection to the model. A named choice instead forces a specific tool.");

  add("2-20", "2.4", "dev", ["mcp", "settings"],
    "An engineering team wants Claude Code to discover the same version-controlled MCP configuration in every checkout. Developers and CI receive separate credentials from a secret manager. Which approach also avoids maintaining a configuration-generation step?",
    ["Commit a project .mcp.json that references a variable supplied by each developer’s environment or CI.",
     "Commit an encrypted .mcp.json template and render a decrypted project configuration during startup.",
     "Commit setup instructions for installing an equivalent user-scoped server on every developer machine and CI runner.",
     "Commit a script that reads the secret manager and generates a local project .mcp.json after checkout."],
    [0], "Project scope shares the configuration, and environment expansion resolves each credential at runtime. The template and script approaches add a generation step. User scope requires separate provisioning and can drift from the checked-in project.",
    "", "40");

  add("2-21", "2.5", "dev", ["cli", "codeSubagents", "guide"],
    "An engineer first wants every file ending in .contract.test.ts, then wants to find files that actually contain the literal CONNECTION_STALE. Which pair fits the two searches?",
    ["Read for the file-name pattern, then Glob for the literal text.",
     "Glob for the file-name pattern, then Grep for the literal text.",
     "Grep for the file-name pattern, then Glob for the literal text.",
     "Edit in preview mode for the file-name pattern, then Read for the literal text across the whole repository."],
    [1], "Glob matches paths. Grep searches file contents and can also be restricted to a path pattern when the tasks are combined.",
    "G-2.5-devprod-001 G-2.5-devprod-002");

  add("2-22", "2.5", "dev", ["practices", "guide"],
    "Claude Code must change one generated client initializer. The same snippet appears in three methods, so the first Edit attempt fails as ambiguous. What should the agent do before changing anything?",
    ["Repeat the same Edit call with a higher max_tokens value.",
     "Replace the snippet everywhere and test only the target initializer.",
     "Use Glob to narrow the method name and submit the same text anchor again unchanged.",
     "Read the relevant code, identify a unique anchor around the intended occurrence, and make the targeted edit."],
    [3], "A unique anchor prevents unintended edits to identical code. When the task truly requires changing all repeated occurrences, verify the full file and use an appropriate explicit replacement or a checked rewrite.",
    "G-2.5-devprod-201", "43");

  add("2-23", "2.5", "dev", ["guide","practices"],
    "An internal module re-exports a function under several aliases. Grep for the implementation name finds the declaration but misses consumers. How should the assistant trace actual usage?",
    ["Use Read on the wrapper exports to identify aliases, then Grep for those exported names across the repository.",
     "Repeat a literal search for the original name and treat missing matches as proof there are no consumers.",
     "Glob for files whose names match the implementation and ignore imports elsewhere.",
     "Load every file in the repository into one request before checking the wrapper exports."],
    [0], "Follow the wrapper’s exported names to discover call sites that do not contain the original implementation name.");

  add("3-01", "3.1", "ci", ["memory", "headless"],
    "A release job creates tests that ignore the team’s naming conventions. The lead engineer sees consistent behavior locally because the conventions live in their home-directory instructions. Where should a shared version go?",
    ["In the lead’s auto-memory directory, with a copy of their home directory on the CI runner.",
     "In a gitignored CLAUDE.local.md and a different manual copy on every runner.",
     "In a repository CLAUDE.md or .claude/CLAUDE.md committed with the project.",
     "In the CLI invocation history so each fresh checkout can replay the lead’s earlier prompts."],
    [2], "Project instructions travel with a normal checkout. Home-directory and local-only instructions depend on the individual machine and will be absent in a clean runner.",
    "G-3.1-ci-202 G-3.1-codegen-001 G-3.6-devprod-201", "11 45 48");

  add("3-02", "3.1", "dev", ["memory"],
    "An engineer wants Claude to prefer concise explanations across all their projects. Their team’s shared code conventions should still apply in each repository. Where should the engineer put the personal preference?",
    ["In their user-level ~/.claude/CLAUDE.md, while leaving shared conventions in each repository’s project instructions.",
     "In the first repository’s committed CLAUDE.md so the preference follows them to unrelated projects.",
     "In a directory-level instruction file under one service’s test directory.",
     "In an organization-wide instruction managed centrally for every engineer."],
    [0], "User-level instructions apply across the engineer’s projects. Claude Code also loads the applicable project instructions for the workspace.",
    "G-3.1-codegen-201 G-3.1-devprod-201");

  add("3-03", "3.1", "dev", ["memory","guide"],
    "The frontend and data-import packages each have local conventions. The whole company shares a short testing standard. Where should a rule unique to the data-import package go?",
    ["In an engineer’s user-level instructions so it follows that engineer to other repositories.",
     "In the root instructions with all package rules repeated under a single heading.",
     "In the CI job prompt so the rule is unavailable during local work.",
     "In the data-import package’s CLAUDE.md, with applicable shared guidance kept at repository scope."],
    [3], "Directory instructions put package-specific context near the files they apply to while preserving the repository’s shared instructions.");

  add("3-04", "3.1", "code", ["memory"],
    "The team’s always-applicable release and testing instructions have different maintainers. They should remain in the normal project instruction set while being edited in separate files. What should the team do?",
    ["Use plain Markdown links and depend on Claude deciding to read them each time.",
     "Keep a short CLAUDE.md that imports versioned topic files using @ references.",
     "Put both files into an opt-in skill configured for explicit invocation.",
     "Save the files in a past session and have engineers resume that session before working."],
    [1], "Imports split maintenance across files while including their contents as project instructions. Use them for guidance that genuinely needs to load in those sessions.",
    "G-3.1-ci-001 G-3.1-devprod-202");

  add("3-05", "3.1", "dev", ["memory","guide"],
    "Two engineers see inconsistent review guidance. One suspects a personal CLAUDE.md contains an unexpected rule. Which Claude Code command can list instruction file locations so they can open and inspect the user-level file?",
    ["Review the most recent tool-call logs for a failed write.",
     "Enable verbose build output to infer which review criteria were active.",
     "Use /memory to list the user and project instruction files.",
     "Replace the model and make the same request from an unrelated repository."],
    [2], "/memory lists the instruction file locations and lets developers open them. In current Claude Code, /context all also helps verify which files are in the active context.",
    "G-3.1-ci-201");

  add("3-06", "3.1", "dev", ["memory", "practices"],
    "The project CLAUDE.md repeats onboarding prose and tells Claude to “write proper tests.” Generated tests use arbitrary fixtures. Which two changes improve this instruction surface?",
    ["Remove background material that does not guide recurring project work.",
     "Duplicate all guidance in each subdirectory so it receives more attention.",
     "Specify observable expectations, such as where factories live and which behaviors need regression tests.",
     "Add an appendix of every historic test command without identifying the supported one.",
     "Move the only test rule into a personal file on the lead engineer’s machine."],
    [0, 2], "Short, actionable instructions compete for less context and give the model a checkable standard. Keep the shared test conventions where developers and automation can both load them.",
    "G-3.1-devprod-002 G-3.6-ci-202");

  add("3-07", "3.2", "code", ["skills"],
    "A checked-in skill is missing from discovery. The team put audit-widget.md directly under .claude/skills and pasted a long reference table and a helper script into it. Which two changes align with skill discovery and progressive loading?",
    ["Rename the file README.md at the same location so all skills can use it.",
     "Put the entry point at .claude/skills/audit-widget/SKILL.md.",
     "Copy the entire script and reference into the tool’s one-line description.",
     "Keep the procedure in SKILL.md and link bundled reference and script files for use when needed.",
     "Use a CLAUDE.local.md import of the complete skill for every new hire."],
    [1, 3], "A Claude Code skill has a named directory and a SKILL.md entry point. Supporting files keep the routine instructions focused and are available when a task requires them.",
    "G-3.2-codegen-001 G-3.2-codegen-301");

  add("3-08", "3.2", "dev", ["memory", "skills"],
    "A short rule about commit-message metadata must apply throughout a repository. A ten-page release procedure is useful only during releases. How should the team divide the content?",
    ["Put both in a skill that the model might discover after the first commit is proposed.",
     "Keep both in a large global memory file so every repository loads the release procedure.",
     "Put the release procedure in CLAUDE.md and use a local-only skill for the commit convention.",
     "Keep the standing convention in project instructions and move the release procedure into a release skill."],
    [3], "Standing instructions should already be present when needed. A skill can defer the full procedure until the relevant workflow invokes it.",
    "G-3.2-codegen-201 G-3.2-devprod-002", "49");

  add("3-09", "3.2", "code", ["skills"],
    "Two skills are meant for different jobs, repository diagnostics and test-fixture maintenance, but both descriptions start with “helps with code.” The fixture skill often triggers during diagnostics. What should the maintainers revise first?",
    ["Write descriptions with distinct trigger situations, expected inputs, and boundaries between the two skills.",
     "Make one SKILL.md much longer so its content wins the activation decision.",
     "Use the same description for both but put diagnostics in the first alphabetical directory.",
     "Preload the full fixture workflow into every project conversation."],
    [0], "Discovery and model selection use the description. Distinct triggers and examples help the model choose the right skill before it loads the full instructions.",
    "G-3.2-codegen-302 G-3.2-devprod-001");

  add("3-10", "3.2", "dev", ["skills"],
    "The platform team maintains an organization-wide skill called release-check. A developer wants a more detailed local variant while preserving easy access to the managed one. What is the reliable configuration?",
    ["Create a personal skill of the same name and assume the newest file always wins.",
     "Modify the managed skill file in place and hope the next policy refresh retains the change.",
     "Give the local variant a distinct name and a specific description.",
     "Use the managed name as the new skill’s directory and distinguish it only in an internal paragraph."],
    [2], "A unique name avoids scope precedence and gives the developer two independently addressable skills.",
    "G-3.2-devprod-301");

  add("3-11", "3.2", "code", ["skills"],
    "A repository still uses Claude Code’s single-file custom-command format. A team wants /prepare-fixtures available to everyone who clones the repo. Where should they keep the command file?",
    ["In the author’s ~/.claude/commands so the command name appears in the local menu.",
     "In the repository’s .claude/commands/prepare-fixtures.md.",
     "In the root README as a level-two heading without Claude Code command configuration.",
     "In .claude/rules/prepare-fixtures.md with a path glob matching every fixture."],
    [1], "The project commands directory scopes the legacy command to the checkout and lets the team version it. New reusable workflows can also be packaged as project skills.",
    "OS-04");

  add("3-12", "3.5", "code", ["practices","guide"],
    "A developer asks Claude to add a cache to a service, but the invalidation rules and behavior during outages are still undecided. What should the developer do before implementation?",
    ["Have Claude implement the first plausible policy and defer the discussion until deployment.",
     "Supply examples of the repository’s formatting conventions but leave cache behavior implicit.",
     "Ask Claude to write retries around all cache operations without discussing the failure modes.",
     "Ask Claude to interview them about freshness, invalidation, and failure behavior, then agree on the requirements."],
    [3], "The interview pattern surfaces design assumptions while they are still inexpensive to change.");

  add("3-13", "3.2", "dev", ["skills", "codeSubagents"],
    "A /trace-build skill runs a verbose investigation. The person who invoked it wants a concise report in the main conversation, with the intermediate tool output contained in a separate context. How should it execute?",
    ["Use context: fork and choose a suitable subagent for the skill.",
     "Use user-invocable: false and let the main session continue calling the same tools.",
     "Use argument-hint to summarize the investigation output in the invocation menu.",
     "Import every diagnostic transcript into CLAUDE.md before running the skill."],
    [0], "A forked skill executes in a delegated context and returns a result to the main session. The agent selection can match the work and available tools.",
    "", "12");

  add("3-14", "3.2", "code", ["skills","permissions","guide"],
    "A documentation skill needs to read source files and write generated notes. The team also needs to enforce a firm prohibition on unrelated shell actions. Which configuration principle fits?",
    ["Keep all permissions broad and describe the desired limits only in the skill’s text.",
     "Pre-approve Bash in the skill because documentation generation rarely needs it.",
     "Pre-approve only the intended tools for the skill and use an enforceable deny rule for prohibited actions.",
     "Set an argument hint to limit tool execution to documentation paths."],
    [2], "In current Claude Code, allowed-tools pre-approves listed tools during skill invocation. Use permission rules to enforce what must be blocked.");

  add("3-15", "3.2", "code", ["skills"],
    "Developers type /new-mapper without its required service name because autocomplete gives no clue about the argument. Which skill field should advertise the argument format?",
    ["argument-hint",
     "user-invocable",
     "context",
     "allowed-tools"],
    [0], "argument-hint displays the expected input to the developer. The skill can reference arguments in its instructions and still validate missing or invalid input.",
    "", "15");

  add("3-16", "3.3", "code", ["memory", "guide"],
    "Only files matching **/*.contract.test.ts need a contract-test convention. They are spread across multiple product directories. Where should that instruction live?",
    ["In every directory’s local instructions, repeating the rule even for unrelated source files.",
     "In a global user instruction with a note asking the model to remember which suffix applies.",
     "In the main CLAUDE.md with all of the detailed contract rules loaded for any project task.",
     "In .claude/rules with paths frontmatter matching the contract test pattern."],
    [3], "Path-scoped rules load for matching work across directory boundaries. That keeps a specialized convention available without making it global.",
    "OS-06");

  add("3-17", "3.4", "code", ["practices", "permissions"],
    "An engineer has two requests. One fixes a known misspelling in one line. The other reorganizes cross-package service boundaries with two plausible designs. Which approach makes sense?",
    ["Use Plan mode for both and require a full architecture proposal before fixing the spelling.",
     "Fix and verify the narrow typo directly. Use Plan mode to explore and agree on the service redesign before edits.",
     "Apply the service redesign directly so the diff can surface dependencies, then use Plan mode for the spelling issue.",
     "Start both in an unrestricted execution mode and ask for a written plan only after files change."],
    [1], "A small, understood change needs little discovery. An architectural change benefits from exploring dependencies and options before modifying source files.",
    "G-3.4-codegen-202 G-3.4-devprod-001 G-3.4-devprod-002 G-3.4-devprod-003 OS-05");

  add("3-18", "3.4", "code", ["practices", "permissions"],
    "Claude proposes a migration plan that omits the fallback path. The engineer wants to keep the same analysis context and allow edits after the plan is corrected. What should happen next?",
    ["Approve the current plan for edits, then rely on the implementation to rediscover the fallback.",
     "Close the session, start a new one in execution mode, and pass the original request only.",
     "Request the missing fallback in Plan mode, review the revised plan, and then approve execution in that session.",
     "Remain in Plan mode and ask a write tool to apply the original proposal while review is pending."],
    [2], "A reviewed plan is a handoff point. Fix omissions before approving edits and keep the existing context for implementation when it is valid.",
    "G-3.4-codegen-001 G-3.4-codegen-201");

  add("3-19", "3.5", "code", ["practices", "guide"],
    "A transform currently drops a row whose optional quantity is absent. The desired behavior is to retain the row with a null quantity. Which iteration gives the strongest evidence of a fix?",
    ["First add a regression test with the input and expected retained row, reproduce the failure, make a minimal change, and rerun it.",
     "Make the change first and then test only rows with a valid quantity to confirm normal behavior.",
     "Ask the agent to explain the intended behavior and accept the explanation as verification.",
     "Adjust the test harness to mark all missing-quantity rows as skipped until the patch is published."],
    [0], "A reproducible edge-case test establishes the failing behavior and supplies a stable target for the implementation.",
    "G-3.5-codegen-001 G-3.5-devprod-002");

  add("3-20", "3.5", "code", ["practices","guide"],
    "Claude repeatedly interprets “normalize the imported names” differently. The team has already agreed on behavior for blank, mixed-case, and hyphenated values. Which input makes the next coding iteration most useful?",
    ["A longer prose request to normalize names consistently.",
     "One example of a standard name and freedom to infer all edge cases.",
     "A request to try again without changing the requirements.",
     "A few concrete inputs paired with their exact expected outputs, including the cases that were misinterpreted."],
    [3], "Concrete transformation examples define intended behavior and can become acceptance cases for the next implementation pass.");

  add("3-21", "3.5", "code", ["practices", "guide"],
    "Three requested changes share a public enum and its exhaustive switch sites. Implementing each in a separate task caused earlier tasks to break assumptions made by later ones. What should the engineer give Claude?",
    ["Three unrelated sessions that each modify the enum with no shared plan.",
     "One coordinated task describing all three changes, the shared invariants, and a test for the combined behavior.",
     "A request to limit each change to the file mentioned in its ticket, regardless of dependent callers.",
     "One task to change the enum and a later task to make the broken switch sites ignore unknown values."],
    [1], "Closely coupled changes need a shared view of the contract and its dependents. A regression check for the combined behavior can expose inconsistent assumptions.",
    "", "16");

  add("3-22", "3.6", "ci", ["cli", "headless"],
    "A scheduled runner should ask Claude Code to summarize test failures and pass the response to a following step. No engineer will be at a terminal. Which execution mode fits?",
    ["Launch the interactive client without a prompt and let the runner wait for a human to type.",
     "Maintain a permanently open session and require a person to press Enter after each run.",
     "Run claude -p with the task and capture its output from the job.",
     "Store the prompt in a commit description and use only the CLI version command in the runner."],
    [2], "Print mode accepts a prompt programmatically and returns output to the caller, which suits pipelines and scheduled jobs.",
    "G-3.6-ci-101 OS-10");

  add("3-23", "3.6", "ci", ["guide","headless"],
    "An automated review reruns whenever a developer pushes a commit. It posts a fresh copy of every old finding, including findings already fixed in the new diff. What context and instruction should the job supply?",
    ["Include previous findings and the current change, and request only new or still-unaddressed issues.",
     "Use only the old findings so every issue receives exactly the same text as before.",
     "Keep just the latest commit message and ask Claude to infer all open comments.",
     "Start a fresh reviewer with no prior finding list and ask it to report everything it sees."],
    [0], "Prior findings give the fresh review a comparison set. Checking them against the current change helps suppress resolved or duplicate comments.");

  add("3-24", "3.6", "ci", ["guide","practices"],
    "A CI test-generation job produces several new test files, but they repeat scenarios that are already covered. The job sees only the implementation diff. What should it inspect before proposing additions?",
    ["Only the coverage percentage, because it is enough to identify the tested behavior.",
     "Earlier generated suggestions without inspecting the current test suite.",
     "The same implementation diff twice to increase the model’s confidence.",
     "Relevant existing tests and fixtures, so it can target behaviors that are actually missing."],
    [3], "Existing tests show which scenarios and fixtures already exist. The model can then propose additions against concrete coverage gaps.");

  add("3-25", "3.6", "ci", ["headless", "cli"],
    "A build step keeps grepping review prose to find inline comments. Each comment needs a file and line, and other steps consume the final result. Which two changes provide a programmatic contract?",
    ["Use --output-format json with --json-schema and read the result’s structured_output field.",
     "Put file and line in the required properties of the finding schema.",
     "Set --output-format text and split the last line at the first colon.",
     "Declare the fields as examples only and assume JSON output requires every example key.",
     "Drop structured fields and let the next step infer file paths from the wording."],
    [0, 1], "The CLI can validate JSON output against a schema. A finding object’s required list expresses which fields every accepted object contains.",
    "G-3.6-ci-001 G-3.6-ci-204", "46");

  add("3-26", "3.3", "code", ["memory", "guide"],
    "A migration rule in .claude/rules has a paths pattern of db/*.sql. Claude does not load the rule for db/migrations/archive/2026.sql. The rule should apply to SQL files anywhere under db. What should the team change?",
    ["Use db/**/*.sql in the rule’s paths field so nested SQL files match.",
     "Change the rule’s filename to match the migration filename while keeping the same paths pattern.",
     "Move the pattern into a comment in the rule body so Claude decides whether it applies.",
     "Remove the paths field so the rule applies only when a SQL file is opened."],
    [0], "The paths field controls conditional rule loading. A recursive glob covers nested directories while keeping the rule scoped to SQL under db.");

  add("4-01", "4.1", "ci", ["prompting", "evaluations"],
    "A review bot instructed to “improve every comment” flags most terse comments in otherwise correct code. The team wants review findings only when a comment would cause a reader to misunderstand behavior. What should the prompt specify?",
    ["Raise severity for files with many comments and let the model infer which comments are risky.",
     "Require a finding to identify a concrete mismatch between the comment’s claim and the code’s observable behavior.",
     "Ask the bot to list every bland comment in a separate section for later manual sorting.",
     "Keep the prompt and tell a stronger model to reason longer about the author’s intentions."],
    [1], "A checkable inclusion criterion gives the reviewer a consistent threshold. A count or a general request for improvement cannot define which comments are materially misleading.",
    "G-4.1-ci-001 G-4.1-ci-201", "50");

  add("4-02", "4.1", "extract", ["prompting"],
    "An analyst asks for “a quick overview of obligations” and receives variable-length summaries that often omit owners and dates. Which instruction makes the output usable for the tracking sheet?",
    ["Ask for a professional, helpful summary and let the model decide which details are important.",
     "Instruct the model to be concise and discuss commitments only when the document is long.",
     "Add a general explanation of why the team tracks obligations, with no required output fields.",
     "Specify one entry per obligation with owner, action, and deadline, and say what to emit when a value or obligation is absent."],
    [3], "Name the extraction target, fields, output unit, and behavior for missing information. That gives the model observable requirements and the reviewer something to verify.",
    "G-4.1-extract-001 G-4.1-extract-214 G-4.1-extract-217");

  add("4-03", "4.1", "ci", ["prompting", "evaluations"],
    "A build-triage prompt labels every intermittent failure as a flaky test, including failures introduced by dependency upgrades. What revision would better distinguish causes?",
    ["Direct the reviewer to inspect timing, dependency changes, infrastructure logs, and recent code changes before assigning a category, and require supporting evidence.",
     "Keep the prompt and require a shorter label so repeated classifications are more consistent.",
     "Flag any test with two different outcomes without examining what changed between runs.",
     "Report the first plausible explanation and set aside any contradictory build evidence."],
    [0], "Explicit diagnostic checks make the reviewer inspect competing explanations. Requiring evidence makes its classification easier to verify.",
    "G-4.1-ci-202");

  add("4-04", "4.1", "ci", ["evaluations", "prompting"],
    "A grader returns “7/10” for generated regression tests. Engineers cannot determine whether it judged edge-case coverage, the assertions, or code style. What should the evaluation contract require?",
    ["A binary verdict, with thresholds chosen independently each time the grader runs.",
     "The grader’s exact token count so the team can distinguish short and long evaluations.",
     "A stable rubric for test relevance and assertions, with criterion-level grades and brief evidence in structured fields.",
     "The original test author’s self-reported grade, followed by the grader’s average score."],
    [2], "Concrete criteria separate distinct properties of the output. A short structured justification makes scores diagnosable and useful for revision.",
    "G-4.1-ci-002");

  add("4-05", "4.2", "ci", ["prompting", "evaluations"],
    "Two findings both involve a missing check, but only one can corrupt persistent data. The grader repeatedly gives them equal severity even though the definitions are written down. Which example design best teaches the distinction?",
    ["Include only the longest finding and use the default severity label each time.",
     "Pair near-boundary findings with their intended labels and a short reason linking each label to its impact.",
     "Include unrelated findings of extreme severity and remove intermediate cases from the rubric.",
     "Use synthetic labels in the examples so the model does not infer a numerical pattern."],
    [1], "Boundary cases and concise rationales show how a rule applies when surface features look similar. The examples should make the deciding evidence visible.",
    "G-4.1-ci-203 G-4.2-ci-002 G-4.2-extract-213", "51");

  add("4-06", "4.2", "ci", ["prompting"],
    "A reviewer must write comments in a specific tone and include a location, an impact statement, and an action. Illustrations are currently mixed with the live diff and sometimes get reviewed themselves. What change addresses both problems?",
    ["Hide the examples at the bottom of the live diff as ordinary code comments.",
     "Send reviewer comments without their input examples and let the model infer how they map.",
     "Repeat the required field names several times and remove all examples of how comments should read.",
     "Mark paired example inputs and ideal comments as examples, and delimit the live diff in its own section."],
    [3], "Labeled examples demonstrate the exact format and style. Clear boundaries help the model tell demonstrations from the material it must review now.",
    "G-4.2-ci-001 G-4.2-ci-004 G-4.2-ci-210");

  add("4-07", "4.2", "extract", ["prompting", "evaluations"],
    "A receipt parser does well on one-page English receipts but misses line items on multi-page receipts and unlabelled totals on handwritten slips. Which examples should be added first?",
    ["Include correct outputs for representative failures and keep coverage of common formats.",
     "Take more examples from the one-page layout that already performs reliably.",
     "Choose lengthy examples at random without checking whether their output is correct.",
     "Use the same easy receipt in several variations with different merchant names."],
    [0], "Use evaluation results to choose instructive case types. Diverse, accurate examples can teach behaviors the current prompt misses.",
    "G-4.2-ci-003 G-4.2-extract-002");

  add("4-09", "4.3", "extract", ["tools", "prompting"],
    "A parser’s schema accepts a number in duration_hours. Documents contain time spans such as “90 min,” but sometimes the parser stores 90 hours. What directly fixes the difference in meaning?",
    ["Change the property’s JSON type from number to integer so all inputs fit the same unit.",
     "Define the unit conversion explicitly with input-to-output examples and verify it against the source unit.",
     "Increase max_tokens so the model can output a longer number with more decimal places.",
     "Add duration_hours to required and leave all units to the model’s default interpretation."],
    [1], "The JSON shape permits all valid numbers. Explicit mappings such as 90 minutes to 1.5 hours define the semantic conversion. Known arithmetic can also be applied and checked deterministically.",
    "G-3.5-codegen-002 G-4.3-extract-211", "17");

  add("4-10", "4.3", "extract", ["tools", "strict", "structured"],
    "A service requires an extraction as the arguments to a client-side record tool. Text answers sometimes add headings. Where should the contract be enforced when the model supports forced strict tool use?",
    ["Send the schema as prose and convert every markdown response into a record with a regex.",
     "Define the required properties in the user message and parse the first text block.",
     "Allow the host to invent and register the model’s first tool name after generation.",
     "Send the record tool in tools with a strict input schema and select that tool with tool_choice."],
    [3], "A strict tool schema constrains the arguments and a supported named choice requests the intended call. For a direct final JSON response instead of a tool invocation, Claude also supports structured response output.",
    "G-4.3-extract-004 G-4.3-extract-220", "53");

  add("4-11", "4.3", "extract", ["results", "toolOverview"],
    "The parser reads response.content[0].input. Some valid extractions start with a short text block and then call the record tool. How should it find the structured record?",
    ["Find the tool_use block for the expected record tool and read its input field.",
     "Always read response.content[1], because an explanation must occupy the first block.",
     "Parse all response text blocks as JSON and keep the last valid object.",
     "Use the output-token count as an index into the list of content blocks."],
    [0], "Content blocks have types and can occur in different positions. Identify the intended tool call explicitly and handle a missing or unexpected call as a separate case.",
    "G-4.3-ci-208 G-4.3-extract-001");

  add("4-12", "4.5", "extract", ["batches","guide"],
    "An overnight collection job must let Claude call a client-side lookup, inspect its result, and decide whether another lookup is needed. What does this requirement imply for the API design?",
    ["Submit the initial prompt as a single batch item and expect the batch job to invoke the client tool automatically.",
     "Encode the future tool results as empty placeholders in that item and let the batch fill them in.",
     "Use an application-controlled multi-turn loop for this stage. A single batch request cannot receive tool results mid-run.",
     "Enable asynchronous batch mode only for the lookups and feed all results to Claude before it generates the requests."],
    [2], "An application must execute client tools and provide their results on later requests. Reserve a batch request for work it can finish without this exchange.");

  add("4-13", "4.3", "extract", ["structured", "hallucinations", "guide"],
    "A field is mandatory in every returned record, but a source page can be smudged or omit the asset serial number entirely. How should the contract represent that case?",
    ["Use a required string and ask the model to infer a plausible serial number from neighboring records.",
     "Require the key, make its value nullable, and route records with missing evidence to the appropriate review path.",
     "Retry unchanged input until a nonempty serial number appears.",
     "Remove the key when the model is unsure and interpret every missing key as a valid serial number."],
    [1], "Presence of a key and evidence for a value are separate conditions. A required nullable field preserves a stable shape and lets the pipeline represent honest uncertainty.",
    "G-4.2-extract-212", "55 58");

  add("4-14", "4.3", "extract", ["structured", "guide"],
    "A document category enum is used for routing. A new supplier sends previously unseen labels that must be preserved for curators instead of being mapped to the nearest known category. What should the schema allow?",
    ["One open text field for the entire record and no category suitable for routing.",
     "A model-selected known category only, with the original label removed before handoff.",
     "A separate enum entry for each individual vendor label, updated only after every batch completes.",
     "An explicit other category and a companion field for the source label."],
    [3], "A controlled fallback keeps downstream routing stable and preserves the original value for review or future taxonomy changes.",
    "", "56");

  add("4-15", "4.4", "extract", ["evaluations", "structured"],
    "An extraction evaluator must check that a totals field equals the sum of numeric lines and that a free-text obligation faithfully interprets a scanned clause. Which design assigns suitable graders?",
    ["Check parsing and arithmetic in code, and use a separate evidence-grounded rubric or human review for the clause meaning.",
     "Use only a JSON Schema because it can determine whether an ambiguous clause supports the interpretation.",
     "Use a model reviewer for addition and let a parser validate the obligation’s meaning.",
     "Use exact string matching against generated prose for both checks, with no source or rubric."],
    [0], "Deterministic tests are best for syntax, shape, and calculable rules. Source-dependent judgments need meaningful reference evidence and evaluation criteria.",
    "G-4.4-extract-002 G-4.4-extract-215", "54");

  add("4-16", "4.4", "extract", ["structured", "evaluations", "guide"],
    "A record passes parsing but fails a validation rule requiring the completion date to follow the start date. Source text is available and contains both dates. What is the best bounded retry?",
    ["Repeat the original request unchanged for every record, including those that passed.",
     "Remove the validation rule and have a downstream user review the entire batch.",
     "Send the invalid record, relevant source text, and failed date rule in a correction request, then validate the result again.",
     "Drop both dates and re-create them from the current date in the retry service."],
    [2], "Carry the attempted output and actionable feedback into the repair. Revalidating the corrected record and capping retries makes failure handling explicit.",
    "G-4.4-ci-002 G-4.4-extract-001 G-4.4-extract-216", "57");

  add("4-17", "4.4", "extract", ["stops", "structured"],
    "Large manuals occasionally yield a record cut off mid-list. The trace shows max_tokens, and repeating the same request reproduces the cutoff. Which recovery targets the cause?",
    ["Add the missing closing punctuation and treat the resulting list as complete.",
     "Detect the stop reason and retry the affected input with a suitable output budget or smaller extraction scope.",
     "Mark the output as successful because the HTTP status was 200.",
     "Strip list items from the existing output until the incomplete record passes a parser."],
    [1], "max_tokens means generation hit its output limit. Increasing the allowed output or splitting a large extraction can recover missing content. Closing punctuation cannot reconstruct omitted items.",
    "G-4.4-extract-219");

  add("4-18", "4.5", "ci", ["batches", "guide"],
    "A team wants to lower costs for a merge check with a tight latency budget and a weekly report whose results are joined to thousands of change records. The report can wait for asynchronous processing. Which plan meets both needs?",
    ["Batch both workloads and retry merge checks with a synchronous call if polling reaches a timeout.",
     "Keep both workloads synchronous so report results can be matched reliably to individual change records.",
     "Batch the report and submit merge checks to a separate batch as soon as each pull request arrives.",
     "Keep the merge check synchronous and batch the report, matching each result by its request ID."],
    [3], "A timeout fallback spends part of the merge budget waiting and can duplicate work. Separate or immediate batch submission still has no predictable completion time. Report results can be matched by custom_id, so their order is immaterial.",
    "OS-11");

  add("4-19", "4.5", "extract", ["batches"],
    "A 40,000-item extraction batch completes with a small number of retryable failures. Results arrive in a different order from the input. How should the job retry just the affected documents?",
    ["Persist a mapping from custom_id to source, join results using that ID, and resubmit only eligible failures.",
     "Pair outputs with inputs by array position and retry every missing position.",
     "Submit the entire batch again and keep whichever result arrived most recently for each array position.",
     "Retry every document whose content resembles one of the errors, using the model to deduplicate afterward."],
    [0], "The order of batch outputs is not a reliable join key. Stable custom IDs allow accurate correlation and targeted retries without overwriting successful results.",
    "", "59");

  add("4-20", "4.6", "ci", ["evaluations", "guide"],
    "The same session writes tests and then reviews them. It often approves faulty tests after repeating the assumptions that produced them. What should the team change?",
    ["Give the same conversation more reasoning tokens and ask it to agree with its earlier test design.",
     "Ask it to rate itself twice and use the higher score.",
     "Run a fresh reviewer with the requirements, code, and tests, keeping the generation conversation out of the reviewer’s input.",
     "Resume the authoring session specifically so the reviewer inherits the original reasoning."],
    [2], "A reviewer needs the artifacts and criteria. Starting with independent context lets it examine assumptions without inheriting the author’s reasoning.",
    "G-4.6-ci-001 G-4.6-ci-206", "47 52");

  add("4-21", "4.6", "ci", ["practices", "guide"],
    "A verifier read the approved plan and confirmed the expected files, but missed an unrelated behavior change in a file that was never listed in the plan. What should anchor the next verification pass?",
    ["The implementer’s final summary, with any statements about extra files removed.",
     "The actual diff, including files outside the plan, checked against both the requirements and observed behavior.",
     "Only the plan’s file list, with a second pass over the same expected files.",
     "A synthetic diff regenerated from the plan so unplanned changes cannot distract the reviewer."],
    [1], "The plan records intent and the diff shows what actually changed. Check both to catch scope drift or missing work.",
    "G-4.6-ci-207");

  add("4-22", "4.6", "ci", ["guide", "agents"],
    "A large pull request has local mistakes and a changed data contract with downstream callers outside the touched files. One monolithic review has missed both kinds of issue. What review structure covers them?",
    ["Run one review per edited file with a common rubric, then deduplicate and merge all findings.",
     "Run two full-diff reviews independently and report findings where both reviewers agree.",
     "Use one reviewer with more context and a checklist that gives each changed file equal attention.",
     "Use focused file passes for local issues, then an integration pass tracing contracts and callers."],
    [3], "File-level passes give local issues focused attention. Combining their findings does not trace dependencies. Full-diff review still risks uneven attention, and requiring consensus can throw away real findings. A separate integration pass explicitly follows the changed contracts.",
    "G-4.6-ci-003 OS-12");

  add("5-01", "5.1", "support", ["messages", "results", "context"],
    "A support app calls the Messages API once per customer reply. It stores the chat bubbles but discards all assistant tool requests and user-role tool results. After reopening the case, Claude can no longer use the confirmed pickup date. Which state should the app provide?",
    ["The newest customer message and the ID of the previous HTTP request.",
     "Only the tool result text, attached as a system instruction with no request context.",
     "A properly ordered message history, preserving relevant assistant and user content blocks and complete tool request/result pairs.",
     "A list of earlier tool names as assistant text alongside the latest customer reply."],
    [2], "The Messages API uses the history provided in the current request. Keeping the relevant tool exchanges and earlier messages preserves facts that were never shown in a chat bubble.",
    "G-1.1-research-001 G-5.1-cs-001 G-5.1-cs-201 G-5.1-extract-001");

  add("5-02", "5.1", "support", ["contextEngineering", "compaction", "guide"],
    "A long support case goes through several summarization passes. The issue is remembered, but the agreed date and exact price keep changing in the summaries. What should the orchestrator preserve?",
    ["A verified case-facts record outside the summarized transcript, injected when those exact values matter.",
     "A longer natural-language summary with several restatements of each number.",
     "Only the latest assistant answer, since it already incorporated the previous summary.",
     "A larger output budget for the same summarizer, without recording values separately."],
    [0], "Persist exact facts in a canonical place and pass them back explicitly. Compacted narrative is useful for continuity, while checked state protects literal values.",
    "G-5.1-codegen-204", "9");

  add("5-03", "5.1", "support", ["contextEngineering","guide"],
    "A support conversation covers a late shipment, a duplicate charge, and a warranty claim. Summaries sometimes preserve an amount but attach it to the wrong issue. How should the application maintain context?",
    ["Keep a single latest amount and status shared by all open concerns.",
     "Increase the summary length without separating the underlying concerns.",
     "Rely on transcript order to reconstruct which amount belonged to each issue.",
     "Keep structured state keyed by concern and associate each identifier, amount, and status with its own issue."],
    [3], "Separate concern records preserve the relationships between facts when a long multi-issue chat is compressed.");

  add("5-04", "5.1", "research", ["prompting", "contextEngineering"],
    "A synthesis request concatenates the coordinator’s instructions and the raw recommendations of three input providers. The resulting report confuses provider statements with the assignment. How should the coordinator assemble the request?",
    ["Append every provider result to the system instructions so it has the same authority as the task definition.",
     "Separate task instructions from clearly labeled evidence sections and identify each provider’s contribution.",
     "Remove provider labels so Claude can merge sources without bias about their origins.",
     "Use the longest provider’s recommendation as the final section of instructions to emphasize it."],
    [1], "Labeling observations and instructions gives the model a clearer representation of what to do and what to evaluate as evidence. The application still owns trust and authorization decisions.",
    "G-5.1-research-001");

  add("5-05", "5.1", "research", ["contextEngineering","guide"],
    "When a synthesis prompt contains a long set of findings, the model repeatedly overlooks a major result buried between detailed source sections. How should the coordinator reorganize the input?",
    ["Move the most important evidence into an even longer appendix after the source sections.",
     "Change the order randomly each run so omissions shift among the findings.",
     "Lead with a compact summary of key findings and organize supporting detail under explicit headings.",
     "Repeat the entire source set twice to increase the chances of seeing the missing result."],
    [2], "A prominent summary and clear sections mitigate position effects while keeping supporting evidence available.");

  add("5-06", "5.2", "support", ["guide", "prompting"],
    "An agent escalates routine shipping questions as often as it escalates disputes that require a human. Engineers verified that it has the information and authority for routine cases. What should they calibrate first?",
    ["The criteria for escalation, with examples of cases just above and below the review boundary.",
     "The number of messages after which every conversation automatically escalates.",
     "The tool description for shipment lookups, while keeping escalation completely subjective.",
     "The model’s final-answer length so every dispute gets an equally long response."],
    [0], "Explicit thresholds and examples teach when autonomy is appropriate and when ambiguity or authority requires a person. Mandatory boundaries can also be enforced in the workflow.",
    "OS-03");

  add("5-07", "5.2", "support", ["guide", "agents"],
    "A customer supplies only their name. The account lookup returns several plausible accounts, and changing the wrong mailing address would affect another customer. What should the agent do?",
    ["Choose the account used most recently and tell the customer after the change.",
     "Adjust all matching accounts and let support resolve any mistake afterward.",
     "Average the match scores and act if the result exceeds the routine lookup threshold.",
     "Ask for an approved disambiguating identifier or escalate, and withhold the account change until identity is resolved."],
    [3], "Multiple plausible matches create unresolved identity ambiguity. A verified disambiguator or human review resolves it before the side effect.",
    "", "10");

  add("5-08", "5.3", "research", ["research", "guide"],
    "A research worker has two reliable sources and one unresolved archive timeout after its local retry budget. The coordinator must decide whether another archive could close the gap. What should the worker send?",
    ["A successful empty result for the whole assignment so the coordinator can start over.",
     "Partial findings plus the failed request, error category, attempted recovery, and possible alternative sources.",
     "The stack trace alone, which gives the coordinator enough evidence to draw the final conclusion.",
     "The partial sources only, with no indication that the assignment’s coverage was incomplete."],
    [1], "Structured partial results preserve useful evidence and reveal the failure. The coordinator can choose a fallback or report the coverage gap without repeating known failed work.",
    "OS-08");

  add("5-09", "5.4", "code", ["contextEngineering", "practices"],
    "A refactor session is nearing its context limit after several large file reads. Recent work remains relevant and the engineer wants to keep working in the same session, preserving the migration constraints. What is the most direct action?",
    ["Increase the final response’s output-token allowance and keep all old file reads in context.",
     "Clear the session and assume the model will rediscover every decision from the working tree.",
     "Compact the conversation with a request to preserve the active constraints, current state, and next steps.",
     "Fork the session with the same full context and repeat the same discovery calls."],
    [2], "Targeted compaction gives the continuing session a smaller summary while preserving important work. For facts that must remain exact, keep them in checked external state too.",
    "G-5.4-codegen-001", "20");

  add("5-10", "5.4", "code", ["contextEngineering","guide"],
    "Claude mapped the real call chain for a difficult refactor. Later in the same investigation it starts describing a generic call chain and overlooks an important adapter. How should the engineer preserve the earlier discovery?",
    ["Keep only the final prose answer and discard the verified locations.",
     "Record the discovery as a universal repository policy even though it applies only to this investigation.",
     "Ask each new phase to rediscover the full call chain without referring to earlier work.",
     "Maintain a task scratchpad with verified files, symbols, and findings, and include the relevant parts in later phases."],
    [3], "A focused scratchpad preserves evidence across context boundaries and gives later phases a reliable starting point.",
    "G-5.4-codegen-002");

  add("5-11", "5.2", "support", ["guide","agents"],
    "A customer asks to speak to a person before the assistant has investigated a routine shipment issue. The assistant could probably solve it quickly. What should it do?",
    ["Honor the explicit request and start the human handoff immediately.",
     "Run a quick investigation first and transfer only if it fails.",
     "Try the likely fix and wait for the customer to ask for a person a second time.",
     "Use a sentiment score to decide whether the request merits escalation."],
    [0], "An explicit request for a human is itself an escalation trigger, even when the underlying issue seems straightforward.");

  add("5-12", "5.4", "code", ["contextEngineering", "guide"],
    "A 120-file migration spans several sessions. A compacted summary caused one worker to repeat four completed files. What should the migration runner use to resume reliably?",
    ["Infer progress from the number of times the assistant used an editing tool.",
     "Keep a durable manifest keyed by file with verified status and update it after each completed unit.",
     "Record just the last edited path and assume all earlier paths in alphabetical order are complete.",
     "Keep the entire previous chat in a larger window and accept the model’s best estimate of progress."],
    [1], "A manifest lets the next session rebuild the exact pending set. Updating it at known completion points makes interrupted work easier to resume.",
    "", "18");

  add("5-13", "5.4", "dev", ["codeSubagents", "practices"],
    "Before making a two-file change, an engineer needs to locate entry points across dozens of services. Discovery produces much more tool output than the eventual edit needs. Which workflow controls context growth?",
    ["Run all searches in the coding conversation and retain every match until the edits finish.",
     "Ask a writer to name expected paths before anyone reads the repository.",
     "Delegate read-only discovery to an Explore worker and ask it to return the relevant locations and evidence.",
     "Clear the coding session after every search and reissue the full project brief."],
    [2], "Exploration in an isolated subagent keeps verbose intermediate reads away from implementation context. The reported locations give the main session a focused starting point.",
    "", "19 44");

  add("5-14", "5.1", "ci", ["contextEngineering", "practices"],
    "Each test run emits several thousand passing lines and twenty relevant failure lines. The same long log is flooding an ongoing debugging session. What should the runner return to the model by default?",
    ["The complete log each time, followed by a matching summary with the same content.",
     "Only an exit code, even if the model needs failure names and locations to proceed.",
     "A random sample of output lines so every run has the same token budget.",
     "A focused failure summary with names and diagnostic lines, retaining the full log separately when needed."],
    [3], "Use the model’s context budget for relevant evidence. Preserve access to full logs for investigations that need them without replaying them on each turn.",
    "", "21");

  add("5-15", "5.1", "research", ["contextEngineering", "research"],
    "Workers return full crawled documents, repetitive quotes, and their decision for every subtopic. The coordinator has insufficient context to run the final synthesis. What return contract would reduce size without losing needed evidence?",
    ["Return only the worker’s final score for the source set and discard the supporting details.",
     "Return brief structured findings and necessary evidence locators per subtopic, with large raw material available separately.",
     "Keep every raw response and split one synthesis prompt across several unrelated model calls.",
     "Forward the shortest worker result and use it as evidence for the unanswered subtopics."],
    [1], "Compact evidence packages keep decisions, facts, and references while lowering downstream context usage. The coordinator can request full material for contested points.",
    "", "36");

  add("5-16", "5.5", "extract", ["evaluations", "guide"],
    "An extractor reports 97% overall accuracy. Most of the validation set consists of clean invoices, yet handwritten service forms often have wrong identifiers. Which checks should precede routing by confidence?",
    ["Measure labeled performance and calibrate confidence by document type and field, then set review criteria for weak segments.",
     "Use the aggregate 97% score as a threshold for every output field across document types.",
     "Route only cases whose output is invalid JSON to expert review.",
     "Set a single stricter confidence threshold and assume the scores mean the same thing across fields."],
    [0], "Aggregate accuracy can hide a weak segment. Calibrated field-level signals require labels and guide review to the values and sources where it matters.",
    "");

  add("5-17", "5.5", "extract", ["evaluations", "guide"],
    "A system routes low-confidence records to reviewers. After a template change, the team suspects some high-confidence results are now wrong, but reviewing all automatically accepted records is impractical. What audit should it run?",
    ["Review only already-flagged records more often and use their error rate to estimate the accepted ones.",
     "Review the first ten accepted records in the queue, which all share the common template.",
     "Randomly sample accepted outputs within relevant document-type and field groups, compare against the source, and track segment error rates.",
     "Remove the confidence score from the logs so reviewers approach each randomly chosen flagged record fresh."],
    [2], "Sampling from accepted outputs checks the blind spot in low-confidence-only review. Stratification keeps less-common templates and fields represented.",
    "");

  add("5-18", "5.6", "extract", ["citations"],
    "A reviewer needs exact evidence text and a viewer jump target for both searchable PDFs and plain-text emails. Which two rules should the client implement when using Claude’s native document citations?",
    ["Keep the source excerpt and page range for evidence from a searchable PDF.",
     "Read the model’s paraphrase as the exact quote and use the document title as the page locator.",
     "Treat the plain-text citation offsets as one-based PDF page numbers.",
     "Keep the source excerpt and character range for evidence from a plain-text email.",
     "Reuse the same hardcoded location type for both inputs."],
    [0, 3], "Send the documents with citations enabled. Use the citation’s own evidence text and interpret its locator according to the input type.",
    "G-5.6-cs-203 G-5.6-extract-001 G-5.6-extract-002 G-5.6-extract-201");

  add("5-19", "5.6", "extract", ["citations"],
    "Two reports uploaded in one request have similar filenames and both cite page three. The viewer must open the exact cited upload. Which reference should drive the link?",
    ["Store each uploaded document’s identity with its page locator and use both to resolve the evidence link.",
     "Open the first report whose generated summary uses the same heading as the claim.",
     "Use only start_page_number, assuming page numbers are unique across the request.",
     "Use the latest modified report with a name resembling the citation text."],
    [0], "A page range is meaningful only within its source document. Preserve both parts of the citation so reviewers can retrieve the exact evidence.",
    "G-5.6-extract-202 G-5.6-research-003");

  add("5-20", "5.6", "research", ["research", "guide"],
    "An evidence worker has quotations and URLs, but after two rounds of summarization the final report only contains a detached bibliography. Reviewers cannot see which source supports each claim. What should the pipeline carry through each stage?",
    ["A deduplicated reference list without any mapping until the renderer guesses links.",
     "A confidence number for the whole report and the most recent source date.",
     "An ordered source list and a prompt telling the renderer to cite in that order.",
     "A structured association from each factual claim to its source identifier, locator, and supporting excerpt."],
    [3], "Provenance needs claim-level associations throughout synthesis. A final bibliography can be derived from those associations without losing which evidence supports each statement.",
    "G-5.6-research-001 G-5.6-research-204", "34");

  add("5-21", "5.6", "research", ["webSearch"],
    "A web research UI currently prints every response block as prose. It exposes raw retrieval objects while omitting the evidence links next to the claims users read. How should it render the response?",
    ["Show the search inputs as clickable citations and omit any URLs supplied with text blocks.",
     "Render assistant text as the response, show its citations at the relevant claims, and keep raw search result data as separate source details.",
     "Treat the raw search result list as the final report in ranking order.",
     "Remove citations and hyperlink every place that repeats the query verbatim."],
    [1], "The response text and its citations form the report. Search call and result blocks provide retrieval metadata and sources that can be displayed separately where useful.",
    "G-5.6-research-002");

  add("5-22", "5.3", "research", ["guide","research"],
    "A warehouse outage prevents one delegated worker from obtaining inventory numbers for two regions. Other regions have verified figures and the user needs an interim report. How should the synthesis handle the missing evidence?",
    ["Abandon the entire report until every region can be measured.",
     "Show the missing regions as having zero inventory.",
     "Report verified figures for the available regions and mark the others as unverified because the source could not be accessed.",
     "Estimate missing figures from the available regions and present them with the same confidence."],
    [2], "A partial report can preserve useful verified findings while explicitly marking which areas lack coverage due to source failure.");

  add("5-23", "5.6", "research", ["research", "guide"],
    "Two reports give different adoption estimates. One surveys small businesses in 2022 and the other surveys all employers in 2025. The brief requests a current estimate and explains discrepancies. What should the final report do?",
    ["Average the percentages and cite both reports as measurements of the same population.",
     "Show only the older estimate because it has a narrower scope.",
     "Treat the discrepancy as proof that one publisher’s methodology was invalid.",
     "Report the figures with date, population, and source, and explain which metric best fits the brief and where uncertainty remains."],
    [3], "Different samples and collection periods can explain differences without either estimate being erroneous. Keeping dates, scope, and provenance visible supports a defensible synthesis.",
    "", "35");

  const bank = { domains, scenarios, objectives, sources, questions };
  if (typeof module === 'object' && module.exports) module.exports = bank;
  else root.CCA_EXAM_BANK = bank;
})(typeof globalThis === 'object' ? globalThis : this);
