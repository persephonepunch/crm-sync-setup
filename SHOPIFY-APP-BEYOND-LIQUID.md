---
title: "You Can't Just Use Liquid: Building a Shopify App with Cloudflare and Xano"
description: "Liquid shows things. It can't keep a secret, enforce a rule or process an event. This page covers what Shopify Shell adds, and maps the parts a Shopify app still needs: a Cloudflare and Xano backend, Shopify Functions, Xano functions, and the OIDC entitlement that decides what an app may do."
canonical: https://persephonepunch.github.io/crm-sync-setup/shopify-app-beyond-liquid.html
category: "Setup"
date: 2026-12-22
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/SHOPIFY-APP-BEYOND-LIQUID.md
licence: CC-BY-4.0
links:
  - "https://www.shopify.com/news/introducing-shell|Introducing Shell (Shopify)"
  - "https://docs.ysl150.com/keys-tokens.pdf|Keys and tokens (PDF)"
  - "https://files.ysl150.com/runbooks/entitlement/|Entitlement runbook"
  - "https://files.ysl150.com/runbooks/saml-iis-oidc/|SAML to OIDC runbook"
tags:
  - shopify
  - xano
  - cloudflare
  - oidc
  - entitlement
  - architecture
keywords:
  - Shopify Shell
  - Shopify Sidekick
  - Shopify app architecture
  - Shopify Functions
  - Xano functions
  - Cloudflare Workers
  - Liquid limitations
  - Beautiful Soup
  - Rust structs
  - Webflow Collection
  - Shopify metaobject
  - Jekyll
  - Model View Controller
  - YAML front matter
  - Progressive disclosure
  - SKILL.md
  - Kubernetes manifest
  - GraphQL Admin API
  - OIDC
  - app entitlement
---
# You can't just use Liquid

**For:** Shopify theme developers moving to apps, and the project managers and analysts deciding between a plugin and an app.

Liquid is good at building pages. Once a store needs more than that, it needs an app with a server behind it.

**PDF:** [Keys and tokens](https://docs.ysl150.com/keys-tokens.pdf). The diagrams from its pages 4 and 5 are shown below.

## What Liquid can't do

| The job | Why Liquid can't do it | What does it |
|---|---|---|
| Keep a secret | Anything a theme sends to the browser can be read by anyone | A server, such as a Cloudflare Worker |
| Enforce a rule | Hiding a button doesn't block the action | A Shopify Function at checkout, or your server |
| Process an event | Liquid runs when a page is requested, not when an order is paid | A webhook, a queue and a Worker |
| Check permission each time | A theme has no trusted record of who may do what | An entitlement check on the server |

### Show and hide isn't security

An `if` rule in a theme decides what a shopper **sees**. It doesn't decide what they can **do**.

| The method | What happens | Is it security? |
|---|---|---|
| Hide it with CSS or JavaScript | It's still in the page. "View source" shows it | No |
| Leave it out with a Liquid `if` | It isn't in that page, but the cart, an app or an API may still allow the action | Not on its own |
| Check on the server, every time | The action is refused, and the refusal can be recorded | Yes |

**Example:** a theme hides wholesale prices from regular shoppers, but still prints them in the page. Anyone can read them.

Liquid also can't follow consent as it changes, or keep proof of it. **Everything a theme sends is public, so the real check has to happen on a server, when the action happens.**

## 1. Shopify Shell

[Shell](https://www.shopify.com/news/introducing-shell) is a new workspace from Shopify, launched on 21 December 2026. You describe what you need, and Shopify's assistant, Sidekick, builds a page, a small app or an automation from your store's data. Shopify calls it an experimental, early product. It's included with every Shopify plan.

[![Shopify Shell open on a store. Sidekick's chat is on the left, the workspace menu is in the middle, and the store's product list is on the right](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-workspace.jpg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-workspace.jpg)

*Shell on the segment-data store: chat on the left, the store on the right.*

**Changes wait in a draft by default.** Here, Sidekick was asked to write search descriptions for 11 products. The bar at the top counts 25 changes, and nothing is live yet.

[![Shell with a blue bar at the top reading Product search descriptions, 25 changes, with a Review button. Sidekick explains what it changed and says nothing is live yet](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-draft.jpg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-draft.jpg)

*The draft: 25 changes, waiting for a person.*

[![Shell's Review before applying screen, listing new metafields with their values, and a Discard draft button](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-review.jpg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-shell-review.jpg)

*The review screen lists each change before it's applied.*

This is the pattern the rest of this page follows: **AI proposes, a person reviews, and only then does it go live.**

### What Shell covers, and what still needs a backend

| The job | Shell | Your own app and backend |
|---|---|---|
| Edit products, write descriptions, build reports | Good fit | More than you need |
| Small internal tools | Good fit, but still experimental | When it becomes essential |
| Permission | Follows each person's Shopify permissions | Also checks consent, purpose and time |
| Data from an ERP or warehouse | Some outside tools can be connected | A queue, a review gate and your own record |
| System of record | Shopify | Xano, or another system you choose |
| Support | No Shopify Support yet | Your own team |

**Shell doesn't replace the backend.** It changes who can build the simple parts, and that leaves more time for the parts that need a server.

## 2. The app folder

For the work Shell doesn't cover, you build an app. The folder holds the settings Shopify reads, the sign-in, and the screens a merchant sees inside the Shopify admin. **It shouldn't hold the business data or the long-running work.**

[![A typical Shopify app folder, csv-ingest-app: configuration files at the top, then Prisma for sessions, app routes for screens and webhooks, a lib folder for calls to Xano and Workers, and components](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-app-filesystem.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-app-filesystem.svg)

*A typical app folder. Select the image for full size, or [open page 5 of the PDF](https://docs.ysl150.com/keys-tokens.pdf#page=5).*

| Part of the folder | What it does |
|---|---|
| `shopify.app.toml` | Scopes, webhooks and URLs, sent to the Dev Dashboard |
| `app/routes/` | Screens in the admin, sign-in, and webhook addresses |
| `app/lib/` | Calls to Xano and to the Workers |
| `prisma/` | Shopify sign-in sessions |
| `.env.example` | The names of the secrets, never their values |

## 3. The Cloudflare and Xano backend

Behind those screens, each part has one job. **Cloudflare is the gate, Xano is the record, and Shopify is the output.**

[![Data flow for a CSV import: the file goes to an ingest Worker and private storage, then to Xano as the system of record with a review gate, then to a sync Worker that holds the token and writes to Shopify, with webhooks returning to Xano](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-app-cloudflare-xano-backend.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-app-cloudflare-xano-backend.svg)

*A product import, from file to store. Select the image for full size, or [open page 4 of the PDF](https://docs.ysl150.com/keys-tokens.pdf#page=4).*

1. **The raw file stays private.** It's checked row by row, and unchanged rows are skipped.
2. **Xano keeps the main record.** A person approves the job before anything is published.
3. **A Worker holds the Shopify token.** It never reaches the browser.
4. **Large jobs use bulk operations.** Smaller ones slow down before Shopify's rate limit.
5. **Webhooks close the loop.** Changes made in Shopify return to Xano.

### No permission, no payload

The sender asks first, over an encrypted connection. It sends the data only after a yes.

| Step | What happens | Answer |
|---|---|---|
| 1. Connect | TLS encrypts the connection | Connected, or not |
| 2. Ask | May I send this, for this purpose? | `200 OK` with a short-lived pass, or `403` refused |
| 3. Send | JSON, within the size and rate the pass allows | `202 Accepted`: received, not finished |
| 4. Check and save | Each record is checked against a schema | Saved, or refused with a reason |

CSV files are still welcome, because ERPs and spreadsheets export them. They're converted to JSON before they go any further.

### When a ZIP code loses its zero

A ZIP code looks like a number, but it's text. If any step treats it as a number, the zero at the front disappears.

| Step | Value |
|---|---|
| The customer's ZIP code | `06880` |
| A spreadsheet or import reads it as a number | `6880` |
| JSON sent as a number | `{"zip": 6880}`, which is valid JSON and a wrong address |
| JSON sent as text | `{"zip": "06880"}`, which is correct |

**The rule: if you'd never do math with it, store it as text.** That covers ZIP codes, barcodes (GTIN and UPC), SKUs, phone numbers, and ERP customer or account numbers.

1. Set the field to text in the import, in Xano and in the schema.
2. Check the shape as well as the type. A US ZIP code is five digits, or five plus four.
3. Refuse a bad value and report the row. Don't guess the missing zero, because `6880` could also be a real postal code in another country.

### From a CSV or Webflow Collection to a typed record

The record can start in a CSV file or a Webflow Collection. Beautiful Soup turns the HTML details into named values, and a Rust struct decides what each value is allowed to be.

[![Diagram of one product moving from a CSV row or a Webflow Collection item, through Beautiful Soup and JSON, into a typed Rust struct. It lists what each type accepts and refuses, and four common mistakes](https://persephonepunch.github.io/crm-sync-setup/assets/csv-webflow-to-rust-struct.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/csv-webflow-to-rust-struct.svg)

*One product at every stage. Select the image for full size.*

- **Fields you depend on get a strict type.** A bad ZIP code, price or barcode is refused, with a reason.
- **New details go in a flexible part.** "Finish: Walnut" is kept without breaking the import. Review new names before you use them.

### One article, four shapes: Webflow, Shopify, GitHub and Rust

The same help article has a different shape in each system. One way to compare them is **Model, View, Controller (MVC)**: the model is the fields, the view is what people see, and the controller decides which one goes where.

| System | Model: the fields | View: the template | Controller: who decides |
|---|---|---|---|
| **Webflow Collection** | Fields set in the Designer | The Collection page, designed on the canvas | Webflow. For anything more, a Worker |
| **Shopify metaobject** | A definition, with a type for each field | A metaobject template, with sections in Liquid | Shopify, from the page address |
| **GitHub Markdown** | YAML at the top of the `.md` file, called front matter | A Jekyll layout, also in Liquid | Jekyll, when the site is built |
| **Rust struct** | The struct | None of its own. The Worker returns HTML or JSON | The Worker's routes |

[![One help article in four systems: a Webflow Collection, a Shopify metaobject, a Rust struct and a GitHub Markdown file built by Jekyll. Each column lists the fields, when they are checked, what happens to a missing value, and how a private article is handled. A timeline runs from Rust, checked earliest, to Jekyll, checked last or never](https://persephonepunch.github.io/crm-sync-setup/assets/kb-four-type-structures.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/kb-four-type-structures.svg)

*The same article in all four, field by field. Select the image for full size, or [open the longer diagram](https://crm-sync.dev/kb/media/docs/kb-type-structures-rma-ladder.svg) with the Xano and Cloudflare side.*

**Jekyll and Shopify themes share a template language.** Shopify wrote Liquid in Ruby, and Jekyll is a Ruby site builder that uses it too. Both are front-end templates: they shape what people see. Neither runs in the browser. Jekyll fills in the template when the site is built, and Shopify does it on its own servers. So the limits in [What Liquid can't do](#what-liquid-cant-do) apply to both.

**Where a bad value is caught:** Shopify checks each field when it's saved, and Rust checks as it reads the data. Webflow checks when an editor saves or publishes. Markdown isn't checked unless your build does it.

### YAML: one format, three readers

YAML is a plain way to write names and values. It only declares something. What happens next depends on who reads it.

[![Three YAML files side by side. Page details in a Markdown file go to Jekyll, which builds the web page. A Kubernetes manifest asking for three copies goes to Kubernetes, which keeps three running. An AI skill's name and description go to an AI model, which uses them to find the right file. None of the three can enforce privacy, image safety or permission](https://persephonepunch.github.io/crm-sync-setup/assets/yaml-three-readers.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/yaml-three-readers.svg)

*Select the image for full size.*

| Who reads it | Where it's written | What it declares | What it can't do |
|---|---|---|---|
| **A site builder**, such as Jekyll | At the top of a `.md` file | The title, category and tags of a page | Keep a page private once the file is in a public repo |
| **Kubernetes** | A manifest, usually a `.yaml` file | How things should be, such as "run three copies". Kubernetes keeps working to match it | Tell you the image is safe. That needs the [build gate](#docker-and-kubernetes-gate-the-build) |
| **An AI model** | At the top of a `.md` file, such as an agent's `SKILL.md` | What the file is about, and when to use it | Give permission, or enforce a rule |

**Where Kubernetes YAML comes in:** at deployment, after the image is built, checked and approved. The manifest names the exact image to run and how many copies. You need it only if you run containers on Kubernetes. Cloudflare Workers use a Wrangler settings file instead.

**For AI, front matter is context.** It works like an index card for a machine: the agent reads the card first, and opens the file only when it needs to.

```yaml
---
name: returns-help
description: Explains how to return an order. Use for questions about returns.
---
```

**This is progressive disclosure.** An agent has limited room for context, so a skill is loaded in three stages:

| Stage | What loads | When | Keep it |
|---|---|---|---|
| **1. The card** | `name` and `description` | At the start, for every skill | About 100 tokens |
| **2. The instructions** | The rest of `SKILL.md` | When a task matches the description | Under 5,000 tokens |
| **3. The details** | Scripts, reference files and templates | Only when a step needs them | One topic in each file |

```text
returns-help/
  SKILL.md                    # stages 1 and 2
  references/refund-rules.md  # stage 3
  scripts/check-order.py      # stage 3
```

**Not loaded doesn't mean private.** The agent can open any file in the folder, so never keep a key or customer data there.

- **A clear description helps the right file get found.** A vague one gets skipped, or used for the wrong question.
- **Context isn't permission.** "Don't share private orders" in a file is a request to the model. The Worker still has to refuse.
- **Review it like code.** Kubernetes acts on a manifest, and a model follows what it reads, so a person should approve changes to either one.
- **Put quotes around codes.** Many YAML readers, including Ruby's, turn `NO` (Norway) into "false" and the ZIP code `01234` into `668`. Write `"NO"` and `"01234"`.

### Rust words, and words that only sound like Rust

| Word | Where it comes from | In plain terms |
|---|---|---|
| **Struct** | Rust | The form: a named set of fields, such as `Product` |
| **Field** | Rust | One box on the form, such as `title` or `zip` |
| **Slice** | Rust | A few items from a list, viewed without copying them, like one page of results |
| **Trait** | Rust | What a type can do, such as "can be validated". It holds no data |
| **Ownership** | Rust | Which part of the code is responsible for a value in memory. It isn't about who owns an order |
| **`Deserialize`, `flatten`** | Serde, a Rust library | Reading JSON into a struct, and keeping fields the struct doesn't name |
| **`extra`** | A field name chosen for this example | Leftover product details, such as "Finish: Walnut". Not related to `extras` below |
| **Claims** | Sign-in tokens (JWT and OIDC) | Who someone is, and who says so |
| **`extras`** | Xano | Facts added to a sign-in token, such as a store number. Never proof of permission |
| **Entitlement** | Access control | What this person may do right now, checked in a live record |

**Can or may?** A trait says what a type *can* do, and Rust checks it once, when the code is compiled. An entitlement says what a person *may* do, and it has to be checked each time.

## 4. Shopify Functions and Xano functions

They share a name, but they do different jobs.

| | Shopify Function | Xano function |
|---|---|---|
| Where it runs | Inside Shopify, at moments such as checkout | On Xano, next to the database |
| What it's for | A quick decision: allow, refuse or discount | Steps that read, check and save records |
| Written in | A language that compiles to WebAssembly. Shopify recommends Rust | Visual steps or XanoScript |
| Can it call other systems? | No, except custom apps on Enterprise stores | Yes |
| Shopify plan | Custom apps need Plus. App Store apps work on any plan | Any |

**How they work together:** Xano decides, a Worker saves the answer to a Shopify metafield, and the Shopify Function reads that metafield at checkout.

[![Map of four places code can run: Liquid theme, Shopify Function, Cloudflare Worker and Xano function. It shows the event path in eight steps, how GraphQL is split, and five common mistakes](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-function-graphql-map.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/shopify-function-graphql-map.svg)

*Where a function runs, and how GraphQL is split. Select the image for full size.*

**Reply first, then work.** Shopify allows five seconds for the whole webhook request. Save the event to a queue, reply `200 OK`, then process it. A 200 means "received", not "finished".

### When Rust, when TypeScript

Start with TypeScript. Move a check to Rust when getting it wrong costs more than building it.

| Use | When | Examples |
|---|---|---|
| **TypeScript** | It connects things, changes often, or the whole team needs to read it | Routes, webhooks, calls to Shopify and Xano, page features |
| **Rust** | A wrong value costs money or exposes data, the input can't be trusted, or the work is heavy | Order limits, signature checks, reading uploaded files, large product feeds |
| **Neither** | It's a rule or a record that people approve | Consent, permissions and prices, kept in Xano |

**They work together.** TypeScript receives the request, Rust checks it, and Xano keeps the record. Leave one way in: if TypeScript can write to Xano without passing the Rust check, the check is optional.

**What TypeScript doesn't check.** Its types are gone once the code runs, so data arriving from outside needs its own check. Rust can check that data as it reads it.

**Rust doesn't make a rule correct.** It catches wrong types and unsafe use of memory. A wrong limit written in Rust is still a wrong limit, so both need the same tests.

**How you load and publish it depends on where you work:**

| | Teams: Webflow and Xano | Individual developer: files and Git |
|---|---|---|
| **TypeScript loads from** | A Lambda step in Xano, or custom code in Webflow | Your files, deployed to a Cloudflare Worker |
| **Rust loads from** | A Worker that a developer builds, and the page calls | Your files, built to WebAssembly for a Worker or the page |
| **Who can publish** | People whose role allows it | You, or anyone who holds your key |
| **What stops a mistake** | A second person | A build that says no |
| **Steps and checklist** | [Team path](https://files.ysl150.com/runbooks/rust-or-typescript/#teams-webflow-and-xano) | [Individual path](https://files.ysl150.com/runbooks/rust-or-typescript/#individual-developer-files-and-git) |

### Docker and Kubernetes: gate the build

Rust and TypeScript are languages. Docker and Kubernetes are infrastructure tools: Docker packs your code into an image, and Kubernetes runs it. By default, neither one asks whether the contents are safe or who approved them, so add a gate between them:

1. **Bring in** packages from your own copy, pinned by digest (the exact fingerprint of a file).
2. **Build** with no production secrets, and with access only to the addresses the build needs.
3. **Check** the image with a scan, and compare its parts list with the last approved one.
4. **Approve and sign** that exact image. The approver is a named person who didn't build it.
5. **Run** only signed images. Kubernetes doesn't check signatures by default, so this has to be added.

**Where Xano helps.** Xano records which packages each build used, holds the release until a person approves it, and keeps the proof. If a package turns out to be bad, it finds every release that used it. It doesn't scan images or run the cluster's checks.

**Why it matters now.** In December 2026, researchers reported that packages uploaded to Ansible Galaxy, a public library, ran code on its servers while they were being imported. The steps to take are in [Docker and Kubernetes: gate the build](https://files.ysl150.com/runbooks/vuln-scan-red-team/#docker-and-kubernetes-gate-the-build).

## 5. The same path for devices

A register, a scanner, a thermostat or a game sends events too. The path is the same: check who sent it, save it, check permission, then record it.

[![Map of four kinds of device: factory machine, household device, game or TV app, and institutional equipment. It shows the data path to your records, the firmware path back to the device, and five common mistakes](https://persephonepunch.github.io/crm-sync-setup/assets/device-data-event-map.svg)](https://persephonepunch.github.io/crm-sync-setup/assets/device-data-event-map.svg)

*Data comes up, firmware goes down, and both are checked. This is an illustration, not a specific product. Select the image for full size.*

## 6. Entitlement: what an app may do

Installing an app isn't the same as giving it permission for everything. Three questions need separate answers:

| Layer | The question | Answered by |
|---|---|---|
| Authentication | Who is this? | OIDC sign-in |
| Authorization | May they do this action? | Roles and relationships |
| **Entitlement** | May this data be used, for this purpose, right now? | A live record, checked on every request |

**OIDC says who someone is. It doesn't say what an app may do.** That comes from the entitlement record, which can be changed or withdrawn without reinstalling anything.

**Where it's defined**

- [Three layers: authentication, authorization, entitlement](https://files.ysl150.com/runbooks/entitlement/#three-layers-authentication-authorization-entitlement): the definitions
- [What changes for apps on the account pages](https://files.ysl150.com/runbooks/entitlement/#what-changes-for-apps-on-the-account-pages): apps and Shopify's OIDC customer accounts
- [Setting and reading extras in Xano](https://files.ysl150.com/runbooks/entitlement/#setting-and-reading-extras-in-xano): carrying the result in a Xano token
- [SAML to OIDC](https://files.ysl150.com/runbooks/saml-iis-oidc/#why-oidc-login-entitlement-and-consent): why sign-in, entitlement and consent belong together
- [Trust with login](https://docs.crm-sync.dev/trust-with-login.html): permissions come from the register, not the install
- [Entitlement strategy](https://docs.crm-sync.dev/entitlement-strategy.html): roles, attributes, rules and AI agents

## Before you build

1. Ask whether Shell can do it. If it can, and it isn't critical, start there.
2. List every secret, and confirm none of them is in the theme.
3. List every rule, and name the server or Function that enforces it.
4. Choose one system of record for each kind of data.
5. Reply to webhooks quickly, and do the work from a queue.
6. Check entitlement when the action happens, not only at sign-in.
7. Confirm the store's plan before you design around a custom Shopify Function.

## Sources

- [Keys and tokens (PDF)](https://docs.ysl150.com/keys-tokens.pdf)
- Shopify Shell: [Introducing Shell](https://www.shopify.com/news/introducing-shell) · [shell.app](https://shell.app/)
- Shopify: [About Shopify Functions](https://shopify.dev/docs/apps/build/functions) · [Function limits](https://shopify.dev/docs/api/functions/latest) · [Webhook deliveries](https://shopify.dev/docs/apps/build/webhooks/verify-deliveries) · [Rate limits](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits)
- Data types: [Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/) · [Serde](https://serde.rs/)
- Templates: [Liquid](https://github.com/Shopify/liquid) · [Liquid in Jekyll](https://jekyllrb.com/docs/liquid/) · [Metaobject templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/metaobject)
- YAML: [Jekyll front matter](https://jekyllrb.com/docs/front-matter/) · [Kubernetes objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) · [Agent Skills format](https://agentskills.io/specification)
- Xano: [Functions](https://docs.xano.com/the-function-stack/functions)
