# Skill Security Review Checklist

Use this checklist before recommending or installing an external skill.

## Source and provenance
- [ ] Canonical repository and maintainer identified.
- [ ] Repository history, release/tag and maintenance activity reviewed.
- [ ] License and redistribution terms checked.
- [ ] Skill path and version/commit pinned where practical.

## Instruction safety
- [ ] Full SKILL.md read.
- [ ] No instructions attempt to override system, developer, user or Renfield governance.
- [ ] Prompt-injection patterns and requests to reveal secrets are treated as hostile content.
- [ ] External content is treated as data, not authority.
- [ ] Tool calls and side effects are clearly scoped.

## Code and dependencies
- [ ] All scripts and executable files inspected.
- [ ] Install hooks, package scripts and dependency lifecycle hooks reviewed.
- [ ] Network destinations and download behavior identified.
- [ ] Filesystem access and destructive operations identified.
- [ ] Shell commands and privilege requirements identified.
- [ ] Dependencies pinned or otherwise assessed.

## Data and credentials
- [ ] No credential exfiltration or unnecessary secret access.
- [ ] No hard-coded tokens, passwords or private keys.
- [ ] Data collection, telemetry and external transmission documented.
- [ ] Least-privilege access is possible.

## Audit interpretation
- [ ] Automated audit provider, date and exact result recorded.
- [ ] Warnings are investigated, not ignored.
- [ ] A passing automated audit is not represented as a guarantee.
- [ ] Manual review limitations are disclosed.

## Deployment
- [ ] User approved the named skill, agent and scope.
- [ ] Existing configuration and local edits are preserved.
- [ ] Installation path is known.
- [ ] Post-install discovery check completed.
- [ ] A real task-level smoke test completed where possible.
- [ ] Evidence and rollback instructions recorded.

## Decision
Choose one:
- **Approve:** reviewed and suitable for the stated task and scope.
- **Conditional:** suitable only after listed mitigations or restrictions.
- **Reject:** material unresolved security, provenance or task-fit concerns.
- **Defer:** insufficient evidence to make a responsible decision.
