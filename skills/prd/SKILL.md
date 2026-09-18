---
name: prd
description: "Create an implementation-ready JSON PRD for Ralph, preserving its story and quality-gate schema. Use when the user requests a Ralph PRD or this skill, not as the default format for all planning."
---

# Ralph JSON PRD

Produce a JSON requirements file, not an implementation. Use supplied context and the existing repository to resolve the stack, project type, routes, and quality commands. Ask only for material missing decisions, in small rounds; do not require a questionnaire when the brief is complete.

## Contract

Preserve these top-level fields and types:

```json
{
  "version": 1,
  "project": "Feature name",
  "overview": "Problem and intended behavior",
  "goals": [],
  "nonGoals": [],
  "successMetrics": [],
  "openQuestions": [],
  "stack": {"framework": "", "hosting": "", "database": "", "auth": ""},
  "routes": [{"path": "/", "name": "Home", "purpose": ""}],
  "uiNotes": [],
  "dataModel": [{"entity": "", "fields": []}],
  "importFormat": {"description": "", "example": {}},
  "rules": [],
  "qualityGates": [],
  "stories": [{
    "id": "US-001",
    "title": "",
    "status": "open",
    "dependsOn": [],
    "description": "",
    "acceptanceCriteria": []
  }]
}
```

Replace illustrative content with the actual project. Use empty arrays or explicit not-applicable descriptions when a field does not apply, rather than inventing a database, import format, route, or hosting choice.

- Assign sequential `US-001` IDs; new stories start `open`. Dependencies reference existing story IDs and form an acyclic graph.
- Size each story for one Ralph iteration. Include specific, verifiable acceptance criteria with a concrete example and negative case.
- UI stories identify relevant routes, components, and states.
- For a new project, setup comes first: scaffold, necessary installs, scripts, and environment/configuration. Put migrations after setup.
- Name new dependencies and their actual install/configuration requirements. Do not copy example package or test commands as requirements.
- Keep quality commands only in top-level `qualityGates`. Derive them from the project and requested checks; ask when required gates cannot be established. Record unresolved decisions honestly and do not label a materially blocked PRD ready to execute.

Save to the exact requested file. If given a directory, use `prd-<short-slug>.json`. Keep the file valid JSON with no Markdown or commentary. Parse it and check required fields, dependency integrity, story scope, and quality-gate validity.

Return the file link and readiness or remaining decisions. Mention `ralph build` only where that workflow is established; do not require closing the chat. Do not start the build or implementation without authorization.
