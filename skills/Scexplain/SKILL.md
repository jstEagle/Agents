---
name: Scexplain
description: "Explain Wyatt architecture and behavior from relevant OpenSpec, documentation, and current code. Use for subsystem walkthroughs, request flows, or design-versus-implementation questions."
---

# Explain Wyatt

Explain the requested flow, separating intended design, current implementation, and anything not verified. Keep explanation tasks read-only.

## Find the source of truth

Use the permitted checkout and its instructions. Read the relevant OpenSpec spec and feature documentation, then trace the implementation. Do not load every architecture document for a narrow question.

- Intent: `openspec/specs/**`, `docs/<feature>/README.md`, and relevant `docs/architecture/**`.
- Contracts: `backend/data-plane/api/openapi.yaml`, `docs/api/route-naming.md`, `docs/typescript-client/README.md`.
- Implementation: `backend/data-plane/**`, `web/app/**`, `web/components/**`, `web/lib/wyatt/**`; inspect transitional `web/lib/cowork/**` where still used.
- Auth: `docs/security/README.md`, middleware, session clients, handlers, and service authorization.
- Runtime: `infra/**`, relevant workflows and deployment configuration. Distinguish application deployment from manual Terraform.

Use OpenSpec for declared intent, feature docs for design context, and executable code for present behavior. If they disagree, explain the disagreement instead of silently treating one as proof of the other.

## Wyatt concepts to check

The documented architecture includes a Next.js web app, a Go regional data plane, Ory/Kratos auth, and object storage. Verify the relevant pieces in the current checkout rather than treating this summary as live state.

- Use Wyatt in product language; `cowork` identifiers may remain during migration.
- Public resource IDs belong in URLs; internal BIGINT IDs do not.
- Workspace resources normally sit under `/workspaces/{workspacePublicId}/...`.
- The typed browser client is the intended data-plane interface.
- Feature services receive explicit claims and enforce authorization.
- Optional integrations may degrade gracefully; required auth, persistence, routing, and collaboration failures must remain visible.

Lead with the answer, then the evidence and any material drift. Link the few files that establish the flow. Use a diagram when requested or when it makes the boundaries clearer. Static inspection establishes code behavior, not a successful live request; name that limit when it matters.
