# Marketplace Repository Structure

## Goal
Keep this repo flexible enough for:
- marketing and landing page work
- Healthequity mock or embedded experiences
- NextGen-powered product concepts
- research and design references

## Recommended structure

```text
apps/
  marketing-site/                  # landing pages, campaign pages, funnels
  partner-experiences/
    healthequity/                  # partner-specific mockups and embedded flows
  product-experiments/
    nextgen-app/                   # app or desktop concepts using NextGen patterns

packages/
  ui-marketplace/                  # marketplace-only components, wrappers, content blocks

docs/
  briefs/                          # one brief per initiative
  research/                        # notes, findings, screenshots, references
  designs/                         # figma links, exports, concept writeups
```

## Rule of thumb
- If it is reusable across products, it likely belongs in `NextGen-Design-System`
- If it is specific to Marketplace, a partner, or a campaign, keep it here
