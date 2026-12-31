---
title: "How to Use Signed Certificates Against AI-Era Security Risks"
description: "What the December 2026 Google breach teaches about broad access, and seven steps to limit who can reach your data and prove which records are genuine, with payload encryption, row-level permissions in Xano and a working certificate example."
canonical: https://persephonepunch.github.io/crm-sync-setup/signed-certificates-ai-risk.html
category: "Security"
date: 2026-12-31
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/SIGNED-CERTIFICATES-AI-RISK.md
licence: CC-BY-4.0
links:
  - "https://www.crm-sync.dev/products/verified-transactions|Verified Transaction Layer"
  - "https://persephonepunch.github.io/crm-sync-setup/post-quantum-procedure.html|Post-Quantum Procedure"
  - "https://docs.xano.com/the-function-stack/functions|Xano functions reference"
tags:
  - security
  - certificates
  - ai
  - ml-dsa
keywords:
  - signed certificate
  - verified transaction
  - fine-grained permissions
  - least privilege
  - AI security risk
  - Google breach December 2026
  - ML-DSA-65
  - tamper-evident record
  - sharing data between organizations
  - GitHub pull request approval
  - synthetic test data
  - payload encryption
  - row-level permissions
  - Xano custom function
  - Protobuf and tonic
about:
  - Digital signatures
  - Access control
  - AI security
---
# Signed Certificates and AI Risk

**For:** business owners, operations and compliance leads. No technical background needed.

**A valid login isn't proof that a request should be trusted.** Limit what each login can reach, and sign the records that matter so anyone can check them.

## What happened at Google

On 24 and 25 December 2026, an attacker used "a vulnerability involving an employee credential" to enter a separate Google test environment and copy code for two Gemini models. Google hasn't said how the credential was obtained. It found no unauthorized access to customer data and no sign that other models were reached.

The lesson for any business is to ask what one stolen login could reach. This article doesn't claim that certificates would have stopped the attack.

## Two controls, two jobs

| Control | Question it answers | What it can't do |
|---|---|---|
| **Permissions** | Who can open or change this? | Stop a thief who has stolen a login that is already allowed in |
| **Signed certificates** | Who issued this record, when, and has it changed? | Block an attacker, or prove that the event took place |

You need both. Permissions limit the damage. Certificates let people check what is genuine.

## Where AI raises the risk

| Risk | What helps |
|---|---|
| Convincing fake documents, approvals and receipts | A certificate that anyone can check |
| Stolen logins used faster and more widely | Access per person and per file, with an end date |
| An AI tool that can read more than its job needs | Give it only the content it needs. Never rely on asking it to keep a secret |

## Seven steps

| Step | What to do | Done when |
|---|---|---|
| **1. List** | Write down your most valuable files and records, and every person, app and AI tool that can reach them | Each one has an owner |
| **2. Limit** | Remove access that isn't needed. Grant the rest per person, with an end date | No single everyday login reaches everything |
| **3. Choose** | Pick the events people may dispute later: inspections, deliveries, approvals, licenses, consent | You have a short list |
| **4. Issue** | Create a certificate when the event happens, not months later | The record has a link and a QR code |
| **5. Share** | Send the link to whoever needs the proof | They can open it without an account |
| **6. Check** | Before you act on a certificate, open its link and confirm it says Valid | Staff check the live page, not a picture of it |
| **7. Review** | Every quarter, remove old access and test one certificate | The review has a date and a name |

## Example: two organizations test together on GitHub

A manufacturer and its software partner need to test one integration. Neither wants to hand over real data or its whole codebase.

**Share the shape of the data, not the data.** Keep the original private and give the test team a separate GitHub repository, the mirror, that holds only what the test needs.

| Goes in the mirror | Stays with its owner |
|---|---|
| The data model: table names, field names and types | Real customer, order and payment records |
| Made-up test records | Copies of live data, even with names removed |
| The connection rules both sides agreed | Passwords, tokens and signing keys |
| Tests and their results | Proprietary code, formulas and pricing rules |

Field names can give away plans too. Rename or remove any that do.

### Who can do what

| Team | Can do | Can't do |
|---|---|---|
| **Data owner** | Decide what enters the mirror. Approve every change to the data model | Approve their own change alone |
| **Partner developers** | Propose changes in the mirror | Open the original, or merge without approval |
| **Testers** | Read the mirror and report results | Change code |
| **AI tools** | Read the mirror and propose changes | Reach the original, approve or release |

### Lock the pull requests

A pull request (PR) is a proposed change. These settings stop one login from changing the shared model alone:

1. **Build the mirror as a new repository.** Don't fork or copy the original, because its history can carry old files and secrets.
2. **Give access to teams, not individuals.** Start at read-only, and set a date to remove the partner's team.
3. **Block direct changes** to the main branch. Every change needs a PR.
4. **Require approval from the data owner** for the data model, using GitHub's code owners setting.
5. **Require someone else to approve the last change,** and cancel old approvals when new code is added.
6. **Apply the rules to administrators too.** By default, they can get around them.
7. **Turn on secret blocking,** so passwords and tokens are stopped before they are saved.
8. **Keep release keys out of GitHub.** Merging a PR shouldn't be enough to reach live systems.

**Check your GitHub plan first.** On private repositories, these locks need a paid plan. The free plan covers public repositories only, and a mirror with anything proprietary shouldn't be public.

### Do you need a dedicated host?

It can help when regulations or contracts require control over where code is stored and who can connect. It doesn't replace narrow permissions. In GitHub's May 2026 incident, one employee's token could reach thousands of internal repositories.

Limit what each token can open, make it expire, restrict where it can be used, and give AI tools their own limited access.

### Where the certificate fits

GitHub controls who can change the mirror. A certificate gives both organizations the same proof of what was agreed, and people without GitHub access can check it.

| Event | Example wording | Reference |
|---|---|---|
| Data model approved | "Data model 2.4 approved for partner testing" | The release number |
| Test passed | "Order sync test passed on made-up data" | The test run number |
| Access ended | "Partner test access removed" | The project number |

The certificate records what the issuer stated. It doesn't check GitHub or remove access itself. Anyone with the link can read it, so leave out confidential project names.

## Add a layer: encrypt the record itself

HTTPS protects data while it travels, but it ends at each stop. A proxy, log, queue or database along the way can then see the contents. **Payload encryption protects what HTTPS doesn't: the private fields after they arrive.** It locks them inside the message, so those stops hold only unreadable text.

| Piece | What it does | Does it protect the data? |
|---|---|---|
| **HTTPS (TLS)** | Protects data on the way | Yes, until the next stop |
| **Protobuf** | Packs data into a small, fixed format | No. Anyone can unpack it |
| **tonic** | Sends Protobuf messages between Rust services | Only with TLS turned on |
| **Payload encryption** | Locks the private fields themselves | Yes, until an allowed service unlocks them |

You don't need Protobuf or tonic to do this. A locked record can travel over the HTTPS connection you already have.

### How to lock a record

1. **Split the record.** Keep the ID and company readable, so it can be found. Treat the rest as private.
2. **Lock the private part** with a new key for that record, using AES-256-GCM.
3. **Lock that key** with a master key held in a separate key service, not in the database.
4. **Tie the lock to the record's ID and company.** A record copied to another company then won't open.
5. **Check permission first,** then ask the key service to unlock.

**What it doesn't stop:** someone using a stolen login that is allowed to unlock the record. That is why the next layer matters.

### Message shape, permission and ledger are three jobs

Protobuf, TypeScript, access rules and a ledger often get mixed together. Each one answers a different question.

| Job | Question it answers | In CRM Sync | In a tonic service |
| --- | --- | --- | --- |
| **Message shape** | Is this message built correctly? | TypeScript types, plus checks while running | Protobuf |
| **Permission** | May this person or agent do this? | Checks in the Cloudflare Worker, using access records in Xano | A check you add, often a tonic interceptor or a Tower layer |
| **Ledger** | What happened, and has the record been changed? | Hash-linked ledger in Cloudflare D1 | Not included. You add it |

Take an agent that asks to approve a $500 order:

1. **Message shape:** is $500 a valid amount in a valid message?
2. **Permission:** may this agent approve $500 today?
3. **Ledger:** record the decision, so a later change can be detected.

A correctly built message can still come from someone with no permission, so you need all three.

## Decide who sees each row, in Xano

A login shows who is asking. It doesn't show which records they may open. In Xano, put that decision in one [custom function](https://docs.xano.com/the-function-stack/functions/custom-functions) and call it from every API endpoint that touches the records.

**First, add a table of permissions.** Call it `record_access`, with one line for each person and record:

| Field | Example |
|---|---|
| Person | User 42 |
| Company | Company A |
| Record | Order 1001 |
| Action | Read |
| Fields allowed | Status, delivery date |
| Ends on | 31 March 2027 |
| Granted by | User 7 |

**Then build the function.** Call it `check_record_access`:

| Step | Xano function | What it does |
|---|---|---|
| **1. Who** | Endpoint authentication | Requires a sign-in. Take the person from the login, never from a value the caller typed |
| **2. Permission** | Query All Records on `record_access` | Looks for a line that matches the person, record and action, and whose end date is still in the future |
| **3. Stop** | Precondition | No line means no access. Give the same reply for "not allowed" and "doesn't exist" |
| **4. Fetch** | Query All Records on the data table | Filters by record **and** company, so a wrong ID finds nothing |
| **5. Trim** | Build the response from the allowed fields | Returns only the fields on the list |
| **6. Log** | Add Record | Saves who asked, for which record, when, and the result. Never the private values |

For lists, put the permission in the query filter. Don't fetch every row and hide some afterwards.

### Four mistakes to avoid

- **Relying on Xano's team roles.** [Xano's role feature](https://docs.xano.com/enterprise/enterprise-features/rbac-role-based-access-control) controls what your own team can do inside Xano. It doesn't decide which rows your customers see.
- **Missing one endpoint.** The function protects only the endpoints that call it. Check exports, search and AI tools too.
- **Keeping permission in the login token.** A token can outlive a change. Read the table each time, so removed access stops at the next request.
- **Reusing the encryption IV.** Xano's Encrypt function asks for an IV, a value that must be new for every record with GCM. Don't keep one fixed IV in a setting. An IV isn't secret, so store it beside the record.

### Test it before real data

Use two made-up companies and check that:

1. Company A can open its own record and sees only the allowed fields.
2. Company A gets the same reply for Company B's record as for one that doesn't exist.
3. Access stops after the end date.
4. The database shows only unreadable text in the private fields.

**How the layers work together:** the function decides who may ask, encryption protects the stored copy, and the certificate shows whether an agreed record has changed. Anyone who can edit the function or use the master key can still get around them, so keep that group small.

## Add AI to your rules and event plan

Many access plans were written for people signing in to servers. Roles on a virtual machine or a Kubernetes cluster control who can manage the system. They don't decide which customer record an AI tool may read through an API.

That request usually arrives as JSON, a small text message, whatever database sits behind it. So the check has to look at the message as well as the server.

| Layer | Rule to add for AI tools | What it can't do |
|---|---|---|
| **Identity** | Give each AI tool its own login, owner and end date. Never let it share a person's | Tell you whether a request is sensible |
| **TLS** | Encrypt every connection. Use certificates on both sides between your own systems | Decide which records may be read |
| **Web firewall (WAF)** | Accept only the JSON fields and sizes you expect | Read fields that are already encrypted |
| **DDoS protection and rate limits** | Set a limit for each login, as well as each address | Spot slow, careful copying |
| **Row permission** | Call `check_record_access` on every request | Help if an endpoint skips it |

### Check people and machines separately

A person and a machine fail in different ways, so give each its own rules and its own review. A machine is any AI tool, script or connected app.

| | People | Machines |
|---|---|---|
| **Prove who it is** | Sign-in with a second step, such as a passkey | Its own short-lived key or certificate, never a person's password |
| **What it may do** | Set by job role | Set by one named task |
| **How long** | Until the job changes | Minutes or hours, then renew |
| **Normal use** | Working hours, a few records at a time | A known number of requests, from known places |
| **Approvals** | Can approve someone else's change | Can propose, never approve |
| **Who answers for it** | The person | A named owner |
| **Review** | When someone joins, moves or leaves, and every quarter | When the task, code or model changes, and every quarter |

**When an AI tool acts for a person, both checks must pass.** The tool gets only what the person *and* the tool are each allowed to do. Log both names.

In the `record_access` table, add a field that says whether the line is for a person or a machine, so one can't use the other's permission.

### Plan the response

**Then write down what happens next.** A rule without a procedure is only an alert.

| Event | First action | Who decides what's next |
|---|---|---|
| An AI tool asks for records it isn't allowed to see | Refuse and log it. Pause the tool if it repeats | The tool's owner |
| One login reads far more records than usual | Slow or pause that login | Security lead |
| A request has unexpected fields | Refuse it | The API's owner |
| Someone changes a permission or a firewall rule | Record who, when and why | A second person approves |

Check too that no single server, cluster or administrator login can take everything down or open everything. Test that once a year by turning one off in a safe environment.

## Example: issue a certificate

This is the form in the [Verified Transaction Layer](https://www.crm-sync.dev/products/verified-transactions), a $90 add-on for CRM Sync. Sign in with the account you bought it on, then open **Verify it yourself** on the product page.

![The certificate form. It has boxes for what the certificate attests to, the store or business name, the kind and an optional reference, a reminder to leave out personal details, and an Issue certificate button.](https://persephonepunch.github.io/crm-sync-setup/assets/verified-transaction-form.png)

1. **Say what happened** in one plain sentence, such as "Boiler 7 annual inspection passed".
2. **Enter your store or business name.** It appears as stated by you. CRM Sync doesn't check it.
3. **Choose the kind:** General, Inspection, Delivery, Consent captured or License.
4. **Add your reference,** such as an order, site or asset number. This is optional.
5. **Read it once more.** Anyone with the link can read a certificate, and it stays on record. Leave out names, emails and other personal details.
6. **Select Issue certificate.** You get a link and a QR code. If the signature is delayed, it is added within minutes. The certificate is also saved in your account under Licenses and certificates.

## Example: what the other person sees

![A CRM Sync certificate page marked Valid. It shows the store name, kind, reference, issue date, a line saying the certificate is signed twice with Ed25519 and ML-DSA-65, and a QR code.](https://persephonepunch.github.io/crm-sync-setup/assets/pq-certificate-valid.png)
*A demo certificate. [Open it and check it yourself](https://crm-sync.dev/v/006c75f067a7325d8b40ee1ddf2e69f98ba6a689771b3bb2bcfeeed38aa630f9).*

It is signed twice: Ed25519 for today, and ML-DSA-65, the NIST post-quantum standard (FIPS 204), for the future.

## What "Valid" means

| Valid means | Valid doesn't mean |
|---|---|
| It was issued through CRM Sync | CRM Sync checked the business or the event |
| It hasn't changed since it was issued | The statement was true |
| The date and account are the ones recorded at the time | The certificate is a legal notarization |

## Start here

1. Do steps 1 and 2 this week. They cost nothing and reduce the damage from a stolen login.
2. Pick one event that people often dispute.
3. [Get the Verified Transaction Layer](https://www.crm-sync.dev/products/verified-transactions) and issue a certificate for the next one.

## Sources and related

- Google: [December 2026 statement](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- GitHub: [May 2026 incident report](https://github.blog/security/update-on-the-may-2026-github-security-incident/) · [Enterprise Server, the self-hosted version](https://docs.github.com/en/enterprise-server@latest/admin/overview/about-github-enterprise-server) · [Protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · [Code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) · [Secret push protection](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)
- Xano: [Functions](https://docs.xano.com/the-function-stack/functions) · [Security functions](https://docs.xano.com/the-function-stack/functions/security) · [Preconditions](https://docs.xano.com/the-function-stack/functions/utility-functions#precondition) · [Sign-in on endpoints](https://docs.xano.com/building-backend-features/user-authentication-and-user-data)
- NIST: [FIPS 204, ML-DSA](https://csrc.nist.gov/pubs/fips/204/final) · [SP 800-38D, AES-GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
- [Post-Quantum Procedure](https://www.crm-sync.dev/pages/knowledge-base#post-quantum-procedure): NIST dates, and what can be public or private
