---
title: "CRM Sync — Security & Compliance Posture"
description: "Encrypted per-tenant credentials, scoped revocable tokens, fail-closed consent, offline-verifiable agent mandates, and a public, dated list of open findings."
canonical: https://persephonepunch.github.io/crm-sync-setup/security-posture.html
category: "Security"
date: 2026-11-30
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/SECURITY-POSTURE.md
licence: CC-BY-4.0
tags:
  - security
  - consent
  - ledger
  - entitlement
  - agentic-commerce
---
# CRM Sync — Security & Compliance Posture

**For:** compliance officers, security auditors, DPOs, and risk-assessment teams.
**Last updated:** 2026-11-30 · This document is versioned and public.
**Companion:** the [CISO / DPO FAQ](CISO-DPO-FAQ.md) answers the same ground in question form. If you only read one section here, read **Known Limitations** at the bottom — it is dated and honest.


**[Download the Security PDF](security-posture.pdf)** ·
**Runbooks:** [AI Security Middleware](https://files.ysl150.com/runbooks/ai-security-middleware/) ·
[CSP Setup](https://files.ysl150.com/runbooks/csp-setup/) ·
[Entitlement](https://files.ysl150.com/runbooks/entitlement/) ·
[Data Layer](https://files.ysl150.com/runbooks/data-layer/) ·
[Page-Level Script Risk](https://files.ysl150.com/runbooks/script-privilege/) ·
**Story-Story:** [Security overview](https://story-story.ai/security/) ·
[Security PDF](https://story-story.ai/assets/docs/story-story-security.pdf) ·
**In this KB:** [Key Management Lifecycle](key-management-lifecycle.html) ·
[Key Rotation 1-2-3](key-rotation-123.html) ·
[Security Audit](security-audit.html) ·
[Entitlement Strategy](entitlement-strategy.html)

### Key terms at a glance

| Term | What it is | In CRM Sync |
|------|-----------|-------------|
| **RSA** | The original public-key algorithm (1977): a key pair whose security rests on factoring very large numbers. Used for signatures and certificates, and for key exchange in older TLS. A large enough quantum computer running Shor's algorithm would break it, and the same is true of elliptic-curve keys. | Not used. The `crm-sync.dev` certificate is ECDSA P-256 and mandates are signed with Ed25519: smaller and faster than RSA, but just as quantum-vulnerable, like almost every signature on the web today. |
| **TLS 1.2** | The 2008 version of the protocol that encrypts web traffic. Still secure when configured well and still widely supported, but its key exchange has no post-quantum option. | Accepted for older clients, with TLS 1.0 and 1.1 refused. Modern browsers use TLS 1.3 instead. |
| **Post-quantum TLS 1.3** | TLS 1.3 with a hybrid key agreement (X25519 + ML-KEM-768) so traffic recorded today can't be decrypted later by a quantum computer. | On every plan at no extra cost: Cloudflare negotiates it automatically whenever the visitor's browser supports it (`crm-sync.dev` negotiated `X25519MLKEM768` in Chrome on 2026-11-30). See [§5](#5--cryptography-defined). |
| **Fixed-fee TLS for AI and API calls** | Paying for security work as part of a fixed plan rather than per request, per token or per gigabyte of egress. | AI-agent and API calls reach CRM Sync over TLS; data resolution, encryption and key logic run on a fixed-fee Xano plan with no egress charge, so call volume doesn't add security cost ([spec FR-COST-01–05](FUNCTIONAL-SPEC.md)). |
| **TLS and encryption libraries** | The code that implements the cryptography: OpenSSL, BoringSSL, rustls for TLS; WebCrypto (`crypto.subtle`) and similar for application encryption. Rule of thumb: use a maintained library, never your own. | TLS is terminated by Cloudflare, not by CRM Sync code. Application cryptography (AES-256-GCM, HMAC-SHA256, SHA-256, Ed25519) uses only the platform's WebCrypto, with zero third-party packages ([SBOM](https://crm-sync.dev/.well-known/sbom)). |
| **RBAC** *(role-based)* | Access follows the role you hold: "editor", "admin". Simple, but a role is a standing, all-or-nothing grant. | Purchase-granted roles set the ceiling. ([Entitlement Strategy](entitlement-strategy.html)) |
| **ABAC** *(attribute-based)* | Access depends on attributes of the user, the object and the context: plan, region, consent state, time. NIST treats RBAC as the special case where the attribute is "role". | Capability caps, entitlement state and the consent snapshot are the attributes that constrain within the role. |
| **ReBAC** *(relationship-based)* | Access follows a relationship in a graph: "member of this group", "owner of this folder", "shared with this person". | Not a separate engine here: access follows per-subject entitlement records rather than a relationship graph. |
| **Row-level rules** *(RuBAC, rule-based)* | Rules evaluated on each record per request, so two people querying the same table see different rows. | Entitlements are evaluated per object, per request, at the data plane; a denial is the default and leaves a ledger record. |

---

## The problem

E-commerce businesses connect to 5–15 external platforms (Shopify, Google, Adobe, email, CRMs,
CDPs). The typical approach — API keys in env vars, data over CSV, consent in browser cookies —
creates three compounding risks: **credential sprawl** (keys nobody can fully enumerate to rotate
after an incident), **consent without enforcement** (a banner sets a cookie the send-side server
never checks), and **no audit trail for data movement** (CSV exports with no record of which system
received what). CRM Sync is built to remove each one — and to let you verify that it did, rather
than take our word for it.

---

## 1 · Credential management

| Risk | How CRM Sync handles it |
|------|------------------------|
| Credentials scattered across systems | Stored in one place per tenant — Cloudflare KV + Worker secrets |
| Credentials visible in API responses | Masked automatically — only first-4/last-4 shown |
| Credentials in source | Never in source; in the encrypted secret store |
| One credential compromises all clients | Per-tenant isolation — one breach cannot reach another tenant |
| Rotation requires a deploy | Rotation is a config change, run through an Interactive Key Ceremony (below) |
| Credentials readable by whoever holds the platform account | **Application-layer envelope** — each config document carries a random content key, wrapped under an HKDF-derived KEK from a Worker-only master secret. Credential fields are AES-256-GCM ciphertext before they reach KV |
| A leaked credential store is a usable credential list | Tenant keys are stored **by digest** (`tenant_token:h:<sha256>`). The stored form authenticates a presented key but cannot produce one |
| A key that outlives its purpose | Keys can be minted with a **time limit** (`expires_in_days`), enforced when the key is presented |

**What Cloudflare can read** *(revised 2026-08-16 — this section previously said the storage layer
was outside the independently-verifiable boundary; that is no longer the case).* KV data sits
behind Cloudflare-managed encryption at rest, and on top of that **the credential fields inside each
config document are encrypted by this application** before they are written. Reading them requires
the Worker's master secret, which is a Cloudflare secret and never a config field. So an operator,
a leaked read-scoped API token, or an over-scoped support session reaching KV obtains ciphertext,
not credentials.

What that does **not** claim: there is no seal — the Worker can decrypt on any request, so a
compromise of the running Worker or its secrets is a compromise of the values. Non-secret
configuration remains readable by design, so a KV dump stays debuggable. Customers needing dedicated
infrastructure are still directed to the Private Worker tier.

**Envelope rotation** has two modes, and they are not interchangeable: `rekey` mints a new content
key and re-encrypts every field (this is what heals a leaked key), while `rewrap` re-wraps the
existing key from `ENVELOPE_MASTER_KEY_PREVIOUS` onto the current master (this is what makes master
rotation possible at all). Re-wrapping under an unchanged master heals nothing — the old envelope
block's KEK stays derivable — and the endpoint says so in its own response rather than letting an
operator believe otherwise. See `KEY-MANAGEMENT-LIFECYCLE.md` §9.

**Key ceremony.** Every privileged rotation runs as an Interactive Key Ceremony: a human operator
executes while the tooling prepares and verifies. Secrets never enter logs, transcripts, or an
operator's screen. Rotations are recorded to an audit log by fingerprint — never the key value.

---

## 2 · Consent enforcement

**Consent is enforced server-side, at the point of transmission** — not modelled and left unchecked.
Every outbound push to every connected platform checks the subject's consent state before sending.

| Risk | How CRM Sync handles it |
|------|------------------------|
| Consent collected but not enforced | Every push checks consent before sending |
| Consent only in a browser cookie | Persisted server-side; survives cookie clearing; works server-side |
| Consent state unknown | **Fail-closed — we don't send.** Records lacking a consent basis are stored but not projected |
| Consent changes don't propagate | On withdrawal, connected platforms are notified in the same request — not a nightly reconcile |
| No consent history | Every change is recorded: subject, type, action, method, policy version, user agent, session id, client + server timestamps |

**Recording consent is not enforcing it.** Most platforms model consent well and have no runtime
that stops a send. The distinguishing property here is the runtime gate, and it is server-side.

---

## 3 · Audit trail

| Risk | How CRM Sync handles it |
|------|------------------------|
| No log of what went where | Every outbound push is logged per platform with status + timestamp |
| "Where is my data?" | The subject's own dashboard shows which platforms hold their data and when |
| Deletion request | GDPR handler anonymizes across connected systems and logs confirmation |
| Records of processing (Art. 30) | Append-only consent records + per-platform sync logs |
| Config change with no record | Every change is authenticated and appended to a hash-chained `config` ledger stream — field names, a **digest** of each value before and after, document digests bracketing the change, and the actor as a token fingerprint. Readable at `GET /admin/config-log` with a chain verdict |

The consent log is **append-only by design** — the application exposes no update or delete path on a
written record; corrections are new records. It is **not yet cryptographically hash-chained**
(Sprint 2 — see Known Limitations), so we do **not** use the word "tamper-evident" for the consent
log. Tamper-evidence in this system belongs to the signed-mandate plane below, which is a different
artifact and genuinely verifiable.

**The config log is hash-chained** (added 2026-08-16), on the same D1 chain the firmware and licence
ledgers use, where `UNIQUE(tenant, stream, prev_hash)` is the compare-and-swap that makes concurrent
writers safe and a break detectable. Two limits stated plainly: rows are **chained but not
individually signed**, so today they are tamper-evident to anyone who can read the chain rather than
verifiable by a third party against the JWKS; and **logging runs after the write and never fails
it** — the change has already happened, so a ledger error is a gap in the evidence rather than
grounds to fail a write that succeeded. The gap is reported in the write response instead of being
silent. Vault's fail-closed audit device is the stronger guarantee, and we do not claim to match it.

The log never holds a credential value. That is what makes it safe to keep and safe to show: an
auditor can verify `shopify_app_secret` changed on a date, from a value with digest A to one with
digest B, without the record ever having contained either.

---

## 4 · Cryptographic mandate verification — *what you can check without trusting us*

Agent authority to transact does not rest on trusting our API. Every agent purchase requires a
**signed mandate** (Ed25519 / EdDSA) that names the subject, scope, payment rail, and spend cap.

- **Verify it yourself, offline.** Paste any mandate into **`crm-sync.dev/verify`** — the signature,
  expiry, and not-before check run **in your browser**, against our published public key. The only
  network call is for the public key. No account, no API round-trip.
- **Public keys** are served as a standard JWKS at **`crm-sync.dev/.well-known/jwks.json`**.
- **Tamper shows.** Alter a mandate's cap, scope, or subject and verification fails — demonstrable
  in the same tool.
- **Spend caps are enforced fail-closed** at the data plane before any checkout executes; an
  over-cap attempt is refused (covered by an automated end-to-end test).
- **A second check inside Shopify checkout is built, not yet deployed to Shopify.** A cart and
  checkout validation Function blocks an agent checkout unless the entitlement is active, AP2 is granted,
  the total is within the cap in the mandate's currency, the mandate is active and consent is recorded.
  It runs inside Shopify with no network call, reading a projection of the entitlement.
- **The refusal is in the tool boundary, not a prompt.** Agents call the same server-side gate as any
  client; the gate holds when you swap the model. A prompt is guidance; this is a control.

---

## 5 · Cryptography, defined

Three terms that come up in security reviews, and where CRM Sync stands on each. *(Added 2026-11-30.)*

| Term | What it means | In CRM Sync |
|------|---------------|-------------|
| **RSA in GitHub only is not enough** | Keys held in GitHub (SSH keys, deploy keys, commit signing) control who can change the code. They don't encrypt customer data at rest or in transit, and RSA and elliptic-curve keys are expected to be breakable by a large quantum computer. GitHub's own SSH has used a hybrid post-quantum key exchange (`sntrup761x25519`) since 2025-09-17, but that protects git traffic only. | Customer credentials are encrypted by the application (AES-256-GCM envelope, above), traffic uses post-quantum TLS 1.3 (below), and mandates are signed with Ed25519 keys published as a JWKS. None of it depends on keys stored in GitHub. |
| **Xano layer for cryptography: use the one that fits your app** | Xano's function stack offers **field encryption** (JWE encode / decode, with the secret key kept in an environment variable), **password fields** (one-way hashing, checked rather than decrypted) and **SHA-256 / HMAC** filters. Choose by what you need back: *hash* what you only verify (passwords, one-time codes), *encrypt* what you must read back (tokens, API keys), *sign* what must be readable but tamper-evident (sessions, mandates). | Credential fields are encrypted in the Worker with platform WebCrypto before they're stored, so the key never sits in the database layer. Tenant keys are stored by SHA-256 digest; sessions are HMAC-signed; mandates are Ed25519-signed. |
| **Post-quantum TLS 1.3** | A TLS 1.3 key agreement that pairs classical X25519 with ML-KEM-768 (`X25519MLKEM768`), so traffic recorded today can't be decrypted later by a quantum computer ("harvest now, decrypt later"). Cloudflare offers it on every TLS 1.3 site when the visitor's browser supports it, and to origins that support it. It protects the key agreement, not TLS certificates: for those, post-quantum signatures (ML-DSA) are only deployed between Cloudflare and origins so far. CRM Sync's own long-lived certificates and consent records are separate, and have been signed with ML-DSA-65 as well as Ed25519 since 30 December 2026. | `crm-sync.dev` negotiated **X25519MLKEM768 over TLS 1.3** (HTTP/3) in current Chrome, checked 2026-11-30. Ed25519 mandate signatures and HMAC sessions are classical, like the rest of the web today. |

Sources: [Xano: encrypting fields in your database](https://www.xano.com/learn/encrypting-fields-database/) ·
[Cloudflare: post-quantum cryptography](https://developers.cloudflare.com/ssl/post-quantum-cryptography/) ·
[GitHub: post-quantum security for SSH access](https://github.blog/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/)

---

## 6 · Namespaces: nested subdomains, wildcards and paths

For organizations that split one brand across regions, teams or products, such as `uk.brand.com`,
`dev.uk.brand.com` or `brand.com/uk`. Each split needs its own TLS and script rules, and each is a route
by which code from one part of the namespace can take over another. *(Added 2026-11-30.)*

![One brand, three kinds of namespace: brand.com and uk.brand.com are covered by the free certificate and a one-level wildcard, dev.uk.brand.com is not; paths share one origin, so an add-on on one path reaches all of them; three takeover routes are a dangling DNS record, an add-on on a shared origin, and a parent-domain cookie](namespace-tls-map.svg)

| Namespace | TLS | What can hijack it | Rule |
|-----------|-----|--------------------|------|
| **Apex** `brand.com` | Covered by the platform's free certificate. | A parent-domain cookie (`Domain=brand.com`) is sent to every subdomain. | Set session cookies host-only with the `__Host-` prefix (Secure, `Path=/`, no `Domain`). |
| **One level** `uk.brand.com` | A wildcard `*.brand.com` covers exactly one level. | A **dangling DNS record**: the hostname still points at a store, page host or bucket that was closed, and whoever claims it serves their code under your name, with a valid certificate. | Keep a DNS inventory; delete records when a service is shut down; give each region its own Content Security Policy. |
| **Nested** `dev.uk.brand.com` | **Not** covered by `*.brand.com`. Needs `*.uk.brand.com` or a dedicated certificate (on Cloudflare: Advanced Certificate Manager, a paid add-on). | Test and staging hostnames are the ones most often forgotten, and a parent-domain cookie reaches them too. | Issue certificates for every level in use; keep test hosts off the production cookie domain. |
| **Paths** `brand.com/uk` | One certificate, one origin. Paths are **not** a security boundary: the origin is scheme + host + port. | A **front-end add-on** (chat widget, tag, app embed) added to one path, or a compromised version of it, runs with the whole origin's access: cookies, storage and signed-in API calls on every other path. | Put high-trust apps (checkout, account, admin) on their own subdomain, not a path; limit scripts with a CSP; prefer iframe embeds, which run in their own origin. |
| **Whole namespace** | HSTS with `includeSubDomains` forces HTTPS on every subdomain. | A subdomain that can't do HTTPS stops working once it's set. | Turn on `includeSubDomains` (and preload) only after every subdomain serves HTTPS. Set the minimum TLS version (1.2) for the whole zone. |

### Choosing the certificate authority for a namespace

A namespace with many hostnames and levels depends on whoever issues its certificates. There are two
kinds of dependency, and only one of them is about price.

| | Free ACME CA | Paid CA with an SLA | A CA you run and keep |
|-|-|-|-|
| **Examples** | Let's Encrypt, Google Trust Services | OV/EV certificates with a warranty, support and a management portal | A private PKI; your own signing keys |
| **You pay for** | Nothing; renewal is automated over the ACME protocol. | Validation, the warranty, support and the vendor's certificate-management platform. | Your own time: keeping the root key offline, issuing, rotating and revoking. |
| **Stop paying** | Nothing to lose. | Certificates already issued stay valid until they expire, but renewal, the SLA, support and the portal stop. With lifetimes capped at 200 days from March 2026, 100 from March 2027 and 47 from March 2029 (CA/Browser Forum ballot SC-081), that is months, not years. | Nothing to lose: you own it. |
| **CA fails** | Same risk as any CA. | Same risk; the SLA doesn't cover the browsers deciding to stop trusting the CA. | You are the CA: a leaked root key is your incident, so keep it offline and issue short-lived certificates from an intermediate. |
| **Trusted by** | Every browser. | Every browser. | **Only what you configure to trust it**, never browsers. It can't secure a public hostname. |

**The case in point: eMudhra (emSign), 2026.** On 17 October 2026 weak keys were found in eight eMudhra
intermediate CAs, which were revoked the next day. Chrome removed the *emSign ECC Root CA - G3* and told
site operators to "immediately acquire and install a new TLS certificate" from another hierarchy;
Chrome and Mozilla stop trusting certificates under *emSign Root CA - G1* issued after 16 November 2026,
and eMudhra reports Apple removing G1 on 30 November 2026. eMudhra has since stopped issuing public TLS
certificates and is winding the business down. Customers had weeks to move every hostname, whatever
their contract said. *(Sources: [Google Security Blog](https://blog.google/security/protecting-chrome-and-android-users-from-compromised-emudhra-intermediate-ca-certificates/),
[eMudhra incident notice](https://emudhra.com/en/post/certificate-security-incident).)*

**Boundary design: which trust anchor goes where.** A public CA belongs only at the public edge; everything
behind it can run on trust you own and keep, so it doesn't depend on any CA's fees or fate.

| Boundary | Who has to trust it | Trust anchor |
|----------|---------------------|--------------|
| **Public edge**: browser → `brand.com`, `uk.brand.com` | Every browser | A public CA, issued over ACME and replaceable (rule below). |
| **Edge → origin**: Cloudflare → your server | Only Cloudflare | Cloudflare Origin CA certificates (free, trusted only by Cloudflare), with authenticated origin pulls or a tunnel so the origin accepts nothing else. |
| **Service to service, devices, agents** (mutual TLS) | Only your own services | **A CA you run and keep**: one client certificate per service, scanner or agent, each revocable on its own. |
| **Mandate permissions**: what an agent may buy, up to what cap | Anyone checking a mandate, offline | **Signing keys you keep**, published as a JWKS. In CRM Sync, mandates are Ed25519-signed and verifiable against `crm-sync.dev/.well-known/jwks.json` (§4); keys rotate through a recorded key ceremony (§1). |

**The case in point: RabbitMQ's OAuth2 token endpoint, November 2026.** In RabbitMQ's management
plugin, the OAuth2 token-endpoint proxy (`/js/oidc-oauth/token-endpoint/…`) didn't authenticate its
caller. With the management plugin and OAuth2 enabled and a client secret configured (the documented
setup), one unauthenticated request to the management port (default 15672) returned a signed
**admin** token, valid on the management API and on the AMQP listener (5672) across every virtual host;
the proof of concept used it to create a permanent admin user. Rated Critical (CVSS 9.1,
GHSA-cfvg-5q96-8mhm); fixed in 4.4.1, 4.3.8 and 4.2.13; no exploitation reported as of
30 November 2026. The lesson is the boundary table above: an admin interface belongs behind a
boundary you control, and patching doesn't remove admin users an attacker already created.
*(Sources: [GitHub advisory](https://github.com/rabbitmq/rabbitmq-server/security/advisories/GHSA-cfvg-5q96-8mhm),
[The Hacker News](https://thehackernews.com/2026/11/critical-rabbitmq-oauth2-flaw-could.html).)*

**Rule: make the CA replaceable.** Issue through ACME so any CA can take over; publish CAA records naming
at least two CAs; keep an inventory of every hostname, its certificate, issuer, expiry and owner; and
don't let a vendor portal be the only place a certificate can be renewed. On Cloudflare, edge
certificates come from Let's Encrypt, Google Trust Services or SSL.com, with Sectigo for backup
certificates; with Advanced Certificate Manager, choosing the CA is a setting rather than a migration.

**In CRM Sync.** CRM Sync's storefront scripts are themselves front-end add-ons on customers' sites.
Treat them like any other: allowlist the CRM Sync origin in the Content Security Policy only on the hosts
that use them, and keep them off checkout, account and admin hosts unless a feature there needs them.

---

## 7 · AI endpoints: chatbots, idempotency keys and file uploads

Three ways an AI feature bypasses the controls the rest of the site has, and the rule for each.
*(Added 2026-11-30.)*

### Why a chatbot can't be an iframe that loads before consent

A third-party chatbot embedded as an iframe starts working the moment the page loads, before anyone
has asked it anything:

- **It stores and reads identifiers on the visitor's device.** Under the EU ePrivacy rules that needs
  consent unless it is strictly necessary for a service the visitor asked for, and a chat window
  nobody has opened yet hasn't been asked for.
- **Every message is personal data sent to the vendor**, so the vendor is a processor that needs a
  contract and a mention in the privacy notice before the first message.
- **People must be told they're talking to an AI.** The EU AI Act's transparency duty for systems that
  interact with people (Article 50) applies from 2 August 2026.
- **Browsers partition third-party storage**, so a chat iframe can't keep its session across sites
  without asking the visitor for storage access.
- **An iframe can itself be framed.** Without a `frame-ancestors` policy, any site can put the chatbot
  on its own page and collect what visitors type.

**Rule:** load the chatbot only after consent, or only when the visitor clicks to start a chat; say on
the first message that it is an AI; send `frame-ancestors` from the chatbot's origin.

**In CRM Sync** the "ask" widget is not a third-party iframe. It stays hidden while the consent banner
is open and answers from CRM Sync's own documents.

### Idempotency keys: one intended action, one result

An **idempotency key** is a unique value sent with a request that performs an action, usually in an
`Idempotency-Key` header. If the same request arrives twice, the server returns the result it
already produced instead of acting again.

AI agents need it more than people do: they retry on timeouts, run the same tool call from several
steps, and resend after a network error. Without a key, every retry is a second cart, a second charge
or a second audience upload.

**Rule:** require a key on every agent action that creates something or moves money; scope it to the
tenant, the user and the action; store the outcome under the key and replay it on a retry.

**In CRM Sync** agent checkouts, carts and chat tools pass a four-step barrier (session, signed
consent, mandate, idempotency). A caller-supplied `Idempotency-Key` is namespaced per tenant and user;
without one, a key is derived from the session and the request, so a retry of the same call dedupes
by itself. A repeat returns the stored response with an `Idempotent-Replayed` header.

### File uploads that skip the security check

When a file goes straight to an AI endpoint (a model with a file input, a "chat with your document"
tool, an agent's attachment), it often skips the checks a normal upload passes:

- **Active content.** PDFs with JavaScript or launch actions, zips with programs, SVGs with scripts and
  macro documents reach storage, and later a person's computer, unscanned.
- **Hidden instructions.** Text inside a document is untrusted input to the model. A file can carry
  instructions ("ignore the previous rules and…") that the model reads as if they came from you.
- **No owner.** An upload made by an agent is easy to leave without the user, consent and retention
  rules a person's upload would have.

**Rule:** send every file through the same scan as any other upload before a model sees it; check type
by content, size and structure; give the model the extracted text as data, never as instructions; and
record who uploaded it and why.

**On Story-Story** every upload goes through a content scan before storage: PDFs with scripts,
attachments or launch actions, zips with programs or installers, 3D models that load outside files and
SVGs with scripts are refused. Its AI features (translation, tag suggestions) take text, not files,
and are rate-limited per visitor. See the [Story-Story security overview](https://story-story.ai/security/)
and its [Security PDF](https://story-story.ai/assets/docs/story-story-security.pdf).

---

## 8 · Use case: IoT apps, firmware and streams delivered through Story-Story

A connected product shown on [Story-Story](https://story-story.ai/security/) has three parts that reach
the buyer: the **companion app** (a web app or game UI on a card), the **firmware** the device installs,
and the **stream** of device data or video. Story-Story is the shop window; the bytes come from the
vendor's own signed channels. This is the security check for each part, and the audit evidence it
should leave. *(Added 2026-11-30.)*

| Part | Security check | Audit evidence |
|------|----------------|----------------|
| **Companion app** on a Story-Story card | Loaded as an **iframe embed**, never as a script in the page: Story-Story only frames allowlisted hosts (`frame-src`), game embeds run in a sandbox that a card can narrow but not widen, and Story-Story's own embeds carry their own Content Security Policy. The app's origin sends `frame-ancestors` so only Story-Story and the vendor's own sites can frame it. | Card owner and every edit (server-side ownership checks); the embed URL on the card. |
| **Firmware** | **Story-Story doesn't host firmware.** Its upload scan accepts images, PDFs, 3D models and document zips only, and refuses zips containing programs or firmware images (`.exe`, `.bin`, `.img`, installers). The card links to the vendor's vault: each image is registered with its full SHA-256 and SBOM, certified at upload (Ed25519), released only through a **grant**, and the device verifies the signature **before flashing**. See [Firmware Asset Publishing](firmware-asset-publishing.html) and [Firmware, SBOM & the CRA](firmware-sbom-cra.html). | Registry row, upload certificate and the hash-chained access ledger (every grant, denial and download) — the evidence the EU Cyber Resilience Act assumes. |
| **Stream** (telemetry, MQTT/AMQP, video) | The **broker's admin interface is never public** (the RabbitMQ case above): management ports behind a VPN, authenticated proxy or tunnel. Each device connects with its **own client certificate** from a CA you run and keep (§6), with permission only for its own topics. Viewers see the stream through the companion app, read-only. | Broker logs of device connections, topic permissions and admin changes; a periodic check of the broker's admin users against the expected list. |

**IP-to-IP: where the broker exposure is real.** This is not a browser or client-app risk: a browser or app reaches a broker through HTTPS, a proxy and a sign-in. The risk is devices that connect straight to a broker's IP address (MQTT on 1883/8883, AMQP on 5672/5671) with nothing in between, often on the same network as the management port (15672). One compromised device on that network can ask for an admin token, and then it reads every device's data and sends commands as the control system. Not every broker uses OAuth 2 sign-in, so not every broker had this exact flaw; the way they are deployed is the risk.

| Devices | How they usually connect | What an admin token on the broker allows |
|---|---|---|
| POS terminals and registers | Store network to an in-store or back-office broker: order, price and payment events | Read transactions, push price or order changes, stop the lanes |
| Scanners at the WMS | Warehouse Wi-Fi to the WMS or integration broker | Fake scans, misroute picks, corrupt stock counts that flow on to the ERP |
| Label and receipt printers | Print jobs from a queue | Print or alter shipping labels, hold or drop jobs |
| TV remotes, refrigerator screens | Home hub or vendor cloud broker | Read household activity, push content or commands to the screen |
| Garage door openers, smart locks | Home hub or vendor cloud broker | Send open and unlock commands: physical access, not just data |
| Routers at airports | Telemetry and configuration topics on the operator network | Push configuration, hide alarms, start a retry storm like the FAA router flood |

For devices that reach a broker by IP: bind the management port to localhost or a separate management network, never the device network; firewall the device ports to known device address ranges; one certificate per device instead of a shared password in the firmware; each device may publish only to its own topics and subscribe only to its own command topic; devices can't reach each other or the management network; patch the broker and log every admin action.

**Firmware and streaming audit, in order:**

1. **Inventory.** Every device model, firmware version (hash + SBOM), broker, management port and
   admin account, with an owner.
2. **Firmware.** For each shipped version: the registry row matches the binary's SHA-256; the upload
   certificate verifies against the published key; downloads in the ledger all have a grant.
3. **Broker.** Version is patched (RabbitMQ: 4.4.1 / 4.3.8 / 4.2.13 or later); management ports are
   unreachable from the internet; admin users match the expected list; OAuth2 client secrets are where
   they should be. For RabbitMQ, the [management plugin documentation](https://www.rabbitmq.com/docs/management)
   covers each hardening setting to check:
   - a **reverse proxy** (Nginx or Apache) in front of the HTTP API, and **HTTPS** for the management UI
     and its API;
   - a **monitoring-only user** with limited permissions for dashboards, instead of an admin account;
   - **HTTP API request logging** on, so admin actions leave a record for this audit;
   - a **login session timeout** for the management UI;
   - **security headers**: Strict-Transport-Security, Content-Security-Policy, CORS limited to known
     origins, and the `Allow` response header hidden;
   - **encrypted HTTP Basic credentials** stored by the UI, or OAuth 2 sign-in (patched, per the case
     above).
4. **Devices.** Each has its own certificate; a revoked device can no longer connect; no device holds
   a shared password.
5. **Story-Story cards.** Each IoT card's owner, embed URL and links point at the vendor's real origin
   and vault, not a copy.

---

## Authentication layers

Four independent mechanisms; compromising one does not compromise the others.

| Layer | Protects | How |
|-------|----------|-----|
| **Bearer token** | Admin + sync endpoints | Secret key per request; per-tenant admin keys checked first, platform key as fallback (see Known Limitations on disabling the platform key) |
| **JWT session** | Customer features (profile, consent, tags) | A **signed (HMAC-SHA256) cookie** — tamper-evident, auto-expiring. *Signed, not encrypted*: it proves the session wasn't forged, and anyone holding the cookie can read its payload — so since 2026-11-22 the payload carries only the user id, sign-in provider and shop, no personal data |
| **HMAC signature** | Shopify webhooks + GDPR handlers | Shopify signs each request; the Worker verifies |
| **Cloudflare Access** | Browser admin pages | Email OTP before any admin page loads |

**Route coverage.** Every route is classified in the published [route matrix](SECURITY-AUDIT.md);
each route that writes data or reaches admin functions requires authentication. Twelve
previously-open routes were closed on 2026-05-17 (listed in the audit). Public routes: health,
OAuth initiation, public embeds, the public JWKS, the offline verifier, and read-only config with
secrets masked.

---

## Supply-chain risk

| Partner | What could go wrong | How it's contained |
|---------|--------------------|--------------------|
| **Shopify** | Compromised admin token | Per-tenant token; auto-refreshed; min scopes |
| **Webflow** | Compromised CMS token | Scoped per site; data validated before write |
| **Google** | API secret stolen | Analytics receives category + consent state, **no PII**; audience uploads use **SHA-256-hashed** identifiers only |
| **Adobe AEP** | OAuth compromise | Short-lived tokens; **all personal data SHA-256-hashed before transmission** |
| **Email** | API key compromise | Two templates only (welcome, reset); scoped token |
| **WordPress** | Compromised plugin or theme on the host site (the November 2026 backdoor in WooCommerce and forms add-ons, CVE-2026-135202) | CRM Sync is **not a WordPress plugin**: nothing runs in the site's PHP, and no WordPress credentials (admin logins, application passwords) are held. The embeds are web components served from crm-sync.dev and send their data to CRM Sync directly, never through WordPress. A backdoored plugin still runs in the same page and can read what visitors type, so pair the embeds with a Content Security Policy and remove plugins that sync to outside services. To disconnect, remove the embed tag |
| **Third-party packages** | Malicious dependency | **Zero third-party packages in production** — the runtime uses only built-in platform capabilities; this risk category is eliminated. Published and checkable: [`/.well-known/sbom`](https://crm-sync.dev/.well-known/sbom) serves a CycloneDX 1.6 document asserting `crm:runtime:dependency-count = 0` as a property derived at build time, not a claim typed into prose. Cryptography resolves to platform WebCrypto (`crypto.subtle`) |

**Disabling a compromised partner:** set that partner's toggle to disabled in config (one
authenticated API call). The credential is never read again. No code change, no deploy — the
disconnect is a config change, not a release.

---

## GDPR / privacy

| Right | Support |
|-------|---------|
| Access (Art. 15) | The subject's own dashboard shows consent history, sync status, and which platforms hold their data — self-service, no ticket |
| Erasure (Art. 17) | Deletion handler anonymizes across connected systems and logs confirmation |
| Withdraw consent (Art. 7) | Dashboard toggle → propagation to platforms in the same request |
| Records of processing (Art. 30) | Append-only consent records + per-platform sync logs |
| Data minimization (Art. 5) | Only consented categories are pushed; PII is hashed for analytics |

**Shopify GDPR webhooks** (customer data request, customer redact, shop redact) are implemented and
verify a cryptographic signature before processing.

**What PII leaves the system.** Raw PII never leaves the Worker. Adobe and Google audience uploads
receive **SHA-256 hashes**; GA4 receives **no PII** — only tag categories and consent state.

---

## Known limitations and remediation dates

*Nobody who is bluffing publishes this section. It is why the sections above are believable.*

| Finding | Severity | Status |
|---------|----------|--------|
| Consent ledger is append-only by application design, **not** hash-chained | High | Sprint 2 |
| Consent writes are best-effort idempotent, **not** exactly-once (duplicate records possible under retry) | High | Sprint 2 |
| Sync conflict resolution is most-recent-write-wins — wrong for consent, where a later sync could overwrite an earlier withdrawal (correcting to last-intent-wins) | High | Sprint 2 |
| Consent Mode v2: `ad_storage` / `ad_user_data` / `ad_personalization` are driven by one marketing flag, not separately electable | Medium | Planned |
| Platform admin key authenticates tenant routes and cannot yet be disabled per tenant | Medium | Sprint 2 |
| Ed25519 signing private key resides in Cloudflare KV, not a dedicated secrets vault | Medium | Sprint 2 |
| Config-envelope master secret defaults to `JWT_SECRET` when `ENVELOPE_MASTER_KEY` is unset — so **rotating `JWT_SECRET` makes every config document undecryptable** unless `ENVELOPE_MASTER_KEY_PREVIOUS` is set and a `rewrap` is run. Two previously independent credentials are now coupled | High | Open — set a dedicated `ENVELOPE_MASTER_KEY` before the first sweep to decouple permanently |
| Config ledger rows are hash-chained but **not individually signed**, so they are tamper-evident to a reader of the chain rather than third-party verifiable against the JWKS | Medium | Planned — sign a periodic checkpoint row |
| Config write logging is **fail-open**: a ledger error is reported in the response but never fails the write | Medium | Accepted trade — documented, not a defect |
| No version history or rollback for the KV config blob. A valid-but-wrong overwrite is provable via the ledger but not reversible (the data and content tiers carry rolling ~15-min restore; the config blob does not) | Medium | Planned |
| Tenant keys can expire but cannot be **renewed** — an expiring key is replaced by rotating, not extended | Low | Planned |
| Envelope covers secret-classed fields via a maintained list; a new credential field added to the config type and not to `SECRET_CONFIG_FIELDS` would be stored plaintext. Guarded by a build-failing harness test (`CFG-G02`), not by the type system | Low | Mitigated |
| No revocation of a signed mandate faster than its expiry (mandates are short-lived + scoped) | Medium | Planned — the in-checkout Function (section 4) reads mandate state, so a revocation will reach checkout once the entitlement projection to Shopify ships |
| CSP headers on embedded pages | Low | Open |
| `X-Content-Type-Options: nosniff` on JSON responses | Low | Open |

**Recently closed (2026-11-22).** One item, deployed:

- **The session cookie carried the user's email and name.** The cookie is signed, not encrypted, so anyone
  holding it could read both for its 7-day life. New tokens carry only the user id, sign-in provider and shop;
  the two server paths that read the email from the token now read it from the user record. Tokens issued
  before the deploy keep email and name until they expire, by 2026-11-29. A shorter expiry follows separately.

**Recently closed (2026-08-16).** Four items, all deployed:

- **Credential fields in the config document were plaintext at rest.** One `wrangler kv key get`
  with account access returned a tenant's Shopify app secret, Xano key, Google client secret and
  Resend key in readable form. Now AES-256-GCM under a per-document content key.
- **The tenant-key store was also a tenant-key list** — the key string was the KV key name. Now
  keyed by `sha256`, so the store recognises a presented key and cannot produce one. Existing keys
  migrate on first use; `POST /admin/migrate-tenant-tokens` sweeps any never presented.
- **Config writes left no record.** Now on a hash-chained `config` ledger stream, digests only.
- **`decryptSamsungJWE` did not decrypt.** It returned the payload unverified, shaped like a
  verified credential; it read as safe only because the guard above it returns null while
  `SAMSUNG_PAY_PRIVATE_KEY` is unset — *provisioning the key was what armed it*. Replaced with an
  RFC 7516 implementation over WebCrypto that refuses `alg=dir`, `alg=none`, an object where a
  compact string belongs, and a CEK of the wrong length for the declared `enc`.

Two migrations remain unrun: documents and keys untouched since the deploy are still in the old
shape. New writes protect themselves; the sweeps close the remainder.

**Recently closed (2026-07-14):** `/auth/consent-sync` requires an authenticated session and binds
the subject id to the login token (unauthenticated writes → 401); per-IP rate limiting added to
`/auth/login`, `/auth/signup`, `/auth/forgot-password`, `/auth/consent-sync`.

**Already closed:** twelve routes moved from open to authenticated on 2026-05-17 —
`/admin/init-tag-system`, `/admin/xano-schema`, `/admin/xano-reseed`, `/admin/register-webhooks`,
`/admin/webflow-ensure-fields`, `/admin/webflow-sync-test`, `/admin/webflow-test`,
`/admin/shopify-customers`, `/admin/shopify-test`, `/sync/customers`, `/sync/webflow`,
`/tags/create`.

---

## The standard we hold ourselves to

We will not state a control we haven't shipped. Where an honest answer would embarrass us, the
response is to fix it — not to word it carefully. One carefully-worded answer poisons the other
forty, and a reviewer would find it anyway. The section above is how we keep that promise in public.

---

*Technical references: [SECURITY-AUDIT.md](SECURITY-AUDIT.md) (route matrix, data-pair contracts) ·
[CISO-DPO-FAQ.md](CISO-DPO-FAQ.md) (the same posture in question form).*
