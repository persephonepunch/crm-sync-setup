---
title: "How Do I Add AI-Grade Security to My Business Infrastructure?"
description: "Put one gate in front of the systems that run your business, close every other way in, and keep AI outside. Four rules, a test for each, and a worked example: Xano on Kubernetes in front of an on-premises virtual machine."
canonical: https://persephonepunch.github.io/crm-sync-setup/ai-grade-security-business-infrastructure.html
category: "Security"
date: 2026-12-30
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/AI-GRADE-SECURITY-BUSINESS-INFRASTRUCTURE.md
licence: CC-BY-4.0
links:
  - "https://docs.xano.com/enterprise/xano-for-enterprise|Xano for Enterprise (Xano)"
  - "https://kubernetes.io/docs/concepts/services-networking/network-policies/|Network Policies (Kubernetes)"
  - "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/|Cloudflare Tunnel (Cloudflare)"
tags:
  - security
  - ai
  - xano
  - kubernetes
  - on-prem
  - cloudflare
keywords:
  - AI-grade security
  - AI security for business
  - AI agent sandbox
  - agent permission layers
  - AI agent penetration testing
  - mutual TLS
  - security tools as attack surface
  - defensive AI
  - predictable security
  - DMARC SPF DKIM
  - WAF and DDoS rules
  - IIS RBAC
  - Entra ID tenant restrictions
  - email authentication
  - read-only data mirror
  - business infrastructure security
  - Xano on-premises
  - Xano Kubernetes
  - on-prem VM security
  - security gate
  - NetworkPolicy
  - Cloudflare Tunnel
  - outbound-only
  - least privilege
  - Xano Enterprise
---
# How do I add AI-grade security to my business infrastructure?

**For:** business owners, analysts and designers, and the IT team that runs the servers.

**Put one gate in front of the systems that run your business, close every other way in, and keep AI outside.** The gate checks each request, passes on only approved work and records every decision. AI works with the data model and made-up data, never with the systems themselves.

"AI-grade" isn't an official standard or a certificate. Here it means security that still holds when the caller is software that can try thousands of requests and sound convincing while it does.

## The challenge: security built for people

A lot of business security was designed for one server, one database and a human attacker. The data stayed inside one build, and a tester checked it at human speed. AI agents change each of those.

| Built for | What changes with agents | Add |
|---|---|---|
| **One VM.** The wall around the server is the protection | Work crosses many services, so there is no single wall | A check at every step, not only at the edge |
| **One database.** The data never leaves the build | Data travels between Shopify, Webflow, Cloudflare, Xano and AI services | TLS on every connection, with a certificate on both sides (mutual TLS) between your own systems |
| **People signing in.** One login, one session | An agent acts on its own, many times a minute, and can be tricked by text it reads | Its own identity, a sandbox and permission layers |
| **Penetration tests by people, on a schedule** | Agents try many small steps, day and night, and their tools change between tests | Agent tests that run on every release, plus the human test |

TLS is needed, but it isn't enough. It keeps data private while it travels and proves which system you reached. It doesn't decide what an agent may do. The permission layers do that.

### Permission layers for an autonomous agent

An agent has to pass every layer. If one fails, the next still holds.

| Layer | What it allows |
|---|---|
| **1. Sandbox** | A closed workspace with made-up data. No internet access except a short approved list |
| **2. Identity** | The agent's own login, tied to a named person. Never a shared or administrator login |
| **3. Scope** | Only the tasks on its list, for minutes rather than months |
| **4. Limits** | A cap on requests, time and cost |
| **5. Approval** | The agent proposes. A person approves anything that changes a real system |
| **6. Record and stop** | Every action is logged outside the sandbox, and one switch ends its access |

### Test it like an agent would

- Hide an instruction in a document the agent reads. It must not act on it.
- Ask for a task that isn't on its list. It must be refused.
- Send requests faster than its limit. They must be blocked.
- Try to reach a website that isn't approved, from inside the sandbox. It must fail.
- Use the stop switch. Its next request must be refused.

## Your security will be used against you

Security tools hold the widest access in the company, so attackers go after them. Treat each one as another way in.

| What you added to stay safe | How it's used against you | Guard |
|---|---|---|
| **Single sign-on** | One stolen session opens every app | Phishing-resistant sign-in, short sessions, and a new check before sensitive actions |
| **Vault or password manager** | One place holds every key | Short-lived keys, each limited to one system |
| **Scanners and update tools** | They run with high access, and a poisoned update arrives looking trusted | Pin versions, check signatures and test the update away from live systems |
| **Logs and alerts** | Logs can hold passwords. An AI that reads them can follow an instruction an attacker planted | Remove secrets before saving. Treat log text as data, never as instructions |
| **Lockouts and blocking rules** | An attacker triggers them on purpose, to lock out your staff or customers | Slow requests down first, and keep a tested emergency login |
| **The gate itself** | Whoever changes its rules owns everything behind it | Two people approve each rule change, and the log is kept somewhere the gate can't edit |

For each tool, ask: **if this were stolen today, what could it open, and how fast could we switch it off?** If nobody knows, start there.

## Layer predictable security with defensive AI

**Predictable security** gives the same answer to the same request every time. You can test it and prove it, but an attacker can also learn it and stay just inside the limits. **Defensive AI** notices what fixed rules miss, but it can be wrong or tricked. Use both, and let the fixed rules decide.

| | Predictable security | Defensive AI |
|---|---|---|
| **Job** | Allows or refuses each request | Watches for unusual patterns and explains them |
| **Example** | "This login may read orders, 60 times a minute" | "This login read orders at 59 a minute all night, which it has never done" |
| **Good at** | Being tested, audited and explained | Slow, spread-out or new kinds of attack |
| **Weak at** | Anything nobody wrote a rule for | Certainty. It raises false alarms and can be misled |
| **May do** | Make the decision | Alert a person, slow a request down or pause an agent. Never allow, unlock or change a rule |

**The AI can only make things tighter, never looser.** If it's tricked or stops working, the fixed rules still stand. Limit how much it can pause at once, so a false alarm can't stop the business.

Defensive AI runs in its own sandbox under the same permission layers. It reads a copy of the gate's records with secrets and personal data removed. If the gate runs on site, its records stay on site, and fixed alerts and people do the watching.

## Add secure layers above and below business as usual

Attackers study predictable security until they know its limits, so one wall in the middle isn't enough. Leave the daily work where it is, and put layers on both sides of it.

[![Three bands. Above, checked before it gets in: DNS with DDoS and WAF rules, email with SPF, DKIM and DMARC, the gate, and the agent sandbox. Business as usual, not treated as a security layer: people, the store and website, the ERP and warehouse on the VM, and IIS logins. Below, protected even if the middle fails: a read-only data mirror, encrypted and signed rules, records kept elsewhere, and tested backups. Defensive AI watches copies of the records from above and below, and has no path to the middle.](assets/secure-layers-above-below.svg)](assets/secure-layers-above-below.svg)

### Above: check what comes in

| Layer | What to do | Test |
|---|---|---|
| **DNS, DDoS and WAF** | Send every web address through Cloudflare's proxy, then turn on the firewall (WAF) and flood (DDoS) rules. A record set to "DNS only" skips both and shows the server's real address | Look up each web address. None should return your own server's address |
| **Email** | Add three DNS records next to the mail (MX) records. **SPF** lists who may send for you, **DKIM** signs each message, and **DMARC** tells other mail servers to reject fakes. MX records only say where mail is delivered | Send a fake message from an outside server. It must be rejected or go to spam |

**What the terms mean**

- **DDoS** (distributed denial of service) is an attack that floods a site with traffic from many machines at once, so real customers can't get in. [DDoS protection](https://www.cloudflare.com/products/ddos/) absorbs the flood on Cloudflare's network, before it reaches your server.
- **WAF** (web application firewall) reads each web request and blocks the ones that match a known attack or break your rules, such as code typed into a search box. See [Cloudflare's WAF](https://developers.cloudflare.com/waf/).

DDoS protection is about how much traffic arrives. A WAF is about what each request contains. You need both.

Move DMARC to "reject" in steps: watch the reports first, then quarantine, then reject. That way your own newsletters and invoices don't get blocked. For a domain that never sends email, reject everything from the start.

Mail records can't go through the proxy, so don't run email on the same server as the systems you're protecting.

### Below: protect what it stands on

| Layer | What to do | Test |
|---|---|---|
| **Data mirror** | Keep a read-only copy of the VM's data layer in Kubernetes. The VM sends changes out, one way, with only approved fields. Apps read the copy, and each screen shows how old it is | Try to write to the mirror. It must be refused, and the VM must not change |
| **Rules** | Send rules and permissions only over TLS, and encrypt them where they're stored. Sign each approved version, so the gate refuses one that was altered | Change one character in a stored rule. The gate must refuse to load it |

TLS protects a rule only while it travels. Encryption in storage and the signature protect it the rest of the time.

A mirror isn't a backup. If a record is deleted by mistake, the mirror deletes it too. Keep separate backups, and practise restoring one.

### In the middle: an IIS login is not a security layer

IIS is the web server on many Windows VMs. Its role-based access (RBAC) allows or refuses a user account or group. Often that's just **a password linked to a person**.

- It can't tell whether the person, a thief or an agent is using the account.
- It gives the same answer all day, even if the account suddenly downloads everything.
- Anyone who leaves the company, or shares a password, can leave the door open.

Keep the roles, because they still limit what staff see. Just don't count them as protection. The gate checks each request again, whatever IIS says.

### Email protection compared with Entra ID and IIS

Email protection is called **email authentication**, or anti-spoofing. Microsoft's sign-in tools ask the same questions under different names.

| Question | Email | Entra ID | IIS |
|---|---|---|---|
| Who owns this name? | DNS records on your domain | **Verified custom domain**, proved with a DNS record | None of its own. It relies on Windows or Entra accounts |
| Is it really from who it claims? | **DMARC alignment:** the "From" name must match a domain that passed SPF or DKIM | **Issuer and tenant validation** of the sign-in token | **Extended Protection**, which helps stop a Windows login being relayed |
| Who is let in? | DMARC policy: none, quarantine or reject | **Conditional Access** for sign-ins. **Tenant restrictions** for outside accounts used on your network or devices | **IP Address and Domain Restrictions** |

One doesn't cover for another:

- **A verified domain in Entra ID doesn't stop fake email.** DMARC does that.
- **DMARC doesn't protect sign-in.** It never sees a login.
- **An email address in a sign-in token isn't proof of who someone is.** Match on the tenant ID and user ID, which don't change.

## Where to start

1. **List what matters.** Write down the systems that would stop the business: ERP, orders, payments, customer records.
2. **List every way in.** Include logins, open ports, plugins, partner access, AI tools and the security tools themselves.
3. **Fix DNS and email first.** They usually need no change to daily work.
4. **Put a gate in front, then close the rest.** Follow the four rules below.
5. **Put AI in a sandbox.** Give it the data model, made-up data and the permission layers above.
6. **Test it.** A rule you haven't tested is a guess.

## Worked example: Xano in front of an on-prem VM

Does putting Xano on Kubernetes in front of an on-prem VM add security? Yes, if Xano is the only way to reach the VM. Kubernetes keeps Xano running. The protection comes from closing every other path and checking each request.

A **VM** (virtual machine) is a server that runs as software on a shared physical machine. Many companies keep an ERP, a warehouse system or a database on one.

[![Three zones, left to right. Outside: apps, partners and staff send a request to Cloudflare. The gate: Xano on Kubernetes checks who is asking, what they may do and the shape of the request, then writes an approved job to a list. Inside: the on-prem VM calls out, collects the approved job and returns the result. A direct request from outside to the VM is refused by the firewall, and AI has no path to the VM.](assets/xano-gate-on-prem-vm.svg)](assets/xano-gate-on-prem-vm.svg)

### How a request travels

1. An app, partner or member of staff sends a request to Cloudflare.
2. Cloudflare passes it to Xano through a tunnel that the cluster opened from the inside.
3. Xano checks the request. If it passes, Xano saves it as an approved job. If not, Xano refuses it and records why.
4. The VM calls out, asks for approved jobs, does the work and sends back the result.

Nothing outside ever connects to the VM.

## The four rules

| Rule | What it means | What goes wrong without it |
|---|---|---|
| **1. One path only** | The VM's firewall refuses every incoming connection from outside, and from the cluster too | People go around the gate, so its checks don't count |
| **2. Check every request** | Xano checks who is asking, what they may do and the shape of the data, then records the decision | A valid login becomes permission to do anything |
| **3. The VM calls out** | The VM collects approved jobs. Nothing pushes work into it | An open port on the VM becomes the way in |
| **4. Share nothing** | The gate and the VM have separate logins, keys and administrators, and run on separate physical hosts | One stolen password, or one broken host, opens both |

### Rule 1 needs two settings

A Kubernetes network policy controls traffic to and from the cluster's own containers. It doesn't protect the VM, because the VM sits outside the cluster. You need both:

- **On the VM:** firewall rules that refuse incoming connections and allow outgoing ones only to the gate's address.
- **In the cluster:** a policy that lets only the tunnel reach Xano.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: only-the-tunnel-reaches-xano
  namespace: xano
spec:
  podSelector: {}
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector: {}
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: tunnel
```

This example assumes Xano runs in a namespace called `xano` and the tunnel in one called `tunnel`. It lets Xano's own containers talk to each other, and refuses the rest of the cluster.

By default, Kubernetes allows all traffic between containers. A policy also does nothing unless the cluster's network plugin enforces it, so always run the test below.

## Test each rule

Run these on a test copy first. Use made-up data.

| Rule | Test | Pass |
|---|---|---|
| **1. One path only** | From outside, then from a container in the cluster, try to open the VM's ports | Every attempt is refused or times out |
| **1. One path only** | From a container in any other namespace, call Xano directly | No connection |
| **2. Check every request** | Send three requests: no login, a login without permission, and data in the wrong shape | 401, 403 and 400. No job is created, and each refusal is recorded |
| **3. The VM calls out** | Stop the VM, send a valid request, then start the VM | The job waits, then runs once |
| **4. Share nothing** | Try the gate's credentials on the VM, and the VM's on the gate's admin sign-in | Both fail |

Run them again after any change to the firewall, the cluster or Xano's rules.

## Where AI stops

AI has no path to the VM, directly or through the gate. It can help with the data model and with made-up test data. It never gets on-prem logins, logs or exports.

In practice, no AI tool or agent gets a credential that can create a job. Two named people approve any change to the gate's rules.

## What the gate doesn't fix

- **An unpatched VM.** It still needs updates and backups.
- **A stolen administrator login inside the company.** Someone already inside doesn't pass through the gate.
- **A mistake in Xano's rules.** The gate enforces what you wrote, even if it's wrong. That's why two people approve each change.
- **Downtime.** If the gate stops, new requests stop too. The VM keeps running, but the work waits.

The gate is also one more system to patch and watch.

## Do you need Kubernetes for this?

| Your situation | Option |
|---|---|
| Data can leave the building, with approval | Xano's hosted service as the gate. Xano runs the Kubernetes part |
| Data must stay in your own cloud account | Xano Enterprise in your cloud |
| Data must stay on site | Xano Enterprise on-premises. Have the VM call the gate over the internal network, and add that one address to the policy above |

Running Xano in your own cloud or on site is an Enterprise option. Confirm it with Xano before you plan around it.

If data must stay on site, check the outside path too. Anything a caller sends or receives through Cloudflare has left the building.

## Related

- [AI Runners: Xano as the gate on Docker, Kubernetes and Redis](https://files.ysl150.com/runbooks/ai-runners/#the-gate-xano-authme-on-docker-kubernetes-and-redis)
- [Kubernetes to Kubernetes: opposite sides of the wall](https://files.ysl150.com/runbooks/keys-tls-gtin/one-edge/#kubernetes-to-kubernetes-same-shape-opposite-sides-of-the-wall)
- [Contractor access](https://files.ysl150.com/runbooks/passwords-and-ai/#contractor-access)
- [Moving on-prem exposure to Workers](https://files.ysl150.com/runbooks/vuln-scan-red-team/#moving-on-prem-exposure-to-workers-microservices)

## Sources

- Xano, [Xano for Enterprise](https://docs.xano.com/enterprise/xano-for-enterprise): on-premise and own-cloud options
- Kubernetes, [Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/): default behaviour and the network plugin requirement
- Cloudflare, [Proxy status](https://developers.cloudflare.com/dns/proxy-status/) and [email records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/): what the proxy protects, and how SPF, DKIM and DMARC stop spoofing
- Microsoft, [IIS authorization](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/authorization/): allow and deny rules for accounts and groups
- Microsoft, [verify a custom domain](https://learn.microsoft.com/en-us/entra/fundamentals/add-custom-domain), [validate token claims](https://learn.microsoft.com/en-us/entra/identity-platform/claims-validation), [tenant restrictions](https://learn.microsoft.com/en-us/entra/external-id/tenant-restrictions-v2) and [Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- Microsoft, [Extended Protection](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/authentication/windowsauthentication/extendedprotection/), [IP and domain restrictions](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/ipsecurity/) and [DMARC](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure)
- OWASP, [Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): how text an AI reads can change what it does, and why to limit its access
- Cloudflare, [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/): outbound-only connections
