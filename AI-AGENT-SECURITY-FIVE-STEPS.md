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

**Next:** [Three months to autonomous AI, with workshop stops](https://persephonepunch.github.io/crm-sync-setup/three-months-to-autonomous-ai.html) puts this into a January to March plan.

## If your company doesn't allow Cloudflare or Xano

**Keep the design and change where it runs.** The five steps don't depend on one vendor. Use what your company has already approved:

| Job | Used on this page | On AWS | On Azure | On your own servers |
|---|---|---|---|---|
| **Website protection and TLS** | Cloudflare | CloudFront and WAF | Front Door | Your gateway or load balancer |
| **The gate that checks each request** | Cloudflare Worker | Lambda or a container | Functions or a container | A container |
| **Rules and approvals** | Xano | A small approval service with its own database | The same | The same |
| **Keys** | Cloudflare secrets | KMS and Secrets Manager | Key Vault | Your vault or key hardware (HSM) |
| **Test copies** | Xano sandbox | A separate test account | A separate test subscription | Short-lived containers |

- **Keep the two apart.** Run the rules and approvals in a different account or cluster from the work, with different administrators.
- **The trade-off is work.** Your team builds, patches and watches what a hosted service would have handled.
- **Check post-quantum support for each product.** Vendors don't all offer the same algorithms.

### Who should review the AI plan

- **Leadership decides.** They own the goal, the budget and the risk.
- **The CISO or security team sets the minimum.** They test the plan, and they can stop it.
- **Anyone who sells a product in the plan says so.** They can advise, but they shouldn't be the only reviewer. That includes us: CRM Sync is our product.

Ask every adviser three questions: What do you earn if we choose this? Does the design work without your product? Can we leave with our data and our keys?

### Until security covers the whole organization

**Leaving systems wide open to AI is not an option.** In a global company, security has to work across every region, team and vendor, and that takes time. Until it does, use temporary limits:

- **Closed by default.** An agent reaches only the systems on an approved list.
- **Start small.** Use made-up data, read-only access and mandates of 24 hours or less.
- **Give every limit an owner and a review date.** Lift it when that system passes its security, boundary and permission checks, one system at a time.

### When a SaaS product's terms don't allow AI

Some products limit or ban AI agents in their terms of use, so connecting one could break your contract. **That makes it a leadership decision, not only a technical one.** Weigh both sides:

| Question | Security side | Tech debt side |
|---|---|---|
| **Why is AI blocked?** | It may protect customer data or shared systems | It may only protect the vendor's own AI product |
| **What if we stay?** | Fewer ways in for an agent | Manual work and workarounds grow each year |
| **What if we leave?** | New systems and keys to protect | Moving costs now, and less to maintain later |

- **Ask the vendor first, in writing.** Is there an approved API, an AI add-on or a contract change?
- **Don't work around the terms.** Until it's settled, keep agents out of that product.
- **Leadership picks one:** stay and accept the limit, negotiate, or plan the move. Legal reads the terms, security rates the risk, and the decision gets an owner and a review date.

## Agencies and consulting teams, take note

You may hold keys for many clients, so one stolen laptop or login can reach all of them.

- **Keep clients apart.** Give each client its own keys, workspace and test copies. Never reuse a key between clients.
- **Keep AI away from client on-prem systems.** Give it the data model and made-up data, never the live system or real records.
- **Let the client own the keys.** They issue them to you, and they can turn them off without asking you.
- **Close access when work ends.** Turn off every key and login when a project finishes or someone leaves the team.

**Where to start:** if your agents have broad access to your code, do steps 1 and 2 today.
