---
title: "AI Agents Can Read Your Keys: Five Steps to Take First"
description: "A one-page summary: get keys off your desktop, limit what an agent can reach, use two Kubernetes, separate Dev, Stage, Prod and QA, and build in the cloud."
canonical: https://persephonepunch.github.io/crm-sync-setup/ai-agent-security-five-steps.html
category: "Security"
date: 2027-01-01
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/AI-AGENT-SECURITY-FIVE-STEPS.md
licence: CC-BY-4.0
links:
  - "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/|Unauthorized exfiltration from a testing environment (Google)"
  - "https://varlock.dev/integrations/cloudflare/|Varlock with Cloudflare Workers (Varlock)"
tags:
  - security
  - agents
  - keys
  - kubernetes
keywords:
  - AI agent security checklist
  - env file exposure
  - Varlock
  - Wrangler keychain
  - two Kubernetes
  - Xano security gate
  - QA security
---
# AI agents can read your keys: five steps to take first

**The risk is real, and it includes QA.** On 24 and 25 December 2026, an attacker used "a vulnerability involving an employee credential" to get into a standalone Google testing environment and copy code from two Gemini models. [Google found no sign](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) that customer data was accessed. Test systems need the same protection as production.

## 1. Get keys off your desktop

- Don't keep real keys in `.env` files. An agent running as you can usually read them, along with your saved sign-ins.
- Upgrade Wrangler, then run `npx wrangler login --use-keyring`. By default, it saves your Cloudflare sign-in as plain text.
- Use [Varlock](https://varlock.dev/integrations/cloudflare/) to load keys from a password manager or keychain.

## 2. Limit what an agent can reach

- An agent with too much access can raise its own role, find a stored Git key and [open a private repo](https://files.ysl150.com/runbooks/ai-skill-permissions/#keep-agents-out-of-git).
- Give every `SKILL.md` a boundary rule, as shown below. It covers that skill only.
- Do the blocking with deny rules, short-lived read-only tokens and [Kubernetes permissions](https://persephonepunch.github.io/crm-sync-setup/chunk-encode-load.html).

### Best practice: the boundary rule

Say what each skill may use, what it may not use, and when it must stop. This example is for Claude Code:

```markdown
---
name: check-page
description: Checks a page before release. Use when someone asks for a page check.
disable-model-invocation: true
allowed-tools: Read Grep Glob
disallowed-tools: Bash Edit Write WebFetch
---

## Boundary rule

- Read only the page files you were asked to check.
- Never open `.env` files, keys or saved sign-ins.
- Never push to Git, deploy, or change a role or permission.
- If the task needs any of these, stop and ask a person.
```

- **`disallowed-tools` blocks.** Claude Code [refuses those tools](https://code.claude.com/docs/en/skills) while the skill is active, but only until the end of that turn. Other products may ignore the line.
- **`allowed-tools` doesn't block.** It lets the listed tools run without asking first.
- **The written rules are guidance.** An agent can misread them or be talked out of them.

Back the rule up in the project's `.claude/settings.json`, which applies with or without the skill:

```json
{
  "permissions": {
    "deny": ["Read(**/.env)", "Read(**/.env.*)", "Bash(git push *)"]
  }
}
```

Deny rules have gaps too: a script can still open a file, and `git -C . push` gets past the last one. A token that can't write closes the Git gap, and keeping real keys out of files closes the other.

## 3. Use two Kubernetes: one decides, one does the work

- Put Xano in front of your own cluster. Xano runs on its own Kubernetes and checks each request. A person approves it, and your on-prem system collects the job.
- An agent that raises its role in your cluster still has no role in Xano. This contains the damage, as long as the two share no logins, keys or administrators.
- Read more: [Why Put Xano in Front of Your Kubernetes?](https://persephonepunch.github.io/crm-sync-setup/xano-security-evaluator.html)

## 4. Separate Dev, Stage, Prod and QA

- Give each environment its own test key and its own deploy key.
- Run QA in short-lived containers with made-up data, and delete them after each test.
- Read more: [Keep Keys and QA Safe From AI Agents](https://persephonepunch.github.io/crm-sync-setup/keys-and-qa-for-ai-agents.html)

### Best practice: an AI-safe QA sandbox, with separate keys for each team

**No Prod key in reach means no Prod key to escalate with.** An agent that works only in a test copy, with only a test key, can't use a Prod key to raise its access. This holds only if no Prod key is in the test copy, on the laptop, in Git history or in the build system the agent can use.

Test in a Xano [sandbox](https://docs.xano.com/xano-cli/sandbox) for one person's work, or an [ephemeral tenant](https://docs.xano.com/xano-cli/ephemeral) for each agent. Both have their own database, away from your live workspace. An ephemeral tenant deletes itself within 1 to 24 hours.

| Who | Key they get | If it leaks |
|---|---|---|
| **AI agent** | A test key, for its own test copy | One test copy, with made-up data |
| **QA** | Its own test key, for stage | Stage only |
| **Supply chain team, and each supplier** | Its own key, to send its own jobs | That sender's jobs, within Xano's limits. Turn off one key and the others carry on |
| **DevOps** | The deploy key, never used in a test copy | Production releases, so add a second approver |

- **Treat every key in a test copy as readable.** Anyone who can use the sandbox, including an agent, can [list and read its keys](https://docs.xano.com/xano-cli/sandbox#environment-variables).
- **Don't copy real keys or records in.** In the Xano CLI, `--env` and `--records` include them. Use those options only with test keys and made-up data.
- **Test supplier connections with a test supplier.** Never use a real supplier's key or data.
- **Keep the release step with a person.** They review the sandbox, then promote the change.

Watch: [Safely Ship Backend Changes with Xano CLI + Sandbox](https://youtu.be/XH8fXhpmdDM), from Xano.

## 5. Build in the cloud, not on a laptop

- Cloudflare can build and deploy from Git, including React Router, SvelteKit, Rust Workers and exported Webflow sites.
- Deploy keys then don't need to sit on a laptop.

## Key management has three sides

**Store:** keep every key in a keychain or vault, never in a file an AI agent can read. **Limit:** give each person, agent and client a separate key or signed mandate that covers one job and expires quickly. **Prove:** sign and log every use, so anyone can check who did what, and you can replace a key without stopping work.

| | A common starting point | Before spring 2027 |
|---|---|---|
| **Store** | Keys in `.env` files and saved sign-ins on laptops | No production keys on laptops |
| **Limit** | Agents share a person's full access | Each agent has its own mandate, for 24 hours or less |
| **Prove** | Logs in many places, and cancelling access is untested | Every action is signed and logged, and cancelling access is tested |
| **People** | Approve everything, or nothing | Set the rules at workshop stops, and approve the risky steps |

## Three months to autonomous AI, with workshop stops

**AI runs the work by itself between stops. At each stop, your team meets to set up security, boundaries and permissions.** AI doesn't get more freedom until the stop is passed.

| Month | Workshop stop | What the team sets up | AI moves on when |
|---|---|---|---|
| **1. January** | **Security** | List every key and agent. Move keys off laptops. Turn on TLS. Issue the first mandates | An agent searching a laptop finds no real keys |
| **2. February** | **Boundaries** | Test in QA sandboxes with made-up data. Try expired, cancelled and wrong-client mandates | Every bad request is refused, and the results are saved |
| **3. March** | **Permissions** | Agree what AI may do alone and what needs a person. Automate key changes. Add agents and clients | AI completes a whole job, end to end, inside its limits |

- **Between stops, AI works alone.** It stays inside its mandate, and nobody has to approve each small step.
- **Some steps always stop for a person:** production releases, payments, and any change to a role or permission.
- **An early stop is part of the plan.** If a request is refused in a way nobody expected, or a key may have leaked, pause the agent and hold the workshop now.
- **Hold another stop when something changes,** such as a new client, a new tool or a new kind of job.

## Agencies and consulting teams, take note

You may hold keys for many clients, so one stolen laptop or login can reach all of them.

- **Keep clients apart.** Give each client its own keys, workspace and test copies. Never reuse a key between clients.
- **Keep AI away from client on-prem systems.** Give it the data model and made-up data, never the live system or real records.
- **Let the client own the keys.** They issue them to you, and they can turn them off without asking you.
- **Close access when work ends.** Turn off every key and login when a project finishes or someone leaves the team.

**Where to start:** if your agents have broad access to your code, do steps 1 and 2 today.
