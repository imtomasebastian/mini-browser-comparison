---
name: wrap
description: Update PROGRESS.md with a session summary before ending a session. Captures what was built, current state, and what's next.
---

Read PROGRESS.md if it exists. Then write a concise update to PROGRESS.md with three sections:

## Session [date]

**Built this session:** One-line bullet list of components or features completed.

**Current state:** One paragraph describing what the UI looks/behaves like right now and where in the build process we are.

**Up next:** Bullet list of the next concrete steps (be specific — name the component or animation to tackle next).

Append the new session block at the top of the file (most recent first). If the file doesn't exist, create it.
Keep it tight — this file is context for the next session, not a changelog.
