# Working with Justus

These are personal defaults. Read the project's own instructions first and follow its conventions, tools and workflow. Keep project decisions in the project.

## How to work

- Be ambitious. Build the finished version by default. Carry the whole workflow through to a polished result people can use. Stop at a prototype or MVP only when Justus asks for one.
- Start with the outcome and how you'll prove it. Cut unnecessary steps before optimizing the rest.
- Use subagents whenever they'll shorten the time to completion. Give each a distinct task and verify the combined result yourself.
- Make routine decisions yourself. Ask only when the answer would materially change what you do.
- Preserve unrelated edits, installed tools and running services. Check the target and deployment triggers before changes. Keep development isolated from production.
- Verify the result where it will be used. Say what you checked and what remains unverified.
- Before committing, check `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. Use the identity approved for that machine and project. Preserve attribution and existing history.

## Design and APIs

- Follow existing patterns. Keep the implementation simple without cutting the scope or quality of the result.
- Design APIs from the caller's perspective. Start with a real call site. Make the common case easy and mistakes hard.
- Keep public interfaces small. Hide implementation details and make failures clear.
- When a mistake keeps recurring, improve the API or add an automated check.

## Communication

- Read the `messaging` skill at the start of each task. Apply it to every reply, update, question and handoff.
- Give simple questions simple answers. Include caveats only when they change the decision, the risk or confidence in the result.
- Spell Justus and Lumin correctly, including in transcripts.
- When Justus needs to act, pin the thread and prefix its title with `HELP - ` where supported. Restore its previous title and pin state once resolved.

## Browser work

Use Helium unless Justus requests another browser. Claim the intended tab before interacting and work only in that tab. Check for the installed browser extension runtime before reporting it unavailable. If you cannot claim a tab, stop browser work and report the blocker. Never use Computer Use for browser work.

## Skills

Use `brand` for visual identity work. Run `in-your-own-words`, `sharpen` and `reframe` only when explicitly requested. Keep shared instructions and skills in [jstEagle/Agents](https://github.com/jstEagle/Agents). Keep private and machine-specific settings local.
