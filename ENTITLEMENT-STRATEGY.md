---
title: "Entitlement Strategy — RBAC, ABAC, RuBAC & Permissions for AI Agents"
description: "OIDC proves who signed in. Entitlement decides what they may do right now. How roles, attributes and rules fit together, where WordPress, AWS IAM and Azure RBAC stop, and how the same discipline covers AI agents."
canonical: https://persephonepunch.github.io/crm-sync-setup/entitlement-strategy.html
category: "Security"
date: 2026-07-20
modified: 2026-12-22
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/ENTITLEMENT-STRATEGY.md
licence: CC-BY-4.0
tags:
  - entitlement
  - security
  - identity
  - oidc
  - agentic-commerce
  - architecture
---
# Entitlement Strategy — RBAC, ABAC, RuBAC & Permissions for AI Agents

**For:** security reviewers, architects, and anyone deciding what a person, an app or an AI agent should be allowed to do.

**Signing in proves who someone is. Entitlement decides what they may do, right now.** This page explains how roles (RBAC), attributes (ABAC) and rules (RuBAC) fit together, where WordPress roles, AWS IAM and Azure RBAC stop, and how the same discipline covers AI agents.

*First published 20 July 2026. Updated 22 December 2026: added OIDC, and corrected what is said about Zanzibar, presigned URLs, tool lists and revocation.*

## 1 · Thesis

Every mainstream permission system answers one question: *who may open the door?* The questions that decide real-world outcomes are different: *what does this specific subject hold, right now, on this specific object, under which terms — and how do we take it back?* The entitlement plane answers those. Policy is **data** (purchase-granted roles carrying scoped capability caps), enforcement is at the **data plane** (per-asset envelope encryption; possession of bytes is worthless without a grant), revocation is an **operation** (rotate one key, and every outstanding link and wrapped key stops working), and every decision leaves **evidence** (a hash-chained ledger, verifiable against a published key at `/.well-known/jwks.json` by anyone — no account, no trust in the platform required).

## 2 · OIDC first: who is this?

OpenID Connect (OIDC) is the sign-in step. It gives your system a signed statement about who the person is. **It doesn't say what they may do.** That comes from the entitlement record, which can change after the person has signed in.

| Layer | The question | Answered by |
|---|---|---|
| Authentication | Who is this? | OIDC sign-in, with Shopify or Google |
| Authorization | May they do this action on this object? | Roles, attributes and rules |
| **Entitlement** | May this happen now, for this purpose, and where is the proof? | A live record, checked on each request |

**Why the token isn't enough.** A token is a snapshot. If access is removed at 10:00, a token issued at 9:30 may still say yes. Use the token to find the person, then check the live record before anything that costs money, changes data or sends it to someone else.

**Where to read more**

- [Three layers: authentication, authorization, entitlement](https://files.ysl150.com/runbooks/entitlement/#three-layers-authentication-authorization-entitlement): the definitions
- [What changes for apps on the account pages](https://files.ysl150.com/runbooks/entitlement/#what-changes-for-apps-on-the-account-pages): apps and Shopify's OIDC customer accounts
- [Setting and reading extras in Xano](https://files.ysl150.com/runbooks/entitlement/#setting-and-reading-extras-in-xano): what a sign-in token should carry
- [Why OIDC Login: entitlement and consent](https://files.ysl150.com/runbooks/saml-iis-oidc/#why-oidc-login-entitlement-and-consent): moving from SAML
- [Trust with login](https://docs.crm-sync.dev/trust-with-login.html): permissions come from the register, not the install
- [You can't just use Liquid](https://docs.crm-sync.dev/shopify-app-beyond-liquid.html): where these checks run in a Shopify app

**To set it up:** [OIDC Login](https://www.crm-sync.dev/products/oidc-login) · [setup page](https://crm-sync.dev/auth/embed/setup) · [OIDC discovery document](https://crm-sync.dev/oidc/.well-known/openid-configuration) · [public keys](https://crm-sync.dev/oidc/jwks)

## 3 · The door-check pattern: three incumbents, one failure joint

| | WordPress roles | AWS IAM | Azure RBAC / Entra |
|---|---|---|---|
| **Model** | Roles = flat bundles of global capabilities (`edit_posts` = all posts) | Identity policies over control-plane APIs; tag-based ABAC governs *resources*, not app users | Role assignments at scopes; ABAC conditions narrow (e.g. blob storage) |
| **Granularity stops at** | Site / post-type; per-object needs plugins enforcing in PHP | The AWS resource boundary — app users/objects are "your problem" (hence Cedar) | The Azure resource boundary; app roles are coarse token claims |
| **The naked file** | `wp-content/uploads` = public URL, zero policy | S3 presigned URL = anyone holding it has access until it expires, or until the credential that signed it is revoked | SAS tokens = same pattern; Azure Storage does not track them |
| **Revocation** | Role change ≠ recall of anything served | One URL can't be recalled on its own; revoking the credential generally ends the URLs it signed | A stored access policy can revoke a service SAS, if it was set up beforehand |

All three are **perimeter authorization over containers**. None bind policy to the data itself, and taking back one shared file is harder than sharing it. The industry has answered with engines that treat policy as data: AWS has **Cedar** and Verified Permissions, Google described **Zanzibar**, **OpenFGA** is an open-source project inspired by it, and **OPA** is a general policy engine. The entitlement plane reaches the same conclusion and adds encryption at the asset, which those engines leave to you.

## 4 · RBAC, ABAC, RuBAC — the layered model is the standard

- **NIST SP 800-162** (Guide to Attribute Based Access Control) frames RBAC as a *special case* of ABAC in which the evaluated attribute is "role." The role check is the first layer of the general model, not an alternative to it.
- **Kuhn, Coyne & Weil, "Adding Attributes to Role-Based Access Control"** (IEEE Computer, June 2010) — by authors of the RBAC standard itself — endorses the *role-centric hybrid*: roles set the ceiling; attributes constrain within it.
- **Where RuBAC fits.** Rule-based access control evaluates condition rules — time windows, network, object state — against a request. In NIST's framing it is the policy half of ABAC: attributes describe the subject, object, and context; rules decide. A mature stack layers all three.

> Purchase-granted roles carrying scoped capability caps are the Kuhn role-centric hybrid, implemented: the purchase grants the ceiling (**RBAC**); the caps, entitlement state, and consent snapshot are the attributes (**ABAC**); their evaluation per object, per request, is the rule layer (**RuBAC**).

## 5 · The entitlement plane, concretely

- **Grant, not file.** Assets sealed in per-asset envelopes (AES-256-GCM); the caller's entitlement is checked, a short-lived link is issued, and the file is decrypted on the server. There is no permanent public URL to leak.
- **Policy as data.** Entitlements are records — purchase-granted, scoped, per-subject, revocable — evaluated at request time. Changing policy is a state change, not a redeploy.
- **Revocation heals, within limits.** Rotating an asset key ends every outstanding link and wrapped key in one recorded operation. It can't reach a file someone has already opened and saved, and a change can take about a minute to reach every location.
- **Decisions leave evidence.** Every mint, grant, denial, download, and revocation lands in a hash-chained ledger; certificates are Ed25519-signed and third-party-verifiable against the published JWKS — evidence that can support GDPR accountability and Cyber Resilience Act reporting. It doesn't make an organization compliant by itself.
- **Coexistence, not replacement.** The plane sits beside WordPress, AWS, and Azure estates: they keep governing their containers; the entitlement plane governs the objects and subjects they cannot see.

## 6 · Permissions for AI Agents — the subject the incumbents never modeled

Role systems assume a human who logs in occasionally and holds standing permissions. An AI agent is the opposite subject: it acts continuously, delegates, and cannot safely hold a role-wide grant — an agent with "Editor everywhere, forever" is an incident report with a timestamp. Agent authorization requires exactly the properties the entitlement plane already has:

- **Agents are first-class subjects** in the same engine — no parallel permission vocabulary. Agent capability is gated by an explicit cap (`caps.a2a`), granted and revoked like any entitlement.
- **Mandates, not sessions.** Autonomous purchase runs under an AP2-style mandate: a scoped, time-boxed, consent-anchored authorization for a *specific* action envelope (`create_mandate` → `agentic_checkout`). The mandate is the ceiling; caps constrain within it — the Kuhn hybrid applied to machines. Its live status is checked before checkout, because a valid signature can't show that it was revoked.
- **Identity travels encrypted.** The acting party is resolved server-side from a decrypted JWE token — never from a claim the agent asserts about itself. An agent cannot name its own principal.
- **Consent is an input, not a footnote.** Agent actions evaluate the subject's consent snapshot at decision time, and the snapshot is signed into the resulting certificate.
- **Every agent action is ledgered.** Agent-initiated grants, purchases, and denials land in the same hash-chained record as human actions — one audit surface, machine and human alike.
- **Tool calls are gated, not just tool lists.** Seeing a tool in a list isn't permission to use it. The check happens when the tool is called.

> Principle: **agents get entitlements, never roles.** A role is standing power; an entitlement is a scoped, revocable, evidenced grant. Standing power plus autonomy is how AI incidents happen.

## 7 · Terminology precision

- **MAC — claim the property, not the label.** Classical MAC (Bell-LaPadula lineage; SELinux, classification lattices) means centrally assigned labels no subject can alter. This plane is not label-lattice MAC — creators set sharing states on their own objects. What it *does* have is MAC's defining property: **mandatory, non-discretionary enforcement** — a holder can't pass on access unless they were granted the right to delegate, and then only a narrower set; possession of the encrypted bytes confers nothing; revocation executes without the holder's cooperation. NIST SP 800-162 notes ABAC policy can be enforced in exactly this non-discretionary manner.
- **RABAC, not "RBDAC."** Roles whose effective permissions vary dynamically with context is a named, citable model: *RABAC — Role-Centric Attribute-Based Access Control* (Jin, Sandhu & Krishnan, 2012). Purchase-granted roles with runtime-evaluated caps are RABAC with dynamic entitlements.
- **Three control types in the runners — named correctly.** File delivery is *rule-based access control* over entitlement attributes. Task runners are *least-privilege service principals* under scoped credentials. Deploy guards, dry-run gates, and publish locks are *workflow gating* — governance, not access control. Delegated runs inherit the subject's entitlements, never the platform's.

## 8 · The application-scope boundary: RBAC-only stacks vs out-of-scope modules

The deeper split is not which acronym a stack implements but *where its enforcement lives*. WordPress, the cloud IAMs, and the modern Next.js stack (Sanity for content, Better Auth or Clerk for identity) all enforce inside the file system or application scope — the app is the guard. The entitlement plane's modules live outside both: policy as data at the edge, enforcement cryptographic at the asset.

**Where the usual stacks enforce it**

|  | WordPress | AWS IAM / Azure RBAC | Next.js + Sanity + Better Auth / Clerk |
| --- | --- | --- | --- |
| **Where policy lives** | App code + DB, inside the install | Cloud control plane | App middleware + role claims in the vendor's token |
| **Enforcement point** | Template/render code | Cloud API perimeter | Route guards — whatever code remembers to check |
| **Object granularity** | Role → site-wide capabilities | Resource / container | Org & role claims; per-object = custom app code |
| **Re-delegation** | Files & links forwardable | Presigned URL / SAS = bearer access | Token holder asserts role |
| **Revocation** | Role edit ≠ recall | Revoking a credential generally ends the URLs it signed | Sessions can be revoked; how fast depends on token lifetime |
| **App compromised** | Severe: the app was the guard | Infra intact; granted scope exposed | Severe: enforcement lives in the app |
| **AI agents** | No model | Service principals, standing power | API keys, standing power |
| **Evidence** | Logs, if configured | Control-plane trails only | Vendor dashboards |

**Where the entitlement modules enforce it, outside the file system and the application**

|  | Entitlement modules |
| --- | --- |
| **Where policy lives** | Policy-as-data at the edge, independent of any app deployment |
| **Enforcement point** | Every request at the edge, plus cryptographically at the asset |
| **Object granularity** | Per-subject × per-object × per-request entitlement |
| **Re-delegation** | A holder can't extend access unless granted that right |
| **Revocation** | Key rotation ends every outstanding link; saved files stay out |
| **App compromised** | A compromised storefront holds only ciphertext; the edge service and its keys still need protecting |
| **AI agents** | Mandates + `caps.a2a`: time-boxed, consent-anchored, ledgered |
| **Evidence** | Hash-chained ledger; public JWKS verification |

To be fair to the incumbents: Sanity, Better Auth, and Clerk solve *authentication* and role assertion well. The gap is that everything after the door — object authorization, delegation, revocation, evidence — remains application code, in application scope, sharing the application's fate.

## 9 · Strategy summary

| Layer | Question it answers | Mechanism |
|---|---|---|
| OIDC sign-in | Who is this? | A signed ID token, from a Shopify or Google sign-in |
| RBAC gate (door) | Who may enter at all? | Roles — including the incumbents' (WP/IAM/Azure), which coexist |
| Capability caps (ABAC) | What can this subject do here, now? | Purchase-granted scoped caps per request (NIST 800-162 / Kuhn hybrid) |
| Rule layer (RuBAC) | Under which conditions? | Per-request evaluation of caps, entitlement state, consent |
| Agent mandates | What may this *machine* do, for whom, until when? | AP2 mandates + `caps.a2a` + JWE-resolved principal + consent snapshot |
| Data-plane crypto | What if every layer above fails? | Envelope encryption; a leaked file is ciphertext; rotation ends outstanding links |
| Evidence | Can anyone prove what happened? | Hash-chained ledger; Ed25519 certificates; public JWKS verification |

## 10 · References

- NIST SP 800-162, *Guide to Attribute Based Access Control* — <https://csrc.nist.gov/pubs/sp/800/162/upd2/final> ([PDF](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf))
- Kuhn, Coyne, Weil, "Adding Attributes to Role-Based Access Control," *IEEE Computer* 43(6), 2010 — <https://csrc.nist.gov/files/pubs/journal/2010/06/adding-attributes-to-rolebased-access-control/final/docs/kuhn-coyne-weil-10.pdf> (DOI 10.1109/MC.2010.155)
- NIST ABAC project overview — <https://csrc.nist.gov/projects/attribute-based-access-control>
- NIST SP 800-207, *Zero Trust Architecture* — <https://csrc.nist.gov/pubs/sp/800/207/final>
- Jin, Sandhu, Krishnan, "RABAC: Role-Centric Attribute-Based Access Control," MMM-ACNS 2012 — <https://link.springer.com/chapter/10.1007/978-3-642-33704-8_8>
- OpenID Connect Core 1.0 — <https://openid.net/specs/openid-connect-core-1_0.html>
- RFC 7636, *Proof Key for Code Exchange (PKCE)* — <https://www.rfc-editor.org/rfc/rfc7636>
- RFC 9700, *Best Current Practice for OAuth 2.0 Security* — <https://www.rfc-editor.org/rfc/rfc9700>
- Google Zanzibar, USENIX ATC 2019 — <https://www.usenix.org/conference/atc19/presentation/pang>
- [OpenFGA](https://openfga.dev/) · [Cedar](https://www.cedarpolicy.com/) · [Open Policy Agent](https://www.openpolicyagent.org/)
- AWS, [presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) · Microsoft, [shared access signatures](https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview)
