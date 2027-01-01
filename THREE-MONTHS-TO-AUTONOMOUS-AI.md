---
title: "Three Months to Autonomous AI, With Workshop Stops"
description: "A January to March 2027 plan for AI that runs by itself, with workshop stops where the team sets up security, boundaries and permissions."
canonical: https://persephonepunch.github.io/crm-sync-setup/three-months-to-autonomous-ai.html
category: "Security"
date: 2027-01-01
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/THREE-MONTHS-TO-AUTONOMOUS-AI.md
licence: CC-BY-4.0
links:
  - "https://persephonepunch.github.io/crm-sync-setup/ai-agent-security-five-steps.html|AI agents can read your keys: five steps to take first"
  - "https://persephonepunch.github.io/crm-sync-setup/keys-and-qa-for-ai-agents.html|Keep keys and QA safe from AI agents"
tags:
  - security
  - agents
  - keys
  - planning
keywords:
  - autonomous AI plan
  - workshop stops
  - human in the loop
  - AI agent permissions
  - AI security roadmap
  - signed mandates
---
# Three months to autonomous AI, with workshop stops

**AI runs the work by itself between stops. At each stop, your team meets to set up security, boundaries and permissions.** AI doesn't get more freedom until the stop is passed.

## Where you start, and where to be before spring

| | A common starting point | Before spring 2027 |
|---|---|---|
| **Store** | Keys in `.env` files and saved sign-ins on laptops | No production keys on laptops |
| **Limit** | Agents share a person's full access | Each agent has its own mandate, for 24 hours or less |
| **Prove** | Logs in many places, and cancelling access is untested | Every action is signed and logged, and cancelling access is tested |
| **People** | Approve everything, or nothing | Set the rules at workshop stops, and approve the risky steps |

## The plan, month by month

| Month | Workshop stop | What the team sets up | AI moves on when |
|---|---|---|---|
| **1. January** | **Security** | List every key and agent. Move keys off laptops. Turn on TLS. Issue the first mandates | An agent searching a laptop finds no real keys |
| **2. February** | **Boundaries** | Test in QA sandboxes with made-up data. Try expired, cancelled and wrong-client mandates | Every bad request is refused, and the results are saved |
| **3. March** | **Permissions** | Agree what AI may do alone and what needs a person. Automate key changes. Add agents and clients | AI completes a whole job, end to end, inside its limits |

- **Between stops, AI works alone.** It stays inside its mandate, and nobody has to approve each small step.
- **Some steps always stop for a person:** production releases, payments, and any change to a role or permission.
- **An early stop is part of the plan.** If a request is refused in a way nobody expected, or a key may have leaked, pause the agent and hold the workshop now.
- **Hold another stop when something changes,** such as a new client, a new tool or a new kind of job.

## Related

- [AI agents can read your keys: five steps to take first](https://persephonepunch.github.io/crm-sync-setup/ai-agent-security-five-steps.html)
- [Keep Keys and QA Safe From AI Agents](https://persephonepunch.github.io/crm-sync-setup/keys-and-qa-for-ai-agents.html)
- [Why Put Xano in Front of Your Kubernetes?](https://persephonepunch.github.io/crm-sync-setup/xano-security-evaluator.html)
- [Set up TLS and mandates: consulting teams and agencies](https://files.ysl150.com/runbooks/pq-layers/#consulting-teams-and-agencies)
