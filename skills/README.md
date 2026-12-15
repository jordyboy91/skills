# Renfield Research Skill Pack

Five portable Agent Skills for multi-source research and software development.

| Skill | Purpose |
|---|---|
| [GitHub Repository Intelligence](github-repository-intelligence/SKILL.md) | Repository/code/issue/PR/commit research, licensing and maintenance |
| [Reddit Community Intelligence](reddit-community-intelligence/SKILL.md) | Qualitative user research with access, sampling and privacy safeguards |
| [Replit Build and Review](replit-build-review/SKILL.md) | Replit Agent, MCP, build review, QA and deployment readiness |
| [LinkedIn Market Intelligence](linkedin-market-intelligence/SKILL.md) | Permission-aware company, market and hiring research |
| [Research Evidence and Synthesis](research-evidence-and-synthesis/SKILL.md) | Source hierarchy, provenance, citations and confidence assessment |

## Install

From a supported Agent Skills client:

```bash
npx skills add jordyboy91/skills
```

Install selected skills from the repository if your client supports skill selection. Each skill is standalone.

## Integration boundary

These skills provide operating knowledge, not API credentials or MCP servers. GitHub, Reddit, Replit and LinkedIn access still depends on the user's authenticated tools, provider approvals, OAuth scopes, API terms and available connectors. They never authorize scraping restricted content or bypassing provider controls.
