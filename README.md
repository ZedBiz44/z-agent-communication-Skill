# Z Agent Communication Skill

This repository is the technical source of truth for z-agent-communication, the Grade 9 plain-language standard for all ZedBiz agent writing intended for people.

## Purpose and when to use

Use this skill for every human-facing chat reply, explanation, fleet/health report, email, task/subtask description, update, handoff, approval request, SOP and other document. Apply it without waiting for Jack to name it. Human-readable code comments are covered; executable code, identifiers, machine payloads, raw logs and exact quotations must retain their required meaning or syntax.

## SKILL.md authority

[SKILL.md](SKILL.md) is the authoritative runtime standard. [Examples](references/examples.md) support it when needed. The maintained human SOP is [z-agent-communication-SOP](https://app.notion.com/p/3cfa3e33d58181f98eedef10c4d6ced1). The historical GitHub SOP is a redirect, not a second maintained procedure.

Communication owns wording and reader fit. The relevant work skill owns report/task structure, technical content, length, permissions and verification. The 80-180-word assignment guide is not a fleet-report limit.

## Loading requirement

Persistent agent guidance must require the skill for all human-facing writing and state the Grade 9 baseline. Read the full skill before the first draft in a fresh chat, scheduled run or worker context; reload after updates or context reset and check every output. A skill description helps selection but is not an automatic compliance gate.

Use [the startup snippet](deploy/communication-startup-rule.md) as the common contract. Merge it into the existing recognized instruction location rather than creating duplicate or conflicting rules. Replace obsolete Grade 8 instructions. Other runtimes need their supported persistent-instruction mechanism; do not assume every platform reads AGENTS.md.

## Runtime package and validation

The runtime package contains only SKILL.md, agents/openai.yaml and references/examples.md. [package-resources.txt](package-resources.txt) declares support directories; dist/z-agent-communication is the matching generated package. Do not install the repository, historical docs, test results or backup files as runtime resources.

Validate the authoring repository and the generated package with the current Z AI Skill Developer validator and the target runtime's native validator. Pin the approved commit and full-package checksums before installation. Test a routine chat, fleet report and assignment in fresh contexts; verify an actual skill read and the outputs separately from discovery. Deployment and fresh-session discovery remain distinct from staged source tests.

## Do not use

Do not use this skill as permission to send messages, publish, spend, change services/credentials or perform unassigned repairs. Do not impose assignment fields on every conversation. Do not rewrite code or quoted source to satisfy a reading score.

## Safety, approval and rollout

Preserve existing task authority. Never print credentials or put sensitive data in skill files/public records. Authorized task communication may include the minimum necessary client/personnel information only to approved recipients through approved channels.

Never expose secrets. Preserve approval boundaries already set by Jack and the owning work procedure.

Pilot one approved target before broader rollout. Preserve the complete prior package outside discoverable skill roots, compare installed files to the source manifest, verify fresh-context use and actual writing, and restore the prior package if acceptance fails. No restart or blanket startup/SOUL rewrite is automatically required.

## Maintenance

Maintain SOPs, prompts and review history in Notion. Keep executable skill resources and technical verification in GitHub. Apply one current Grade 9 rule across the source, SOP and intended startup guidance. Record changed scope, actual tests, remaining installation gaps and rollback in [issue 1](https://github.com/ZedBiz44/z-agent-communication-Skill/issues/1).
