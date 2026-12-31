---
title: "Your Firmware Is a URL — the CRA Assumes an Evidence Chain"
description: "The two CRA dates as a records problem, what an SBOM is and isn't, what firmware vaulting replaces — and the SaaS answer: ledger sessions, not artifacts. Includes the relay-vs-entitlement model contrast."
canonical: https://persephonepunch.github.io/crm-sync-setup/cra-evidence-chain.html
category: "Security"
date: 2026-07-29
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/CRA-EVIDENCE-CHAIN.md
licence: CC-BY-4.0
tags:
  - cyber-resilience-act
  - sbom
  - firmware
  - compliance
  - ledger
keywords:
  - Cyber Resilience Act
  - SBOM
  - firmware vaulting
  - evidence chain
  - ledger sessions
  - vulnerability reporting
  - conformity assessment
  - records retention
about:
  - EU product security regulation
  - Software bill of materials
  - Firmware distribution
  - Audit evidence
---
# Your Firmware Is a URL — the CRA Assumes an Evidence Chain

*Reporting obligations begin 11 September 2026. What an SBOM actually is, what firmware vaulting replaces, and why the download link is the part that fails the audit.*

**Companion reading:** the reference doc [CRM Sync — Firmware, SBOM & the Cyber Resilience Act](./firmware-sbom-cra.html), the identifier plan [Product Taxonomy, GraphQL and the GID Rename — CPG Planning for Sunrise 2027](./sunrise-2027-identifier-thread.html), and the screen-by-screen deck [Entitlement for Composable AI (PDF)](./entitlement-for-composable-ai.pdf).

> **Software Components Registry: a dated parts list for every app release.** A Software Bill of Materials (SBOM) lists every component and version in a build. Your own build makes the list; the [Software Components Registry](https://www.crm-sync.dev/products/sbom-registry) keeps it and lets your customers check it:
>
> - **One list per release**: your build tool makes a CycloneDX or SPDX file and sends it with each version.
> - **One address per version**: registry-served and content-addressed (the ETag is the SHA-256), so whoever you share it with can check they hold the exact document.
> - **Signed twice**: with Ed25519 and ML-DSA-65 (the NIST standard FIPS 204), so anyone can check that the list hasn't changed.
> - **Ready for your scanner**: the file works with Grype and Dependency-Track. The registry doesn't scan for weaknesses itself.
> - **Private by default**: shown to authorities or customers on request, not posted for attackers.
>
> The CRA assumes an evidence chain, and the SBOM is its first link: the registry keeps one signed list for each version.

<a class="doc-button" href="https://www.crm-sync.dev/products/sbom-registry" style="display:inline-block;background:#0a0a0a;color:#fff;padding:12px 20px;text-decoration:none;font-weight:600;border-radius:0">Get the Software Components Registry →</a>


---

Firmware distribution today is usually a signed installer behind a storage link. A URL that, once shared, is shared forever — with no record of who fetched it, when, or under what authority.

That was fine when the only question was "does the checksum match?" The EU Cyber Resilience Act asks a different question: **when this version turns out to be vulnerable, who had it, and can you prove it?**

Two dates matter, and the first one is close.

**11 September 2026** — reporting obligations begin. An actively exploited vulnerability triggers an early warning within 24 hours, a notification within 72 hours, and a final report within 14 days.

**11 December 2027** — full obligations: documentation, secure updates, conformity assessment, CE marking.

A 24-hour clock is not a policy problem. It is a records problem. You cannot write the report if the distribution channel never produced a record.

## What an SBOM actually is

An SBOM — Software Bill of Materials — is a machine-readable ingredient list for a build: every component, library, and dependency, with versions, so that you, a customer, or a regulator can answer "what is inside this image, and is any of it known to be vulnerable?"

Two things about SBOMs are widely misunderstood:

**They are generated, not written.** An SBOM comes out of CI, from the lockfile, on every build. A hand-written one drifts out of date the day it's saved. Either standard format — CycloneDX (ECMA-424) or SPDX (ISO/IEC 5962) — satisfies the requirement.

**They are private by default.** The CRA requires SBOMs to be available to authorities and customers *on request* — not published openly. A public component list is also an attack map. What you need is a mandatory disclosure path without public exposure: a registry, versioned per build, whose lists you can run through your own scanner.

## What firmware vaulting replaces

Vaulting replaces the link with a **grant**.

A firmware image enters through an encrypted vault and only leaves through a two-step authorization gate. In between, three records outlive the transaction:

1. A **registry row** — product, version, size, full SHA-256 digest, and the linked SBOM.
2. An **upload certificate** — an attestation, signed twice with Ed25519 and ML-DSA-65, of what was vaulted, by whom, and when. Anyone can verify it against the published public key set; no account, no trust in the platform required.
3. A **hash-chained access ledger** — every grant, every denial, every served byte-stream, each row sealing the one before it. History cannot be quietly edited, only visibly broken.

The image itself sits under per-image envelope encryption: each build encrypted with its own content key, that key wrapped under a versioned master. A suspected leak is healed by rotating the wrapping key — every previously issued download token dies at once, the ciphertext never moves. Remediation without a recall.

Versions are immutable. A new build is a new record, never an overwrite. That is what makes a SHA-256 digest a permanent identity rather than a snapshot.

## How this maps onto the regulation

- **SBOM per image** → components identified and documented, available on request (Annex I).
- **Upload certificate** → integrity and provenance evidence for the product placed on the market.
- **Hash-chained ledger** → "who accessed what while vulnerable" — the factual basis of Article 14 reporting.
- **Grant-gated download** → control of the distribution channel; an attestable secure update mechanism.
- **Key rotation** → vulnerability handling without recalling hardware.
- **Register + receipts** → a demonstrable conformity trail for market surveillance.

## The part that should lower your blood pressure

Most apps fall under the CRA's **default category**: self-assessment, no external auditor. That makes compliance a checklist, not a project — ten documents, prepared in order, ahead of two dates. Connected devices (Class I / II) face stricter conformity routes on the same clocks, which is exactly why the evidence chain has to be a by-product of normal operation, not a quarterly scramble.

The teams that will have a bad September 2026 are not the ones with vulnerable components — everyone has vulnerable components eventually. They are the ones whose distribution channel is a storage link with no memory.

## And for SaaS?

"How do you solve this problem for SaaS?" is the right follow-up, because in SaaS nothing crosses a boundary — there is no binary to hash, no download to grant. The evidence questions don't go away; they re-key. "Who had the vulnerable version?" becomes "who could act on what data, under which authority, during the window?"

Firmware compliance ledgers **artifacts**. SaaS compliance ledgers **sessions**. The unit of evidence shifts from a binary's SHA-256 to the tuple *identity → entitlement → consent → action* — and the same five properties apply unchanged on the new substrate:

- **SBOM per release** still comes out of CI. SaaS ships builds too; the registry works as-is.
- **The shareable-forever URL becomes the shareable-forever credential** — the shared API key, the seat login passed around. The replacement is the same move: access as a capability held by a subject (a person, a teammate, an agent), granted, audited, and revoked per subject in real time.
- **The upload certificate becomes a signed license** — an attestation of who held what authority, under which terms, from when to when — [verifiable by anyone against the published public key set](https://crm-sync.dev/verify), offline, in the relying party's own browser.
- **The access ledger becomes the event ledger** — consent grants and revocations, entitlement changes, agent actions — append-only, each row sealing the one before it. That is the factual basis of incident reporting for a service.
- **Key rotation still heals without a recall** — bump the key generation and every issued token dies server-side at once.

A useful contrast here is Nstor's relay model — shared channel keys, where possession of the key *is* membership. That is not a lesser design; it is a different one, built literally for an individual: one person coordinating many agents, where holding the key is both identity and access, and the simplicity is the point — no accounts, no administrator, nothing to provision. The trade-offs only surface when you ask it to be an enterprise. There is no "forgot password," because nothing exists server-side to reset against, and anyone holding the key is indistinguishably you. And there are no teams: no per-member identity, no roles, no ejecting one person without re-keying everyone who should remain, no way for an outsider to verify a membership was ever legitimate. None of that matters to an individual running their own agents. All of it matters to an organization signing a conformity assessment.

The enterprise answer is asymmetric keys with named generations, and it comes down to three steps:

1. **One identity, many credentials.** You are a subject on the platform, not a keyholder. Each credential you hold can be revoked on its own — nobody else is disturbed.
2. **Rotation without a flag day.** Signing keys have named generations: old and new public keys are published side by side, so yesterday's records keep verifying while new ones use the new key.
3. **Teams as roles, not shared secrets.** A team is a set of scoped roles with separation of duties — and every grant is [verifiable by anyone against the published key set](https://crm-sync.dev/verify), in their own browser.

Two models, two audiences: relay for the individual with a fleet of agents; entitlement for the team with duties to separate. Both ride the same tide — authority becoming something signed, scoped, and verifiable rather than merely possessed. SBOM registries and CRA evidence chains live on the enterprise side of that line.

That last part is not abstract. It is a screen: access is granted by invitation, and each member sees only the roles they hold — CISO / DPO, Designer, QA / Compliance, Release Manager, Data & Audit, Agent permissions — separation of duties by design. The reviewer who signs off is never the one who promotes; the agent's authority is a grant on the same board, with the same immutable audit. None of that has anywhere to live when the team's identity is one shared key.

![Choose your view — access granted by invitation; you see only the roles you hold. Separation of duties by design.](https://crm-sync.dev/kb/media/docs/teams-choose-your-view.png)

---

The reference write-up — including a plain-language glossary of every term above (envelope encryption, CEK/KEK, hash-chained ledger, grant-gating, CORS, nosniff) — is [CRM Sync — Firmware, SBOM & the Cyber Resilience Act](./firmware-sbom-cra.html). The full screen-by-screen walkthrough of the entitlement, session, and attestation surfaces is the deck: [Entitlement for Composable AI (PDF)](./entitlement-for-composable-ai.pdf).

And the next clock is already running: GS1's Sunrise 2027 turns the product identifier itself into a URI the brand hosts — every item on a shelf resolving to a URL that has to serve something worth trusting. The registry described here is the same shape as what that scan will point at. The identifier work is mapped in [CPG Planning for Sunrise 2027](./sunrise-2027-identifier-thread.html).

*Practical guidance, not legal advice. Whether your product is default category or Class I / II is a question for counsel.*
