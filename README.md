# Claude Certified Architect – Foundations study group

A static study site inspired by the neighboring `../ai200` project, with a **130-question practice exam**, a source catalog, and Norwegian practical information for the Webstep course path. The interface supports Norwegian and English, plus light and dark themes.

## Run locally

From this directory:

```powershell
python scripts/serve.py --port 8000
```

Open **http://127.0.0.1:8000**. Alternatively, `npm run serve` runs the same server. No dependencies need installing. The site also works by opening `index.html` directly; localhost is recommended for consistent browser storage and clipboard support. The existing Maven/Java starter is independent of the website and is not required to serve it.

## Practice exam

Open [Practice exam](practice-exam.html) from the overview. The default attempt draws 60 questions using the five domain weights and allows 120 minutes. Select a subset of domains, use the full pool, set a different duration, or set zero minutes for untimed work. The pool includes scenarios from all six settings in the guide. Questions and explanations are in English. The interface language and theme are saved in the browser.

- Exam mode opens scoring and explanations after submission. Study mode also lets you check individual answers and preview your score while you work.
- Use the question map, mark items for review, and optionally exclude any item whose latest graded answer was correct. The browser saves the current attempt and progress. Time limits run from the original start time.
- Results report a raw percentage and correct counts by domain and objective. Multiple-response items require the entire correct set and unanswered items count toward the total. The review can show all items, missed items, or marked items.
- A result link contains the question IDs, answers, and review marks. Open the published site to make links others can use. Opening a shared result leaves the reader’s saved progress intact.

### Question coverage

The bank contains independent practice items. The 12 `OS-` references indicate which published Anthropic examples inspired a question. The local wording and answer options were written for this site. The bank is aligned to the published objectives, and its difficulty has not been calibrated against the live exam. See [Anthropic’s official sample questions](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf#page=28).

The 18 November 2026 audit checked every question against the 30 task statements and scope appendix in the [Anthropic exam guide v1.1](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf). All 30 task statements have at least one question. The audit replaced streaming and prompt-cache implementation with in-scope batch and context-management decisions. It also refocused questions on hook enforcement, MCP configuration, Claude Code instructions, and evidence traceability.

The original question review used 196 active [CertPrep Academy items](https://www.certprep.academy/questions), including its 12 official samples, and 60 [Szymon Paluch practice items](https://github.com/hculap/claude-certified-architect-practice-exam/blob/main/questions/ccar-f.md). CertPrep’s public bundle also contained 39 entries marked retired. The current bank retains source IDs where the source still tests the same decision after the scope audit.

Each item in [the local bank](practice-exam-data.js) has a new scenario, options, and explanation. Its source IDs show how the reviewed banks map to the local decisions. Repeated scenarios with the same decision are represented once. Separate items cover different mechanisms or conditions that change the correct answer. Explanations link to primary Anthropic or MCP documentation.

## Content and sources

The overview, exam, and source catalog use the domain metadata and citations in `practice-exam-data.js`.

| Domain | Weight |
| --- | --- |
| Agentic Architecture & Orchestration | 27% |
| Tool Design & MCP Integration | 18% |
| Claude Code Configuration & Workflows | 20% |
| Prompt Engineering & Structured Output | 20% |
| Context Management & Reliability | 15% |

The five-domain structure follows the [official exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf). Answers were researched against public primary documentation, including [tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [Claude Code](https://code.claude.com/docs/en/overview), and the [MCP specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools).

The practical-information section summarizes the course organizer's instructions. Its shared token-budget guidance is specific to this course; it is not presented as a universal Anthropic product limitation. No signup form or signup page is created. Internal form and FAQ URLs were not supplied, so the summary directs participants to the internal course channel/document.

## Verify

```powershell
npm test
```

Tests cover domain balance, source mappings, exam selection and scoring, timer state, shared-result decoding, and local page and asset links. No npm packages are required.

## Publish

The HTML, CSS, JavaScript, favicon, and `.nojekyll` are ready for static hosting, including GitHub Pages. For an isolated public directory, copy the files listed in `PUBLIC_FILES` in `scripts/serve.py` plus `.nojekyll`. No API credentials, backend, analytics, remote fonts, or model calls are used by this site.
