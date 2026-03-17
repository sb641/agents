# agents

Native custom agents for VS Code Copilot Chat.

## Included

- `@ceo` - founder-mode product strategist adapted from the CEO/founder planning style popularized by gstack, but rewritten for native VS Code agent files.
- `@eng-review` - engineering lead mode for architecture, data flow, failure modes, and test planning.
- `@review` - paranoid staff engineer mode for finding bugs, regressions, and missing tests before shipping.
- `@ship` - release-focused mode for final-mile execution, readiness checks, and landing discipline.

## Structure

```text
.github/
  agents/
    ceo.agent.md
    eng-review.agent.md
    review.agent.md
    ship.agent.md
copilot-instructions.md
```

## Usage

1. Open this repository in a recent VS Code build with support for custom agents in `.github/agents`.
2. Open Copilot Chat.
3. Invoke the agent with `@ceo`.
4. Ask for product direction, feature reframing, or scope planning.

Other agents:

- `@eng-review` for turning product direction into a buildable technical plan.
- `@review` for code review focused on bugs, regressions, and missing tests.
- `@ship` for release readiness, landing sequence, and post-merge watchpoints.

Example prompts:

- `@ceo I want to add photo upload to our listing flow.`
- `@ceo We should add AI follow-up suggestions to our CRM. Pressure-test whether this is the right feature.`
- `@ceo Help me rethink onboarding so activation improves, not just completion rate.`
- `@eng-review Design the architecture for AI-generated follow-up suggestions with retries, auditability, and safe rollout.`
- `@review Review this change for race conditions, trust-boundary issues, and missing tests.`
- `@ship What is still missing before this branch is safe to merge today?`

## Notes

- This repository is intentionally minimal.
- These agents are designed for planning and review, not default code generation.
- This is a minimal native pack, not a full Claude/gstack runtime replacement.
- `copilot-instructions.md` provides shared baseline behavior so the agents feel like distinct modes with a consistent standard.
