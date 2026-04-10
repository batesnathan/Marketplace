# Marketplace

This repository is the working space for Marketplace product exploration, landing pages, partner mocks, and future app or desktop experiences.

## Core use cases
- multi-page landing page concepts and campaigns
- embedded or mock Marketplace flows inside Healthequity experiences
- NextGen-based app or desktop concepts
- research, references, and design exploration artifacts

## Scalable layout

```text
Marketplace/
  apps/
    marketing-site/
    partner-experiences/
      healthequity/
    product-experiments/
      nextgen-app/
  packages/
    ui-marketplace/
  docs/
    briefs/
    research/
    designs/
    REPO_STRUCTURE.md
    AI_WORKFLOW.md
```

## Working model
- Keep **shared primitives and reusable design language** in `NextGen-Design-System`
- Keep **Marketplace-specific flows, experiments, and partner customizations** here
- Use `docs/briefs/` for initiative briefs that AI can follow consistently
- Use `docs/research/` and `docs/designs/` to centralize thinking and references

## Branch workflow
- `main` = stable shared baseline
- `marketplace` = active long-lived working branch
- `feature/*` = short-lived feature branches for focused work

## Next step
Start by dropping each idea into its own brief, then build it under the matching `apps/` area.
