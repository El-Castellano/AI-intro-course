# Instructor notes — running the 2-hour session

The site is the learner-facing text (roughly 2,900 words of read-along prose and
tables, plus interactives and quizzes). The **120-minute** budget is **classroom
teaching time**, not self-paced reading time. This sheet turns the eight chapters
into a facilitated session: teach briefly, run an explainer live, then discuss.

> Self-paced students will finish in about 45–60 minutes. For a self-paced
> offering, either say so in the syllabus or assign the scenario questions and
> the exit ticket as written homework.

## Run sheet (120 minutes)

| # | Chapter | Min | Rhythm | Run live | Discussion prompt |
|---|---|---|---|---|---|
| 0 | Welcome & roadmap | 10 | 5 teach · 3 map · 2 talk | Roadmap: click stops to preview the arc | “When you hear ‘AI’, what do you picture? Hold that answer — we will check it at the end.” |
| 1 | What is AI? | 20 | 8 teach · 8 interactive · 4 talk | **Three machines** (H) → **Quick classify** strip | “Which of the three families would you trust with a payroll run? With a medical summary? Why?” |
| 2 | How language is modeled | 15 | 6 teach · 6 demo · 3 talk | **Next-token roulette** (A), **Context spotlight** (B), **Meaning landscape** (F), **Training → inference** (I) — run training, then trace the chosen path | “The same prompt just gave two different answers. Bug, feature, or both?” |
| 3 | From automation to agency | 20 | 10 teach · 4 demo · 6 talk | **Timeline** (E) — step through each era | “Where does tool use end and agency begin? And did Python really cause language models?” (use the caveat note) |
| 4 | Simulated thinking | 15 | 6 teach · 5 demo · 4 talk | **Train of thought** (C) — add steps one at a time | “It wrote the intermediate steps itself. Does that make it reasoning? What is missing?” |
| 5 | Agents and agentic AI | 20 | 8 teach · 6 demo · 6 talk | **Agent loop** (D) with thinking on/off → **Agent in its environment** (G) | “Chatbot or agent? Which of the three modes (reactive / planning / tool-using) fits the hangar drone?” |
| 6 | Recap, quiz, misconceptions | 15 | 3 flip cards · 7 quiz · 5 review | Misconception flip cards → final quiz | “Which card did you believe before today? What changed?” |
| 7 | Where this course goes next | 5 | 3 teach · 2 Q&A | — | Point to the three follow-ons and when each one fits. |
| | **Total** | **120** | | | |

**Two-session split (optional):** Session A = chapters 0–3 (65 min); Session B =
chapters 4–7 (55 min). Open Session B by re-running the Agent loop diagram with
thinking switched off, then on.

## Facilitation notes

- **Scope guard:** do not drift into softmax/backprop/tokenization internals or
  logistics (person/company/nation, datacenter, power). Those are deliberately
  deferred; naming where they live (the follow-on courses) is enough.
- **Ch. 2:** the point is the *sorting*, not memorizing three labels. Run the
  Quick classify strip as a whole-class vote before clicking. The taxonomy
  includes predictive machine learning (spam, recommender, fraud) — make sure
  students leave knowing “AI” is not only generative. The discriminator is
  **hand-written rules vs. behaviour learned from examples** — not “same input,
  same output” (a spam filter also returns the same label for the same email).
  A chess engine is the acknowledged borderline case: hand-coded rules, but it
  searches a decision space, which is why it sits in the AI tradition.
- **Ch. 3:** the “context is instructions” note is the bridge to the Agentic AI
  follow-on (Markdown instructions sit in context). The Training → inference
  scatter (I) is a conceptual picture, not an algorithm — dots settle into
  clusters during training; inference traces a chosen path between them.
- **Ch. 4:** the timeline is a **selected analogy** about who can instruct a
  machine — not the real lineage of AI. The parallel sidebar (perceptron →
  backpropagation → transformers) is there so students do not leave thinking
  LLMs grew out of Python.
- **Ch. 6:** an agent is *model + environment + decisions/actions in a loop*;
  simulated thinking is the optional planning layer. The three modes table
  previews the modes used in the Agentic AI course, and the tool-call example
  previews AI Interfacing with Things.
- **Reduced motion / low power:** all explainers remain usable — 2D/step
  fallbacks are built in. If a projector is slow, run the 2D interactives and
  leave the 3D scenes (F, G, I) for laptops.
- **Bilingual classes:** every string exists in English and Farsi; specialized
  terms stay in English in Farsi text by design. Switch language in the header
  at any point.

## Suggested homework / exit ticket

- Ask students to complete the three **Exit ticket** prompts on the recap page
  out loud (or in writing) after the final quiz and chapter check — they render
  at the bottom of the recap page. The reveal state is not tracked.
- Every chapter now ends with an applied **scenario** question in addition to
  the concept check; both must be solved to mark the chapter complete.
- Encouraged follow-up after class: skim the recap page’s “terms you now own”
  table and the glossary.
