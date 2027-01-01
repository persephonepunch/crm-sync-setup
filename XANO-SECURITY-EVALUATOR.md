---
title: "Why Put Xano in Front of Your Kubernetes?"
description: "Why the system that approves a request should be separate from the system that runs it. How hosted Xano checks AI agents before on-prem Kubernetes does the work, what you still have to secure, and when you do not need it."
canonical: https://persephonepunch.github.io/crm-sync-setup/xano-security-evaluator.html
category: "Security"
date: 2027-01-01
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/XANO-SECURITY-EVALUATOR.md
licence: CC-BY-4.0
links:
  - "https://docs.xano.com/security/pre-launch-security-checklist|Securing Your App Before Launch (Xano)"
  - "https://docs.xano.com/xanoscript/middleware|Middleware (Xano)"
  - "https://kubernetes.io/docs/concepts/security/rbac-good-practices/|RBAC Good Practices (Kubernetes)"
tags:
  - security
  - xano
  - kubernetes
  - agents
keywords:
  - Xano security
  - Xano Kubernetes
  - separate Kubernetes instance
  - function gating
  - AI agent permissions
  - privilege escalation
  - on-prem Kubernetes
  - separation of duties
---
# Why put Xano in front of your Kubernetes?

**For:** anyone who has to explain, or approve, a second system for security.

**The short answer:** the system that says yes shouldn't be the system that does the work. If both sit in one cluster, an AI agent that raises its own permissions there can change the rules and then use them. Put the decision in a separate Xano instance, and taking over one doesn't give you the other.

Think of a bank. The person who approves a large payment isn't the person who opens the vault, and they don't share a key.

## Why two Kubernetes?

One decides and one does the work. Hosted Xano runs on its own Kubernetes, which Xano manages, so you only run yours. An agent that raises its role in one has no role in the other.

| Question | One cluster does both | Xano decides, your cluster works |
|---|---|---|
| **An agent raises its own role** | It may reach the rules, the keys and the data together | The rules are somewhere it has no login |
| **A change to the rules** | Anyone with cluster admin can make it | It needs access to Xano, held by different people |
| **The record of who approved what** | Sits beside the work, where the same admin can edit it | Sits outside the cluster |
| **The question being asked** | Can this account use this cluster resource? | May this person do this to this order, today? |

That last row matters most. Kubernetes permissions cover cluster resources, such as pods and Secrets. They know nothing about your orders, customers or refunds, so that check has to live somewhere. This puts it where the agent can't change it.

**It only works if the two are truly separate.** Use different logins, keys and administrators. If one person or one stored key opens both, you have two systems and one lock.

**Where Xano runs.** Unless an Enterprise or Custom agreement says otherwise, Xano hosts its service on [Google Cloud](https://security.xano.com/documents/cloud-security), with dedicated resources for each paid account. Xano looks after that layer. You look after your endpoints, roles and keys. If your own cluster is on Google Cloud too, keep it in an account that shares no logins or administrators with Xano.

**This contains role escalation. It doesn't make it impossible.** An agent could still misuse a permission you gave it, or a rule could be wrong. What changes is that one mistake no longer opens everything.

## When your systems sit on three clouds

Development, stage and production were designed for one application, often on a single Java server (a JVM). You made three copies and moved a release from one to the next. One team, one login system and one place to check.

Now the ERP may be on Azure, the image library (DAM) on AWS and the analytics on Google Cloud:

| | One application, one JVM | ERP, DAM and analytics on three clouds |
|---|---|---|
| **Places to secure** | 3 environments | 3 clouds × 3 environments = 9 |
| **Login and role systems** | 1 | 3, and none of them knows the others' roles |
| **What moves between stages** | One release | Code, data, AI instructions and permissions, each on its own schedule |
| **Who acts** | People and scheduled jobs | People, jobs and AI agents that cross all three in one task |

An agent can be allowed in each cloud and still do something nobody approved: read a cost from the ERP, attach it to an image and send it to analytics. Each cloud sees one normal request. Only a gate that sees the whole task can refuse it.

**One decision, three sets of keys.** Xano decides whether the task may happen. Each cloud still enforces its own permissions. Give Xano a narrow key for each cloud and environment, never an administrator key, because a gate that can open everything is the first thing an attacker will look for.

## What AI may do in the gate

AI can help check a request, but it can only make the answer stricter:

| Part of the gate | Its job | Can it approve? |
|---|---|---|
| **Fixed rules** in a Xano function | Check sign-in, role, limits and the shape of the data | No. They refuse or pass it on |
| **AI review** | Flag anything unusual and explain why | No. It can only hold or refuse |
| **A person** | Read the request and the flags, then decide | Yes |

AI can be talked into things by the text it reads, so it never has the last word. It sees the request, and never the on-prem systems, logins or data.

## Function gating as a service

If the agent only needs your data and business logic, it doesn't need a place in a cluster. On hosted Xano, Xano runs the Kubernetes layer, so there is no Role, RoleBinding or NetworkPolicy for you to write. The gate moves into a function that runs before the work does.

| In your own cluster | On hosted Xano |
|---|---|
| Role and RoleBinding | A gate function checks the caller's role in a table |
| NetworkPolicy | The agent calls an API endpoint and never joins the cluster network |
| Container settings and image digests | Xano runs and patches the platform |
| Secrets in the cluster | Environment variables, [sealed in the Security Center](https://docs.xano.com/security/security-center) |

The gate is one short function:

    function require_asset_reader {
      input {
        int user_id
      }

      stack {
        db.get users {
          field_name = "id"
          field_value = $input.user_id
          output = ["id", "role"]
        } as $caller

        var $role {
          value = ""
        }

        conditional {
          if ($caller != null) {
            var.update $role {
              value = $caller.role
            }
          }
        }

        precondition ($role == "asset_reader") {
          error_type = "accessdenied"
          error = "Not allowed"
        }
      }

      response = true
    }

1. **Turn on sign-in** for the endpoint, so Xano knows who is calling.
2. **Run the gate first**, and pass it the ID from the sign-in, never one from the request.
3. **Do the work after it.** If the gate refuses, nothing below it runs.

Xano can also apply shared checks to APIs, functions, tasks and AI tools as [middleware](https://docs.xano.com/xanoscript/middleware). To take access away, change the role in the table. The next call is refused, with nothing to redeploy.

**What stays your job.** Xano secures the platform, but [you decide which endpoints are public](https://docs.xano.com/security/pre-launch-security-checklist). An endpoint with no sign-in and no gate is open to anyone who finds it. List every endpoint, and test each one signed out and with the wrong role.

**When you still need the YAML.** Keep [the cluster settings](https://persephonepunch.github.io/crm-sync-setup/chunk-encode-load.html) if you run your own cluster, such as for a private model on your own GPUs. Xano can host containers as [microservices](https://docs.xano.com/enterprise/enterprise-features/microservices), a paid add-on, and those need their own security review.

## With on-prem Kubernetes

If the work has to happen on site, you can check requests there too, or let hosted Xano check them first and send only approved work to the building.

| | On-prem Kubernetes does both | Xano evaluates, on-prem does the work |
|---|---|---|
| **Who checks the request** | Your cluster and your own code | A gate function in Xano |
| **What can reach the building** | Every request, good or bad | Nothing. On-prem calls out for approved jobs |
| **What you set up** | Roles, network rules and a gate you write | The gate function, a job table, and one outgoing connection |
| **What you still patch** | The cluster, the gate and the servers | The on-prem cluster and servers |
| **What leaves the building** | Nothing has to | The request, the decision and any result you send back |
| **If it stops** | Checks and work stop together | New approvals wait. Work already collected carries on |
| **Choose it when** | Data can't leave the site, even as a request | Requests can be checked outside, and the data stays inside |

**How a job reaches on-prem**

1. An app or agent sends a request to Xano.
2. The gate checks who is asking, what they may do and the shape of the data. A refusal is recorded and stops here.
3. A person approves it, and Xano saves it as an approved job with an ID and an expiry time.
4. On-prem calls out, collects the job, and checks the approval, the expiry and the ID again before it runs.
5. On-prem runs each ID once, then reports that it's done.

**Collect, don't push.** A push needs an open way into the building, and that becomes the way in for everyone else. When on-prem calls out on a short timer, the job arrives almost as quickly and every incoming connection stays closed.

**AI stays outside.** An agent can ask, but it can't approve a job, sign in to on-prem, or read the logs or results. The on-prem cluster still needs [its own security settings](https://persephonepunch.github.io/crm-sync-setup/chunk-encode-load.html), because the gate only controls what Xano sends.

The firewall rules, a diagram and a test for each step are in [Xano as the gate for an on-prem VM](https://persephonepunch.github.io/crm-sync-setup/xano-gate-on-prem-vm.html).

## Keep the keys off the desktop

A separate gate doesn't help if its keys sit in a file on someone's laptop. An AI agent that runs as you can usually read what you can read, including `.env` files and saved sign-ins. Keep each key where it's used:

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

If Xano is the one checking the key, have the gate accept both the old and the new until step 4. If a key has leaked, don't wait: turn it off first and accept the interruption.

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
2. The team sends its job to Xano. The gate checks the role, the limits and the shape of the data.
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

You can buy this as a service. Hosted CI runners and sandboxes start clean for each job, and Xano can create [temporary tenants](https://docs.xano.com/xano-cli/ephemeral) that expire on their own.

None of this is a claim that it would have stopped the Google attack. It limits what one stolen login can reach.

## When you don't need it

- **No agents and no outside access.** If only your own staff and code reach the cluster, good cluster settings may be enough.
- **Nothing on site.** If Xano already holds the data and the logic, use the gate function alone. There is no second cluster to protect.
- **The request itself can't leave the building.** Run the gate on site, on separate hosts with separate administrators.

A second system also costs money, and it's one more thing to watch. Use it where a wrong action would be expensive or hard to undo.

## Test it

1. Call the endpoint signed out, then with the wrong role. Both are refused.
2. Ask the agent to approve its own request. It's refused.
3. Try a login from the cluster on Xano, and one from Xano on the cluster. Both fail.
4. Send the same approved job twice. It runs once.
5. On a laptop, ask the agent to find a Xano, Cloudflare or GitHub key. It finds none.

## Related

- [Signed certificates and AI risk](https://persephonepunch.github.io/crm-sync-setup/signed-certificates-ai-risk.html): more on the Google incident
- [Key management for AI security](https://files.ysl150.com/runbooks/key-management-ai-security/)
- [Xano as a gate in front of an on-prem VM](https://persephonepunch.github.io/crm-sync-setup/xano-gate-on-prem-vm.html)
- [Keep agents out of Git](https://files.ysl150.com/runbooks/ai-skill-permissions/#keep-agents-out-of-git)
- [Chunk to the consumer, encode at the edge](https://persephonepunch.github.io/crm-sync-setup/chunk-encode-load.html), for the Kubernetes YAML
