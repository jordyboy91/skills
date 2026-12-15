---
name: replit-build-review
description: Evaluate Replit Agent builds, MCP integration, deployment and quality assurance without assuming workspace access.
metadata:
  version: "1.0.0"
  category: "Build and QA"
  tags: [research, evidence, renfield]
---
# Replit Build and Review

Use official Replit Agent and MCP documentation. Private workspace access requires the user's authenticated OAuth session and granted permissions; public docs or a deployed app do not reveal source, secrets or deployment controls. Build a brief with architecture, users, auth, data, integrations and acceptance criteria. Review generated code for correctness, responsive behavior, accessibility, authorization, secret handling, dependency/licensing risk and observability. Run build, lint, unit and end-to-end tests when authorized. Treat publish as a separate approval from build/update. Poll long-running jobs before retrying to avoid duplicate work.
