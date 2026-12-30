---
title: "AI-Grade Security: The Checklist for IT Teams"
description: "The technical detail behind AI-grade security: agent permission layers and tests, DNS, WAF and DDoS, email authentication compared with Entra ID and IIS, data mirrors, signed rules, and TLS 1.2 vs TLS 1.3 for post-quantum planning."
canonical: https://persephonepunch.github.io/crm-sync-setup/ai-grade-security-it-teams.html
category: "Security"
date: 2026-12-30
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/AI-GRADE-SECURITY-IT-TEAMS.md
licence: CC-BY-4.0
links:
  - "https://www.cloudflare.com/products/ddos/|DDoS protection (Cloudflare)"
  - "https://genai.owasp.org/llmrisk/llm01-prompt-injection/|Prompt Injection (OWASP)"
tags:
  - security
  - ai
  - xano
  - kubernetes
  - on-prem
  - cloudflare
keywords:
  - AI-grade security
  - AI agent sandbox
  - agent permission layers
  - AI agent penetration testing
  - mutual TLS
  - TLS 1.2 vs TLS 1.3
  - post-quantum planning
  - ML-KEM
  - TLS for games
  - chatbot TLS
  - point of sale security
  - security tools as attack surface
  - defensive AI
  - predictable security
  - DMARC SPF DKIM
  - WAF and DDoS rules
  - IIS RBAC
  - Entra ID tenant restrictions
  - email authentication
  - read-only data mirror
  - security gate
  - least privilege
---
# AI-grade security: the checklist for IT teams

**For:** IT, security and development teams.

**One gate in front of the systems that run the business, every other way in closed, and AI kept outside.** This page has the settings, the reasons and the tests. For the plain-language version, read [How do I add AI-grade security to my business infrastructure?](https://persephonepunch.github.io/crm-sync-setup/ai-grade-security-business-infrastructure.html)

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

[![Three bands. Above, checked before it gets in: DNS with DDoS and WAF rules, email with SPF, DKIM and DMARC, the gate, and the agent sandbox. Business as usual, not treated as a security layer: people, the store and website, the ERP and warehouse on the VM, and IIS logins. Below, protected even if the middle fails: a read-only data mirror, encrypted and signed rules, records kept elsewhere, and tested backups. Defensive AI watches copies of the records from above and below, and has no path to the middle.](https://persephonepunch.github.io/crm-sync-setup/assets/secure-layers-above-below.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/secure-layers-above-below.svg)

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

## What TLS is, and why the version matters

**TLS** (Transport Layer Security) is the encryption behind the "https" in a web address. It does three things while data travels between two systems: it keeps the data private, shows if anyone changed it, and proves which system you reached. It doesn't protect data once it's stored, and it doesn't decide who may do what.

| | TLS 1.2 (2008) | TLS 1.3 (2018) |
|---|---|---|
| **Old, weak options** | Still allowed, so each server must turn them off | Removed |
| **If a server's key is stolen later** | Recorded traffic can be opened if the server used the older RSA key exchange | Full connections use fresh keys, so the stolen key doesn't open them |
| **Setting up a connection** | Two round trips, and the server's certificate is visible to anyone watching | One round trip, and the certificate is encrypted |
| **Post-quantum encryption** | **Never.** The standards body has said it won't be added | **Yes,** with the newer key exchange turned on |

### Why it matters for post-quantum planning

A large enough quantum computer could break the way most connections agree their keys today. Nobody has one yet. But someone can **record your traffic now and decrypt it later**, so data that must stay private for years is already at risk.

The fix is a new key exchange called **ML-KEM**, normally run together with today's method. It works only in TLS 1.3. Every system still on TLS 1.2 has to move to 1.3 before it can be protected.

**TLS 1.3 alone isn't post-quantum.** Both ends must also support the new key exchange. Look for the name `X25519MLKEM768`.

### Plan it in this order

1. **List every connection and its TLS version.** Include the links between your own systems, not only the public website.
2. **Start with data that must stay secret longest,** such as customer records, contracts and health or payment data.
3. **Move to TLS 1.3, then turn off TLS 1.2.** Check older partners and devices first, because some may stop connecting.
4. **Turn on the post-quantum key exchange,** and ask each vendor when theirs will be ready.

On Windows, TLS 1.3 needs **Windows Server 2022 or later**. An IIS site on an older server can't get there by changing a setting. Put it behind the gate now, and plan the server upgrade.

**Test it.** With OpenSSL 3.5 or later, run this against your own site:

```bash
openssl s_client -connect www.example.com:443 -servername www.example.com -tls1_3 </dev/null 2>/dev/null | grep -E "Protocol|group"
```

**Replace `www.example.com` in both places.** If you change only the first one, you may get the result for a different site.

`TLSv1.3` and `X25519MLKEM768` mean that connection is protected. This checks only the public side. The link from Cloudflare to your own server is a separate connection, so test that too.

More: [What is post-quantum?](https://persephonepunch.github.io/crm-sync-setup/what-is-post-quantum.html)

### What TLS covers when you work in a shell

The test above checks one connection to one website. It doesn't mean your shell or your computer is protected. Each program you run makes its own connections.

| What you do in the shell | What protects it |
|---|---|
| Open an `https://` address with `curl` | TLS, with the version agreed each time |
| `git push` to an `https://` address | TLS |
| `git push` to a `git@github.com` address, or `ssh` | SSH, which is separate encryption and not TLS |
| Open an `http://` address | Nothing. It can be read along the way |
| Files, saved keys and command history | Not TLS. Disk encryption protects them when the computer is off, and your login when it's locked |
| Run a bad script or package | Not TLS. It can deliver harmful code safely to your door |

**The last row matters most.** In November 2026 a fake job interview got a 1Password developer to run malicious code on a personal computer. The attacker went on to steal a GitHub token. TLS doesn't stop that. Don't run code from strangers, keep keys out of plain files, and use tokens that expire quickly and can do very little.

### Apps without a browser: games, chatbots and registers

TLS protects the connection, not the web page, so any app can use it. The difference is that a browser checks the certificate and warns the user. In an app, the developer has to get that right.

| | Game | Chatbot | Point of sale register |
|---|---|---|---|
| **Usual connections** | `https` for logins and purchases, `wss` for live play | `https` or `wss` from the customer to your server | `https` from the register to the store system and the payment company |
| **Often missed** | Fast play often uses UDP, which ordinary TLS doesn't cover. Use DTLS or QUIC | The next trips: your server to the AI company, and to your database | Printers, cash drawers and older devices on the store network, which may send data unencrypted |
| **What TLS doesn't protect** | A player changing a score or price before it's sent. Check it on the server | The text itself. The AI company reads it, and a hidden instruction can still trick the bot | Card data inside the register. The card reader should encrypt it first, so the register never sees the card number |
| **Post-quantum** | Depends on the game engine's network library | Check each trip separately | Older register systems may not support TLS 1.3. Ask the vendor for a date |

**For all three:**

- **Never turn off certificate checks,** even for testing. The data would still be encrypted, but possibly to an attacker.
- **Keep secret keys on the server.** Anyone can open an app and look inside.
- **Check every price, score and refund at the gate,** not in the app.

**For registers:** put them on their own network, away from guest Wi-Fi. If they take sales offline, encrypt the stored sales until they're sent. Card payments also fall under the card industry's rules (PCI DSS), so confirm your setup with your payment provider. Keep AI off the register, and give it made-up sales to work with.

**Test it.** Point a test copy of the app at a server with a bad certificate. It must refuse to connect.

## Example: Xano in front of an on-prem VM

Say an ERP or warehouse system runs on a virtual machine (VM) in your building. Xano can sit in front of it as the gate, under four rules:

1. **One path only.** The VM's firewall refuses every incoming connection.
2. **Check every request.** Xano checks who is asking, what they may do and the shape of the data, then records the decision.
3. **The VM calls out.** It collects approved jobs. Nothing pushes work into it.
4. **Share nothing.** The gate and the VM have separate logins, keys, administrators and physical hosts.

**Full example:** [Xano as a gate in front of an on-prem VM](https://persephonepunch.github.io/crm-sync-setup/xano-gate-on-prem-vm.html) has the diagram, the network policy, a test for each rule and what the gate doesn't fix.

## Where AI stops

AI has no path to the systems that run your business, directly or through the gate. It can help with the data model and with made-up test data. It never gets on-prem logins, logs or exports.

## Related

- [How do I add AI-grade security to my business infrastructure?](https://persephonepunch.github.io/crm-sync-setup/ai-grade-security-business-infrastructure.html): the plain-language version
- [Xano as a gate in front of an on-prem VM](https://persephonepunch.github.io/crm-sync-setup/xano-gate-on-prem-vm.html)
- [Passwords and AI](https://files.ysl150.com/runbooks/passwords-and-ai/)
- [AI Runners](https://files.ysl150.com/runbooks/ai-runners/)

## Sources

- Cloudflare, [Proxy status](https://developers.cloudflare.com/dns/proxy-status/) and [email records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/email-records/): what the proxy protects, and how SPF, DKIM and DMARC stop spoofing
- Microsoft, [IIS authorization](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/authorization/): allow and deny rules for accounts and groups
- Microsoft, [verify a custom domain](https://learn.microsoft.com/en-us/entra/fundamentals/add-custom-domain), [validate token claims](https://learn.microsoft.com/en-us/entra/identity-platform/claims-validation), [tenant restrictions](https://learn.microsoft.com/en-us/entra/external-id/tenant-restrictions-v2) and [Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- Microsoft, [Extended Protection](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/authentication/windowsauthentication/extendedprotection/), [IP and domain restrictions](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/security/ipsecurity/) and [DMARC](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure)
- IETF, [RFC 9851](https://www.rfc-editor.org/rfc/rfc9851): TLS 1.2 is frozen, and post-quantum encryption will not be added to it. [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446): what TLS 1.3 changed
- NIST, [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final): the ML-KEM standard
- Cloudflare, [post-quantum cryptography](https://developers.cloudflare.com/ssl/post-quantum-cryptography/): needs TLS 1.3 and support at both ends
- Microsoft, [TLS versions in Windows](https://learn.microsoft.com/en-us/windows/win32/secauthn/protocols-in-tls-ssl--schannel-ssp-): TLS 1.3 starts with Windows Server 2022
- IETF, [RFC 9147](https://www.rfc-editor.org/rfc/rfc9147) (DTLS 1.3) and [RFC 9001](https://www.rfc-editor.org/rfc/rfc9001) (TLS in QUIC): encryption for UDP traffic
- OWASP, [Mobile app network security](https://mas.owasp.org/MASVS/08-MASVS-NETWORK/): how apps switch off safe defaults by accident
- PCI Security Standards Council, [Goodbye to SSL and early TLS](https://blog.pcisecuritystandards.org/are-you-ready-for-30-june-2018-sayin-goodbye-to-ssl-early-tls): why card systems had to leave old TLS
- 1Password, [root cause report](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026): how a fake interview led to a stolen GitHub token
- OWASP, [Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): how text an AI reads can change what it does, and why to limit its access
