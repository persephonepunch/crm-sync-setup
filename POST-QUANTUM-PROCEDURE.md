---
title: "Post-Quantum Procedure: Business Challenges, Recommendations and What NIST Says"
description: "A plain-language procedure for ML-DSA, post-quantum encryption and safe publishing: each business challenge, what to do about it, the NIST reference and dates, what can be public, what must stay private, and how to publish without handing GitHub your keys."
canonical: https://persephonepunch.github.io/crm-sync-setup/post-quantum-procedure.html
category: "Security"
date: 2026-12-31
modified: 2027-01-01
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/POST-QUANTUM-PROCEDURE.md
licence: CC-BY-4.0
links:
  - "https://persephonepunch.github.io/crm-sync-setup/what-is-post-quantum.html|What Is Post-Quantum?"
  - "https://csrc.nist.gov/projects/crypto-transitions/timelines|NIST transition timelines"
  - "https://csrc.nist.gov/pubs/ir/8547/final|NIST IR 8547"
tags:
  - security
  - post-quantum
  - ml-dsa
  - publishing
keywords:
  - ML-DSA
  - ML-DSA-65
  - ML-KEM
  - FIPS 204
  - FIPS 203
  - NIST IR 8547
  - post-quantum procedure
  - post-quantum for business
  - NIST post-quantum deadline
  - public vs private
  - GitHub token breach
  - privilege escalation
  - Cloudflare Workers deploy best practice
  - least privilege
about:
  - Post-quantum cryptography
  - Digital signatures
  - Software release security
---
# Post-Quantum Procedure

**For:** business owners, compliance leads and the people who approve releases. No technical background needed.

**Start with the records and secrets that must still be safe in ten years.** Protect the connection with ML-KEM, sign long-lived records with ML-DSA, and keep the keys that do both away from the place your code is stored.

## Six terms to know

| Term | What it means for a business |
|---|---|
| **Post-quantum** | Security designed to hold up against future quantum computers. It runs on the computers you have today |
| **ML-KEM** (NIST FIPS 203) | Protects **the connection**, so traffic recorded today can't be opened later |
| **ML-DSA** (NIST FIPS 204) | Protects **the signature** on a record, so nobody can forge it or change it unnoticed. ML-DSA-65 is one strength of it |
| **Lattice method** | A way to protect keys using a puzzle in a huge grid of points: find a hidden point when small errors have been added. No known computer, including a quantum one, can solve it efficiently at the sizes used. ML-KEM and ML-DSA are both lattice methods |
| **Handshake** | The start of a secure connection, when two sides agree on a secret key without sending it. CRM Sync uses X25519 together with ML-KEM when the visitor's browser supports it |
| **Digital signature** | Proof of which key signed a record, and that nobody has changed it since. It doesn't hide the record or prove that what it says is true. CRM Sync uses Ed25519, and adds ML-DSA-65 to new agent mandates and long-lived records |

ML-KEM and ML-DSA do different jobs, and one doesn't replace the other.

## Business challenge, recommendation and NIST reference

| Business need | Challenge | Recommendation | What NIST says |
|---|---|---|---|
| **Keep customer data private for years** | Someone can record encrypted traffic now and open it when quantum computers arrive | Turn on ML-KEM connections first, starting with data that stays sensitive longest | FIPS 203 is the standard. IR 8547 calls this "harvest now, decrypt later" and says to start now |
| **Prove a record is genuine years later** | A broken key lets a forger sign a false record with any date | Add an ML-DSA signature to certificates, approvals and consent records that must last | FIPS 204 is the standard. IR 8547 says moving signatures is urgent too, because it takes longer and involves more parties |
| **Change without breaking customers** | Older systems can't check the new signature yet | Sign twice for now: the current signature plus ML-DSA. Plan to end on post-quantum only | IR 8547 allows dual signatures, and expects them to be temporary |
| **Know what you need to change** | Few companies have a list of where encryption and signing are used | Make the list: system, owner, method, and how long the data must last | IR 8547 says to begin with an inventory, a plan and early use |
| **Limit the damage from one stolen login** | One person's access can open the way to everything else | Give each person and tool only the access its job needs, and split approval from release | SP 800-53, controls AC-5 (separation of duties) and AC-6 (least privilege) |
| **Release software customers can trust** | A tampered release looks just like a real one | Protect the code, and give customers a way to check each release | SP 800-218, practices PS.1 and PS.2 |

## The dates NIST has set

NIST moved its dates forward in December 2026. Its [timeline page](https://csrc.nist.gov/projects/crypto-transitions/timelines), updated 30 December 2026, replaces the 2030 and 2035 dates in IR 8547.

| Date | What happens |
|---|---|
| **Now** | P-256 and Ed25519 are **deprecated**: still usable, with a risk the owner must accept. NIST recommends moving off them now |
| **After 2027** | New signatures and keys made with P-256 or Ed25519 alone are **disallowed** |
| **After 2028** | RSA, P-384 and P-521 are deprecated |
| **End of 2030** | The US government's most sensitive systems must use post-quantum **connections** |
| **End of 2031** | The same sensitive government systems must use post-quantum **signatures** |
| **After 2032** | NIST plans to disallow RSA, P-384 and P-521 too |

An older signature can stay as half of a pair if the other half is approved, such as ML-DSA. Signatures made in time can still be checked later.

These dates bind US federal agencies. For everyone else they're a planning guide, and customers and regulators may ask about them.

## The procedure

1. **List.** Write down each system that encrypts or signs, who owns it, and how long its data must last.
2. **Rank.** Put data and records that must last beyond 2030 at the top.
3. **Protect connections.** Turn on TLS 1.3 with ML-KEM at the edge. Ask each supplier when they'll support it.
4. **Protect records.** Add ML-DSA beside the current signature on anything that must be trusted for more than a year.
5. **Shorten the rest.** Keep logins and tokens short-lived, so a stolen or forged one soon stops working.
6. **Separate the keys.** Keep signing and release keys out of the code store. See [Publish without handing over your keys](#publish-without-handing-over-your-keys).
7. **Check and repeat.** Have someone outside the team verify a record. Review the list every year.

## What can be public, and what must stay private

A good signature lets you publish **the proof** while keeping **the secret**.

| Public: safe for anyone | Limited: on request or by invitation | Private: never shared |
|---|---|---|
| Public keys, used to check signatures | The parts list (SBOM) for a release | Private signing keys |
| Certificates you choose to publish | Firmware and paid files | Passwords, API tokens and `.env` files |
| The fingerprint (SHA-256) of a released file | Audit evidence and access records | Customer and payment data |
| Which standards you use | Proof pages for unreleased products | Weaknesses you haven't fixed |

**Not listed isn't the same as locked.** A private link works for anyone who has it. If only certain people should see something, use an invitation that checks who they are.

### Example: choose who sees the proof

![The Access tab of the Firmware Vault Wizard. A Visibility menu offers Public, anyone can view the proof card; Private, proof served but not listed; and Invitation, specific people via grants. Below it is a box for the web domains allowed to show the badge.](https://persephonepunch.github.io/crm-sync-setup/assets/vault-wizard-access.png)
*The firmware file always needs a grant. This setting controls only the proof. Private means anyone with the link can view it. Invitation checks the person. Treat the product name as public in every case.*

### Example: a private record

![The Vault tab of the Firmware Vault Wizard, showing one record marked Private with links for its proof, badge and QR code. The product name and file details are covered in grey.](https://persephonepunch.github.io/crm-sync-setup/assets/vault-wizard-private-record.png)
*Product details are covered here because this record is private. Link names may differ slightly in the current version.*

### Example: a QR code makes a link public

![The Mint tab of the Channel Wizard, with fields for channel, product, label, discount code and target URL, and a QR code preview. The label, target address, QR code and new link are covered in grey.](https://persephonepunch.github.io/crm-sync-setup/assets/channel-wizard-private-target.png)
*Anyone can scan a printed code. Check where it points before you create it, and never point it at something private.*

### Example: keep the parts list private

![The SBOM tab of the Firmware Vault Wizard. It has a document ID, a kind set to Firmware image, proof visibility set to Private for authorities and customers on request, a file picker, a Push to registry button and a Mint CI key button.](https://persephonepunch.github.io/crm-sync-setup/assets/vault-wizard-sbom.png)
*Your build system makes the list. It starts as private, for authorities and customers on request. The upload key is shown once, so put it straight into a secret store.*

## What recent breaches teach

| What happened | What was reported | Lesson |
|---|---|---|
| **Google, 24 and 25 December 2026** | An attacker used "a vulnerability involving an employee credential" to enter a separate test environment and copy code for two Gemini models. Google hasn't said how the credential was obtained | One person's access shouldn't be enough to reach your most valuable work |
| **GitHub, May 2026** | A bad software update on one employee's laptop sent out a GitHub token. The attacker used it to run workflows that revealed more secrets, then copied about 4,300 internal repositories. One held a key for signing update packages | Secrets and signing keys stored near code get taken with the code. Cancelling the first token didn't stop the attack; the stolen bot logins had to go too |
| **A company in Google's threat report, 2025** | A stolen GitHub token led to **full administrator rights** in the company's AWS cloud in under 72 hours, because the release role was allowed to create new administrators | A release tool must never be able to give itself more access |

The last row is **entitlement escalation**: starting with a small permission and using it to gain a bigger one. These are three separate events. Google hasn't linked its December breach to GitHub.

## Publish without handing over your keys

**Keep code in GitHub. Keep the power to release it somewhere else.** Here, that place is a Cloudflare Worker.

| Step | Best practice | Why |
|---|---|---|
| **1. Store** | GitHub holds code only. No passwords, tokens or signing keys, and no `.env` or `.dev.vars` files | A copied repository then gives away code, not access |
| **2. Connect** | Let Cloudflare Workers Builds collect the code from GitHub, so no Cloudflare token has to sit in GitHub | A stolen GitHub token has no Cloudflare key beside it |
| **3. Narrow** | Cut the build token down to the one account and the resources it needs. The default covers more | It can't be used to reach other systems |
| **4. Protect** | Require a second person to approve changes to the live branch | If the live branch releases automatically, whoever can change it can release |
| **5. Deploy** | Upload the new version without sending it any visitors | You can test before customers see it |
| **6. Publish** | A named person approves it. Send it a small share of visitors, then everyone | Building and going live are two separate decisions |
| **7. Sign** | Sign certificates in the Worker, with keys kept as encrypted secrets | The signing key never sits beside the code |
| **8. Watch** | Alert on any new administrator or role. If a token leaks, cancel it and every login it could have reached | The GitHub case shows why the first token isn't enough |

**Deploy and publish aren't the same.** Deploy puts a version in place. Publish lets people use it. Keep a person between the two.

For your technical team, steps 5 and 6 look like this:

```sh
npx wrangler versions upload          # step 5: a new version, no visitors yet
npx wrangler versions deploy          # step 6: choose the version and its share of visitors
npx wrangler rollback                 # undo: return to an earlier version
```

Cloudflare's own word for step 6 is "deploy", so read the command names with care. By default, a connected repository sends every change on the live branch straight to all visitors. To keep a person in between, set the build's deploy command to `npx wrangler versions upload`.

Change a secret with `wrangler versions secret put`. Plain `wrangler secret put` goes live at once. A rollback restores the code, not the data it changed.

Moving the release step lowers the risk but doesn't remove it. The code store still needs two-step sign-in, short-lived tokens and review.

## What this looks like in CRM Sync

![A CRM Sync certificate marked Valid, for a demonstration delivery with the reference DEMO-123. It says Signed twice: Ed25519, used today, and ML-DSA-65, the post-quantum standard. A note says the check does not prove that the event took place.](https://persephonepunch.github.io/crm-sync-setup/assets/pq-certificate-valid.png)
*A public certificate. "Valid" means it was issued through CRM Sync and hasn't changed. It doesn't prove the event happened, and the store name is the issuer's own statement.*

| Item | Protection |
|---|---|
| [Verified Transaction Layer](https://www.crm-sync.dev/products/verified-transactions) certificates | Signed twice, with Ed25519 and ML-DSA-65 |
| [Firmware Security](https://www.crm-sync.dev/products/firmware-security) upload certificates | Signed twice. The signature covers the record of the file, not the file itself |
| [Software Components Registry](https://www.crm-sync.dev/products/sbom-registry) files and approvals | Signed twice. The registry doesn't scan for weaknesses |
| Consent records | Signed twice |
| Browser connections to crm-sync.dev | ML-KEM, when the visitor's browser supports it |
| New agent mandates (a customer's signed purchase approval for an AI agent) | Signed twice, since 31 December 2026. They last 24 hours by default, or 30 days for a team's agent |
| Logins | **Not** ML-DSA signed. Sign-in sessions use HMAC-SHA256, which quantum computers aren't known to break |
| Entitlement tokens | **Not** ML-DSA signed. They use Ed25519 only and are protected by their short life |
| Website certificates and agentic checkout (UCP) request signing | **Not** ML-DSA signed yet. They use elliptic-curve signatures |
| The connection from the Worker to the Xano database | **Not** ML-KEM. Personal fields are encrypted before they're sent |

![Firmware Security product text: AES-256-GCM per-image encryption, and upload certificates signed twice, with Ed25519 and ML-DSA-65, the NIST standard FIPS 204, that anyone can verify against the published public keys.](https://persephonepunch.github.io/crm-sync-setup/assets/pq-firmware-under-the-hood.png)
*Encryption keeps the file private. The signed certificate lets anyone check the record.*

Using a NIST standard isn't the same as being certified by NIST. CRM Sync doesn't claim FIPS validation, and this page isn't legal advice.

## Questions to ask a supplier

1. Do your connections use ML-KEM today, and which ones don't?
2. Which of our records must last past 2030, and how are they signed?
3. Can we check a record without an account and without asking you?
4. Where are your signing keys kept, and could someone with only your code reach them?
5. Can your release tool create a new administrator?
6. Who approves a release, and is it a different person from the one who wrote it?

## Sources

- NIST: [IR 8547, Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final) · [FIPS 203, ML-KEM](https://csrc.nist.gov/pubs/fips/203/final) · [FIPS 204, ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) · [SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) · [SP 800-218](https://csrc.nist.gov/pubs/sp/800/218/final)
- Google: [December 2026 statement](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) · [Cloud Threat Horizons Report, H1 2026](https://cloud.google.com/security/report/resources/cloud-threat-horizons-report-h1-2026)
- GitHub: [Update on the May 2026 security incident](https://github.blog/security/update-on-the-may-2026-github-security-incident/)
- Cloudflare: [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Gradual deployments](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/) · [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

## Related

- [What Is Post-Quantum?](https://www.crm-sync.dev/pages/knowledge-base#what-is-post-quantum) The technical detail and test results
- [Bringing Security and Data In House](https://www.crm-sync.dev/pages/knowledge-base#bringing-security-in-house)
- [Rotate a Key in Three Steps](https://www.crm-sync.dev/pages/knowledge-base#key-rotation-123)
