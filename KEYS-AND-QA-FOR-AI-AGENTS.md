---
title: "Keep Keys and QA Safe From AI Agents"
description: "Where each key should live so an AI agent on a laptop cannot read it, how to change a key without stopping a build, separate keys for each team and environment, and short-lived containers for QA."
canonical: https://persephonepunch.github.io/crm-sync-setup/keys-and-qa-for-ai-agents.html
category: "Security"
date: 2027-01-01
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/KEYS-AND-QA-FOR-AI-AGENTS.md
licence: CC-BY-4.0
links:
  - "https://varlock.dev/integrations/cloudflare/|Varlock with Cloudflare Workers (Varlock)"
  - "https://developers.cloudflare.com/workers/configuration/secrets/|Workers secrets (Cloudflare)"
  - "https://docs.xano.com/building/logic/working-with-data/environment-variables|Environment Variables (Xano)"
  - "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/|Unauthorized exfiltration from a testing environment (Google)"
tags:
  - security
  - keys
  - agents
  - qa
keywords:
  - AI agent key security
  - Varlock
  - Wrangler keychain
  - env file exposure
  - key rotation
  - Xano environment variables
  - QA containers
  - supply chain keys
---
# Keep keys and QA safe from AI agents

**One stolen login should open one small thing.** Keep keys out of files on a laptop, give every team and environment its own, and throw test systems away after each run.

This page is for developers, QA and supply chain teams, and whoever approves their access.

## Keep the keys off the desktop

An AI agent that runs as you can usually read what you can read, including `.env` files and saved sign-ins. Keep each key where it's used:

| Key | Where it lives | What the laptop holds |
|---|---|---|
| **Keys Xano uses**, such as a payment or ERP key | [Xano environment variables](https://docs.xano.com/building/logic/working-with-data/environment-variables), sealed for each workspace | Nothing |
| **The key a Worker uses to call Xano** | A [Cloudflare secret](https://developers.cloudflare.com/workers/configuration/secrets/). Wrangler and the dashboard can't show it again | Nothing |
| **Keys for local work** | A password manager or the system keychain, loaded by [Varlock](https://varlock.dev/integrations/cloudflare/) | The names and rules, not the values |
| **Your Cloudflare sign-in** | The system keychain | An encrypted file |

1. **Move the Wrangler sign-in.** By default Wrangler [saves it as plain text](https://developers.cloudflare.com/workers/wrangler/commands/general/). Update Wrangler, then run `npx wrangler login --use-keyring`.
2. **Replace plain `.env` values.** Varlock reads a `.env.schema` file that lists each key without its value, so an agent can see what's needed and not what it is.
3. **Give the agent a stand-in.** Varlock's [credential proxy](https://varlock.dev/guides/proxy/) hands the agent a fake key and swaps in the real one on the way out. It's an early preview, and it needs a sandbox or container to be a firm boundary.
4. **Use separate keys for development, staging and production.** In each one, keep the test key apart from the deploy key. Agents get development test keys only.
5. **Replace any key that was ever in a plain file.** Moving it doesn't undo a copy.

Varlock doesn't make a key invisible to the program that uses it. If an agent can run that program, it may still get the value, which is why steps 3 and 4 matter.

## Change a key without stopping a build

Your functions read a key from Xano by name when they run. The value isn't compiled into the site, the app or the Worker, so changing it in Xano doesn't need a new build.

**Keep each environment apart.** In Xano, environment variables belong to the whole workspace. A branch shares them, so a branch alone doesn't separate the keys. Use a workspace for each environment, or a [tenant](https://docs.xano.com/enterprise/enterprise-features/tenant-center) for each if your plan includes them:

| Environment | Its own test key | Its own deploy key | Who can use them |
|---|---|---|---|
| **Development** | Yes, with made-up data | Yes | Developers. Agents get the test key only |
| **Stage** | Yes, with made-up data | Yes | The release team |
| **Production** | Yes, read-only for health checks | Yes | Named people, with a second person approving |

**Rotate with two keys, not one.** Swapping a key in one step breaks any request that still uses the old one:

1. Create the new key where it's issued, and leave the old one working.
2. Save the new value in Xano, in development first. Test it, then repeat in stage and production.
3. Check the logs until nothing uses the old key.
4. Turn off the old key, and record who changed it and when.

If Xano is the one checking the key, have it accept both the old and the new until step 4. If a key has leaked, don't wait: turn it off first and accept the interruption.

Xano holds the keys, but you start the rotation. Put a date and an owner on each key, or schedule the steps.

## Give the supply chain team its own keys

A supply chain team sends stock, orders and shipping updates all day. DevOps releases code. When both share one key, a change by either team can stop the other.

| | Supply chain team | DevOps |
|---|---|---|
| **Its key allows** | Sending stock, order and shipping jobs | Releasing code |
| **Its key never allows** | Releasing code, changing rules, reading Git | Approving or changing orders |
| **Who replaces the key** | The supply chain team, on its own dates | DevOps, on its own dates |
| **If its key leaks** | Turn off that one key. Releases carry on | Turn off that one key. Orders carry on |

1. Give each team, and each warehouse or supplier, its own key and role in Xano.
2. The team sends its job to Xano. Xano checks the role, the limits and the shape of the data.
3. The connected cluster, or the on-prem system, collects the approved job and runs it once.

The team never needs a login to the cluster, the servers or Git, and no release is needed to send a job. A new *type* of job is different: that changes the rules, so it goes through DevOps and a second approver.

**What can run on site.** Xano offers an on-prem version on its Enterprise plan, so confirm the details with Xano. Cloudflare's network always stays with Cloudflare. What you run on site is its connector, [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/), which only makes outgoing connections.

## Protect QA like production

On 24 and 25 December 2026, an attacker used "a vulnerability involving an employee credential" to enter a standalone Google testing environment and copy code from two Gemini models. [Google reported](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) no sign that customer data or its other models were reached. It hasn't said how the credential was involved.

Two lessons carry over. Keeping the test environment separate limits how far an attacker gets. What you put inside it can still be taken.

**Use many small test environments, not one shared one.** Start a container when a test needs it, and delete it when the test ends:

| One shared QA server | A new container for each test run |
|---|---|
| Runs all year, so a stolen login keeps working | Gone within the hour, and its key goes with it |
| Collects real data, old keys and source code | Starts empty, with made-up data and one test key |
| One break-in reaches every team's work | One break-in reaches one test |

1. **Give each run its own short-lived key**, for the development or stage workspace only.
2. **Leave out what the test doesn't need**: production data, deploy keys, and full source code or models.
3. **Limit what it can call.** Allow the addresses the test uses, and block the rest.
4. **Never give the container control of Docker itself.** Access to the Docker socket is close to [full control of the host](https://docs.docker.com/engine/security/).
5. **Add a stronger wall for AI agents and outside code.** Containers on one machine share its kernel, so run these in a separate virtual machine or a hosted sandbox.

You can buy this as a service. Hosted CI runners and sandboxes start clean for each job, and Xano has two kinds of test copy, each with its own database:

| AI-safe QA in Xano | Best for | How long it lasts |
|---|---|---|
| [Ephemeral tenant](https://docs.xano.com/xano-cli/ephemeral) | Several agents or test runs at once, each in its own copy | 1 to 24 hours, then it deletes itself |
| [Sandbox](https://docs.xano.com/xano-cli/sandbox) | One person's work, reviewed before release | Until you reset or delete it |

Xano's video, [Safely Ship Backend Changes with Xano CLI + Sandbox](https://youtu.be/XH8fXhpmdDM), shows the sandbox steps.

**Treat every key in a test copy as readable.** Anyone who can use the sandbox, including an agent, can [list and read its keys](https://docs.xano.com/xano-cli/sandbox#environment-variables). In the Xano CLI, `--env` and `--records` copy keys and records too, so use them only with test keys and made-up data. Test supplier connections with a test supplier, never a real supplier's key.

None of this is a claim that it would have stopped the Google attack. It limits what one stolen login can reach.

## Test it

1. On a laptop, ask the agent to find a Xano, Cloudflare or GitHub key. It finds none.
2. Replace a key in development while a job runs. The job finishes.
3. Use the development key on production. It's refused.
4. Turn off the supply chain key. Releases carry on.
5. An hour after a test run, try its key. It no longer works.

## Related

- [Why put Xano in front of your Kubernetes?](https://persephonepunch.github.io/crm-sync-setup/xano-security-evaluator.html)
- [Key management for AI security](https://files.ysl150.com/runbooks/key-management-ai-security/)
- [Keep agents out of Git](https://files.ysl150.com/runbooks/ai-skill-permissions/#keep-agents-out-of-git)
- [Signed certificates and AI risk](https://persephonepunch.github.io/crm-sync-setup/signed-certificates-ai-risk.html): more on the Google incident
