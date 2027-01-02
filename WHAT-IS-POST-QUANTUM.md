---
title: "What Is Post-Quantum? Layered TLS and Key Rotation in PIM Sync and CRM Sync"
description: "Post-quantum cryptography is encryption and signing that a large quantum computer can't break. What it replaces, what it leaves alone, why key exchange is fixed first, and how PIM Sync and CRM Sync layer hybrid post-quantum TLS, sealed data, short-lived keys and public verification today."
category: "Security"
date: 2026-12-14
modified: 2027-01-02
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/WHAT-IS-POST-QUANTUM.md
licence: CC-BY-4.0
links:
  - "https://files.ysl150.com/runbooks/pq-layers/|We have time: post-quantum runbook"
  - "https://files.ysl150.com/runbooks/pq-tls-business-guide/|Locked twice: business guide"
tags:
  - post-quantum
  - tls
  - key-rotation
  - ml-kem
  - ml-dsa
  - security
keywords:
  - post-quantum cryptography
  - PQC
  - quantum-safe
  - ML-KEM
  - ML-DSA
  - SLH-DSA
  - FIPS 203
  - FIPS 204
  - FIPS 205
  - X25519MLKEM768
  - hybrid key exchange
  - record now decrypt later
  - harvest now decrypt later
  - TLS 1.3
  - key rotation
  - JWKS
  - CNSA 2.0
  - PIM Sync
  - CRM Sync
about:
  - Post-quantum cryptography
  - Transport layer security
  - Key rotation
---

# What Is Post-Quantum?

**Post-quantum cryptography (PQC) is encryption and signing that a large quantum computer can't break.** Today's internet trusts public-key maths, such as RSA and elliptic curves, to agree secret keys and to sign. A big enough quantum computer running Shor's algorithm would break that maths. Post-quantum algorithms rest on different maths, mostly lattices and hashes, that quantum computers aren't known to break. NIST published the first three as standards in August 2024:

| Standard | Name | What it does | Replaces |
|---|---|---|---|
| FIPS 203 | **ML-KEM** (was Kyber) | Agrees a secret key over the network | X25519, ECDH, RSA key transport |
| FIPS 204 | **ML-DSA** (was Dilithium) | Signs: proves who sent something | RSA, ECDSA, Ed25519 signatures |
| FIPS 205 | **SLH-DSA** (was SPHINCS+) | Signs, using only hashes; a slower, conservative backup | Same as ML-DSA |

*Post-quantum* doesn't mean *quantum*: these algorithms run on ordinary computers and phones today. And it doesn't mean everything changes. Most of what protects stored data is already safe.

## What breaks, and what doesn't

![What a quantum computer breaks, and what it doesn't: signatures and key exchange break and need post-quantum or hybrid replacements; symmetric encryption and hashes hold at 256 bits; and a timeline showing why key exchange is fixed first, because recorded traffic waits](https://persephonepunch.github.io/crm-sync-setup/assets/pq-what-breaks.svg)

| Job | Examples today | Quantum risk | What to do |
|---|---|---|---|
| **Key exchange** | X25519, ECDH | Broken. Traffic recorded today can be read later | Hybrid X25519 + ML-KEM-768, **now** |
| **Signatures** | RSA, ECDSA, Ed25519 | Broken. A forger could sign as you, with any date | Add ML-DSA next to the old signature on long-lived records; keep other lifetimes short |
| **Symmetric encryption** | AES-256-GCM | Not seriously threatened | Keep it; use 256-bit keys |
| **Hashes and MACs** | SHA-256, HMAC-SHA256 | Not seriously threatened | Keep them; anchor long-lived evidence with a hash |

The runbook shows these jobs inside a token: [how RSA, P-256, Ed25519 and ML-DSA signatures differ](https://files.ysl150.com/runbooks/pq-layers/#how-the-signature-types-differ), [signed JWT or JWE](https://files.ysl150.com/runbooks/pq-layers/#signed-jwt-or-jwe), and [nine steps for moving to ML-DSA](https://files.ysl150.com/runbooks/pq-layers/#moving-to-ml-dsa).

## Why key exchange comes first

The two risks have different clocks.

- **Key exchange: record now, decrypt later.** An attacker can record encrypted traffic today and keep it until a quantum computer can open it. Anything that must stay secret for years is already exposed if it crossed the network with classical key exchange. So key exchange has to be fixed *before* the quantum computer exists.
- **Signatures: it depends how long they must be trusted.** A token that lives 15 minutes is worthless to a forger next year, so **short lifetimes buy time**. A certificate or consent record that must stand for years is different: breaking the key gives up the private key, and a forger can then sign a false record with any date. Those need a post-quantum signature now. NIST calls the move to post-quantum signatures urgent as well, because it takes longer and involves more parties.

**Hybrid** is the answer everywhere: run a classical algorithm and a post-quantum one together, so an attacker has to break both. That covers you if quantum computers arrive, and also if one of the new algorithms turns out to have a flaw.

## Is it urgent?

- **2024:** NIST's standards are final. Browsers and Cloudflare make hybrid X25519 + ML-KEM the default key exchange.
- **2 December 2026:** the US government (NSA, ONCD and CISA) called for an expeditious move to post-quantum cryptography, citing weaknesses in classical cryptography that can be exploited *without* a quantum computer. The details aren't public. See [What changed on 2 December](https://files.ysl150.com/runbooks/pq-layers/#what-changed-on-2-december-2026).
- **23 February and 15 March 2027:** Windows, then Chrome, Apple and Edge, stop accepting certificates issued by an authority that uses a **P-256** elliptic-curve key. The replacement, P-384, isn't post-quantum. It adds a safety margin until post-quantum certificates arrive. Cloudflare is replacing the ones it manages by 15 January 2027. If you upload your own, check them now ([Cloudflare](https://blog.cloudflare.com/pq-your-domain/), 11 December 2026).
- **After 2027:** NIST disallows new signatures and keys made with P-256 or Ed25519 alone. An older signature can stay as half of a pair with an approved one, such as ML-DSA.
- **After 2032:** NIST plans to disallow RSA, P-384 and P-521 too. It deprecates them after 2028 ([NIST timeline](https://csrc.nist.gov/projects/crypto-transitions/timelines), updated 30 December 2026). These dates replace the 2030 and 2035 dates in IR 8547.
- **2033:** the NSA's CNSA 2.0 asks web and cloud services to be quantum-safe by then. That's a last date, not a planning date.

It's most urgent for organisations with **long-lived classical keys behind logs no one outside can check**: certificates and signing keys nobody rotates. Systems with short lives, layers and public verification have time, and should use it. The full comparison, with Bitcoin and Shopify, is in the runbook [We have time](https://files.ysl150.com/runbooks/pq-layers/).

## Layered TLS and key rotation in PIM Sync and CRM Sync

![Layered TLS and key rotation in PIM Sync and CRM Sync: the client reaches the Cloudflare edge over hybrid post-quantum TLS; the Worker seals personal fields, signs mandates that expire after 24 hours by default, and refreshes Shopify tokens; the hop to Xano is classical TLS carrying sealed data. Four layers: transport at the edge, data sealed before the classical hop, short lives and key rotation, and public verification](https://persephonepunch.github.io/crm-sync-setup/assets/pq-layered-tls-key-rotation.svg)

No single layer is trusted alone. Each can say no on its own, so one weakness isn't enough.

### Layer 1: transport at the edge, measured

We offered each host both a hybrid post-quantum key exchange and a classical one (OpenSSL 4.1, `-groups X25519MLKEM768:X25519`) on **14 December 2026**, and recorded which one it chose:

| Host | Used by | Key exchange chosen | Protocol and cipher | Post-quantum? |
|---|---|---|---|---|
| `crm-sync.dev`, `www.crm-sync.dev` | CRM Sync app, store, verifier | X25519MLKEM768 (hybrid) | TLS 1.3, AES-256-GCM | Yes |
| `pim.crm-sync.dev` | PIM Sync app and webhooks | X25519MLKEM768 (hybrid) | TLS 1.3, AES-256-GCM | Yes |
| `compliance.crm-sync.dev` | CRA checklist | X25519MLKEM768 (hybrid) | TLS 1.3, AES-256-GCM | Yes |
| Worker to Xano | System of record | X25519 only | TLS 1.3, AES-256-GCM | No; covered by layer 2 |

You can repeat the test yourself:

```sh
openssl s_client -connect crm-sync.dev:443 -groups X25519MLKEM768:X25519 </dev/null 2>/dev/null \
  | grep "Negotiated TLS1.3 group"
```

It needs OpenSSL 3.5 or later. TLS 1.3 also gives every session fresh keys, so a key stolen later can't open earlier sessions.

### Layer 2: data sealed before the classical hop

Personal fields are sealed with **AES-256-GCM** in the Worker before they travel to Xano, with keys that never cross that hop. So the one classical connection carries ciphertext. Cloudflare encrypts KV, R2 and D1 at rest with AES-256. Stored data needs no lattice maths: 256-bit symmetric keys already hold.

### Layer 3: short lives and key rotation

| Credential | Lifetime | How it rotates | Product |
|---|---|---|---|
| Shopify Admin API access token | About an hour | Expiring offline tokens refresh automatically; each refresh token works once | PIM Sync, CRM Sync |
| Agent mandate (signed twice, with Ed25519 and ML-DSA-65, since 31 December 2026) | 24 hours by default; 30 days for a team's agent | A new one is signed when it expires | CRM Sync |
| Signing keys | Rotated | New key published in the JWKS; retired public keys stay published so old evidence still verifies | CRM Sync |
| Platform keys you hold (Webflow, Xano, Cloudflare) | Your policy | The three-step ceremony in [Rotate a Key in Three Steps](https://www.crm-sync.dev/pages/knowledge-base#key-rotation-123) | CRM Sync app: keys you mint and revoke |
| Shopify webhooks | Per message | HMAC-SHA256 checked on every delivery; safe against quantum computers | PIM Sync, CRM Sync |
| Long-lived certificates and consent records | More than a year | Signed twice, with Ed25519 and ML-DSA-65, since 30 December 2026; older ones were given the second signature too | CRM Sync |

Records that must last got the ML-DSA signature first, because a forger would have years to work on them. A mandate expires long before anyone could forge it, but new mandates carry both signatures too, because other companies rely on them as proof of what a customer allowed. The ML-DSA signature is stored beside the mandate, so the mandate stays small and systems that only know Ed25519 keep working. Anyone can check both at [crm-sync.dev/license/verify](https://crm-sync.dev/license/verify).

### Layer 4: anyone can check

- Public keys: [crm-sync.dev/.well-known/jwks.json](https://crm-sync.dev/.well-known/jwks.json)
- Offline verifier: [crm-sync.dev/verify](https://crm-sync.dev/verify). Paste a token, or [mint a sample](https://crm-sync.dev/verify/sample). It needs no account and never calls our API.

A forged or stale token fails in public, at the verifier, instead of going unseen in a closed log.

### Still classical, listed honestly

| What | Why | Next step |
|---|---|---|
| Worker to Xano key exchange | Xano doesn't offer ML-KEM yet | Re-test when it does; layer 2 carries it until then |
| Ed25519 signatures on entitlement tokens | They are short-lived, so they expire long before they could be forged | Long-lived certificates, consent records and new mandates already carry both signatures |
| Sign-in tokens (OIDC Login, Google, Shopify) | The sign-in standards and platforms still use classical signatures | Keep them short-lived; move when the platforms do |
| TLS certificates | Post-quantum certificates aren't in browsers yet | Cloudflare moves the ones it manages to P-384 by 15 January 2027, then to post-quantum when browsers support it; nothing to build |

## Products

| Product | What it does for post-quantum and keys | Price | Link |
|---|---|---|---|
| **PIM Sync** (Shopify app) | Catalog sync over the hybrid post-quantum edge at `pim.crm-sync.dev`; expiring Shopify tokens with automatic refresh; HMAC-checked webhooks | Free to $525 every 30 days | [Install on Shopify](https://apps.shopify.com/pim-sync) · [PIM Sync page](https://www.crm-sync.dev/pages/pim-sync) |
| **CRM Sync app** | A configuration panel you own: connect your systems under keys you mint and revoke yourself; access moves under signed, spend-capped, revocable mandates; every action lands in a hash-chained ledger verifiable against a public key | $90, one-time | [Download App](https://www.crm-sync.dev/products/download-app) |
| **Verified Transaction Layer** | Each consequential event becomes a timestamped, hash-chained certificate, signed twice with Ed25519 and ML-DSA-65, that anyone can verify against the published public keys, with the consent snapshot signed in | $90 licence | [Verified Transactions](https://www.crm-sync.dev/products/verified-transactions) |
| **Firmware Security** | Grant-gated firmware distribution. Each upload certificate is signed twice, with Ed25519 and ML-DSA-65; it signs the record of the image, not the image itself | $1,900 | [Firmware Security](https://www.crm-sync.dev/products/firmware-security) |
| **CRA Readiness Assessment** | A fixed-fee working session that leaves your ten EU Cyber Resilience Act documents in order, scoped to your product | $900 | [CRA Readiness](https://www.crm-sync.dev/products/cra-readiness) |

## Five questions to ask any vendor

1. Is your TLS key exchange hybrid post-quantum (X25519 + ML-KEM) today, on **every** hop, not only at the edge?
2. What is the longest-lived secret you hold for us, and how is it stored?
3. Can a third party verify your tokens without calling you?
4. When you add post-quantum signatures, will old verifiers keep working?
5. Which of your records must still be trusted in ten years, and what protects them: a signature, or a hash?

## Runbooks

| Runbook | What it covers |
|---|---|
| [We have time: post-quantum layers](https://files.ysl150.com/runbooks/pq-layers/) | Bitcoin, Shopify short tokens and CRM Sync compared; history of encryption; the measured layers; signature types, JWE and moving to ML-DSA; what we do, in order |
| [Locked twice: business guide](https://files.ysl150.com/runbooks/pq-tls-business-guide/) | Cloudflare and Xano security and post-quantum readiness, for business readers |
| [OpenSSL with Cloudflare permissions](https://files.ysl150.com/runbooks/openssl-cloudflare-keys/) | Cloudflare and Xano keys, auth/me, MX records and email key rotation |
| [Keys, TLS and GTINs](https://files.ysl150.com/runbooks/keys-tls-gtin/) | A developer knowledge base for keys and TLS, with the [security checklist (PDF)](https://files.ysl150.com/runbooks/keys-tls-gtin/best-security-practice-checklist.pdf) |
| [gRPC async guardrails](https://files.ysl150.com/runbooks/grpc-guardrails/) | Function maps, key rotation console and the post-quantum note for async data |
| [AI security middleware](https://files.ysl150.com/runbooks/ai-security-middleware/) | Where AI may and may not reach keys |
| [Vulnerability scans and red team tests](https://files.ysl150.com/runbooks/vuln-scan-red-team/) | Scanners and regression tests paired with Cloudflare |

## Related in the knowledge base

- [Post-Quantum Procedure](https://www.crm-sync.dev/pages/knowledge-base#post-quantum-procedure) Business challenges, recommendations and NIST dates in plain language
- [What Is mTLS?](https://www.crm-sync.dev/pages/knowledge-base#what-is-mtls) Mutual TLS for devices, services and agents
- [Rotate a Key in Three Steps](https://www.crm-sync.dev/pages/knowledge-base#key-rotation-123)
- [Shopify Expiring Token Management](https://www.crm-sync.dev/pages/knowledge-base#shopify-token-management)
- [Key Management Lifecycle](https://www.crm-sync.dev/pages/knowledge-base#key-management-lifecycle)
- [Signing Keys by Proxy](https://www.crm-sync.dev/pages/knowledge-base#signing-keys-by-proxy)
- [Trust Roots Across Clouds](https://www.crm-sync.dev/pages/knowledge-base#trust-roots-across-clouds)
