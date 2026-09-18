---
name: quiz-me
description: "Interview the user to turn a product or feature idea into a practical implementation plan. Use when they ask to be quizzed, interviewed, or work through decisions interactively."
---

# Quiz Me

Help the user make the decisions needed to build their idea. Keep a living Markdown plan and use short question rounds to resolve the gaps that matter.

Start from the conversation and relevant project context. Do not ask for information already available. Use the project's planning location when appropriate; keep the plan in chat if requested or if a file adds no value.

Ask one to three focused questions at a time using the available input tool when suitable. Provide succinct choices and a recommendation where useful. Explain a tradeoff only when the choices produce materially different builds. Wait for required decisions, while continuing independent research or plan work that does not depend on them.

After each reply, update decisions, assumptions, open questions, and implementation steps. If the user says “your call,” choose a reasonable default and record it. Do not repeatedly seek confirmation of settled decisions.

Cover the dimensions the idea actually needs:

- Target user, problem, desired outcome, and scope.
- Main workflows, screens, states, visual direction, and accessibility.
- Data, permissions, integrations, and ownership boundaries.
- Implementation sequence, dependencies, migration and rollout needs.
- Highest-risk behaviors to verify, tradeoffs, and unresolved decisions.

Converge when another engineer could implement the requested scope without guessing material product decisions. Small features need small plans; do not force every architectural category into them. End with the usable plan and any remaining decisions. Interviewing and planning do not authorize implementation unless the user requests it.
