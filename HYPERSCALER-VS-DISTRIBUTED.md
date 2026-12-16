---
title: "Hyperscaler vs Distributed: Webflow, Xano and Cloudflare Decision Ladders"
description: "Where compute should live, from hyperscalers and GPU neoclouds to edge networks, with CPU, GPU, hyperscaler and neocloud defined, the CoreWeave, Oracle and Nebius supply chain, and the planned Cloudflare and Nebius partnership. Opens with task runners, data bindings, and GPUs as a rented place (CoreWeave, Oracle OCI) versus GPU code compiled from Rust to bytecode. Then the frame-budget origin: how game engines already ration the GPU, why C and C++ renderers such as Flash and SVG parsers forced isolation that Rust and Wasm remove, how Shopify Functions already run Wasm as a security boundary inside checkout, and the Rust path for new work: a Webflow page, a Cloudflare compile and a Xano record. Then the strategy: bind before you allocate, with the cost and security case for running distributed data and AI binding before any GPU is allocated. Then incremental knowledge against general-purpose AI: evidence weighting, ranking, and falling back to a larger token model only when the ranked data can't answer. Then context and data streams that scale by direction before intent is tokenized or vectorized. Then why Kubernetes and VMs limit reach but not what a model may weigh, how AWS, Google Cloud and Azure each control data moving between workloads, what an enterprise has to add on top, and policy management as a service: rules authored in Webflow and Xano, enforced by Cloudflare above every cloud, worked through one order that reaches Salesforce and Klaviyo on AWS, SAP or Dynamics on Azure, Google Ads on Google Cloud and a Shopify Function; and one Worker behind any theme, a Webflow export or a Shopify theme through the App Proxy, with an allowlist that mirrors Kakao Pay's registered domains; a sandbox that restricts outside data before it reaches on-prem; and why an AI strategy is not a JVM: security for AI as permissions as architecture; why a sealed CUDA or Rust bundle repeats the Flash SWF risk, and the data failover, memory gating and recovery that secure AI access in the infrastructure instead; Cloudflare Workers above entitlement, replacing direct IIS-to-SQL access with ReBAC and RuBAC rules enforced on rows in Xano and Rust-checked Webflow design publishes, as AI as a service that scales; IIS and Entra ID escalation risk, and the MX record and DNS zone as part of the WAF perimeter for every namespace reached by ERP, plugins, e-commerce, Google Merchant and Amazon, with a JDA WMS reference architecture, and an encryption policy that travels with the data when it moves from IIS and Azure to Google Cloud or AWS; with the stack and the heap as a model for which data and grants may outlive a call; immutable and dynamic data in KV; claims and extras as layered permissions for people; and why a one-domain consent banner such as OneTrust has to fold into the data design that AI services read. Then two decision ladders, for orchestration and for AI binding, across Webflow, Cloudflare and Xano, plus what each rung does to residency, latency, cost, audit scope and failure modes in enterprise infrastructure."
canonical: https://crm-sync.dev/docs/hyperscaler-vs-distributed
category: "Specs"
date: 2026-10-20
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/HYPERSCALER-VS-DISTRIBUTED.md
licence: CC-BY-4.0
ogImage: https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-og-csb.png
ogImageAlt: "Hyperscaler vs Distributed: task runners, data bindings and two kinds of GPU as challenge, solution and benefit. Jobs with no owner become one runner per path; code that can reach anything becomes bindings declared in config; GPUs rented as a cluster train at scale but the data leaves; portable GPU bytecode keeps small GPU work with the data."
tags:
  - architecture
  - edge
  - xano
  - cloudflare
  - webflow
  - ai
  - infrastructure
keywords:
  - hyperscaler vs edge network
  - CoreWeave vs Cloudflare
  - what is a neocloud
  - CPU vs GPU for AI
  - CoreWeave Oracle OpenAI
  - Cloudflare Nebius partnership
  - AEM Edge Functions Fastly
  - Xano data sovereignty
  - system of record data gating
  - Workers AI binding
  - decision ladder
  - AI weighting
  - retrieval ranking
  - context assembly before tokenization
  - Shopify Functions WebAssembly
  - Wasm sandbox security
  - Rust Wasm Webflow Xano
  - Workers Builds Rust
  - Kubernetes data boundary
  - AWS vs Google Cloud vs Azure data perimeter
  - policy management as a service
  - Cloudflare over hyperscalers
  - sandbox before on-prem
  - least privilege for AI
  - permissions as architecture
---
# Hyperscaler vs Distributed: Webflow, Xano and Cloudflare Decision Ladders

## In short

Most work doesn't need a giant cloud or rented GPUs. Run each job in the smallest, closest place that can do it correctly, and let the system of record, Xano, decide what data may leave.

**Challenge**

- AI makes it tempting to send everything to a big cloud or a rented GPU cluster, and the data leaves your control each time.
- Jobs, keys and data spread across many services, with no single owner and no single list of who may touch what.
- GPUs come from a few suppliers (NVIDIA, then CoreWeave, Oracle and Nebius), so cost and lock-in rise.
- AWS, Google Cloud and Azure each guard data their own way, which leaves gaps for a business that uses more than one.
- Packing AI code into a CUDA or Rust bundle repeats the Flash SWF risk. A sealed package still runs on a large, privileged native runtime, so the package can't be its own security boundary.
- Many AI tools are wired straight into old data paths, such as an IIS app with a direct SQL connection string, and inherit everything that connection can reach.
- An IIS app behind Entra ID sign-in can still escalate through its service account, its app registration or the secrets in `web.config`. A mail record that points at the same server can reveal its address and let traffic go around the WAF.
- Identity and authorization services have been attack surfaces themselves: Entra ID (CVE-2025-55241), Microsoft 365 mail (SoftSeal, Hostile Harbor), Okta, and OpenFGA, the engine behind Okta FGA. None of them can be the only gate.
- Buying a SaaS tool doesn't extend the perimeter. 2FA only decides who gets into a tool like Terraform or a Kubernetes console. Once past it, an attacker can request an "all access" entitlement upgrade and move data in transit between clouds.

**Solution**

- Bind before you allocate: each piece of code gets only the stores and models named in its config, before any GPU is rented.
- Use the lowest rung that works: Webflow for design, Cloudflare at the edge for rules and small models, Xano for the record.
- Call open-weight models through Workers AI first, as PIM Sync does. Rent a dedicated host only for bigger models, and reserve GPUs only for training.
- Write permission rules once in Webflow and Xano, and let Cloudflare enforce them in front of every cloud.
- Strip personal data before anything leaves.
- Secure AI's access to data in the infrastructure, not in the model: data failover that fails closed, memory gating on what a model may keep between calls, and recovery that rebuilds from the record.
- Put Cloudflare Workers above the entitlement layer: no model gets a direct SQL connection, Xano enforces ReBAC and RuBAC rules down to the row, and Webflow theme and design modules are published through a Rust-checked build. That is AI as a service that scales.
- Treat DNS as part of the perimeter: put every namespace (ERP, WMS, plugins, e-commerce, Google Merchant and Amazon) under one domain on Cloudflare, keep the MX records off the web origin, and limit who can edit records.
- When IIS or Azure data has to reach Google Cloud (Merchant Center) or AWS (a WMS), the AI layers stay secure only if the encryption policy travels with the data, so a channel migration never drops the protection.
- Run the same Wasm rules module on GPUs, IoT devices, IP-to-IP links and agent-to-agent calls, over mutual TLS with each peer's key hash pinned, and still check consent, mandate and idempotency on every message.
- Build once on the connected stack (Webflow, Shopify, Xano, one Worker) and ship every other surface (PWA, Tauri desktop, Android, Unity) as a thin wrapper that holds no secrets and no logic.
- Treat revenue feeds (WMS stock to Amazon ASINs, JSON product data to Google Merchant) as per-event, just-in-time state with an idempotency key and resolved consent on every send, not as batches through a middleware licence or a single JVM moving EDI.
- Make sign-in and the terms and consent form the revenue interface, not the Thank you page: record revenue server-side from the paid order, once per order ID, only under recorded consent, instead of paying for Thank you page views and page-based Floodlight values.
- Keep the relationship graph first-party: a Zanzibar-style check on your own record rather than Okta FGA, and build Google and Vertex AI audiences from Shopify-signed-in, consented customers instead of buying third-party data.
- Keep high-value events private across the supply chain: shared, signed events carry processor tokens, pointers and keyed pseudonymous IDs, never card, health or raw personal data, and each partner gets its own redacted view.
- Run consent as a ledger the business owns: append every choice from every channel to a hash chain at the edge, read posture from it everywhere, and erase a person by tombstoning and de-linking, with the erasure recorded in the chain, which a public blockchain can't do.
- Publish files from an allow-list of MIME types decided by the server, with permitted elements and metadata fields named per kind, refused rather than rewritten.
- Keep AI evaluation sets, outputs and checkpoints in R2, which charges no egress, so evals can run on Nebius GPUs, Workers AI or a review tool without a transfer bill each time.
- Publish machine rule definitions (security.txt, robots.txt, nofollow and noindex, the JWKS, Terraform configuration) only from the DDoS-protected boundary, through the same two-person gate as code.
- Define the perimeter by grants, not purchases: every SaaS tool is a subject with caps in Xano, and any entitlement upgrade (a new IAM binding, a Kubernetes RBAC verb, new cloud credentials) needs two-person approval and a ledger row.

**Entitlement first:** read the [Entitlement Strategy](https://crm-sync.dev/docs/entitlement-strategy) knowledge base entry for RBAC, ABAC, RuBAC and permissions for AI agents, and the [Entitlement Runbook](https://files.ysl150.com/runbooks/entitlement/) to put them in place.
**For:** teams choosing where logic, data and models run when the front end is Webflow, the edge is Cloudflare and the system of record is Xano.
**Premise:** you don't pick a hyperscaler *or* an edge network. You pick, for each decision, the lowest rung that can make it correctly.
**Companions:** [The AI ladder](https://persephonepunch.github.io/crm-sync-setup/ai-ladder-escalation-and-mandates.html) for escalation and mandates; [Why Xano is the runtime as a service](https://persephonepunch.github.io/crm-sync-setup/why-xano-runtime-as-a-service.html); [Process Management Guide](https://persephonepunch.github.io/crm-sync-setup/process-management.html) for the Webflow, Xano, Cloudflare and Shopify data layer; [Render and Runtime dictionary](https://persephonepunch.github.io/crm-sync-setup/render-runtime-dictionary.html) for terms; [Entitlement Runbook](https://files.ysl150.com/runbooks/entitlement/) for entitlement as the priority baseline in an enterprise with AI management.
**Download:** diagrams as image or PDF: challenge, solution, benefit ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.pdf)) · the frame-budget origin ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.pdf)) · bind before you allocate ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.pdf)) · incremental knowledge and AI weighting ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.pdf)) · directional streams ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.pdf)) · the thread ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.pdf)) · the two ladders ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.pdf)) · the system-of-record gate ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.pdf)) · media, 3D render and the GPU ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.pdf)) · one content shape, five models ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.pdf)) · rings of business logic and security enforcement ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.pdf)) · Cloudflare passdown ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.pdf)) · business to infrastructure fanout ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.pdf)) · two-person release ([image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.jpg), [PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.pdf)).

## Challenge, solution, benefit

![Task runners, data bindings and two kinds of GPU, in four rows. Task runner: jobs with no owner, spread across crons, webhooks and queue consumers, become one runner per path (a Worker cron and queues at the edge, Xano tasks for the record, idempotency keys), so every job has an owner, a retry policy and a log. Data binding: code that can reach any store becomes bindings declared in config (env.KV, env.DB, env.AI and one Xano endpoint), so the config is the access list. GPU as a place: scarce GPUs are rented as clusters from CoreWeave or Oracle OCI, running NVIDIA-only code such as CUDA and PTX, giving training at scale while the data leaves your boundary. GPU on the device: small GPU work sent away to a cluster becomes portable SPIR-V bytecode run through wgpu on any GPU, written in Rust or another shader language, so small GPU work stays with the data. Rows 3 and 4 split GPU work by size; they don't compete.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.svg) (1600 × 744) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-csb.pdf).*

Read each row left to right. Rows 1 and 2 decide **who may run and what it may touch**. Rows 3 and 4 decide **whether the data goes to the GPU, or the GPU code goes to the data**. They split GPU work by size rather than competing for the same job: training and large models need a rented cluster, while previews, real-time 3D and upscaling can run on the GPU the person already has. Neither row is the goal. The goal is the gate described below, and both kinds of GPU sit under it.

### Six definitions

| Term | What it is | In this stack | Where it sits on the spectrum |
|---|---|---|---|
| **CPU** (central processing unit) | The general-purpose processor in every server, phone and laptop. A few powerful cores that run steps one after another and handle branching logic well: route a request, check a permission, price a cart. In business terms, a small team of senior clerks who can handle any form, one at a time. | Every Cloudflare Worker, every Xano Function and Lambda, the consent gate and the whole web stack. Most requests in this article never need anything else. | Everywhere: the device, the edge and the system of record. |
| **GPU** (graphics processing unit) | A processor with thousands of simple cores that do the same arithmetic on lots of data at once. Built for graphics, now the engine of AI, because training and running a model is mostly multiplying large tables of numbers. In business terms, a stadium of people with calculators, all doing the same sum on different rows. | Model inference through Workers AI, rendering and 3D on the person's device, and training or large models on rented clusters (the two GPU rows below). | Both ends: on the device for small work, in a rented cluster for large work. |
| **Task runner** | The thing that starts a job, retries it and records the result, as opposed to the code the job runs. | Worker cron triggers and Queues for edge jobs; Xano background tasks for jobs that change the record. Each job carries an idempotency key, so a retry can't apply twice. | Either end. Run it where the data the job changes lives. |
| **Data binding** | A named handle to a resource, declared in configuration and handed to the code at runtime. The code can only reach what is bound; there is no URL or credential to copy. | Cloudflare bindings (`env.KV`, `env.DB`, `env.R2`, `env.AI`, a Durable Object namespace) in `wrangler.toml`; Xano endpoints reached through one bound service. | Edge. The binding list is the security boundary. |
| **GPU as a place** (CoreWeave, Oracle OCI) | GPUs you rent by the cluster. CoreWeave is a neocloud that sells little else; Oracle Cloud Infrastructure is a hyperscaler whose Superclusters link tens of thousands of NVIDIA GPUs over RDMA. Code for them is usually NVIDIA-only: CUDA, or PTX, which Rust can also target through Rust CUDA. | Rung 4 of the AI ladder: training, fine-tuning, self-hosted large models. | Centralized. The data travels to the GPU, so residency and egress are part of every job. |
| **GPU on the device** (portable GPU bytecode) | GPU programs compiled to SPIR-V, a portable bytecode that wgpu translates for any Vulkan, Metal or DirectX GPU. Rust (through rust-gpu) is one source language; GLSL, HLSL and WGSL also compile to it. | Kernels shipped with the application: in a native app, on your own server or, after translation to WGSL, in a browser through WebGPU. | The device, at the far distributed end, past the edge. The data stays where it already is. |

**What portable GPU bytecode does and doesn't buy.** SPIR-V is to a GPU roughly what WebAssembly is to a CPU: one compiled artifact, many targets. That makes *small* parallel work portable, such as image transforms, embeddings or physics, and lets it run on the user's own device, so the data never leaves. It doesn't make a phone into a training cluster, and three limits apply:

- **Maturity.** rust-gpu calls itself early-stage and not yet production-ready. Shader languages that already compile to SPIR-V are the safer route today.
- **Browsers take WGSL, not SPIR-V.** WebGPU in a browser accepts only WGSL, so SPIR-V has to be translated first (wgpu's naga translator does this).
- **The edge has no GPU for your code.** Cloudflare Workers run Rust as WebAssembly on CPUs. Workers AI runs Cloudflare's model catalogue on its GPUs, but you can't upload your own kernels to it. GPU bytecode belongs on the device, a server or a rented cluster, not inside a Worker.

**In business terms: SPIR-V is the `.wasm` of the GPU.** The pipeline has the same shape as the Rust-to-Wasm path below: write in a source language, compile once to a portable file, and let each platform do the last step for its own hardware.

| GPU layer | What it is | The Rust-to-Wasm parallel |
|---|---|---|
| Rust (rust-gpu), GLSL, HLSL, WGSL | The source languages teams write in | Rust or TypeScript source |
| rust-gpu, glslang, DXC, naga | The compilers | Trunk and wasm-bindgen |
| **SPIR-V** | The portable program, owned by no single vendor | The `.wasm` file |
| **wgpu** | The runtime adapter. Each time the app runs, it finds the GPU, translates the program for it, and hands it work and data | The Workers runtime, or a browser |
| Vulkan, Metal, DirectX | The platform APIs. Only Vulkan runs SPIR-V directly; for Metal and DirectX, naga translates first | The browser engines: V8, WebKit |
| **Driver** | Vendor software on the operating system. It does the final compile into the chip's own instructions | The engine's JIT compiler |
| **Firmware** | Vendor software on the chip itself, such as NVIDIA's GSP firmware and VBIOS. It schedules work, manages power and enforces memory isolation | CPU microcode and BIOS |
| **GPU** | The silicon | The CPU |

The data doesn't travel inside the program. It moves separately, into *buffers*, and the result lands in a *render target*: the frame, or viewport, the person sees. The program is the recipe; the buffers are the ingredients.

**Below every sandbox: firmware and drivers.** The bottom two software layers belong to the vendor and run beneath anything you build. wgpu's validation and Rust's memory safety protect the layers above them; a flaw in a driver or in firmware can only be fixed by a vendor patch. The NVIDIA container escape, explained in the neocloud section below, was in the Container Toolkit, not the firmware, but the lesson is the same: the fix is the vendor's to ship, and your job is to know you need it.

**The MPN: the part number that ties a GPU to its patches.** An MPN (manufacturer part number) names the exact hardware model, the same way it names a product in a PIM. On a GPU it is the join key between the physical card and everything the vendor publishes about it: which driver and firmware branches support it, which security bulletins apply, and when it reaches end of life. Vendor bulletins list affected product families and software versions, so the MPN is how you find out which of them is yours.

- **Inventory each GPU you run or rent** as a record: MPN, firmware version, driver version and container toolkit version. A bulletin then becomes a query, not a hunt.
- **Ask a neocloud for the same record.** On rented capacity you can't read the firmware yourself, so the MPN, firmware and driver versions, and the patch window belong in the contract and its audit rights.
- **Don't collect it from people's devices.** On the device rung the GPU model is a fingerprinting signal. WebGPU deliberately gives a page only coarse adapter information, so code there should adapt to what the adapter can do, not to its part number.

**Optimizing the bytecode: a frame for a person, or throughput for a model.** The same compile step serves two very different customers, and each is optimized for a different finish line.

| | Browser render, for people | AI work, for models |
|---|---|---|
| The goal | Every frame on time: about 16.7 ms at 60 Hz. A missed frame is a visible stutter | The most results per dollar and per watt: inferences, tokens or embeddings per second |
| What gets optimized | Size and startup. Shrink the Wasm (`opt-level = "z"`, `wasm-opt`; the demo build in this article is 32 KB), compile while downloading, keep shaders small, and prepare pipelines before the first frame | Math and memory. Lower precision (FP16, INT8), fused kernels that make one pass over the data instead of several, memory layouts that keep the GPU fed, and large batches |
| Precision | An eye can't see a one-bit color error, so 8 bits per channel is enough | Models often tolerate lower precision too, but it changes outputs, so every reduction is measured against a reference |
| Where the final compile happens | On the person's device, at load time, for whatever GPU is there | Usually ahead of time, for one known GPU: an NVIDIA TensorRT engine, for example, is built for a specific GPU model and software version |
| Portability vs peak speed | Portable first: one Wasm or WGSL file for every device | Peak speed first: CUDA and per-GPU engines, which tie the work to one vendor |
| What "done" means | The page looks right and feels smooth to a person | The output matches the reference within a set tolerance |
| The security risk | Untrusted code from the web running on someone's device, so the browser validates and sandboxes it | The data. The optimized kernels are native and privileged, and a model reads what a person never sees, such as hidden SVG text |

In business terms: a browser render is a print shop making one poster while the customer waits, so speed to the first copy and a small file matter most. AI work is a factory line producing a million units, so the cost per unit matters most, and the line is retooled for one specific machine.

Three rules follow for this stack:

- **Bytecode for people ships small and portable, to the device.** Wasm and WGSL, budgeted like a frame, with nothing personal leaving the device.
- **Bytecode for models is compiled per GPU, on the top rung, and tracked by part number.** An engine built for one GPU model and driver must be rebuilt when either changes, which is one more reason to keep the MPN, firmware and driver record above.
- **Small models can use the people path.** Runtimes such as ONNX Runtime Web run a model in the browser through WebGPU or Wasm. It is slower than a tuned server engine but portable, and the data stays on the device, which is often the better trade for personal data.

## The frame-budget origin

The GPU started out rationed. NVIDIA was founded in 1993 to make 3D graphics for games, and a game engine has a fixed budget, about 16.6 ms per frame at 60 frames per second, on whatever GPU the player happens to own. It can't buy more GPU, so it removes everything it doesn't need before it shades a single pixel. Data-center AI dropped that discipline, reserving GPUs by contract before demand was known. "Bind before you allocate" brings it back.

![The frame-budget origin. Two paired pipelines. Game engine, on a 16.6 ms frame budget: frame budget, culling, level of detail, streaming and mipmaps, batching, the player's GPU, and a render farm only for cinematics and lightmaps. Bind before you allocate, on a GPU and token budget: GPU budget, the gate, rank then fall back, edge cache, queues, device first, and a rented GPU cluster only for what is left. Renderers: Flash Player in C++ is replaced by Ruffle in Rust compiled to Wasm; SVG renderers in C by librsvg in Rust and resvg; ImageMagick in C by Rust image decoders that can run as Wasm at the edge; a native renderer isolated in a cluster pod becomes a safe renderer moved to the device or edge. Compile once, render cheap: Rust source is optimized at build into a compact Wasm bundle, compiled while it downloads, and run without JIT warm-up or GC pauses, with WebGPU for the GPU part. Timeline: 1993 NVIDIA founded for 3D games; 1999 GeForce 256 sold as the first GPU; 2006 to 2007 CUDA; 2012 AlexNet trained on two gaming cards; late 2010s mining GPUs turn into GPU clouds; 2020s GPUs reserved by contract.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.svg) (1600 × 1186) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-frame.pdf).*

| Game engine, under a frame budget | Bind before you allocate, under a GPU budget |
|---|---|
| **Frame budget**: 16.6 ms is fixed, and the work fits the budget | **GPU and token budget**: context assembly caps what reaches a model |
| **Culling**: off-screen or hidden objects are never drawn | **The gate**: ineligible or unconsented data is never sent |
| **Level of detail**: distant objects get simpler meshes | **Rank, then fall back**: a small model first, a larger token model only below the threshold |
| **Streaming and mipmaps**: reuse loaded textures at the size needed | **Edge cache**: reuse answers and transforms, after the gate |
| **Batching**: group draw calls so the GPU isn't interrupted | **Queues and task runners**: group jobs per subject and region |
| **The player's GPU** renders the frame | **Device first**: previews and real-time 3D stay on the person's device |
| **Render farm**: only cinematics and lightmaps that can't be real-time | **Rented GPU cluster**: only what is left after the funnel |

**How the GPU left the player's desk.** NVIDIA sold the GeForce 256 in 1999 as the first "GPU". CUDA (2006–07) opened the same parallel hardware to any workload. AlexNet, the 2012 network that started modern deep learning, was trained on two gaming cards. GPUs bought for crypto mining later became the stock of the first GPU clouds. Each step moved the GPU further from the person who owned it and closer to a balance sheet that has to borrow to buy it.

### The renderers: C and C++ parsers, and what Rust fixes

The renderers that sit next to the GPU have their own history, and most of it was written in C and C++. Those languages leave memory management to the programmer, so a crafted file can overflow a buffer and run code. Microsoft and the Chromium project have each reported that about 70% of their serious security bugs are memory-safety bugs.

| C or C++ renderer | What went wrong | Rust replacement | What changes |
|---|---|---|---|
| **Flash Player** (C++) | A browser plugin that parsed untrusted SWF files, with years of exploits; Adobe ended it on 31 December 2020 | **Ruffle**, a Flash emulator in Rust compiled to WebAssembly | The same SWF files play inside the browser's sandbox, with memory safety |
| **SVG renderers** in C | librsvg began in C; a crafted SVG could reach memory bugs in the parser | **librsvg**, rewritten in Rust, and **resvg** | Memory-safety bugs are designed out of the parser and renderer |
| **ImageMagick** (C) | Hundreds of format coders; ImageTragick in 2016 | Rust image decoders | Memory-safe decoding that can run as Wasm inside a Worker |

This is an allocation point, not only a security one. A C renderer that parses untrusted files has to be isolated: a locked-down pod in a cluster, far from the data and paid for separately. A memory-safe renderer can run on the device or at the edge, next to the data. Safety moves the render to the left of the spectrum, which is where "bind before you allocate" wants it. Rust removes memory-safety bugs; it doesn't remove logic bugs, and code marked `unsafe` still needs review. See [SVG, Rust and Elm: the security gaps](https://persephonepunch.github.io/crm-sync-setup/svg-rust-elm-security-gaps.html) for the wider picture.

#### Worked example: a Flash 3D image wall, rebuilt for TV, phone and DeX

A Flash component from the plugin era drew a curved 3D wall of image tiles that you could pan, tilt and zoom. When Flash ended, there were two ways to keep it:

| Route | How | When it fits |
|---|---|---|
| **Emulate** | Play the original SWF in Ruffle, Rust compiled to Wasm, inside the browser sandbox | An archive you can't or won't change: the file stays as it was, now memory-safe |
| **Rewrite** | Carry the design over and rebuild it with what browsers already have | A design you own and want on new screens, with new features |

This wall was rewritten. The layout settings came straight from the Flash component's defaults: three rows, the wall's curve radius, the starting zoom and the zoom limits. The rendering is CSS 3D transforms (`perspective` and `preserve-3d`), eased by `requestAnimationFrame`, in one HTML page of about 39 KB. There's no plugin, no Wasm bundle and no framework.

| Where it runs | How | Where it sits on the spectrum |
|---|---|---|
| **The 3D render** | The browser composites the transformed tiles on the device's own GPU | GPU on the device. No render server, no GPU rental |
| **The page** | Static files served by a Cloudflare Worker | The edge: delivery only, no compute per frame |
| **TV, phone and Samsung DeX** | The same page, packaged as a Samsung TV (Tizen) app and as an Android app (a Capacitor wrapper) that also runs on a DeX desktop | The device: one page, three screens, no second codebase |
| **Remote-control favorites** | A phone pairs with the TV by a short code held in Workers KV; the household's favorites are saved in a Xano record keyed by a hashed secret | A microservice-sized request: small, labeled, checked, done |

In business terms: the old wall was a display built into one shop's walls, and the plugin it depended on was condemned. Instead of renting a warehouse to keep it running, the design was copied onto a lightweight stand that every customer's own screen can hold. The only thing that travels is a short list of favorites.

What it shows for this article:

- **Nothing went to a hyperscaler GPU or a neocloud.** No transcoding, no render farm and no model. A 3D interface that once needed a privileged C++ plugin now needs only the GPU the viewer already has.
- **Safety and allocation moved together.** Retiring the native plugin removed the isolation problem, and the render moved to the left of the spectrum: onto the device, next to the person.
- **The data that leaves the device is a favorites list,** keyed by a hash. It isn't a profile, and it isn't viewing history.
- **One limit is the platform's, not the code's.** In DeX, an app that forces fullscreen moves to the phone screen and covers the touchpad, so the wall never requests it. Test each screen; don't assume a phone build behaves like a desktop one.

### Compile once, render cheap: the Wasm bundle

A WebAssembly bundle moves work from every run to a single build:

1. **Optimized at build.** A release build with link-time optimization, then `wasm-opt`, is paid for once, by the developer, not on every page load or request.
2. **A size budget, like a frame budget.** The bundle is downloaded before it runs, so it gets a budget. Split it, and load what isn't needed on first render later.
3. **Streamed compile.** Browsers compile WebAssembly while it is still downloading, and decoding it is faster than parsing the equivalent JavaScript.
4. **Predictable runtime.** Rust compiled to Wasm has no garbage collector and no JIT warm-up, so a frame or a request costs the same the first time as the hundredth.

The limits: Wasm reaches the DOM and the GPU only through JavaScript bindings (WebGPU for the GPU, which is how wgpu runs in a browser), a large bundle can cost more to download than it saves at runtime, and Workers cap bundle size. Measure the bundle like a frame: if it doesn't fit, it isn't done.

### Shopify Functions: Wasm as a checkout security boundary

Shopify already runs this model in production, inside cart and checkout. A Shopify Function is a WebAssembly module that Shopify runs for discount, delivery, payment and validation logic, in place of the Ruby Scripts that came before it. The format is what makes it safe to run third-party code on the path where money changes hands:

| Wasm property | What Shopify enforces | Security benefit |
|---|---|---|
| **No ambient access** | The module reads its input only through imported API functions and returns operations. No filesystem; no network, except a fetch target limited to custom apps on Enterprise stores, where Shopify makes the HTTP call on the function's behalf | The code has no outbound path of its own, so it can't send cart or customer data anywhere, and a prompt or payload injected into the cart has nowhere to go |
| **Declared input** | An input query names the fields the function receives | Data minimisation by schema: a field not in the query never reaches the code. This is the gate's redaction, done by Shopify |
| **Deterministic** | No randomness and no clock | The same input gives the same output, so a decision can be replayed for audit, and there is no timing channel to probe |
| **Hard budget** | 256 kB binary, 10,000 kB linear memory, 512 kB stack, and for carts up to 200 lines, 11 million instructions, 128 kB input and 20 kB output | A runaway or hostile module is stopped by an instruction count, not a timeout, so one bad function can't stall checkout for everyone |
| **No URL** | Shopify Functions are never invoked directly by URL | There is no public endpoint to scan, authenticate or rate-limit |
| **Server-side** | The module runs on Shopify, not in the browser | A price computed in the browser can be edited in the browser; a price computed in a Function can't |

This is bind before you allocate, at checkout scale: Shopify sizes the sandbox, the function reads only the fields it declared, decides, and hands back operations for Shopify to apply. Nothing is allocated to it beyond the budget, and nothing leaves it.

The limits: Wasm isolates the function, it doesn't make the function correct; a wrong discount rule is applied to every cart, so test it like any other release. Shopify strongly recommends Rust, because a JavaScript Function carries a JavaScript engine inside its module and spends the instruction budget faster, which is how large carts fail. Custom apps that use the Function APIs need Shopify Plus. See [October 1: script tags, Functions, the cart](https://www.crm-sync.dev/pages/knowledge-base#shopify-october-1-scripts-cart-catalog) for the migration and the language choice.

### Shopify apps: where the Wasm sits, the security rules, and the deprecation calendar

**The Wasm bundle is one slot in a Shopify app, not the whole app layer.** A Shopify app has several parts, and only Shopify Functions run as Wasm:

| Part of a Shopify app | Where it runs | What it's made of |
|---|---|---|
| **Shopify Functions** | Shopify's servers, during cart and checkout | **Wasm**, compiled from Rust, or from JavaScript through Javy. Deterministic, no network, hard limits. Discounts, delivery and payment rules, validation, bundles |
| Checkout and customer account UI extensions | The buyer's browser, in a sandboxed Web Worker | JavaScript or TypeScript drawing Shopify's own components. Not Wasm |
| Theme app extensions (app blocks and app embeds) | The storefront theme, turned on by the merchant in the theme editor | Liquid, JavaScript and CSS |
| Web pixels | A sandbox on the storefront and checkout, gated by the customer's privacy choices | JavaScript, for analytics and conversion events only |
| Embedded admin app | An iframe in the Shopify admin, using App Bridge and session tokens | Your web app, hosted wherever you choose |
| App backend: webhooks, App Proxy, APIs | Your own servers, such as a Worker in front of Xano | Any language |

The same Rust source can build two different artifacts: a **Shopify Function**, Wasm on Shopify's servers that decides prices and rules, and a **browser bundle**, Wasm on the device that draws and computes on the page. The browser bundle reaches a storefront through an app embed block or through the App Proxy described below. It runs like any page script; it gets neither the Function's checkout privileges nor its limits.

**The security rules a public app must meet.** These are Shopify's App Store requirements and data rules, and each one is permissions as architecture:

| Rule | What Shopify requires | What it binds |
|---|---|---|
| Encryption in transit | A valid TLS certificate; all traffic between client and app server encrypted, with no certificate errors (requirement 3.1.1) | The wire |
| Least-privilege scopes | Request only the access scopes the app needs, and be ready to justify them; sensitive scopes such as `read_all_orders` need approval (3.2) | What the app may reach |
| OAuth first | Authorize through OAuth immediately on install and on reinstall, before any other step (2.3) | Who granted the access |
| Session tokens | Embedded apps authenticate with session tokens, without third-party cookies or local storage (1.1.1) | Each admin request |
| Mandatory compliance webhooks | Subscribe to `customers/data_request`, `customers/redact` and `shop/redact`; answer with a 2xx, reject a bad HMAC with `401`, and complete the action within 30 days, even if the app stores no personal data | Data subject rights |
| Protected customer data | Level 1 for any customer data: minimize, encrypt at rest and in transit, set retention. Level 2 adds name, address, email and phone: encrypted backups, limited staff access, access logs that are reviewed, and data protection reviews if selected | Personal fields, field by field |
| Current APIs only | New public apps must use the GraphQL Admin API (since 1 April 2025); an app using APIs deprecated within 90 days can't be submitted | Time: no new code on a dying surface |

In this architecture the Worker carries most of these rules once, for every theme: it checks the App Proxy HMAC, holds the session, answers the compliance webhooks and routes them to the subject's home Xano instance, and Xano's ledger records that each request was completed within 30 days.

**Delisting.** Shopify publishes one automatic rule, in its API versioning policy: "If your app continues to use unsupported resources after the upgrade deadline, it's delisted from the Shopify App Store." Merchants are also blocked from installing it for at least seven days, and see warnings in the admin until seven days after the last use of an unsupported resource. The Partner Dashboard's API health report lists which calls need changing. Shopify doesn't publish an inactivity or install-count rule. Beyond the versioning rule, its requirements say the review team may reject an app at its discretion, and that breaking the rules can lead to "removal of reviews, demotion or delisting of your app, or termination of your Partner account" (requirement 1.3). An app whose core functionality has changed since it was listed must be resubmitted for a full review. Developers report delistings after missing the response window on a Shopify governance email, and in some cases every app under the same Partner account was delisted at once. Those reports are anecdotal, but the pattern is familiar: one account is one perimeter. Three practices follow:

- **Give the Partner account a named owner and a response deadline** shorter than Shopify's, and route Shopify's review and governance emails to a shared inbox, not one person.
- **Keep the listing true.** Re-check the listing against the app before each release, so the claims and the scopes match what the app does.
- **Don't let the app hold the data.** If the listing goes down, merchants lose the app's interface, not their records: the system of record stays in Xano, and the Worker can serve a merchant directly while the listing is restored.

**Case: the October 2026 checkout hijack.** Between 10 and 14 October 2026, attackers used a few third-party Shopify apps to send some shoppers to fake payment pages. Shopify's own checkout wasn't breached; what the apps sent to stores was changed.

- **Hulk Product Options.** The app's script loaded from Shopify's CDN, then fetched its configuration from the developer's own API. One field, `advanced_users.custom_js`, was meant to hold custom JavaScript, and it had been replaced with about 22.7 KB of attack code. The code attached a handler to the checkout button, sent the shopper once to a lookalike domain that collected card and billing details, then passed them on to the real checkout, so the order looked normal in the admin. Shopify temporarily disabled the app's theme extension.
- **Selleasy.** Its developer, Logbase, said an unauthorized party reached one of its internal tools and added a script to store settings, live from 07:47 to 15:00 UTC on 13 October.
- **Swym Wishlist Plus** was named by merchants. Swym hasn't confirmed it, and one report says a value meant to be a plain text label carried HTML with an event handler. The three apps were reported missing from the App Store afterwards.

The review checked the code the app shipped; it couldn't check what that code fetched later. Remote configuration can change without a release, which is why it is useful, and that is also why a compromised configuration system reaches every store that reads it. In this article's terms the slot was the right shape, but the gate was missing on the app's own config path:

| The question | What went wrong | The rule in this design |
|---|---|---|
| What runs first? | Reviewed code, delivered from Shopify's CDN | Keep it. App embeds are visible and can be switched off |
| What does it fetch afterwards? | Unsigned configuration from the developer's API | Sign config bundles and verify them before applying, like the policy bundle; deny on a bad or stale signature |
| How is that content handled? | A data field executed as code | No code fields in remote configuration. Insert text with `textContent`, never `innerHTML` |
| Who can change it? | An internal tool that reached many stores at once | Two-person approval and an audit log for any change that reaches more than one store |
| Where can checkout go? | Off-domain, to a lookalike | Checkout links are built only from allowlisted origins, and a synthetic test fails on any off-domain redirect |

**Was it linked to the deprecation calendar? No public evidence says so, and the facts point the other way.** Hulk Product Options was already on the approved slot: its script loaded from Shopify's CDN, and Shopify responded by disabling the app's theme extension, which is the app-embed route the calendar moves apps toward, not a deprecated script tag. The attack used no deprecated feature; it came through the app's own configuration feed. The dates don't connect either: the exploit began on 10 October, nine days after the 1 October script-tag freeze, which doesn't apply to app embeds, and six days before API version 2025-10 retired on 16 October. HulkApps has said only that "an exploit on October 10 introduced unauthorized configurations." The apps' later removal from the App Store most likely followed the breach, though neither Shopify nor the developers have said why.

So the calendar and the breach answer different questions. The calendar fixes *how app code gets onto the page*: through a slot the merchant can see and switch off. It doesn't govern *what that code fetches once it's running*. Migrating to app embeds is necessary, and it isn't sufficient; the configuration path needs its own gate.

**The same gap applies to any executable, and most of all to firmware.** A review, a scan or a signature proves what was delivered at one moment. What matters is what runs later, and what it loads after the check. The NVIDIA container escape was this gap at a smaller scale: a time-of-check, time-of-use flaw.

| Executable | Checked when | What can change after the check | The gate |
|---|---|---|---|
| Shopify app embed | At App Store review | The configuration it fetches at runtime | Signed configuration, no code fields |
| Browser Wasm bundle | At build | Anything it fetches or is told to load | A content security policy that allowlists where it may connect |
| Shopify Function | At every deploy | Nothing: no network, declared input only | Already gated. This is the model the others aim for |
| Container image | At build and scan | A tag that points to a new image; what the runtime mounts into it | Pin images by digest, sign them, and keep the GPU toolkit patched |
| Driver and firmware | Signed by the vendor at release | The update channel, its configuration, and anything below the operating system | Accept only signed images, verify at boot, attest the device, roll out in stages |

Firmware is the hardest case. It runs below every sandbox in this article, survives a reinstall of the operating system, and few tools can inspect it. One firmware image ships to every unit of a part number, so a bad update reaches the whole fleet at once: the castle vault again. A signature doesn't settle it either. If the vendor's update channel is compromised, the malicious update arrives signed, as in the 2019 ShadowHammer attack on ASUS's Live Update tool. The defenses are the same rules applied lower down: an inventory by MPN and firmware version, updates only from the vendor's channel and rolled out in stages, measured boot, and device attestation where the hardware offers it. On rented GPUs, NVIDIA's attestation for confidential computing lets a job check what it is running on before it receives data.

**What a remote load through Cloudflare protects, and what CORS doesn't.** Everything in the Hulk attack was visible in the browser. The app's script, on every storefront, called `productoption.hulkapps.com/api/v2/store/get_all_relationships` and ran whatever came back in `advanced_users.custom_js`. That visibility is how a developer found the attack in the browser's developer tools, and it is also why it worked: the page trusted a third-party endpoint to send code, and nothing between the two checked it.

**Hard-code nothing in the theme you wouldn't publish.** Whatever a client-side render needs is readable by anyone: the theme's Liquid output, its JavaScript, app embed settings, and every network call the page makes. Never put these in a theme: API keys or tokens (other than ones designed to be public, such as a Storefront API token with read-only scopes), internal tool or admin URLs, third-party configuration endpoints keyed by shop domain, pricing or discount logic (that belongs in a Function), or switches that unlock behavior. The theme should carry only a proxy path, a version number, a content hash and public IDs.

**Load remote code and configuration through the Worker, not straight from a vendor.** The page calls the store's own App Proxy path. Shopify signs the request; the Worker verifies the HMAC, fetches the configuration from Xano with a server-side secret, checks its signature, keeps only the fields the schema allows, and returns data, never code. Wasm and JavaScript bundles are named by version, served immutable, and pinned in the theme by hash.

```html
<!-- In the theme: a path, a version and a hash. Nothing secret. -->
<script type="module">
  const cfg = await (await fetch("/apps/crm/config?v=42")).json(); // App Proxy: same origin, signed by Shopify
  const { instance } = await WebAssembly.instantiateStreaming(
    fetch("https://assets.example.com/app-42.wasm", { integrity: "sha384-..." }), {} // bytes must match
  );
  document.querySelector("#option-label").textContent = cfg.label; // text, never innerHTML
</script>
```

```js
// In the Worker, behind the App Proxy: data fields only, whatever the source contains.
const ALLOWED = ["label", "badge", "max_options"];
if (!(await verifyAppProxy(url, env.SHOPIFY_APP_SECRET))) return new Response("", { status: 401 });
const raw = await getSignedConfig(env, shop); // fetched with a server secret; throws on a bad signature
const cfg = {};
for (const k of ALLOWED) if (["string", "number", "boolean"].includes(typeof raw[k])) cfg[k] = raw[k];
return Response.json(cfg, { headers: { "Cache-Control": "no-store" } });
```

A `custom_js` field injected upstream never reaches the page: the allowlist drops it, and the theme has no code path that would run it. Each control covers one part of the path, and none covers it alone:

| Control | What it protects | What it doesn't |
|---|---|---|
| **CORS allowlist** on the Worker: reflect only listed origins, with `Vary: Origin` | Which other sites' pages can read your API's responses in a browser | It isn't authentication: `curl` ignores it, and a plain `<script src>` needs no CORS. It can't stop an allowed origin from receiving bad data, which is exactly the Hulk case |
| **App Proxy with HMAC** | The request came through Shopify, for that shop, on the store's own domain; no vendor endpoint appears in the theme | What the response contains |
| **Server-side secret and signed configuration** | Only your pipeline can change configuration; tampering in transit or in storage fails the signature | A compromised signing tool, as with Selleasy's internal tool. That needs two-person approval and an audit log |
| **Schema allowlist in the Worker** | Code fields are dropped even if they were injected upstream | A malicious value inside an allowed text field, which is why the page inserts text with `textContent` |
| **Integrity hash on Wasm and JavaScript** | The bytes that run are the version you pinned | What that version does with its inputs. Cross-origin fetches need the asset to send CORS headers for the check to run |
| **Content security policy**, where you control the page's headers (a Webflow export served by the Worker) | Where page code may load scripts from and send data to; a lookalike checkout domain is refused | Pages whose headers the platform sets for you |

For a public, immutable bundle, `Access-Control-Allow-Origin: *` is fine, because there is nothing to protect in reading it. For an API that returns store or customer data, list the origins and never echo the request's `Origin` back unchecked.

**Nothing secret runs in the client: anything visible on inspect is safe to show. Script injection is contained: the page runs only pinned code, and receives only signed data, never code.** Contained, not eliminated: what remains is a compromised signing tool, a bug in your own code, or a malicious extension on the shopper's device.

**Once the gates pass: AI-assisted data binding.** The gates aren't only a cost. Data that has passed them is typed, minimized, labeled with its consent and region, signed, and stripped of code. That is the shape a model handles well, so the work that usually goes into hand-written glue code can be assisted:

- **Mapping fields.** A model proposes how a vendor's fields map onto the Xano schema (`option_title` to `label`, a size chart to `max_options`) instead of someone writing each mapping by hand.
- **Classifying and labeling.** It suggests a consent purpose, a region or a sensitivity level for a new field, and flags one that looks personal.
- **Drafting the binding.** It writes the allowlist row, the schema entry and the test that goes with them.
- **Reconciling.** It matches records across Shopify, the CRM and the ERP when identifiers disagree, and explains each match.

The rule that keeps this safe: **the model proposes, the gate decides.** A proposal is data, not an action. It holds no credentials and binds nothing on its own; it becomes a change only after the same schema allowlist, the tests below and a person's approval have passed it. Because the model sees only what already passed the gates, a wrong proposal costs a failed test, not a leak. The benefit is speed with a paper trail: bindings are written faster, every one is a reviewed diff with a test, and there is less hand-written glue code, which is where bugs like a label rendered through `innerHTML` come from.

**Tests are the thresholds, and Rust runs them as you work.** In Rust, tests are part of the language and the toolchain: a `#[test]` function sits next to the code it checks, and `cargo test` runs it with no extra framework. The gate's thresholds become tests, so a change that breaks one can't ship:

```rust
use serde_json::{Map, Value};

const ALLOWED: [&str; 3] = ["label", "badge", "max_options"];
const MAX_POLICY_AGE_SECS: u64 = 300;

/// Keeps only allowlisted fields that hold plain values; code never passes.
pub fn allow(raw: &Map<String, Value>) -> Map<String, Value> {
    ALLOWED
        .iter()
        .filter_map(|k| match raw.get(*k) {
            Some(v @ (Value::String(_) | Value::Number(_) | Value::Bool(_))) => Some((k.to_string(), v.clone())),
            _ => None,
        })
        .collect()
}

/// Fail closed: a policy older than the threshold denies.
pub fn policy_fresh(age_secs: u64) -> bool {
    age_secs <= MAX_POLICY_AGE_SECS
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn code_fields_never_pass() {
        let raw = json!({ "label": "Size", "custom_js": "hijack()", "badge": { "html": "<img onerror>" } });
        let cfg = allow(raw.as_object().unwrap());
        assert_eq!(Value::Object(cfg), json!({ "label": "Size" }));
    }

    #[test]
    fn stale_policy_denies() {
        assert!(policy_fresh(300));
        assert!(!policy_fresh(301));
    }
}
```

Two layers run at different moments. On every save, the editor's rust-analyzer runs `cargo check` by default, so type and ownership errors appear as you type. The tests run on every save too when a watcher such as `bacon test` is running, and they always run in the build: put `cargo test` before the compile in the Workers Builds command, so a failed threshold stops the deploy. The same tests judge every AI-proposed binding, which is what makes accepting AI help safe: the threshold doesn't care who wrote the change.

One more check to run: a third-party tracker's snapshot marks 126 apps delisted, 89 of them dated 15 October 2026, with every cause unverified. Some may be fallout from the hijack and some from the 2025-10 retirement, but those dates come a day before the 16 October cutoff, so the versioning rule alone doesn't explain them. Shopify publishes no list of delisted apps; trackers diff the App Store over time. If you run a public app, check its listing status in the Partner Dashboard.

**The deprecation calendar.** Shopify releases a new API version every quarter, on the first day of the quarter at 17:00 UTC, and supports each version for at least 12 months. A request for a retired version *falls forward* to the oldest supported version, so old code keeps receiving answers in a newer shape. Read the `X-Shopify-API-Version` response header to see which version actually answered. The dated changes that matter here, as of October 2026:

| Date | Change | Replacement | Status |
|---|---|---|---|
| 1 Oct 2024 | REST Admin API becomes legacy | GraphQL Admin API | Done |
| 1 Apr 2025 | New public apps must use GraphQL | GraphQL Admin API | Done |
| 28 Aug 2025 | Plus stores: `checkout.liquid` and script tags on the Thank you and Order status pages turned off | Checkout and customer account UI extensions, web pixels | Done |
| 1 Jan 2026 | No new legacy custom apps created in the Shopify admin | Apps created in the Dev Dashboard, with a client credentials grant for tokens | Done |
| 15 Apr 2026 | Shopify Scripts can no longer be edited or published | Shopify Functions | Done |
| 30 Jun 2026 | Shopify Scripts stop running | Shopify Functions | Done |
| 26 Aug 2026 | Non-Plus stores: Thank you and Order status script tags turned off | Customer account UI extensions, web pixels | Done |
| 1 Oct 2026 | `scriptTagCreate` and `scriptTagUpdate` return errors on every API version; existing storefront script tags keep running | App embed blocks in a theme app extension; web pixels for analytics | Done |
| 16 Oct 2026, 15:00 UTC | API version 2025-10 stops being accessible; apps still using unsupported resources are delisted | 2026-01 or later | Done |
| 16 Jan 2027, 15:00 UTC | API version 2026-01 stops being accessible | 2026-04 or later | **Next** |
| 1 Mar 2027 | Shopify stops injecting script tags into storefronts | App embed blocks; web pixels | Coming |

After that, a version retires every quarter on the 16th at 15:00 UTC: 2026-04 in April 2027, 2026-07 in July 2027, 2026-10 in October 2027. Shopify CLI refuses to deploy UI extensions that target a version more than 12 months old, so the tooling blocks a stale app before the cutoff does. Fields can also be removed between versions: something deprecated in one release can be gone in the next.

Read the calendar as one direction of travel. Each deprecation moves code out of open page scripts, which could read and change anything on the page, into a slot with a declared boundary: Ruby Scripts into Wasm Functions, `checkout.liquid` into sandboxed UI extensions, script tags into app embeds the merchant can see and switch off, and tracking into web pixels that respect consent. Shopify is applying permissions as architecture to its own platform. An app built on those slots from the start has much less to migrate.

### The Rust path: a Webflow page, a Cloudflare compile, a Xano record

Ruffle keeps old SWF files playable. New interactive work doesn't need the SWF format or an emulator: write it in Rust, compile it to Wasm once, and nest it in the stack this article already uses. Each system keeps one job, and none of them takes on another's:

| Layer | Its job | What it holds | What it never does |
|---|---|---|---|
| **Webflow** | The page | Layout, CMS copy, a `<canvas>` and one module script tag; or a Webflow Cloud app mounted at a path such as `my-site.webflow.io/my-app` | Compile code, hold the binary, or hold personal data |
| **Cloudflare** | The compile, the serve and the gate | Workers Builds turns a git push into a `.wasm` bundle; Workers static assets serve it; the gate Worker signs R2 URLs and checks posture | Hold the truth |
| **Xano** | The record | Sign-in, entitlements, consent, saved state, signed media URLs | Run the Wasm, or parse an untrusted file |
| **The device** | The render | The compiled module, run with WebGPU and a WebGL2 fallback | Send anything the gate didn't allow |

**The compile happens once, on Cloudflare.** Rust isn't preinstalled in the Workers Builds image, so the build command installs it. Trunk then fetches `wasm-bindgen` and `wasm-opt` itself, and the size check makes the frame budget a build failure rather than a guideline:

```bash
# Workers Builds › build command
curl -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal --target wasm32-unknown-unknown
. "$HOME/.cargo/env"
cargo install --locked trunk          # compiles from source: cache it, or fetch the release binary
trunk build --release --dist dist     # with filehash = false in Trunk.toml, so the Webflow tag never changes
find dist -name '*.wasm' -size +3M | grep -q . && { echo "wasm over budget"; exit 1; } || true
```

```jsonc
// wrangler.jsonc — the deploy command stays `npx wrangler deploy`
{ "name": "rust-app", "compatibility_date": "2026-10-19", "assets": { "directory": "./dist" } }
```

Wrangler sets each file's `Content-Type` from its extension, so `.wasm` is served as `application/wasm`, and the default `ETag` revalidation means a new build is picked up without renaming the file.

**The page only loads it.** In a Webflow custom code embed:

```html
<canvas id="app"></canvas>
<script type="module">
  import init from "https://app.example.com/rust-app.js";
  init();
</script>
```

Module scripts and streamed Wasm are fetched with CORS, so a Worker on a subdomain needs a `_headers` file in `dist` that sends `Access-Control-Allow-Origin` for the Webflow domain, and `www` and the bare domain count as different origins. A Webflow Cloud app at a mount path avoids that: it runs on the Workers runtime under the site's own domain. If the site sets a Content Security Policy, `script-src` needs `'wasm-unsafe-eval'`.

**Xano is reached through the gate.** The module calls the gate Worker with `fetch`, the gate checks posture and forwards to Xano, and Xano answers with data and signed, expiring R2 URLs. Results go back the same way. Xano never sees the binary, and the device never sees a field the gate removed.

What the path buys, against the rest of this article:

- **Memory safety where the file is parsed.** The parser is Rust, inside the browser's sandbox. There is no plugin, and no C renderer to isolate in a pod.
- **The device stage of the funnel.** Rendering on the person's GPU is the first 30% the illustrative funnel removes before anything reaches the edge, let alone a GPU cluster.
- **Cost paid at build, not per request.** Optimization, `wasm-opt` and the size check run once per push, in Workers Builds.
- **A system of record that only decides.** Xano holds the truth and grants access; it doesn't execute or parse anything the person supplied.

The limits: Wasm reaches the page and the GPU only through JavaScript bindings; a bundle over budget costs more to download than it saves; and Rust removes memory-safety bugs, not logic bugs. Keep Ruffle for the SWF files you already have, with the same hosting rules (`application/wasm`, `'wasm-unsafe-eval'`, CORS on the file's origin).

![One content shape, five models. A table aligns one Rust struct, ProductStory, field by field with a Webflow CMS Collection, a Shopify Metaobject definition, a WordPress ACF field group and an AEM Content Fragment Model: slug, name, body, image, price in minor units, currency, audience, cap, related items, publish date and a featured flag. Xano rows are validated by the Rust struct, then published outbound to all four models; TypeScript types are generated from the struct, and CI compares each model's definition with the struct. TypeScript is the global layer in every Worker, theme and web component, with Rust as modules inside the inner components: design-tower, a WASM validator in the Worker, the Shopify Function and the shared crate.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.svg) (1450 × 1440) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-shape.pdf).*

The same Rust path carries content, not just interactive work. One struct is the only definition of a content type. Webflow, Shopify, WordPress and AEM each get an outbound copy of it, field for field, and a CI check compares each platform's model with the struct. Xano rows are validated against the struct before anything is published, and nothing is read back from the platforms.


## The strategy: bind before you allocate

Rent or buy GPUs last. Every request first passes through the cheaper distributed layers, and each layer either answers it or removes data from it. A GPU is sized only for what is left. That ordering is where both the cost saving and the security saving come from, and it can be shown with arithmetic before any GPU contract is signed.

![Bind before you allocate, an illustrative funnel of one million requests. The device handles 30%, leaving 700,000. The binding gate denies 10% and redacts personal fields from 12 to 3, leaving 630,000. The edge cache answers 40%, after the gate, leaving 378,000. Workers AI triage settles 70%, leaving 113,400. Only 113,400 reach GPU allocation, as redacted, signed payloads. Result: about 89% fewer GPU calls and about 97% fewer personal-field exposures. Net saving equals GPU cost avoided minus the cost of Workers, Workers AI and the cache.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.svg) (1600 × 788) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-funnel.pdf).*

**The rates in the diagram are illustrative, not measurements.** They show the method. Replace each one with the pass-through rate you measure at that stage.

### The cost case

GPU spend scales with the requests that reach it:

```
requests_at_gpu = requests × (1 − device) × (1 − denied) × (1 − cached) × (1 − triaged)
gpu_cost        = requests_at_gpu × gpu_seconds_per_request × price_per_gpu_second
net_saving      = gpu_cost(all requests) − gpu_cost(requests_at_gpu) − (Workers + Workers AI + cache cost)
```

| Stage | Removes | Still travelling | Cost of the stage |
|---|---|---|---|
| Incoming | | 1,000,000 | |
| 1 · Device | 30%: previews and real-time 3D on the person's GPU | 700,000 | None to you; the person's device does the work |
| 2 · Binding gate | 10%: unconsented, out-of-policy or unbound requests | 630,000 | One Worker invocation and a Durable Object read |
| 3 · Edge cache | 40%: repeat transforms and answers | 378,000 | Cache storage and reads |
| 4 · Workers AI triage | 70%: easy cases a small model can settle | 113,400 | Workers AI inference, priced per use |
| 5 · GPU allocation | | **113,400** | Sized for about 11% of the original demand |

Two things make the saving larger than the request count suggests. GPU capacity is bought for the peak, and the device and cache stages remove the most repetitive, burst-prone traffic first. And a smaller, steadier GPU workload can often run on a few GPU pods of your own (media ladder rung 3) instead of a rented cluster (rung 4).

### The security case

Count the personal fields that leave each boundary, not just the requests:

| | Requests reaching a GPU | Personal fields per request | Personal-field exposures |
|---|---|---|---|
| GPU first | 1,000,000 | 12 | 12,000,000 |
| Bind before you allocate | 113,400 | 3, after redaction at the gate | **340,200**, about 97% fewer |

The other savings don't show up in the count:

- **The device stage sends nothing.** Data that never leaves the person's device has no transit, retention or processor terms to negotiate.
- **The gate runs before the cache.** A cached answer is never served without the posture check, so caching can't become a way around consent.
- **Triage stays on the edge network.** Easy cases are settled by small models under one data-processing agreement, not shipped to a GPU provider.
- **What reaches the GPU is redacted and signed.** A provider breach, or a prompt injection, exposes three fields of 113,400 requests, not twelve fields of a million. Every payload is tied to the ledger state that allowed it.

### What to measure before sizing GPUs

1. The share of requests the device can serve: previews, real-time 3D, small on-device models.
2. The gate's deny rate and the number of fields it redacts, per market.
3. The cache hit rate, measured after the gate.
4. The share of cases Workers AI settles, and how often its answer is overturned later. A triage that misroutes hard cases costs quality, not just money.
5. GPU-seconds per remaining request, and the peak-to-average ratio of what reaches the GPU.

If the remaining demand is small and steady, own a few GPU pods. If it is large or bursty, rent. Either way, the decision is made on the 11%, not on the 100%.

## Incremental knowledge vs boil the ocean

There are two ways to make AI know your business. **Boiling the ocean** means putting everything you have into a general-purpose model, by training or fine-tuning it, and hoping the answers come out right. **Incremental knowledge** means leaving the model general and giving it, for each question, only the ranked evidence that question needs. The first changes *model weights* with GPUs. The second changes *evidence weights* with rows, and reaches a GPU only when it must. That makes it the knowledge side of "bind before you allocate".

![Incremental knowledge vs boil the ocean, and what AI weighting weighs. Six comparisons. Starting point: a model trained or tuned on everything, versus a general model that reads only what is retrieved. Adding knowledge: retraining with GPU hours, versus one new row in minutes. Fixing a wrong answer: retraining, versus correcting or demoting the source. Erasure: the fact stays in the weights, versus deleting the row. Citations: none, versus every answer citing its rows and weights. GPU need: up front, versus only for cases weighting can't settle. AI weighting: score equals authority times freshness times eligibility times relevance, with eligibility zero when consent or rights don't allow the use. Illustrative authority tiers: system of record 1.0, reviewed spec 0.8, knowledge base 0.6, inbox and tickets 0.4, open web 0.2. Rank first, fall back last: rank the data; if the top score clears the threshold, a small model answers from the ranked rows and the answer is cited; if not, a larger token model answers with more context, tokens and cost and a higher error risk, and the answer is flagged for the record or a person to confirm.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.svg) (1600 × 1100) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-weighting.pdf).*

| | Boil the ocean (general purpose) | Incremental knowledge |
|---|---|---|
| Adding a fact | Retrain or fine-tune: GPU hours and a new model version | Add one row to the index: minutes, no GPU |
| Fixing a wrong answer | Retrain, or prompt around it | Correct or demote the source; the next answer changes |
| Erasure requests | The fact stays in the weights until the next retrain | Delete the row; it is gone from the next answer |
| Audit | The model can't say where a fact came from | Every answer cites its rows and their weights |
| GPU spend | Up front, before the first answer | Only for the cases ranking can't settle |

This knowledge base works the incremental way. A new article is one line in the book's summary, and it is listed and searchable after the next index run. No model is retrained.

Fine-tuning still has a place: tone, output format, and narrow classification tasks a small model must do fast. It is the wrong tool for facts, because facts change, and a fact held in the weights can't be cited, corrected or erased on its own.

### AI weighting: evidence, not parameters

*Weighting* here means how strongly an answer favours a piece of evidence, not a model's parameters. It matches the definition in [AI enabled forms with LLM weighting](https://persephonepunch.github.io/crm-sync-setup/ai-enabled-forms.html): a weight is set by what the corpus can prove, not by the model alone.

```
score = authority × freshness × eligibility × relevance
```

| Factor | What it measures | How it is set |
|---|---|---|
| Authority | How much the source can be trusted | By tier (illustrative): system of record 1.0, reviewed spec 0.8, knowledge base 0.6, inbox and tickets 0.4, open web 0.2 |
| Freshness | How recently the source was true | Decays at a half-life set per tier: hours for a price, months for a policy |
| Eligibility | Whether this use is allowed at all | 1 or 0, from the gate: consent, rights, market. Never a fraction |
| Relevance | How well the source matches the question | Retrieval similarity, the only factor a model computes |

Because eligibility multiplies, a source that the gate doesn't allow scores zero however relevant it is. The model never sees it, so it can't leak it.

### Rank first, fall back to a larger token model last

1. **Rank the data.** Score every candidate row and keep the top few, with their weights.
2. **Check the threshold.** The top score must clear it, and the top rows must broadly agree with each other.
3. **If it clears:** a small model phrases what the rows say. It uses few tokens and has a low error risk, and every claim cites a row. To fix the answer, fix the row.
4. **If it doesn't:** fall back to a larger token model, with more context, more tokens and a higher cost per answer. It fills the gaps from its own weights, which is exactly where the error risk lives. Its answer is flagged as low confidence, and the record or a person confirms it before anyone acts on it.

The fallback is a deliberate trade, not a failure: you accept a bigger error risk in exchange for an answer, and you label it as such. Count how often it fires. A rising fallback rate means the evidence is missing, not that the model is too small, and the fix is a row, not a GPU.

## Context and data streams: scale by direction, tokenize last

Everything above happens before a model reads a single token. This section names that boundary. Context reaches a model from two streams that run in opposite directions and scale in opposite ways, and both should be finished (typed, gated and ranked) before the person's *intent* is turned into tokens or vectors.

![Context and data streams: scale by direction, tokenize intent last. Outbound: catalog and content from the system of record fan out through the edge cache into typed outbound context with tier, freshness and market. Inbound: events, forms and questions from people and agents fan in through the gate and a queue partitioned per subject and region, into typed inbound context holding one subject's consented state. Both meet in context assembly, which joins by key, ranks by weight, drops ineligible rows and caps the token budget. Only then is the intent, with the assembled context, tokenized or vectorized. Rules: direction sets the scaling; filter while typed; gate before embedding; tokens are the bill.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.svg) (1600 × 660) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-streams.pdf).*

| | Outbound stream | Inbound stream |
|---|---|---|
| Carries | What you publish: products, prices, policies, articles | What people and agents send: events, forms, questions, consent |
| Shape | Fans out: one source, many readers | Fans in: many sources, one record per subject |
| Scales by | Cache: more readers cost almost nothing at the edge | Partition: per subject and per region (Durable Objects, queues, one Xano instance per jurisdiction) |
| Arrives as | Claims with tier, freshness and market attached | One subject's consented state, and nothing about anyone else |
| Fails | Stale: serve the last good copy, marked with its age | Closed: no posture means no context |

**Why direction matters.** Each stream scales in its own way. Scaling the outbound stream means adding cache, not compute. Scaling the inbound stream means adding partitions, not making one database bigger. A design that sends both streams through the same pipe, such as one vector store holding catalog and customer text together, has to scale both the expensive way and loses the boundary between them.

**Why tokenize last.** *Intent* is what the person wants, and it only becomes tokens (for a model to read) or vectors (for a similarity search) at the end. Before that line the context is typed: every field still has a name, a source tier, a market and a consent state, so it can be filtered, joined and capped. After the line it is text and numbers:

- **Fields can't be filtered after they become text.** A model can be told to ignore a field, but it can't be prevented from reading it. Only typed data can be removed.
- **A vector of personal data is still personal data.** Research has shown that text embeddings can be partly inverted back to the original text. Gate before embedding, and keep each subject's vectors in their home region, never in a shared index.
- **Tokens are the bill.** Every token past the line is paid for, on every call. Context assembly caps the budget, and the ranking from the previous section decides what fits.
- **Context assembly is cheap; the model is not.** Joining by key, ranking and dropping ineligible rows run in a Worker on typed data. Doing the same work inside a prompt costs tokens and can't be audited.

Read with the funnel above: the device, gate, cache and triage stages all sit before the tokenization line. "Bind before you allocate" and "tokenize last" are the same rule seen from the cost side and from the data side.

## The thread, in one picture

![Hyperscaler vs distributed: the thread. A spectrum runs from centralized to distributed: hyperscalers (AWS, Azure, Google Cloud), neoclouds (CoreWeave), edge networks (Cloudflare, Fastly, Akamai), and the person's own device. Four questions sit along it. CoreWeave or Cloudflare: different layers, use both. Hyperscaler or distributed: keep the core central and the edge in front. Where do AEM Edge Functions run: on Fastly Compute behind Adobe's managed CDN, in beta. Can Xano distribute Kubernetes: no, one instance per jurisdiction with an edge router and gate. The answers feed an orchestration ladder and an AI binding ladder, which lead to the enterprise impact.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.svg) (1600 × 750) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-thread.pdf).*

This article began as four questions, each asked after the one before was answered. Read the diagram top to bottom: the spectrum, then the questions placed on it, then what the answers add up to.

1. **CoreWeave or Cloudflare?** Different layers. CoreWeave rents dense GPU clusters for training and serving large models. Cloudflare runs the network between users and applications: CDN, DDoS protection, DNS, a firewall, zero trust, and a developer platform (Workers, R2, D1, KV, Workers AI). A model trained or hosted on one can sit behind the other.
2. **Hyperscaler or distributed?** A hyperscaler brings the work to the data center; an edge network brings the data center to the user. Most production systems keep the core central and put the edge in front.
3. **Where do AEM Edge Functions run?** Adobe rents its edge. The functions are JavaScript modules deployed to Adobe's managed CDN, which runs on Fastly Compute, and they are reached through origin-selector rules in `cdn.yaml`. The feature is in beta.
4. **Can Xano distribute Kubernetes?** No. Xano hides its infrastructure from you, and each instance is a regional island. Distribution happens one level up: one Xano instance per jurisdiction, with an edge router and gate in front.

## One spectrum, three models

| | Hyperscaler | Neocloud (GPU cloud) | Edge network |
|---|---|---|---|
| Examples | AWS, Azure, Google Cloud | CoreWeave | Cloudflare, Fastly, Akamai |
| Footprint | Few, huge regions | Few, dense GPU sites | Hundreds of small sites |
| Optimized for | Throughput, rich state, every service in one place | Raw GPU compute | Latency, global reach, request handling |
| Typical work | Databases, data pipelines, enterprise back ends | Training, fine-tuning, large-model serving | CDN, security, edge functions, small-model inference |
| Data model | Centralized, strongly consistent | Centralized, job-scoped | Cached, replicated, eventually consistent |
| You pay in | Distance from the region; egress fees | Scarcity and commitment | Depth: little room for heavy state |

Past the edge sits the **device**: the person's own phone, laptop or console, and its GPU. It isn't a vendor's network, but it is the most distributed place compute can run, and the only one where data never travels.

The lines are blurring. Hyperscalers sell edge products such as CloudFront, Lambda@Edge and Azure Front Door, and edge networks keep adding storage, databases and GPU inference. The model you start from still decides what is cheap and what is hard.

**Rented edges.** Not every edge belongs to the vendor that sells it. AEM Edge Functions run on Fastly, and Webflow Cloud apps deploy to Cloudflare Workers through Wrangler. So "edge" in a vendor's diagram can mean someone else's network, with someone else's limits, logging and data-processing terms. Ask whose edge it is before you write consent or residency logic for it.

## The edge distributes; the system of record decides

![The edge distributes and the system of record decides. A request reaches a Cloudflare Worker that acts as router and gate. The Worker reads the subject's posture from a per-subject Durable Object, routes writes to the subject's home Xano instance (EU, US or KR, each with Postgres and a ledger), and sends only signed, gated payloads downstream. Xano pushes a projection to the Durable Object after each write. Four rules: Xano wins disagreements; fail closed; personal data stays in its home instance; the signature binds the posture and the ledger head hash.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.svg) (1600 × 760) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-gate.pdf).*

*System of record data gating* means the system of record holds the truth, and nothing leaves until a gate has checked that truth at the moment of the action.

- **One Xano instance per sovereignty boundary.** Each regional instance owns its subjects' records and its own append-only ledger. Personal data never replicates between instances. Only an opaque routing key, saying which region a subject lives in, is shared.
- **The edge does the distributing.** A Worker resolves the subject to its home region and routes there. In practice "distributed Kubernetes" is several regional Xano instances behind one global router, not one cluster stretched across regions.
- **Durable Objects are projections, not truth.** Each subject's Durable Object caches the posture derived from the ledger, so the gate can decide without a round trip. Writes go to Xano first and the Durable Object is updated afterwards. If they disagree, Xano wins.
- **The gate enforces at egress.** Before anything goes to an ad platform, a CRM or an agent tool, the Worker checks the posture, strips or blocks what it doesn't allow, and signs the decision. The signature binds the posture to the ledger head hash, so an auditor can verify what was allowed and which ledger state allowed it.
- **Fail closed.** A projection that is stale beyond its threshold, or a regional instance that can't be reached, means deny. That is what makes it a gate rather than a log.

Xano suits the system-of-record role: deterministic, auditable logic in Postgres with its own API layer. It is a poor fit for the gate itself, because it lives in a few regions and would add latency to every request. Keep the hot path in Workers and Durable Objects, and keep Xano as the slower, authoritative write path.

### Regional language weights: loaded by audience and data set, selectively to native

The same split applies to the model itself. Instead of one large model that knows every language and every market, ship a small base model plus regional pieces: a *language adapter* (a small set of extra weights, such as a LoRA, that tunes the base model for Korean or English) and a *data set* for that audience, such as a market's catalog and glossary. The edge chooses which pieces a person gets; the system of record decides which pieces may exist and who may receive them. *Native* here means the person's own device: a browser through WebGPU or Wasm, or a native app.

- **Weights are records with an owner.** Each base model, adapter and data set has a manifest row in Xano: version, language, region, the data sets it was trained on, their consent basis and license, and a retirement date. The files are immutable, named by version and hash, and stored in object storage in their home region. KV holds only the pointer to the current manifest version.
- **The audience picks the bundle.** The Worker already knows the subject's region, locale and consent posture. It resolves those to one bundle, for example base model, Korean adapter and Korean catalog, and returns signed, expiring URLs for exactly those files.
- **Load only what native needs.** An adapter is megabytes; a base model is hundreds of megabytes or more. The device downloads the base once and swaps small regional pieces, chosen by what the GPU can do, not by its part number. A device that can't run it falls back to the edge or a server.
- **What may ship to native, and what may not.** Weights trained only on public material (catalogs, translations, glossaries, product copy) can ship to any device. Weights trained on personal data can memorize it, so they are treated as personal data: they stay in their home region on the server and never ship to a device, because a download can't be recalled. A person's own context isn't baked into weights at all; it is fetched through the gate at request time and dropped at the end of the call.
- **Fail closed.** A stale manifest, a failed signature or an unclear posture means the base model with no regional data set, or no model.

A Korean shopper on `www.example.kr` gets the Korean adapter and the Korean catalog, served from the Seoul-region bucket. A US shopper on the same build gets the English adapter and the US catalog, and never receives the Korean pieces. Cloudflare R2 offers enforced jurisdictions only for the EU and FedRAMP; elsewhere, such as Asia-Pacific, a location hint is a preference, not a guarantee, so weights tied to Korean data belong in the Seoul Xano instance's own storage.

In business terms: one chain of stores, with signage and shelves stocked by market. Head office (the system of record) decides what each market may stock, the trucks (the edge) deliver it, and each store (the device) keeps only its own market's stock. A customer's personal file never goes on the shelf.

### Kubernetes and VMs limit reach, not what a model may weigh

A common assumption is that a model running in Kubernetes inside a VM can only weigh the data on that VM. It can weigh whatever it can **reach**, and the VM doesn't decide that:

- **A cluster spans many VMs.** Its nodes are VMs, and by default any pod can talk to any other pod, on any node, in plaintext.
- **Pods can leave.** Unless egress is blocked, a pod reaches the internet, and with a cloud identity it reaches the buckets, databases and model endpoints that identity allows.
- **The VM wall protects the machine, not the data.** It keeps other tenants out of your memory. It doesn't stop your own workloads reading each other.

Inside one cluster, reach is set by five controls, and the model sees only what they let through:

| Control | What it decides |
|---|---|
| Default-deny `NetworkPolicy` | Which pods may open a connection at all |
| Service mesh mTLS with workload identity | Which service is really calling |
| Authorization policy (OPA, Cedar, Istio `AuthorizationPolicy`) | Which call is allowed: this service, this method, this purpose |
| Workload identity mapped to cloud IAM | Which buckets, databases and models the pod can touch |
| An egress gateway with an allowlist | Where data may leave to |

Between VMs, clusters or clouds, data moves only through a gate, and the rules are enforced at every hop rather than carried inside the data:

1. **The sending gate decides,** in deterministic code, not a prompt: who asks, for what purpose, under which consent, in which region. It strips the fields the receiver doesn't need.
2. **The payload carries a signed label:** purpose, consent state, region, expiry and the ledger head hash that allowed it, issued for one receiver and valid briefly.
3. **The receiving gate checks again** with its own policy, and rejects anything expired, off-purpose or out of region. It doesn't take the sender's word.
4. **The model comes last.** Ranking, embedding and inference run only on what passed both gates, which is where eligibility becomes the 0-or-1 factor in the weighting.

The limit: a copy that has landed can't be recalled. Rules decide what is sent; they can't follow a copy after it arrives. So send IDs, redacted fields or the answer instead of the records; prefer expiring tokens to standing access; and use confidential VMs (AMD SEV-SNP, Intel TDX) where the host itself isn't trusted.

### The hyperscalers compared: what each controls, and what an enterprise adds

All three clouds have strong controls for data moving between workloads. Each one stops at its own edge:

| Control | AWS | Google Cloud | Azure |
|---|---|---|---|
| Org-wide guardrails | Organizations [SCPs and RCPs](https://aws.amazon.com/about-aws/whats-new/2024/11/resource-control-policies-restrict-access-aws-resources) | Organization Policy; IAM deny policies | [Azure Policy](https://learn.microsoft.com/en-us/azure/governance/policy/overview) on management groups |
| Data perimeter (nothing leaves the org) | SCPs and RCPs with `aws:ResourceOrgID`; VPC endpoint policies ([data perimeter](https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-overview.html)) | [VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview) | Private Link; [network security perimeter](https://learn.microsoft.com/en-us/azure/private-link/network-security-perimeter-concepts) for supported PaaS services |
| Pod identity | EKS Pod Identity, IRSA | Workload Identity Federation for GKE | Microsoft Entra Workload ID on AKS |
| In-cluster network and admission policy | VPC CNI network policy; Gatekeeper or Kyverno | GKE Dataplane V2; Policy Controller | Azure CNI with Cilium; Azure Policy for AKS |
| Service to service | VPC Lattice ([App Mesh](https://docs.aws.amazon.com/app-mesh/latest/userguide/what-is-app-mesh.html) support ended 30 September 2026) | Cloud Service Mesh | Istio-based service mesh add-on |
| Application authorization | [Verified Permissions](https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html) (Cedar) | No managed engine; run OPA or Cedar | No managed engine; run OPA or Cedar |
| Finding sensitive data | Macie | Sensitive Data Protection | Microsoft Purview |
| Data in use | Nitro Enclaves; SEV-SNP instances | Confidential VMs; Confidential GKE Nodes | Confidential VMs; AKS confidential nodes |
| Keys | KMS, CloudHSM, external key store | Cloud KMS, Cloud EKM | Key Vault, Managed HSM |
| Model guardrails | Bedrock Guardrails | [Model Armor](https://docs.cloud.google.com/model-armor/model-armor-vertex-integration) | Content Safety [Prompt Shields](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection) |

What none of them gives an enterprise running more than one cloud, or serving more than one jurisdiction:

- **One rule for every cloud.** Each policy language (IAM JSON, Organization Policy constraints, Azure Policy definitions, Rego) covers its own cloud. The same rule gets written three times and drifts.
- **Purpose and consent as policy inputs.** IAM answers which identity may call which API. It has no field for "this person allowed marketing use in the EU until March".
- **A decision log tied to the record.** Each cloud logs its own denials. None records which ledger state allowed a given payload to leave.
- **Rule changes without a platform engineer.** Privacy, legal and marketing operations own the rules, but the tools are infrastructure-as-code pipelines.

The per-cloud controls stay. They are the floor: they make sure nothing reaches a bucket, a cluster or a model except along the path the gate controls. The enterprise adds the layer above them.

### Policy management as a service: Webflow and Xano author, Cloudflare enforces

The missing layer can be built from the stack this article already uses, with Cloudflare at the top, in front of every hyperscaler:

| Layer | Its job | What it never does |
|---|---|---|
| **Webflow** | The policy console: pages where privacy, legal and operations read the rules in plain language and propose changes, as a Webflow Cloud app or member-gated pages | Store a rule or make a decision |
| **Xano** | The policy store: tables for purposes, data classes, regions and rules (who, what, purpose, region, consent → allow, redact or deny), each version with its author and approver, in the append-only ledger. It publishes a signed, versioned bundle | Sit in the request path |
| **Cloudflare** | Enforcement above every cloud: the gate Worker evaluates the bundle, held in Durable Objects, on every request; Access checks identity; [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) and [Workers VPC](https://developers.cloudflare.com/workers-vpc/) (in beta) reach private services in AWS, Google Cloud and Azure without public ingress; [AI Gateway](https://developers.cloudflare.com/ai-gateway/features/dlp/) applies DLP and guardrails in front of model providers; the [Data Localization Suite](https://developers.cloudflare.com/data-localization/) keeps processing in-region | Hold the truth |
| **The hyperscalers** | Run the workloads and keep the floor: perimeters, workload identity, confidential compute. Accept traffic only from the gate's path | Decide purpose or consent |

A rule change moves through it like any other record:

1. **Propose** in the Webflow console, in plain language mapped to fields.
2. **Approve** in Xano: a second person signs off, and the rule's tests run against recorded decisions before it can publish.
3. **Publish** a signed bundle with a version number. Xano pushes it to the Durable Objects; a bundle older than its threshold means deny.
4. **Enforce** at the edge on every request, before any cloud, any egress fee or any GPU.
5. **Record** each decision, signed with the bundle version and the ledger head hash, back to Xano.

Why this is the optimized version: a rule is written once and applies in front of all three clouds; the people who own the rules change them without an infrastructure pipeline, but not without review; denials happen before data reaches a cloud, which is bind before you allocate again; and an auditor reads one log.

The limits:

- **Cloudflare is another processor.** It needs a data-processing agreement, and regional processing has to be configured, not assumed.
- **Low-code isn't low review.** Every rule needs tests and a second approver; a console that publishes on save is a foot gun.
- **The gate is only as strong as the floor under it.** Anything with direct cloud credentials can go around it, so each cloud's perimeter must refuse access that didn't come through the gate's path.
- **The gate has to be the strongest code in the system:** small, deterministic and memory-safe.

### Worked example: one order, four platforms

A retailer sells on Shopify, keeps customers in Salesforce and Klaviyo, runs finance on SAP S/4HANA or Dynamics 365, and buys audiences in Google Ads. Each sits on a different cloud, and each needs a different slice of the same order:

| System | Where it runs | Needs from the order | Floor you control |
|---|---|---|---|
| **Shopify** and its Functions | Shopify's platform; Functions run inside its checkout, with no network access | A loyalty tier for the discount Function | The Function's input query: only declared fields reach it |
| **Salesforce, Klaviyo** (CRM) | SaaS, hosted on AWS | Email and an order summary, for marketing | API scopes on the integration user; your own AWS account for any export bucket, under SCPs and RCPs |
| **SAP S/4HANA or Dynamics 365** (ERP) | Azure | Full order lines and billing address, for invoicing | A private endpoint reached only through Cloudflare Tunnel; the network security perimeter and Azure Policy |
| **Google Ads** (audiences) | Google Cloud | A hashed email for Customer Match, nothing else | The BigQuery audience dataset inside a VPC Service Controls perimeter |
| **Xano** | Its regional instance | The whole record, and the rules | The system of record and the policy store |
| **Cloudflare** | Above all of them | Nothing kept | The gate Worker, Durable Objects, Tunnel and Workers VPC |

Salesforce and Klaviyo are SaaS: you don't control their AWS accounts, so there the floor is the integration's scopes and the data-processing agreement. The SCPs and RCPs apply to your AWS account, where any staging bucket or Lambda lives.

The order moves like this:

1. **Shopify sends `orders/create`.** The gate Worker verifies the HMAC on the raw body and writes the order to Xano first. Xano is the truth.
2. **The gate reads the customer's posture** from their Durable Object: consent per purpose (including Consent Mode v2's `ad_user_data` and `ad_personalization`), home region, and the bundle version.
3. **It applies one rule per destination,** all from the same published bundle:

| Destination | Allowed when | Fields sent | Otherwise |
|---|---|---|---|
| ERP on Azure | Always: the contract needs an invoice | Order lines, billing address, tax IDs | n/a |
| CRM on AWS | Marketing consent granted for this region | Email, order total, product categories | Transactional fields only; no marketing profile |
| Google Ads on Google Cloud | `ad_user_data` and `ad_personalization` both granted | A SHA-256 hash of the normalized email | Nothing |
| Workers AI segmenting | Analytics consent granted | A pseudonymous ID and category counts | Aggregate counts only |
| Back to Shopify | Always | A `loyalty_tier` metafield computed from ERP and CRM totals | n/a |

4. **Each payload is signed** with the bundle version and the ledger head hash, and sent over its own path: Workers VPC to the ERP's private endpoint, the CRM's API with a scoped token, the audience upload into the perimeter-protected dataset.
5. **Checkout enforces without a network call.** At the next purchase, the Shopify discount Function reads `loyalty_tier` through its input query. It never sees the email, the address or the CRM. The decision was made at the gate; the Function only applies it.

When marketing consent is withdrawn, one rule record changes in Xano, a new bundle publishes, and every flow above changes on the next request: the CRM stops receiving profiles, Google Ads gets nothing, and the ERP keeps invoicing. Nobody edits three clouds' IAM.

The platforms themselves already work this way. `shopify.dev` and the Shopify Dev Dashboard answer from Cloudflare (`server: cloudflare`), while Shopify's DNS steers other hosts, such as the Partner Dashboard, to a Google edge in front of its Google Cloud core. Hydrogen storefronts on Oxygen run on Cloudflare: [Shopify's own write-up](https://shopify.engineering/how-we-built-oxygen) describes a gateway Worker that routes each request with Workers for Platforms' dynamic dispatch. Webflow Cloud apps run on the [Cloudflare Workers runtime](https://developers.webflow.com/webflow-cloud/environment). Cloudflare on top of a hyperscaler isn't an add-on to this stack; it is how the stack's own vendors are built.

### One Worker, any theme: a Webflow export and a Shopify theme with the same permissions

Because the gate is its own origin with one contract, the page in front of it is interchangeable. A vanilla Webflow export (HTML, CSS and JavaScript, with no Webflow CMS or form backend behind it) can be served from `webflow.io`, a custom domain, a `.kr` domain, or rebuilt as a Shopify native theme, and it behaves identically. The page holds no token, no rule and no reasoning. It loads one component and calls the Worker; the Worker and Xano decide what that visitor may see and do. Moving the page to another domain changes one allowlist row, not the code.

There are two doors into the same Worker, and both end at the same subject in Xano and the same rules:

| Door | Used by | How the Worker knows who is calling |
|---|---|---|
| **CORS** | The Webflow export on any domain; a Shopify theme calling the Worker's own domain | The `Origin` header, matched against the published allowlist; the visitor's session token |
| **Shopify App Proxy** | A Shopify theme calling `/apps/crm/...` on the store's own domain | Shopify's HMAC `signature` on the query string, and `logged_in_customer_id` |

**The allowlist is a policy record, not a config file.** It lives in Xano with the other rules and ships in the same signed bundle. Each row says what one origin may do:

```json
{ "origins": [
  { "origin": "https://example.webflow.io", "host": "webflow",         "consent": "crm-sync-banner",          "region": "US", "kakao_registered": false },
  { "origin": "https://shop.example.com",   "host": "shopify-proxy",   "path": "/apps/crm", "consent": "shopify-customer-privacy", "region": "US", "kakao_registered": true },
  { "origin": "https://www.example.kr",     "host": "webflow-export",  "consent": "crm-sync-banner",          "region": "KR", "kakao_registered": true }
] }
```

- **`consent`** names where the visitor's choice comes from: your own banner on a Webflow page, or Shopify's Customer Privacy API in a theme. The gate reads the right one per origin, so the same rule sees the same answer.
- **`region`** routes the subject to its home Xano instance. A Korean origin goes to the Seoul instance, with consent to the cross-border transfer captured before anything leaves it.
- **`kakao_registered`** mirrors a list the Worker doesn't control. Kakao Pay checks that the `approval_url`, `cancel_url` and `fail_url` it redirects to are on a domain registered for the merchant in the [Kakao Pay developer center](https://developers.kakaopay.com/). The gate builds those URLs only from rows marked `true`, so an unregistered domain is refused the Kakao Pay rail at the gate, with a clear reason, instead of failing at Kakao mid-payment. Adding a domain is a two-place change: the Xano row and Kakao's console.

```js
// CORS door: an exact match from the bundle. Never reflect an Origin that isn't listed.
const entry = bundle.origins.find((o) => o.origin === request.headers.get("Origin"));
if (!entry) return new Response(null, { status: 403 });
const cors = { "Access-Control-Allow-Origin": entry.origin, "Vary": "Origin" };

// Kakao Pay redirects go only to a domain Kakao has on file for the merchant.
if (rail === "kakaopay" && !entry.kakao_registered) return deny("kakao_domain_not_registered");
const kakaoBase = entry.origin + (entry.path || "");
```

**The App Proxy door, verified in the Worker.** A Shopify theme can call `https://shop.example.com/apps/crm/...` on its own domain; Shopify forwards it to the Worker and [signs the query string](https://shopify.dev/docs/apps/build/online-store/app-proxies/authenticate-app-proxies). The Worker recomputes the signature with the app's secret before anything else:

```js
// Shopify App Proxy: drop `signature`, join repeated keys with commas, sort the "k=v" pairs,
// concatenate with no separator, HMAC-SHA256 with the app secret, compare in constant time.
async function verifyAppProxy(url, secret) {
  const q = new URLSearchParams(url.search);
  const sig = q.get("signature") || "";
  q.delete("signature");
  const vals = {};
  for (const [k, v] of q) (vals[k] ??= []).push(v);
  const msg = Object.keys(vals).map((k) => `${k}=${vals[k].join(",")}`).sort().join("");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(msg)))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  const fresh = Math.abs(Date.now() / 1000 - Number(q.get("timestamp"))) < 300;
  const a = enc.encode(mac), b = enc.encode(sig);
  return fresh && a.byteLength === b.byteLength && crypto.subtle.timingSafeEqual(a, b);
}
```

A valid signature proves Shopify sent the request, not that the customer owns the data asked for: the Worker still checks that `logged_in_customer_id` maps to the subject whose records it returns. Three App Proxy facts shape the design. Shopify strips `Set-Cookie` from proxy responses, so the session is the signed parameters, not a cookie. A response sent as `Content-Type: application/liquid` is rendered inside the store's theme. And merchants can rename the proxy path, so links are built from the `path_prefix` parameter, never hard-coded.

What this keeps constant, whichever page is in front:

- **Permissions.** Every request is decided by the gate against the same bundle. The theme can't grant itself anything.
- **Data reasoning.** Eligibility, ranking and model calls run in the Worker and Xano. The page receives decisions and allowed fields, never the records the decision was made from.
- **Audit.** Every door writes the same signed decision, with the bundle version and the ledger head hash, to the same ledger.

See [Fragments for any frontend](https://persephonepunch.github.io/crm-sync-setup/fragments-any-frontend.html) for the component side of the same idea.

### Hydrogen and Oxygen: the storefront code and where it runs, with no plugins required

**Hydrogen is the code; Oxygen is where it runs.** Hydrogen is Shopify's framework for a custom storefront, built on React Router 7 (Remix before 2025). Oxygen is Shopify's hosting for it: edge Workers on Cloudflare's `workerd` runtime, the same layer as the gate in this article. In business terms, Hydrogen is the storefront you build and own; Oxygen is the building Shopify lends you on paid plans, next to its own checkout and data.

| | Hydrogen | Oxygen |
|---|---|---|
| What it is | A framework for a headless Shopify storefront | Shopify's hosting for that storefront |
| Built on | React Router 7, reading the Storefront API and Customer Account API | Storefront Workers behind a gateway Worker on Cloudflare |
| You control | Routes, components, queries, which events are sent and when | Environments (production, a preview per branch), variables, domains |
| Run it with | `npm run dev` locally, with Mini Oxygen as the stand-in host | `shopify hydrogen deploy`, or a GitHub push through the Hydrogen sales channel |
| Replaceable? | Yes: any framework can call the Storefront API (the Headless sales channel issues its tokens) | Yes: Hydrogen also runs on Vercel, Netlify or your own Cloudflare Worker |

**Hydrogen is always headless, but not all or nothing.** It renders no Liquid theme, so there is no theme mode. It can still be one route or one subdomain (a configurator, a market microsite, an agent-facing page) while the theme serves the rest, with a Worker in front routing paths. The cart ID and the consent state must carry across both sides, and every buyer still ends at Shopify checkout, where checkout extensions and Functions run unchanged.

**No plugin requirement.** A Hydrogen storefront needs no app from the App Store to run. The only install is Shopify's own Hydrogen or Headless sales channel, which issues the API tokens; it is not a third-party plugin. Theme app extensions, app embeds and script tags have nowhere to load, because there is no theme for them to inject into:

| What a theme gets through a plugin | What Hydrogen does instead |
|---|---|
| App embeds and theme app extensions (reviews, product options, Klaviyo onsite tracking) | The team calls the vendor's API or SDK from its own code, pinned to a version and reviewed like any dependency |
| Script tags and `custom_js` fields fetched at runtime | Nothing is fetched as code; data arrives as JSON through the gate and is rendered as text |
| Web pixels added by apps | Hydrogen's analytics components send the events the team chooses, after the Customer Privacy API says yes |
| Theme editor sections | Metaobjects or a CMS, read through the Storefront API |

That is the security case in one line: **no plugin means no injection path.** The October 2026 checkout hijack ran through an app's theme extension loading attacker-edited JavaScript; a Hydrogen storefront has no such door, because only code the team built and deployed runs on the page. The cost is ownership: each integration a plugin would have installed in a click becomes code the team writes, tests and keeps current, and merchandisers lose the visual theme editor unless a CMS replaces it.

What doesn't change: Hydrogen renders on the server by default, so the consent rule in this article applies there too. A loader can send customer data to a third party before the visitor answers the banner; gate those calls on the consent signal the same way the Worker does. And Hydrogen replaces no checkout logic: discounts, delivery and payment rules still run as Shopify Functions inside Shopify.

### Sandbox before on-prem: a smaller perimeter, owned privately

Data from outside (a partner feed, an agent's output, an upload, a SaaS export) shouldn't land on-prem as it arrives. It lands first in a sandbox that can reach nothing, is restricted there, and only the reduced, labeled result is let in. The on-prem perimeter shrinks because less data, from fewer systems, ever reaches it, and what does arrive is managed privately by the internal teams that own it.

| Stage | Where | What happens |
|---|---|---|
| **1. Land** | A private R2 bucket and a Queue, written only by the gate Worker | Raw data arrives in a zone with no route to on-prem and no credentials for anything else. The Worker deletes each object once it is promoted or rejected; an [R2 lifecycle rule](https://developers.cloudflare.com/r2/buckets/object-lifecycles/) removes anything left after a day. |
| **2. Restrict** | Workers, with rules from Xano | Schema and size checks; files parsed by memory-safe parsers; data classification; the consent and purpose check; personal fields redacted or tokenized |
| **3. Label** | The gate | Each record that passes is signed with its data class, purpose, region and bundle version. A record that fails stays in the sandbox with its reason, for its owner to review. Nothing is dropped silently. |
| **4. Promote** | On-prem pulls; nothing pushes in | An on-prem service pulls labeled records from a [Queues pull consumer](https://developers.cloudflare.com/queues/configuration/pull-consumers/) over outbound HTTPS and acknowledges them. Its API token is [limited to the on-prem egress addresses](https://developers.cloudflare.com/fundamentals/api/how-to/restrict-tokens/) and expires. On-prem opens no inbound port. |
| **5. Own** | On-prem, by internal stakeholders | Each data domain has a named internal owner. Only reduced fields arrive, so fewer people need access, and no outside processor handles the result. |

A Queue message holds at most 128 KB, so a reduced record travels in the message itself; anything larger stays in the sandbox and the message carries a short-lived link to it.

What it buys:

- **A smaller audit scope.** Card and identity numbers tokenized in the sandbox never reach on-prem, which can keep those systems out of PCI DSS scope and its equivalents.
- **Residency.** The sandbox runs in-region; only what may move ever reaches the site.
- **Clear ownership.** Internal stakeholders manage a smaller, already-labeled set instead of triaging raw feeds.
- **One direction.** On-prem asks; nothing can push into it. In practice that behaves like a data diode.

Where it breaks:

- **The sandbox holds the raw data.** It needs the strictest controls of all: short retention, encryption, service-only access, no person browsing it, and a data-processing agreement for the provider it runs on. If that is too much, run the sandbox in an on-prem DMZ instead.
- **Private isn't safe by itself.** A smaller perimeter reduces exposure to outsiders, not insiders. Internal teams still need least-privilege roles, access logs and patching.
- **Keep the token vault apart.** If the table that maps tokens back to real values sits beside the tokenized data on-prem, the original data has been rebuilt with extra steps.
- **Promotion rules are policy.** They are versioned, tested and approved in Xano like every other rule, not hard-coded in a Worker.

### An AI strategy is not a JVM: permissions as architecture

Java tried to secure code from inside one shared runtime. Everything ran in the JVM, trusted by default, and a Security Manager checked permissions from within. Few applications used it, and it never became the boundary it was meant to be: Java deprecated it in [JEP 411](https://openjdk.org/jeps/411) and permanently disabled it in JDK 24 with [JEP 486](https://openjdk.org/jeps/486). Isolation moved out of the runtime, to processes, containers and services.

Many AI strategies are repeating the JVM's design. One model or agent platform becomes the runtime, it is connected to the CRM, the ERP, the ad accounts and the file shares, and safety is a layer inside it: a system prompt, a guardrail model, an instruction not to. That is a security manager written in English, and it fails the same way: whatever gets inside inherits everything the runtime can reach.

**Security for AI is permissions as architecture.** The model is a component with no authority of its own. Every capability it uses is a separate, explicit grant, issued and checked at a barrier outside it:

| | AI as a runtime (the JVM pattern) | Permissions as architecture |
|---|---|---|
| Where authority lives | In the platform the model runs in | In gates outside the model |
| Default | Connected to everything; prompts say "don't" | Connected to nothing; each tool, field, purpose and region is granted |
| How a rule holds | An instruction or a guardrail model, which can be argued with | Deterministic code, which can't |
| One prompt injection reaches | Every system the platform can reach | Only what that one call was granted |
| Changing a rule | Re-prompt, re-tune, redeploy | Change a policy row; the next request follows it |
| What an auditor reads | What the model said | What it was allowed to do, signed, with the ledger state that allowed it |

The least-privilege barrier has the same properties everywhere in this article: deny by default; grants per call, per purpose, per field and per region; expiry on every grant; a signature on every decision; fail closed when the policy or the ledger can't be read; and the gate written as the smallest, most deterministic, memory-safe code in the system. The model can be as capable as you like behind that barrier, because capability is not authority.

The concern people have about AI is pointing at a real problem: ambient authority, a system that can reach more than any one task needs. The answer isn't a better-behaved model. It is a structure in which behavior doesn't decide what can be reached.

### Why not Akamai, Fastly or a middleware licence: revenue needs just-in-time state

Two questions come up whenever this architecture is proposed. Why Cloudflare, when Akamai and Fastly are mature edges? And why not keep the integration platform the business already licenses, such as Boomi, Celigo or MuleSoft? The answer to both is the same: the revenue streams that matter now depend on **just-in-time (JIT) state**, decided per event at the moment data leaves, and that state has to live next to the code that sends it.

**Two revenue streams, and the state each one needs:**

| Revenue stream | What moves | JIT state it depends on |
|---|---|---|
| **WMS to Amazon (ASIN)** | Available-to-sell quantity from the WMS, mapped from the business's SKU to the Amazon ASIN, sent as JSON through Amazon's Selling Partner API whenever stock changes. Since **31 July 2025**, the Feeds API no longer accepts XML or flat-file listing feeds; listings go through `JSON_LISTINGS_FEED` or the Listings Items API, in the same JSON shape | One idempotency key per stock change, so a retried update can't oversell or zero a listing; the latest quantity wins, never an older batch arriving late |
| **Google Merchant data layers (JSON)** | Product, price, availability and local inventory as JSON through the Merchant API. Since **18 August 2026**, when the Content API for Shopping shut down, it is the only API route for product data | One key per product change; prices and availability that match the storefront at the moment they're sent; customer-linked signals (reviews, conversions, audiences) sent only under the consent recorded for each person |
| **Both** | Orders, returns and customer events from plugins, the ERP and the CRM | Consent from whichever system captured it (a storefront plugin, the ERP, the CRM), resolved to one signed record before anything leaves |

Both marketplaces made the same move within about a year: **Amazon on 31 July 2025, Google on 18 August 2026**, from batch files and older APIs to JSON sent per item. A middleware flow built around nightly XML or flat files had to be rebuilt either way. That is the moment to rebuild it as per-event, keyed and consent-checked, rather than as the same batch in a new format.

**One JVM moving EDI is a cost centre, not a revenue stream.** The classic integration is a Java runtime between the ERP and the WMS: a Boomi Atom or a Mule runtime (both run on the JVM) exchanging EDI documents such as 850 purchase orders, 856 advance ship notices and 810 invoices on a schedule. That keeps the warehouse running. It doesn't sell anything, and it is built for batches, not for per-event state:

- **The fee grows with every connection.** Integration platforms are priced by connectors, endpoints, flows or message volume, and EDI trading-partner support is usually an add-on. Each new channel (an Amazon account, a Merchant feed, a new marketplace) is another line on the renewal.
- **Access is limited to what the platform exposes.** The flows, the retry logic and the mapping live in the vendor's runtime and designer. The business can't put its own consent check or idempotency ledger inside a flow step without building it again in that platform's terms, and an auditor reads the platform's logs, not the business's ledger.
- **Retries aren't the same as idempotency.** A platform retry re-sends a message; it doesn't know that this stock change, for this ASIN, was already applied. Without a key per intended change, a retry after a timeout can apply the same change twice.
- **Consent isn't in the EDI.** An 850 or an 856 carries no consent. Customer-linked data that reaches Google or a marketplace through the same pipe has no record of what the customer agreed to.

**Why not Akamai or Fastly.** Both are strong edges. Fastly Compute runs WebAssembly, Akamai EdgeWorkers run JavaScript, both offer key-value stores, and Adobe's AEM Edge Functions run on Fastly. The choice here isn't about speed or reach. It is that this design needs, in one account and one perimeter:

- **A single-writer object per key**, so one idempotency key or one customer's consent posture is decided in exactly one place at a time. Cloudflare's Durable Objects do this; an eventually consistent key-value store at the edge doesn't.
- **The zone, the WAF, Access and the private path to the origin** (Tunnel and Workers VPC) under the same account as the code, so the rule file, the gate and the origin lock share one boundary, as described in the DNS and machine-rule sections above.
- **Queues, D1 and KV beside the Worker,** so a webhook can be verified, recorded, keyed and fanned out without leaving the perimeter.

**Most of the stack is already behind Cloudflare.** Choosing it isn't adding a new vendor to the chain so much as using the one most of the software already sits behind. On 16 December 2026, these front doors answered with a Cloudflare `cf-ray` header:

| Already behind Cloudflare | Role in this article |
|---|---|
| **Shopify** (shopify.com, every `*.myshopify.com` store) | Commerce, checkout and customer accounts |
| **Webflow** (webflow.com, `*.webflow.io` sites; Webflow Cloud apps deploy to Workers) | Design and publishing |
| **Klaviyo, HubSpot, Zendesk** | Marketing, CRM and customer service |
| **Okta** | Identity |
| **Notion, Canva, Discord** | Work and community tools |
| **OpenAI, Anthropic** | AI models |

A header shows who answers the front door, not where each application's data or compute lives, and the list is a sample, not a census. But the point stands: the business's traffic already crosses Cloudflare on the way to most of its SaaS. Putting the gate, the ledger and the consent check there puts them where the traffic already is, under one zone and one perimeter, instead of adding a second edge in front of the first.

An organization already on Akamai or Fastly can build the same pattern there, with the idempotency ledger and consent records kept in Xano and checked on every send. What it can't do is skip the per-event state: that is what turns the warehouse's stock and the catalog's prices into revenue on Amazon and Google, without overselling, double-sending, or sending what a customer didn't agree to.

### Build once on the connected stack: export, wrap in Tauri, provision to Unity

Because Webflow, Shopify and most of the SaaS around them already sit behind Cloudflare, an application built on the Worker is connected to all of them from the first day. The design is made in Webflow, the commerce runs in Shopify, the record lives in Xano, and the logic, the gate and the ledger run in one Worker. Every other surface is a **wrapper around the same thing**, not a second application:

| Surface | What it is | What it holds | Where the logic runs |
|---|---|---|---|
| **Web** (a Webflow export or a Shopify theme) | Pages and a module script in the head | Markup and styles | The Worker |
| **Installable web app (PWA)** | The same pages, installed to a desktop or Home Screen | A cache of public assets | The Worker |
| **Desktop (Tauri)** | A small native window, built with Rust, around CRM Sync's `/configure` app | Its own window and nothing else | The Worker, so an old installer still loads the current app |
| **Android** | A packaged app, signed with a release key kept off the build machine's shared storage | The package | The Worker; the installer sits in private R2 and the download link needs a purchase |
| **Unity** (games, 3D, TV and kiosk apps) | A Unity build that calls the same Worker API with a session token | Scenes, assets and a session | The Worker. CRM Sync's revenue ledger is designed to take game channels (Unity, Roblox) under the same identity and session ID; that channel isn't connected yet |

**Why this wins for application development:**

- **One rule set, every surface.** Entitlements, consent, the agent barrier and the idempotency keys are checked in the Worker for the web page, the desktop window, the Android app and the Unity build alike. A permission changed once applies everywhere on the next request; there is no app-store release to wait for.
- **Wrappers are cheap and replaceable.** A Tauri shell is a few megabytes of Rust around a web view, much smaller than shipping a full browser engine with each app. Because the shell holds no logic, a new design published from Webflow reaches every installed copy without a new installer.
- **Provisioning is the same grant.** Installing, licensing and unlocking features is an entitlement, issued by the same ladder as a web purchase. The installer is gated the way a page is.
- **Revenue joins one ledger.** An order in Shopify, a purchase in the app and, once connected, an in-game purchase in Unity all land in the same revenue ledger keyed by the same identity and session ID, under the same consent.

**The rules that keep wrappers from becoming a back door:**

- **A wrapper holds no secrets.** No API keys, no Xano tokens, no signing keys in the package. Anything in an installer can be extracted.
- **Never trust an identity token the client hands over.** CRM Sync accepts a Google ID token without re-checking its signature only when the Worker received it straight from Google's token endpoint. If the PWA, the Tauri shell, a mobile wrapper or a Unity build ever passes one in, it must be verified against the issuer's published keys first; otherwise anyone could write their own.
- **The page hides, the Worker decides, in every shell.** A desktop or game UI can hide a button, but each action is still checked at the Worker.
- **Installers are publications.** They go out through the same gate, signed, from private storage, never from a public folder.

#### Not only a responsive UI: the same Wasm on GPUs, devices and pinned peer links

A wrapper that shows pages is the smallest use of this design. The larger one is that the same compiled WebAssembly (Wasm) module, holding the same rules, runs wherever a decision or a computation is needed, and talks to other machines over links that only trust the peers they were told to trust. That is what makes AI a utility everywhere, rather than a feature on one screen:

| Where it runs | What the Wasm does | How it connects |
|---|---|---|
| **The GPU** (desktop, Unity, a browser) | Hands work to the GPU through wgpu: SPIR-V compiled from Rust, translated per device, and WGSL through WebGPU in a browser, as in the device-rung section above | Local; only the result leaves, under consent |
| **IoT devices** (scanners, sensors, kiosks, gateways) | The same rules module, in a small Wasm runtime such as Wasmtime or WAMR, decides locally what a device may send and redacts before it does | Outbound only, to the Worker or a Cloudflare Tunnel; no open ports |
| **IP to IP** (a warehouse system to the Worker, a store server to the ERP) | Verifies, keys and signs each message before it moves | A TCP or TLS socket from the Worker (`connect()`), or a Tunnel to a private origin, with mutual TLS |
| **Agent to agent** | Checks the mandate, the consent and the idempotency key on both sides before either agent acts | Mutual TLS between the two agents' endpoints, with each peer's key pinned |

**Peer-pinned sockets.** Ordinary TLS trusts any certificate signed by any of hundreds of certificate authorities. A pinned link trusts one thing: the hash of the specific peer's public key, agreed in advance and published the way the JWKS is. With mutual TLS both ends present a certificate, and each checks the other's key hash against its pin:

- **A stolen or mis-issued certificate isn't enough.** The attacker would need the peer's private key, not just any valid certificate for its name.
- **Rotation is a publication.** New pins are published before the old key retires, through the same two-person gate as code, so a key change never breaks a link by surprise.
- **Every message on the link is still checked.** A pinned socket proves which machine is talking. The consent gate, the mandate and the idempotency key still decide what that machine may do, message by message.

The [What Is mTLS? article](https://www.crm-sync.dev/pages/knowledge-base#what-is-mtls) covers mutual TLS for devices, services and agents in more depth.

### A sealed bundle isn't a boundary: from Flash SWF to CUDA and Rust

Flash packed code, images and logic into one SWF file. The file looked self-contained, but every SWF ran inside Flash Player, a large C++ plugin with the browser's privileges. Sealing the bundle didn't make it safe. The risk sat in the player that opened it.

AI code packed for the GPU has the same shape. A CUDA kernel, or a Rust kernel compiled to PTX, is a compact, sealed bundle. It still runs on top of NVIDIA's driver, the CUDA libraries and a container runtime, all large, native and privileged (see [CVE-2024-0132](#why-a-gpu-neocloud-is-too-big-to-bind-tightly) below). Rust makes the kernel memory-safe. It doesn't make the driver safe, and it doesn't decide what data the kernel is handed. Encapsulation hides the code. It doesn't limit what the code can reach.

So AI's access to data models has to be secured in the infrastructure around the bundle, with three controls that hold whatever the bundle contains:

| Control | What it means | Where it runs |
|---|---|---|
| **Data failover** | When the system of record or a region can't be reached, the request fails to a read-only projection or is denied. It never fails over to a wider store, or to a copy without the same rules. | Cloudflare Worker and Durable Object, reading Xano |
| **Memory gating** | A model keeps nothing between calls unless a grant says so. Context for one call is freed when the call ends; anything kept longer needs a grant with a purpose, a field list and an expiry (see [Stack and heap](#stack-and-heap-a-memory-model-for-data-and-permissions)). | The Worker that assembles context; Xano for any grant that outlives a call |
| **Recovery** | Grants can be revoked in one place, edge projections rebuilt from the record, keys rotated, and the record restored to a point in time, with the ledger showing what was allowed before and after. | Xano backups and ledger; Worker KV and Durable Objects rebuilt from Xano |

### Workers above entitlement: AI as a service that scales

Many enterprise data paths still look like this: an IIS web app holds a SQL Server connection string, and anything running inside that app can query any table the connection can read. Connect an AI tool to that app and it inherits the whole connection. The database sees one trusted login, not a model acting for a person.

Entitlement comes first. It is the baseline an enterprise needs before any AI is managed, and the [Entitlement Runbook](https://files.ysl150.com/runbooks/entitlement/) sets it out step by step: identity, relationships and consent checked on every request. The fix is to put the decision above the data, in layers that each do one thing:

1. **Cloudflare Workers sit in front of every data path.** No model, agent or plugin is given a database connection string. Every call goes through a Worker that checks the caller's grant, strips personal fields and signs the request. An existing IIS and SQL Server stack can stay behind it, reachable only from the Worker.
2. **Xano holds the permission rules and enforces them on rows.** Relationship-based access control (ReBAC) asks how the caller relates to the row: owner, team, tenant, agent acting for a person. Rule-based access control (RuBAC) adds conditions: region, purpose, consent state, time. Both are policy rows, checked in Xano endpoints that filter every query, so a model reaches only the rows its grant names.
3. **Webflow publishes design, not data access.** Theme and design modules are published from Webflow, then checked and compiled by a Rust build step at the edge before they're served. A design publish can change how a page looks. It can't add a script that reaches the record.

![Rings of business logic and security enforcement. Clean Architecture's dependency rule applied to entitlement: each ring may know the rings inside it, never the ones outside, and dependencies point inward. Ring 1, the Cloudflare edge, enforces: hybrid post-quantum TLS, WAF, rate limits, Turnstile, CSP, and Access with Entra ID sign-in; it passes Entra app roles on as evidence, never as a grant, caches by audience, never by person, and passes decisions into the shell with HTMLRewriter. Ring 2, Rust Tower (design-tower), adapts: only allowlisted method and path routes, x-proxy-key on ERP calls, timeouts, and SAP and Dataverse calls signed with its own Entra ID service credentials; it validates and never grants. Ring 3, Xano function stacks, decides: a purchase grants a cap, consent gates every release, one ledger row per decision, and Entra roles map to caps. Ring 4, Xano tables, is the record: subjects, roles, capability caps and consent records, knowing nothing of Webflow, WordPress, Drupal, IIS, Entra or the AI model. Outside the rings: Webflow, WordPress and Drupal as shallow hosts that render the shell; Entra ID RBAC app roles; IIS apps on Azure with no entitlement rows in web.config; and AI agents, one event per function call.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.png)

*[Open the image full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.png) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-rings.pdf).*

Read the rings from the outside in. The edge enforces, the Rust adapter validates, Xano's function stacks decide, and Xano's tables hold the record. The hosts outside the rings, whether Webflow, WordPress, Drupal or an IIS app on Azure, render pages but hold no rules. Entra ID roles arrive as evidence, and only Xano turns them into a grant.

![Cloudflare passdown: requests and AI function events. A browser with an Entra sign-in at Access, and an AI agent sending one signed event per function call, both reach the Cloudflare edge first: token and Access check, WAF, rate limit, Turnstile, roles passed as evidence, cache by audience key, HTMLRewriter passdown. The edge forwards to Rust Tower (design-tower), where an allowlisted route equals a function and the gate returns 401, 404 or 504. Xano decides from role, purchase and consent: a cap, yes or no. The decision goes to a ledger and signed queue, one row per decision, with writes leaving in order, and is passed down to the edge, which fills the slots of the shallow host shell (Webflow, WordPress, Drupal or IIS, design only) with allowed fields only, or a public fallback on a no. Nothing is read back into the host. Rules: shallow hosts render and never decide; Entra roles are evidence that Xano turns into caps; Rust Tower validates and forwards, never grants; every AI function event is checked on its own for token, route and cap; Xano is the one place a cap is granted, with a ledger row; the edge caches by audience, never by person.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.png)

*[Open the image full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.png) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-passdown.pdf).*

The same path serves a person and an agent. An AI agent's calls are checked one at a time: each function event carries its own token, names an allowlisted route, and needs its own cap from Xano. A chain of three calls is three decisions and three ledger rows, not one session that inherits everything.


Each layer can be changed without the others: a rule change is a new policy row in Xano, a design change is a Webflow publish, and the Worker never needs to know which model sits behind it. That separation is what lets AI be offered as a service to many teams and tenants without each one becoming a new way into the data.

![Business to infrastructure fanout. Concentric rings with the domain at the centre: the ProductStory crate, caps and consent records, held in Xano. Around it, four application use cases: grant a cap, decide an event, check consent and release content. Around those, eight adapters: the TypeScript edge Worker, the WASM validator, design-tower, the Rust Shopify Function, and mappers for Webflow, Shopify Metaobjects, WordPress ACF and AEM. On the outside, eight matching infrastructure segments: Cloudflare with Access and Entra ID, the Workers runtime, Containers with SAP and Dataverse, Shopify checkout, Webflow CMS, the Shopify Admin API, WordPress and AEM as a Cloud Service. Control flows out; dependencies point in. Adding a platform adds one adapter and one infrastructure segment, and nothing inside moves.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.svg) (1450 × 1090) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-fanout.pdf).*

This is how the service scales. Adding a platform adds one adapter and one infrastructure segment, and removing a platform deletes the same two. The core never names a platform, and no platform holds a rule.


### IIS and Entra ID: escalation risk, and DNS as part of the perimeter

An IIS app that signs people in through Entra ID looks protected: nobody reaches a page without a Microsoft sign-in. But sign-in only decides who arrives. What the app can reach once someone is inside is decided by its service account, its app registration and its config file, and each of those can escalate:

| Path | How it escalates | What closes it |
|---|---|---|
| **App pool identity** | The IIS app runs as a Windows or service account with rights on SQL Server. Anything that runs inside the app, including an AI tool or a vulnerable plugin, gets those rights for every table. | A Worker in front, a least-privilege login per use, and no connection string given to any model |
| **Entra app registration** | Owners of an app registration can add a new client secret or certificate and then act as the app. Application permissions that an admin has consented to reach across the whole tenant, not just one user's data. | Review owners, prefer delegated permissions, use certificates, and treat Entra roles as evidence: Xano turns them into caps |
| **Email claim as identity** | Apps that match users on the `email` claim can be fooled when that address isn't verified, the 2023 "nOAuth" pattern. | Match on the immutable `oid` and `tid` claims, never on email |
| **Secrets in `web.config`** | Connection strings and client secrets sit in plain config on the server. Anyone who can read the file, or a backup of it, holds them. | Move the secrets behind the Worker or into a vault; the IIS app keeps none |
| **Origin reached around the WAF** | A `mail`, `ftp` or `autodiscover` record that points at the IIS server publishes its IP address. Traffic sent straight to that address never passes the WAF. | See the MX record below |

#### Identity providers as attack surfaces: Entra ID, Okta and FGA

The table above assumes the identity provider works. It doesn't always. Entra ID, Microsoft 365 and Okta have each been the way in, and so has the authorization engine behind Okta FGA:

| Case | What happened | What it means here |
|---|---|---|
| **Entra ID actor tokens**, [CVE-2025-55241](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-55241) (2025) | Dirk-jan Mollema found that the legacy Azure AD Graph API didn't check which tenant an internal "actor token" came from. He could [authenticate as any user, including Global Admins, in any other tenant](https://dirkjanm.io/obtaining-global-admin-in-every-entra-id-tenant-with-actor-tokens/). Requesting the tokens left no logs. Microsoft fixed it in July 2025. | The identity provider itself can fail, and it may not log the failure. Entra roles are evidence; Xano keeps its own ledger of what was granted. |
| **SoftSeal**, Microsoft 365 (December 2026) | Guardio Labs found that, with free tenants and Enhanced Filtering for Connectors, Exchange Online checked SPF against an address the attacker supplied, then sealed the result with Microsoft's own ARC signature. Phishing in the name of [101 brands](https://www.it-connect.tech/softseal-microsoft-365-flaw-let-attackers-send-phishing-emails-as-101-brands/), including GitHub, Cisco and Hilton, passed SPF, DMARC and ARC. Microsoft fixed it in December 2026. | A brand whose SPF record includes Microsoft trusts every tenant on Microsoft's mail platform. A pass on SPF and DMARC doesn't prove who sent the message, which matters for every MX and SPF record in the zone below. |
| **Hostile Harbor**, Microsoft 365 (November to December 2026) | Huntress documented an [adversary-in-the-middle phishing kit](https://www.huntress.com/blog/hostile-harbor-phishing-kit) that relays the real Microsoft sign-in and MFA prompt, then registers its own code-only authenticator on the account in as little as 18 seconds. Huntress tied it to more than 2,890 successful logins across 286 identities in 265 organizations. | MFA that can be relayed isn't a gate. A password reset alone doesn't remove the attacker's authenticator. Use phishing-resistant sign-in (passkeys, FIDO2) and alert on every new authenticator. |
| **Okta support system** (September to October 2023) | Attackers used a stolen service account to read support files from [134 Okta customers](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/). HAR files in support cases held session tokens, and five customers' sessions were hijacked. | A session token in a support file is a password. Bind admin sessions to network and device, and strip tokens before anything is shared. |
| **Okta cross-tenant impersonation** (August 2023) | Attackers talked IT help desks into resetting a highly privileged account, then added a second identity provider to the tenant to [impersonate any user](https://sec.okta.com/articles/2023/08/cross-tenant-impersonation-prevention-and-detection). | Identity-provider configuration is itself a privileged grant. Alert on every new or changed identity provider, and limit what the help desk can reset. |
| **Okta AD/LDAP delegated authentication** (2024) | Okta built a cache key with bcrypt, which ignores input past 72 bytes. For usernames of [52 characters or more](https://trust.okta.com/security-advisories/okta-ad-ldap-delegated-authentication-username/), with no MFA and a cached earlier login, any password was accepted. Okta found and fixed it in October 2024. | A small logic bug in the sign-in path opens every account it touches. The gate has to be small, tested and memory-safe, and never the only check. |
| **OpenFGA**, the engine behind Okta FGA and Auth0 FGA | The open-source engine has had several authorization bypasses, where a Check or ListObjects call returned "allowed" for a relation the model should have denied: for example [CVE-2024-42473](https://advisories.gitlab.com/golang/github.com/openfga/openfga/CVE-2024-42473/) and [CVE-2025-48371](https://advisories.gitlab.com/pkg/golang/github.com/openfga/openfga/CVE-2025-48371/). Each was fixed in a later release; whether the managed Okta service was affected is for Okta's own advisories to say. | Relationship-based access control is only as good as the engine that evaluates it. Pin and patch the version, test the model with cases that must be denied, and keep the final decision in Xano, with a ledger row. |

The pattern across all seven is the same: one service was trusted as the gate, and when it failed, nothing behind it checked again. That is why this article treats Entra roles, Okta sessions and FGA answers as **evidence**, not grants. Xano turns the evidence into a cap with a ledger row, the Worker enforces it and fails closed, and the identity provider's configuration, like DNS, can be changed only by a few people behind two-person approval.

#### MIME types and metadata: what a publish may be

A rule file decides what machines do; a file's **type** decides how a browser treats it. An SVG is a document, not a picture: served from the site's own origin it can run with the site's storage, and registered as an icon it is inserted into every page that loads the brand. So publishing is an allow-list, not a filter:

- **The server decides the type, never the uploader.** CRM Sync's brand assets are stored and served only as `image/svg+xml`, `image/png`, `image/jpeg`, `image/gif`, `image/webp` or `image/x-icon`, chosen from the file extension against that list. The caller's `Content-Type` is ignored, the bytes are checked to match the type, and every response carries `X-Content-Type-Options: nosniff`, so a browser can't guess its way to HTML.
- **Each served file gets its own sandbox.** Brand assets go out with a Content-Security-Policy of `default-src 'none'` and `sandbox`, so an SVG opened directly is a script-free document.
- **Elements are allow-listed per kind.** An icon may hold geometry, groups, in-file references and labels. A logo may also keep styles, gradients, masks, filters, text and embedded rasters. Anything else is refused.
- **Metadata is permitted only as named.** Editor metadata from Inkscape or Illustrator (`sodipodi`, `inkscape`, `rdf`, `dc` and similar) may stay, because it is inert, but a file that rebinds a prefix to the HTML, SVG or XLink namespace is refused, since that is how `<html:script>` would run. Embedded rasters are allowed only as base64 PNG, JPEG, GIF or WebP data. Unclosed CDATA, CDATA holding markup, DOCTYPE and ENTITY declarations, and `xml-stylesheet` instructions are refused.
- **Refused, not rewritten.** A file either passes as sent or comes back with the reasons. Silently "cleaning" a file means publishing something nobody approved.
- **The well-known files carry their own types.** The JWKS is `application/jwk-set+json` and security.txt and robots.txt are `text/plain`, each from the same protected origin as the pages they describe.

Photos need the same rule for their metadata. EXIF and XMP can carry GPS coordinates, camera serial numbers and the author's name, so a publish should keep only the fields on the allow-list (copyright, credit, the alt text) and drop the rest before the file goes out.

#### Zanzibar is a model, Okta FGA is a product

Three names get used as if they were one:

| Name | What it is | Where the relationship data lives | Who answers "is this allowed?" |
|---|---|---|---|
| **Google Zanzibar** | Google's internal authorization system, described in a [2019 paper](https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/). Not sold. | Google's own infrastructure | Google, for Google's products only |
| **OpenFGA** | An [open-source engine](https://openfga.dev/) built on the Zanzibar model, created by Auth0 and now a CNCF project | Wherever you run it | Your OpenFGA server, over the network |
| **Okta FGA** (formerly Auth0 FGA) | Okta's [managed service](https://docs.fga.dev/), built on OpenFGA | Okta's tenant | Okta, over the network, on every check |
| **CRM Sync (Zanzibar-style)** | The same model, on parts the business owns | Xano, as ownership tuples (`order:5512#owner@subject:…`) | A WASM `is_owner` check inside the Worker, with no network call; each decision logs its rules version |

The model is the same in all four: access is a relationship ("this person owns this order", "this order belongs to this household"), and a check follows the relationships. What differs is **custody**. With Okta FGA, the graph of who bought what, and who belongs to which team or household, sits in a vendor's tenant, and every permission check depends on that vendor being up and not breached. That is the OpenFGA row in the table above. With a Zanzibar-style check on your own record, the graph stays first-party, and an outage or breach at an identity vendor can't answer "allowed" for you.

#### Why custody matters for revenue: first-party audiences without buying third-party data

The relationship graph isn't only a security asset. It is the source of the business's best audiences. A customer who signs in, buys and consents is a known, first-party relationship, and that relationship is what Google's advertising and AI tools reward.

The path, using parts already described in this article:

1. **Sign in with Shopify's customer account (OIDC).** The [Customer Account API](https://shopify.dev/docs/api/customer) gives a verified email and a stable subject for the person who placed the order. Identity comes from the store's own relationship with the customer, not from a matched or rented profile.
2. **The order writes an ownership tuple, and consent is recorded at the same moment.** The tuple says this subject owns this order; the consent record says which purposes they agreed to, including Consent Mode v2's `ad_user_data` and `ad_personalization`.
3. **An audience is a query, not a purchase.** "Bought twice in 90 days and granted ad consent" is a read over tuples and consent records in Xano. No list is bought, and nothing is enriched by a data broker.
4. **Only a hash leaves, and only with consent.** The gate sends a SHA-256 hash of the normalized email to a BigQuery dataset inside a VPC Service Controls perimeter, for [Customer Match](https://support.google.com/google-ads/answer/6379332) and [enhanced conversions](https://support.google.com/google-ads/answer/9888656). No consent means nothing is sent.
5. **Vertex AI models the value inside the same perimeter.** A propensity or lifetime-value model in [Vertex AI](https://cloud.google.com/vertex-ai/docs) or BigQuery ML trains on pseudonymous IDs and category counts, never raw email or address. Its scores feed value-based bidding and audience expansion.
6. **Withdrawal flows back the same way.** When consent is withdrawn, the next audience refresh drops the person, because the query reads the consent record at the time it runs.

Why this beats buying third-party data:

- **Consent you can show.** A bought list arrives without evidence that each person agreed to your use. First-party audiences carry a signed consent record per person, per purpose, at the time of the action.
- **Tied to real revenue.** Each audience member is linked by tuple to orders the business actually took, so conversion value sent back to Google is measured, not modelled from someone else's data.
- **Nothing new to buy, and nothing new to breach.** No audience SaaS, no enrichment vendor, no second copy of customer data in another tenant. The Zanzibar-style graph stays in Xano, the hash goes to Google only under consent, and the decision is made at the gate.

Customer Match and enhanced conversions are subject to Google's eligibility rules and customer data policies, and the business remains responsible for its own consent notices.

To work through it with your own numbers, the [Webflow to GA4 tool](https://files.ysl150.com/runbooks/global-martech/tool/) builds the events, the audience profile and the ad spend, and includes a Vertex AI profiles and adaptive search ROI example. The Entitlement Runbook maps each rung of the ladder to the revenue it opens, in [From entitlement to revenue opportunity](https://files.ysl150.com/runbooks/entitlement/#from-entitlement-to-revenue-opportunity).

#### Floodlight after the Thank you page: sign-in and terms forms are the revenue interface

Many organizations still pay agencies and tools to count a **Thank you page view** as the sale, and to read revenue from a Floodlight tag on that page. On Shopify that page no longer runs added scripts. Additional Scripts and order-status script tags stopped on Plus stores in August 2025 and on other plans in August 2026, and Shopify stops injecting script tags into storefronts entirely on 1 March 2027.

| What the organization still has | What it gets now |
|---|---|
| Floodlight in Additional Scripts or a script tag on the order-status page | Nothing fires. Floodlight sales and revenue in Campaign Manager 360 and Search Ads 360 fall toward zero while real sales don't |
| Floodlight moved into a Shopify custom pixel on `checkout_completed` | It fires, from Shopify's sandboxed [pixel environment](https://shopify.dev/docs/api/web-pixels-api). Click matching can be weaker, so measure the match rate rather than assume it |
| A page-view counter on the Thank you page (no order ID) | Page loads, not orders. Reloads and return visits inflate it, and it carries no revenue value |

The cost isn't only in reports. Value-based bidding (target ROAS, maximize conversion value) learns from those revenue values: missing revenue lowers bids on campaigns that are working, inflated counts raise them on campaigns that aren't, and finance reads a measurement gap as a sales drop. If an old tag and a new pixel both fire, revenue is counted twice unless each conversion carries the order ID.

**The fix is to stop treating the last page as the revenue interface, and make the first ones do it: sign-in and the terms and consent form.** Those are the moments a business learns who the customer is and what they agreed to, and both are first-party:

- **Sign-in is the identity.** A Shopify customer-account (OIDC) or Google sign-in gives a verified subject, reconciled in Xano and linked to every later order by an ownership tuple. Revenue is attributed to a person the business knows, not to a page load.
- **The terms of use (TOU) form is the contract, and it isn't ad consent.** CRM Sync's consent form records each purpose separately: terms (`tos`), privacy, cookies, marketing, newsletter, and agent permissions (`a2a`, `ap2`). Each one is a signed record in Xano and is mirrored to the Shopify customer as `accepts_…` or `rejects_…` tags. Accepting terms never turns on advertising, and a newsletter sign-up isn't ad consent either; only the marketing grant maps to `ad_user_data` and `ad_personalization`.
- **Paying doesn't accept terms.** Where a purchase grants a right that needs the terms, such as turning a customer's content into machine-readable features, the entitlement is refused until the buyer's own record shows acceptance. The order stays payable, and because the grant path is idempotent, it is granted normally once they accept.
- **Revenue is recorded from the paid order, server-side, once.** The Shopify `orders/paid` webhook is verified at the Worker and written to Xano. The release gate checks the buyer's latest consent. Only then is the conversion sent to Google with its value and currency, and a hashed email for enhanced conversions or a click ID. The order ID is the idempotency key, sent as the conversion's ordinal, so a retried webhook can't count the same sale twice. Campaign Manager 360 accepts this through its [Conversions API](https://developers.google.com/doubleclick-advertisers/guides/conversions_overview).

The browser pixel can keep reporting the visitor's Consent Mode choice, but it no longer decides what counts as revenue. Revenue counts when a signed-in customer, under recorded terms and consent, pays for an order, and it is sent once, from the server. CRM Sync already sends consented Customer Match audiences this way through Google's Data Manager API; a Floodlight conversion upload follows the same path but isn't built yet. The [Webflow to GA4 tool](https://files.ysl150.com/runbooks/global-martech/tool/) shows the event names each system uses for the same purchase, in its crosswalk, so a server-side conversion can replace a page-view tag one event at a time.

#### The MX record: one zone, one perimeter

To put a site behind Cloudflare's WAF, its DNS has to be managed by Cloudflare. That means the whole zone on Cloudflare's nameservers, or a CNAME (partial) setup on Business and Enterprise plans. Either way, every record in the zone has to come across exactly, and the MX records most of all, or mail stops.

- **Mail records can't be proxied.** Cloudflare's proxy carries web traffic, not mail, so MX hosts stay DNS-only. If the MX host resolves to the same address as the IIS web server, the record tells anyone where the origin is. Keep mail on its own host or provider, and lock the web origin so it only answers Cloudflare: a Cloudflare Tunnel, Authenticated Origin Pulls, or a firewall that allows only [Cloudflare's IP ranges](https://www.cloudflare.com/ips/).
- **The zone also proves who you are.** The same zone holds the Entra ID custom-domain verification record (a TXT or MX record), SPF, DKIM and DMARC, and the verification records for Google Search Console and Merchant Center, Amazon SES and most SaaS tools. Anyone who can edit the zone can prove the domain to a new service, receive its password-reset mail, or point one of its names somewhere else. **DNS edit rights are an identity grant.** Give them to as few people as Global Administrator, behind the same two-person approval.
- **One registrable domain, one perimeter.** Every domain is its own zone, with its own WAF rules, Access policies, DNSSEC and audit log. Ten domains bought over ten years are ten perimeters, and usually some of them are forgotten. Put every namespace the business exposes under one domain, as subdomains, so one set of rules covers all of them.

#### Namespaces reached by ERP, plugins and commerce: a JDA WMS reference architecture

A distribution business running a legacy JDA (now Blue Yonder) warehouse management system shows how many namespaces one domain carries. The WMS runs on Windows and IIS with SQL Server behind the firewall, RF handhelds work the floor, and orders, stock and shipments move between it and every other system:

| Namespace (example) | Reached by | DNS records it depends on | Risk if left alone |
|---|---|---|---|
| `wms.example.com` | Warehouse staff and RF devices; the JDA WMS portal on IIS | A record to the on-prem server | Origin exposed; every IIS escalation path in the table above |
| `edi.example.com` | Trading partners sending purchase orders and advance ship notices over AS2 | A record, certificates, partner IP allowlists | Partners hold certificates and addresses, so a move without notice breaks orders |
| `erp.example.com` | SAP S/4HANA or SAP BTP, Microsoft Dynamics 365 | CNAME to the SaaS host, TLS certificate | A dangling CNAME left after a service is retired can be taken over |
| `shop.example.com` | Shopify or another e-commerce platform, and its plugins | CNAME, verification TXT records | Plugins added over the years keep their verification and sending rights |
| The domain's mail (MX, SPF, DKIM, DMARC) | Every system that sends as the domain: SAP, Dynamics, the WMS's alerts, Klaviyo, the store's plugins | MX, one SPF record with an `include` per sender, a DKIM key per sender, DMARC | SPF allows at most 10 DNS lookups ([RFC 7208](https://www.rfc-editor.org/rfc/rfc7208#section-4.6.4)); a sender nobody remembers still sends as you |
| Feeds and claims | Google Merchant Center and Amazon, for product feeds and website or brand claims | Verification TXT records or HTML tags, DKIM CNAMEs for Amazon SES | Whoever controls the zone can re-verify the claim and redirect it |

The order of work:

1. **Inventory the zone.** List every record, the system that needs it, and its owner. A record with no owner is either retired or a risk.
2. **Move the zone to Cloudflare in one piece.** MX records DNS-only, mail off the web origin, DNSSEC on.
3. **Lock every origin to Cloudflare.** The WMS, the EDI endpoint and any IIS app answer only through a Tunnel or the Cloudflare IP ranges.
4. **Make the namespace list a policy record.** As with the [origin allowlist](#one-worker-any-theme-a-webflow-export-and-a-shopify-theme-with-the-same-permissions), each namespace is a row in Xano that says what may reach it, so the Worker enforces it and an auditor can read it.
5. **Retire records with the services.** When SAP, a plugin or a feed is switched off, its CNAME, its SPF `include` and its DKIM key go in the same change.

#### When data crosses clouds: the encryption policy travels with it

The namespaces above rarely stay on one cloud. Product and price data held in an IIS app on Azure has to reach Google Merchant Center on Google Cloud. Orders and ship-to addresses have to reach a WMS that now runs on AWS. Each move is a channel migration, and each cloud protects data its own way:

| | Azure | Google Cloud | AWS |
|---|---|---|---|
| Key service | Azure Key Vault, Managed HSM | Cloud KMS, with [External Key Manager](https://cloud.google.com/kms/docs/ekm) | AWS KMS, with an [external key store](https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html) |
| Where a key works | Its own tenant and region | Its own project and location | Its own account and region |
| What leaves with the data | Nothing: the key and its rules stay behind | Nothing | Nothing |

A key in one cloud can't protect data in another, and the access rules attached to it don't follow the data either. When a file leaves Azure, it's decrypted, sent, and encrypted again under whatever the destination does by default. For that moment, and in every AI layer that reads it on the other side, the only protection is whatever the next team remembered to set up.

**The fix is a policy that is part of the payload, not part of the cloud.** Before any record leaves, the gate Worker wraps it:

- **Field-level encryption.** Personal fields (a ship-to name and address, an email, a phone number) are encrypted one by one, with a data key wrapped by a key the business controls, not by the source cloud. Fields the destination doesn't need are stripped, not encrypted.
- **A signed policy that goes with it.** Each payload carries a policy ID and a signed header from Xano: the data class, the purpose, the destinations allowed, the fields each destination may decrypt, and an expiry. Merchant Center gets product and price fields and no personal data. The WMS gets the ship-to fields it needs for one shipment, and nothing about consent or marketing.
- **Decryption only at a named stop.** The receiving Worker or adapter checks the signature and the policy before it unwraps anything, and decrypts only the fields the policy names for that destination. An AI layer on the other side, whether Vertex AI, Bedrock or Workers AI, gets the same treatment: it sees only the fields its grant names, for one call.
- **The policy outlives the channel.** Moving the WMS from on-prem to AWS, or moving a feed from one Merchant Center API to the next, changes the adapter, not the policy. The policy ID stays the same, so the data keeps its protection through the move, and the ledger shows the same rule before and after.

This is the same rule as everywhere else in this article, applied across clouds: Xano decides, the Worker enforces, and the data carries its own proof of what it's allowed to do. A migration plan that lists servers and endpoints but not the policies the data carries has left the AI layers open on the other side.

#### The perimeter isn't a purchase order: 2FA, SaaS tools and the "all access" upgrade

Reinforcing the information-security perimeter is often read as a procurement task: buy a security product, buy a SaaS tool that promises the cloud is covered. A purchase adds a vendor, not a perimeter. Every SaaS tool that can reach the clouds is one more door, and each is guarded by its own sign-in.

**2FA decides who gets into the tool, not what the tool can do.** Once someone is past it, whether they passed it, relayed it ([Hostile Harbor](#identity-providers-as-attack-surfaces-entra-id-okta-and-fga) above) or stole the session afterwards, they hold everything the tool holds. In [CircleCI's January 2023 incident](https://circleci.com/blog/jan-4-2023-incident-report/), malware on an engineer's laptop stole a session that was already backed by 2FA, and the attacker used it to take customer secrets that CircleCI stored for builds.

The tools that move data between clouds hold the most, because they need credentials for every cloud they touch. The login is rarely the damaging step. The damage comes from the **entitlement upgrade** that follows it: a change that turns one tool's access into "all access".

| Tool | How the upgrade happens | What it reaches | What closes it |
|---|---|---|---|
| **Terraform** (HCP Terraform, Terraform Enterprise, or a CI runner) | A change adds an IAM role binding, a new provider or wider cloud credentials. A plan can run code with the workspace's credentials (the `external` data source runs during plan), and [state files hold secrets in plain text](https://developer.hashicorp.com/terraform/language/state/sensitive-data). | Every account, subscription and project the workspace can change, on AWS, Azure and Google Cloud | Separate read-only plan credentials from apply credentials; short-lived [dynamic provider credentials](https://developer.hashicorp.com/terraform/cloud-docs/workspaces/dynamic-provider-credentials) per run; a policy check that denies IAM changes without two-person approval; encrypted, access-limited state |
| **Kubernetes** | A role with the RBAC `escalate`, `bind` or `impersonate` verbs, or the right to create pods that run as a more powerful service account ([RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/)) | Every secret in the namespace or cluster, and every cloud the workloads' identities can reach | No wildcard roles; admission policy on privileged pods; alerts on those verbs; cluster-admin only as break-glass |
| **CI/CD and SaaS integrations** | A long-lived token, or a session, with access to every environment and cloud | The secrets and data each pipeline moves | Short-lived OIDC credentials per job, scoped to one environment; no stored cloud keys |
| **Cloud consoles through SSO** | An Entra ID or Okta group mapped to an admin role in AWS or Google Cloud; adding a user to the group is the upgrade | The whole account or project | Alerts and two-person approval on membership changes for any group mapped to an admin role |

In this architecture, procurement records a vendor. The perimeter is defined by grants:

- **Every SaaS tool is a subject in Xano, like any agent.** It has caps: which clouds, which data classes, which direction, and an expiry. A tool with no cap row has no access, whatever was bought.
- **Data between clouds goes through the Worker**, wrapped in the [encryption policy](#when-data-crosses-clouds-the-encryption-policy-travels-with-it) above. A tool reached with stolen access gets ciphertext, without the fields the policy keeps from it.
- **An entitlement upgrade is a change request, not a setting.** A new IAM binding, a new RBAC verb or a new set of provider credentials needs two-person approval and a ledger row, the same as a grant to a person.

The question to ask a vendor isn't "does it support 2FA?" It's "what can it reach after 2FA, and who can widen that?"


![As built: a pull request runs CI with no secrets (static harness and contract tests; files-ysl150 also runs its red team on a preview). A merge to main is not where the two people sign: GitHub holds no Cloudflare deploy token, so a stolen GitHub token can merge but cannot release. CI opens a release request at gate.ysl150.com with its own service key and report; it is refused on a critical finding or a policy-hash mismatch and expires in 24 hours. Two approvers, one security owner and one service owner and never the requester, sign in through Cloudflare Access. The gate then releases a 15-minute token with only that service's permissions, CI deploys and reports the version ID, and the token is revoked. Every step is a row in an append-only, hash-chained ledger. Post-quantum transport: approvers reach the gate through Cloudflare's edge, which negotiates hybrid X25519MLKEM768 with browsers that offer it; scripts/security-review.mjs checks it, but it is not yet a required gate event, and the Worker to Xano hop is still classical. Rules added for autonomous agents: AI code review and a red team that models offensive RCE findings defensively; the Rust Tower decision ladder, which validates and never grants; human-in-the-loop escalation before any autonomous data access; two humans approve a release-managed agent's data commit; and Xano on Postgres with failover in front of any database that is a single point of failure, failing closed.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.svg) (1440 × 1090) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-two-person.pdf).*

This is the same rule applied twice. Code reaches production only after two people approve it at a self-hosted gate, with a 15-minute deploy token and an append-only ledger. An autonomous agent's commit to data waits for the same two approvals, after AI code review, the Rust Tower ladder and a human-in-the-loop escalation. The [Entitlement Runbook](https://files.ysl150.com/runbooks/entitlement/#two-person-release-for-code-and-for-agents) sets out both.

#### Machine rule definitions: why they publish only from the protected boundary

Some files aren't read by people. Machines read them and act on them automatically, at scale, with no one checking first. They are rule definitions for machines, and each one is a boundary decision:

| File | Which machines obey it | What it says | If it's unreachable or changed |
|---|---|---|---|
| **`/.well-known/security.txt`** ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)) | Researchers' tools, scanners, partners' security teams | Where to report a problem (`Contact`), until when the file is valid (`Expires`), and its official address (`Canonical`) | Reports go nowhere, or to an attacker's address |
| **`/robots.txt`** | Search engines and AI crawlers | Which paths they may fetch, and with Cloudflare's `Content-Signal`, whether content may be used for search, AI answers or AI training | A 5xx answer makes Google pause crawling the site; a changed file can open everything to AI training |
| **`rel="nofollow"`, `noindex`** | Search ranking and indexing | A link passes no ranking credit; a page stays out of search results | Internal tool pages and boundary-only pages start appearing in search |
| **`/.well-known/jwks.json`** | Every server that verifies a signed token, receipt or certificate | The public keys that signatures are checked against | Unreachable: verification fails closed and agent checkouts stop. Swapped: forged tokens pass |
| **Terraform configuration** (HCL, and the YAML files that feed it) | Terraform, applying to Cloudflare, Entra ID and each cloud | TLS settings, Access rules and roles for each boundary | One changed line, applied once, opens a whole boundary |

None of these grants anything to a person. But every one of them is trusted by machines without a second look, so whoever can publish them, or take them offline, decides what thousands of crawlers, verifiers and deploy runs do next. That is why they can be published only from the DDoS-protected boundary:

- **Availability is part of the rule.** A rule file that can be flooded offline is a rule that stops working on demand. security.txt, robots.txt and the JWKS are served from the proxied Cloudflare edge, behind its DDoS protection and WAF, from an origin that answers only Cloudflare.
- **Integrity comes from one origin.** Each file is served over HTTPS from the same protected origin as the pages it governs, with HSTS, so a spoofed host or an exposed origin address can't serve a different copy. RFC 9116 also recommends signing security.txt with an OpenPGP cleartext signature.
- **Publishing goes through the same gate as code.** A change to security.txt, robots.txt, a nofollow rule or a key set is a release: reviewed, approved by two people, and recorded in the ledger. Terraform plans and applies only from a protected runner with short-lived credentials, and its state is never public.
- **The rule and what it governs share a boundary.** A robots.txt, security.txt or JWKS published from somewhere less protected than the site it describes is the weakest link: attackers go after the rule file, not the site.


#### HCL, YAML and Kubernetes base64: infrastructure definition vs runtime definition

The rule files above are configuration a machine trusts. Two languages carry most of it, and they define different things.

| | Terraform (HCL) | YAML |
|---|---|---|
| **Format** | HashiCorp Configuration Language in `.tf` files (or `.tf.json`); plain text, but not YAML | Indented key–value text in `.yaml` / `.yml` files |
| **Defines** | **Infrastructure**: zones, DNS, TLS settings, Access rules, Workers, roles, the zone's security.txt | Whatever reads it: Kubernetes manifests, GitHub Actions, CloudFormation, Ansible, or a list Terraform loads |
| **Applied by** | `terraform plan`, then `terraform apply`, once per reviewed change | The tool that owns it; for Kubernetes, the cluster's API server, continuously |
| **Remembers state in** | `terraform.tfstate` (JSON; can hold secrets in plain text, so never in git) | Kubernetes: etcd, the cluster's database |
| **OpenTofu** | The open-source fork of Terraform (Linux Foundation, MPL-2.0): the same HCL and `.tf` files, `tofu plan` / `tofu apply`, the same providers and `yamldecode`, and built-in state encryption | Reads the same YAML lists |
| **How they meet** | Terraform reads a YAML list with `yamldecode(file("teams.yaml"))` and turns each entry into resources, so people who don't write HCL can edit the list | |

**OpenTofu encrypts the state; Terraform doesn't.** Since version 1.7, OpenTofu can encrypt the state and plan files on the client with AES-GCM, using a key from a passphrase (PBKDF2) or a cloud key service such as AWS KMS or Google Cloud KMS. A copied state file is then ciphertext, the same principle as encrypting etcd at rest or sealing keys in KV. With Terraform, the protection is only the storage backend's access control and encryption. Configurations written for Terraform up to the fork (1.5 / 1.6) generally run unchanged under `tofu`; test features added since before switching a production pipeline.

**Kubernetes YAML is a runtime definition.** A Terraform file says what infrastructure should exist; a Kubernetes manifest says what should be running right now: which containers, how many, with which settings and secrets. The cluster stores it in etcd and keeps reconciling to it, so a changed manifest changes the running system within seconds, with no second step.

**Base64 in a Kubernetes Secret is encoding, not encryption.** A Secret's `data` values are base64, so `password: cGFzc3dvcmQ=` is the word `password` to anyone who runs `base64 -d`. Base64 only makes bytes safe to put in YAML or JSON. Everyone who can read the manifest, the etcd database or its backups, CI logs, or `kubectl get secret` can read the value. Treat a Secret manifest as the secret itself:

- **Never commit Secret YAML.** Keep the value in a secret manager and let a controller (External Secrets, Sealed Secrets or SOPS) put it into the cluster at runtime.
- **Encrypt etcd at rest** with a KMS provider, so a copied disk or backup holds ciphertext, not base64.
- **Limit who can read Secrets.** Kubernetes RBAC rights to `get`, `list` or `watch` secrets are as powerful as the secrets themselves; grant them to almost no one.
- **Prefer short-lived credentials** issued at runtime (workload identity, OIDC) over long-lived values stored in a Secret.

**The same rule in CRM Sync.** Keys travel as base64url everywhere in JOSE: the public `x` in the JWKS, every JWS signature. That is transport, not protection. The private half is sealed with AES-GCM under a master key held as a Worker secret before it is stored in KV, and it is never published, so reading the stored record or its encoding gives an attacker nothing.

### Stack and heap: a memory model for data and permissions

Programs keep data in two kinds of memory, and the split between them is a useful model for both data modeling and permissions.

- **The stack** holds the data for one function call: its local variables, of a size known in advance. It is set up when the call starts and freed automatically, all at once, when the call returns. It is fast and private to the call.
- **The heap** holds data that has to outlive the call, or whose size isn't known in advance. It is allocated on request and reached through references, so many parts of a program can share it. Something has to decide when it is freed: an owner in Rust, a garbage collector in Java and JavaScript, the programmer in C.

Most memory bugs live at the boundary. Use-after-free, double free and leaks are heap bugs: the question of who owns the memory, and when it ends, was answered wrongly. The worst stack bug is a reference that **escapes**: a pointer to a call's local data kept after the call has returned. Rust refuses to compile that, with the error "[borrowed value does not live long enough](https://doc.rust-lang.org/error_codes/E0597.html)" ([the stack and the heap](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html#the-stack-and-the-heap), in the Rust Book).

The same split, applied to the systems in this article:

| | Memory | Data modeling | Permissions |
|---|---|---|---|
| **Stack** | Lives for one call; freed on return; private to the call | The request's working set: the decoded token, the consent decision, decrypted fields, the context assembled for one model call | A grant issued for this request, which expires with it |
| **Heap** | Outlives the call; shared by reference; needs an owner | Records in the system of record, caches, queues, logs, embeddings | Standing access: roles, service accounts, long-lived tokens |
| **Ownership** | One owner decides when the memory ends | Each record has one system of record that may change or delete it | Each standing grant has one owner who can revoke it |
| **Escape** | A reference outlives its frame | Request data written into a log, a cache, KV or a vector index | A per-call token stored and reused later |

The rules that follow:

- **Keep sensitive data stack-shaped.** Decrypt, use and drop it inside the call. A decision about one request should leave nothing behind but the signed decision.
- **Promote to the heap only on purpose.** Writing request data into a lasting store is a promotion, and it goes through the gate with a label, the same way the sandbox promotes records to on-prem.
- **Give everything on the heap an owner, a lifetime and a reader list.** A record without an owner can't be deleted on request; one without an expiry is kept forever; one without a reader list is readable by anyone who finds it.
- **Block escapes in the types, not in review.** Rust stops a reference outliving its frame at compile time. In a service, the equivalents are a `Pii<T>` wrapper that can't be serialized or logged, [`zeroize`](https://docs.rs/zeroize/latest/zeroize/) on secrets when they go out of scope, and a gate that is the only code allowed to write to a lasting store.

For AI the mapping is direct. A model's context window is stack: assembled for one call, from what the gate allowed, and gone when the call ends. Long-term memory, fine-tuning data and embeddings are heap: they outlive the conversation, so each needs an owner, a region, the consent it was made under and a way to delete it. Most AI data leaks are escapes, where something placed in one call's context ends up in a store that outlives it.

#### In business terms: who clears the file room

Picture a company handling paperwork.

- **The stack is a meeting whiteboard.** Everything on it is for one meeting, one function call. When the meeting ends the board is wiped, automatically and completely. It is fast and private, and nothing on it survives the meeting.
- **The heap is the shared file room.** Anything that has to outlast the meeting goes into a folder there, and people across the company can be handed a slip saying where it is. The hard questions all live in the file room: who may open a folder, who may change it, and who throws it away, and when.
- **Ownership answers "who throws it away?"** Every folder has exactly one accountable owner, and it is shredded when the owner is done. Others can be lent access: many people may read, or one may edit, never both at once.

Each language runs the file room differently:

| Language | Who clears the file room | In business terms | What goes wrong |
|---|---|---|---|
| **C** | The programmer, folder by folder | No records policy: every employee shreds their own files | Forget, and storage fills up (a leak). Shred too early, and someone works from a destroyed file, which is how most serious security bugs are exploited. |
| **Java** | A garbage collector sweeps periodically, removing what nobody refers to | Facilities staff dispose of files on their own schedule | Nothing in use is shredded, so that class of bug is gone. Cleanup costs extra space and occasional pauses, and a secret can't be guaranteed destroyed on time: the crew may have copied it while tidying. |
| **Python** | Each object counts who uses it and is freed at zero; a collector handles circular cases | A sign-out sheet on every folder | Safe for ordinary code, but much of Python's speed comes from libraries written in C, such as NumPy and image and model loaders, so C's risks sit underneath. |
| **JavaScript and Next.js** | A garbage collector in V8, like Java's | The same facilities crew | Memory corruption isn't the main business risk; data lifetime is. A long-running server keeps anything stored outside a request alive across requests, so one customer's data can reach the next, and data rendered on the server is copied into the page sent to the browser. Both are escapes. |
| **Rust** | Nobody sweeps; the ownership rules are checked before the software ships | An auditor approves the records plan before the company opens | Every folder has one owner and is shredded the moment the owner is done. A plan that could shred a file in use, or keep a slip to a wiped whiteboard, is rejected at build time rather than found in production. |

The trade, for a business: C is fast and cheap to run and expensive when it fails, because its mistakes surface as breaches. Java, Python and JavaScript buy safety at runtime, paid for in memory and pauses, and give up control over *when* data is destroyed. Rust buys safety at build time: more effort up front, then no cleanup overhead, predictable disposal, and secrets wiped exactly when their owner finishes.

Most organizations run their data the Java way: a retention job sweeps eventually. Permissions as architecture runs it the Rust way. Each record has an owner, a lifetime and access rules decided before it is stored, and the system enforces them instead of people remembering to.

### Immutable and dynamic data: what goes in KV, and what doesn't

Workers KV is built for data that is read constantly and written rarely. A write is visible at once in the location that made it, and [can take up to 60 seconds](https://developers.cloudflare.com/kv/api/write-key-value-pairs/) (or the reader's `cacheTtl`) to appear everywhere else; two writes to the same key race, and the last one wins. KV also has no [jurisdiction restriction](https://developers.cloudflare.com/data-localization/compatibility/) for where its values are stored. So the dividing line is whether the value changes, and whether a reader acting on the old value causes harm:

| Data | Changes | Where it belongs | Why |
|---|---|---|---|
| A published policy bundle, keyed by version (`policy:v42`) | Never; a new version gets a new key | KV | Immutable: every location agrees, however late it reads |
| The pointer to the current version (`policy:current`) | Rarely | KV, with the stale-bundle threshold in the gate | A reader that lags a minute uses the previous version, which was also signed and valid |
| Allowlists, translations, the docs index | Rarely | KV | Read on every request; a short lag is harmless |
| Revoked tokens (a denylist that expires with the token) | Write once | KV | Each entry is written once and never edited; the up-to-60-second gap between locations is a known, stated window |
| Consent, entitlements, a checkout in progress, idempotency keys, counters | Constantly | A Durable Object per subject, or Xano | Needs one consistent answer now; KV's last-write-wins and lag would let two requests both pass |
| Personal data | Varies | Xano in the subject's region, or a Durable Object restricted to a jurisdiction | KV can't be pinned to a jurisdiction |

The rule: in KV, write new keys instead of changing old ones, and name them by version. Anything that must be current, per person, or kept in a region goes to a Durable Object or to Xano.

### Claims and extras: layered permissions for people

Signing in proves who someone is. It shouldn't decide everything they may do. CRM Sync's `/auth/me` keeps identity, profile and permission in separate layers, and each layer can only narrow what the one before it allows:

| Layer | Holds | Changes | Lives in |
|---|---|---|---|
| **Token** | The subject ID and an expiry, signed | Never during its life; revoked on logout | The JWT, checked by the Worker; revocations in a KV denylist |
| **Account status** | Active or deleted | Rarely | Xano, checked before anything else runs |
| **Claims** | Identity links: the Google subject, the Shopify customer ID | Rarely; reconciled at sign-in | Xano, `user_claims` |
| **Extras** | Profile and preference fields | Often; cleared when marketing consent is withdrawn | Xano, `user_extras` |
| **Entitlement** | What this person may use: roles and capability caps | When they buy, are granted or lose access | Xano, returned to the page as a hint only |
| **The decision** | Whether this call, for this purpose, is allowed | Every request | The gate Worker |

Four design rules come out of it:

- **The token proves identity, nothing more.** Roles and preferences aren't baked into it, because a seven-day token can't take back a permission withdrawn on day two.
- **Check status before any write.** A deleted account is refused before any identity reconciliation runs. On 31 August 2026 the order was reversed, and a stale token for a deleted account created a real Shopify customer on every call.
- **Extras follow consent.** Profile fields that exist for marketing are cleared when marketing consent is withdrawn. Transactional records stay, because they rest on the contract, not on consent.
- **The page hides; the Worker decides.** Entitlements reach the page so it can hide controls a person can't use. Hiding is a convenience. Every request is still decided at the gate.

Agents get none of this by default. An agent acts under a mandate issued for a task, with its own cap and expiry, never under the person's sign-in.

### `Arc`, row gating, claims and extras: who may share what

Rust's `Arc<T>` (*atomically reference counted*) lets many parts of a program share one value in memory. `Arc::clone` doesn't copy the data; it hands out another handle and adds one to a counter. When the last handle is dropped, the counter reaches zero and the value is freed, with no garbage collector. An `Arc` is read-only by default; changing the value needs a lock, `Arc<Mutex<T>>`, so only one holder writes at a time, and the compiler won't let you skip it. (Rust Workers run as single-threaded Wasm, where the non-atomic `Rc` is usually enough; `Arc` matters when threads really share data.)

In the file-room picture, an `Arc` is one master document with a sign-out sheet: everyone gets a handle to the same copy, the sheet counts who still holds one, and the last one to hand it back shreds it. What an `Arc` doesn't have is a clerk. Holding a handle *is* the permission. That is the whole difference from the system of record.

**`Arc` against row-based gating.** Row-based gating checks every read: in Xano, an endpoint that requires authentication and filters each query on `$auth.id`; in Postgres, a row-level security policy. Each row comes back only to its owner or to a role allowed to see it.

| | `Arc` (shared in memory) | Row-based gating (Xano, Postgres) |
|---|---|---|
| When access is checked | Once, before the value is shared | On every read |
| Granularity | The whole value | Per row, and per field through the response shape |
| Who can read | Anyone holding a handle | Only the row's owner, or a role allowed to read it |
| How long it lasts | Until the last handle is dropped, or the process stops | Until a rule or a person deletes it |
| History | None: an overwritten value is gone | Ledger and audit log |
| Right for | Data that is the same for every request: the verified policy bundle, the field allowlist, the public keys that verify tokens, a parsed schema | Data that belongs to someone: orders, consent, profiles |
| How it fails | A handle in the wrong place exposes the whole value | A query that forgets the filter returns everyone's rows. Keep the filter in one shared function, and test it |

The rule that joins them: **an `Arc` may hold only data that every reader would pass the row gate for**, which means data no person owns. Load it once, verify it, share it, and replace it with a new version rather than editing it, the same rule KV follows.

**`Arc` against claims and extras.** Each layer of `/auth/me` has a different owner and lifetime, so each belongs in a different kind of memory:

| Layer | Shared in an `Arc`? | Where it belongs instead | Why |
|---|---|---|---|
| Policy bundle, allowlist, token-verifying keys | **Yes** | Loaded once per version | The same for everyone, and immutable |
| The verified token | No | The request: stack-shaped, dropped at the end of the call | It belongs to one caller and expires |
| Account status | No | Read fresh from Xano before any write | A cached status is how a deleted account kept creating customers on 31 August 2026 |
| Claims (`user_claims`) | No | The request, after the gate reads them from Xano | Identity links are personal data |
| Extras (`user_extras`) | No | Xano, read per request through the row gate | Personal, change often, and are cleared when consent is withdrawn; a shared copy would outlive the withdrawal |
| Entitlement | No | A per-subject Durable Object, as a projection of Xano | Must reflect a revocation now, not when the last handle is dropped |
| The decision | No | The request, signed, then gone | It answers one call, for one purpose |

In business terms: the `Arc` is the rules posted on the wall, which everyone may read and nobody signs out. Claims are the badge that says who you are. Extras are the preferences card inside your own folder. Row gating is the clerk who checks your badge every time you ask for a folder. Post only rules on the wall; anything with a person's name on it goes through the clerk.

### Functions, flows and the event bus: where each one gates

Commerce stacks run logic in three other shapes, usually wired together by an event bus. Each has a different place where access is checked, which is what decides what it may safely see.

- **Shopify Functions** run as Wasm on Shopify's servers, in the middle of cart and checkout. They are synchronous, stateless and declared: the input query names every field the function receives. Their configuration comes from a metafield on the function's owner, such as the discount, read through that same input query.
- **Flows** are event-triggered automations that run afterwards, asynchronously. *Shopify Flow* runs in the Shopify admin (trigger, condition, action) with the store's own admin permissions over whole orders and customers. *Klaviyo flows* are marketing journeys triggered by events, lists or segments, with delays and branches, acting on full Klaviyo profiles.
- **Edge Wasm** is the Worker in this article: Rust compiled to Wasm, running on Cloudflare in front of every page, deciding each request before it reaches anything else.
- **The event bus** carries the events between them: Shopify webhooks delivered over HTTPS, or straight to Google Cloud Pub/Sub or Amazon EventBridge, or into Cloudflare Queues.

| | Runs when | Sees | Access checked by | State | Theme-dependent? | Carries over to |
|---|---|---|---|---|---|---|
| `Arc` in a service | Inside one process | One shared, read-only value | Nobody, after it is loaded | In memory until the last handle drops | No | Wherever the service runs |
| Row gate (Xano) | Every request | The rows the caller may read | The query filter on `$auth.id` | The system of record | No | Any front end that calls the API |
| **Shopify Function** | Synchronously, in cart and checkout | Only the fields its input query declares | Shopify: the declared query and hard limits | None | **No.** It runs in checkout, so any theme, and headless storefronts, get the same logic | Any Shopify storefront; not other platforms |
| **Shopify Flow** | After an admin event, asynchronously | Whole orders, customers and products | Store-wide admin permission; no per-row gate | Workflow history | **No.** Its triggers are admin events, not theme code | Shopify only |
| **Klaviyo flow** | After an event, a list or segment change, or a date | The full Klaviyo profile | Klaviyo account permissions | Profiles and event history | **Partly.** Order and customer events come from the integration; *Viewed Product* and *Active on Site* come from the Klaviyo app embed in the theme, which must be turned on again after a theme change | Any platform that sends Klaviyo events |
| **Edge Wasm (the Worker)** | Every request, before anything else | The request, plus what the gate fetches | The Worker itself: HMAC, origin allowlist, signed policy | None, or a Durable Object | **No.** It sits in front of the page | Any front end: a Webflow export, a Shopify theme through the App Proxy, a headless app |
| **Event bus** | After the event, at least once, in no guaranteed order | Whatever the payload carries; by default the whole object | Cloud permissions on the topic, or the HMAC on HTTPS | Retained, and replayable on some buses | No | Any consumer subscribed to it |

**Theme dependence, corrected.** Shopify Flow isn't theme-dependent: it runs on admin events and keeps working through a theme change. What depends on the theme is anything injected into the page: app embeds, theme app extensions, and the onsite tracking that feeds Klaviyo's browse triggers. Shopify Functions and AEM Edge Functions both carry over, but each only within its own platform: a Function applies to any storefront on that Shopify store, and an AEM Edge Function to anything served through Adobe's CDN. Only the edge Worker carries across platforms, because it sits in front of all of them.

**Flows against Functions, in business terms.** A Function is the cashier's rulebook at the register: fixed rules, applied in the moment, looking only at the receipt. A flow is the back-office assistant with a master key, doing the follow-up after the sale: tag the customer, send the email, create the task. The edge Worker is the front door, checking everyone before they reach either one. The event bus is the building's announcement system: everyone subscribed hears every message, and some buses keep the recordings.

The same claims and extras rules apply to each:

- **Functions: declare the least.** Ask the input query for a boolean or a tag test, such as whether the customer has a given tag, never for the email address or the profile. A field not in the query never reaches the code.
- **Flows: don't copy extras into tags.** Flow commonly writes customer tags and metafields. Extras copied into tags are readable by every app with customer access, and are not cleared when consent is withdrawn. Keep extras in Xano and let the flow refer to them by ID.
- **Flow's HTTP request goes to the gate.** Shopify Flow's *Send HTTP request* action (on the Grow, Advanced and Plus plans) doesn't sign its requests the way webhooks are signed, so send it to the Worker with a secret header, and let the Worker decide.
- **The bus carries thin events.** Subscribe with `include_fields` so the payload holds IDs and timestamps, not addresses, and use `filter` to drop deliveries you don't need. The consumer fetches the rest through the gate. A full payload on a retained bus is an escape: a copy of personal data with no row gate and no owner.
- **Treat every event as possibly late or repeated.** Shopify doesn't guarantee order or single delivery. Ignore duplicates by `X-Shopify-Webhook-Id`, order by `X-Shopify-Triggered-At` or `updated_at`, and run a periodic reconciliation, because some deliveries are missed.

### Wait for consent, key every action: agents and customer service

Consent, events and agent permissions all arrive asynchronously, and an agent or a chatbot acts in milliseconds. Two requirements keep the speed from outrunning the permission: **wait for a confirmed consent posture**, and **give every action an idempotency key**. They apply to agentic answer-engine matching (an AI agent matching a shopper's question to the catalog), to agents that act, and equally to chatbot and customer service data collection.

**Wait for consent: Consent Mode v2.** Google's Consent Mode v2 sets four signals: `ad_storage`, `analytics_storage`, `ad_user_data` and `ad_personalization`. The page sets them to denied by default, before any tag loads, and `wait_for_update` holds the tags for a set time while the consent banner, OneTrust or Shopify's Customer Privacy API resolves:

```js
gtag("consent", "default", {
  ad_storage: "denied", analytics_storage: "denied",
  ad_user_data: "denied", ad_personalization: "denied",
  wait_for_update: 500, // milliseconds to wait for the banner before tags run as denied
});
```

The same wait belongs at the gate. Until a person's posture is confirmed, signed and recorded in the ledger, the Worker treats it as denied, never as granted-until-told-otherwise:

| Posture | Answer-engine match | Personalized match or ads | Chatbot and customer service | Agent actions |
|---|---|---|---|---|
| **Pending** | Yes: public catalog data needs no personal consent | No | Answer from public content; collect nothing beyond the question | Nothing that changes a record |
| **Denied** | Yes | No | Collect only what the request needs (an order number to answer "where is my order"), under the contract, not consent; no marketing extras | Only transactional actions the person asked for |
| **Granted, signed** | Yes | Yes, within the purposes and region granted | Collect profile extras for the purposes granted, with a retention date | Within the mandate, each with an idempotency key |

**Key every action.** Agents retry, networks drop, and webhooks arrive twice. An action without a key can run twice: two refunds, two customers, two tickets. The caller generates one key per intended action and sends it as an `Idempotency-Key` header, the convention Stripe's API uses. The Worker runs the action once per key and returns the stored result to any repeat; a repeat with the same key but a different body is refused. Keys live in a Durable Object or Xano, not KV, because two copies of the same request must get one answer.

```js
const key = request.headers.get("Idempotency-Key");
if (!key) return new Response("Idempotency-Key required", { status: 400 });
const id = env.ACTIONS.idFromName(`${subject}:${key}`); // one Durable Object per subject and key
return env.ACTIONS.get(id).fetch(request); // runs once; a repeat gets the stored result
```

**TLS confirms the channel, not the permission.** TLS proves the connection is encrypted and that the server is who it claims to be. It says nothing about whether the person consented, or whether the agent on the other end may act. Three separate confirmations are needed:

- **The agent's identity:** a signed request, using HTTP Message Signatures (the basis of Cloudflare's Web Bot Auth for verified agents), or mutual TLS with a client certificate the gate recognizes.
- **The person's consent:** the signed posture, bound to the ledger head, so the gate can prove which consent state allowed the call.
- **The agent's authority:** a mandate for this task, with its own cap and expiry, never the person's sign-in.

The agent's request carries all three, plus the idempotency key. The gate checks each and fails closed if any is missing or stale.

**Customer service collects the most and is gated the least.** A chat transcript gathers names, emails, addresses and order details in free text, often before anyone has looked at consent. The same rules apply:

- **Notice before collection.** Show what the chat collects and why before the first message, and record the posture the chat started under.
- **Verify before revealing.** Order details come back only after the person's claims match the order's owner through the row gate, not because someone typed an order number.
- **Separate the purposes.** Support rests on the contract; marketing rests on consent. A transcript collected for support doesn't feed a marketing segment or a training set unless consent covers it.
- **Give the transcript an owner and an end date.** It is heap data: personal, free-text and long-lived. Redact identifiers that support no longer needs, route it to the subject's home region, and include it in data-request and redaction handling.
- **Key the actions the bot takes.** A refund, a return or a ticket created from a chat carries an idempotency key like any other agent action.

### OneTrust is a session log for one domain

A consent banner such as OneTrust works like a hosted key-value session log: it records what this browser chose on this site, in the `OptanonConsent` cookie and, with consent logging turned on, in OneTrust's cloud. That suits one website. It doesn't stretch across many:

- **Each domain is configured separately.** Every domain loads its own OneTrust script with its own domain ID, and an anonymous visitor's choice stays with that domain.
- **Sharing needs a known person.** [Cross-domain consent](https://developer.onetrust.com/onetrust/docs/cross-domain-cross-device) works only once the visitor is identified: your team passes a user ID, signs a JWT with that ID as its subject, uploads the public key to OneTrust, creates a Consent Group, and turns on records of consent in the geolocation rule.
- **Some callers have no browser.** An App Proxy request, a server-to-server feed, an agent or a model call never shows a banner or carries its cookie.

So horizontal scale (more domains, more storefronts, more agents) can't rest on the banner. Consent has to become part of the data design that the AI services read:

1. **Treat the banner as one input.** OneTrust on one site, Shopify's Customer Privacy API in a theme, your own banner on a Webflow export: each origin's allowlist row names its source.
2. **Normalize into the subject's posture.** The gate records every choice in Xano with its source, time and region, and projects the result into the subject's Durable Object.
3. **Read posture, not cookies.** Pages, agents, feeds and model calls all ask the same posture, so a choice made on one domain applies on every other once the person is known.
4. **Withdrawals apply everywhere.** A withdrawal from any source takes effect across all of them on the next request.

The identity layer above already signs JWTs, so the same subject ID can be passed to OneTrust when its own cross-domain profile is wanted. OneTrust then mirrors the posture; it doesn't replace it.


#### A CMP is a ledger: CRM Sync keeps it at the edge, and it can forget

Strip the banner away and a consent management platform (CMP) such as OneTrust is a **consent ledger**: who chose what, for which purpose, when and where. CRM Sync builds that ledger at the edge instead of renting it per domain:

- **Every choice is appended to a hash chain.** Each tenant has a `consent:<shop>` stream: every grant, withdrawal and erasure is a new row whose hash covers the one before it, stored in D1, with the current head kept in Cloudflare KV (`consent_ledger_head`). Change or remove an old row and every hash after it stops matching. The signed consent record itself lives in Xano.
- **It is omnidirectional.** The storefront banner, a Shopify customer webhook, the ERP, the CRM, a plugin and an agent all write into the same ledger, and all of them read the same posture back out. A CMP collects from one website; this collects from every channel and answers every channel.
- **It reads at edge speed.** The head pointer and each subject's posture sit at the edge, so a page, a feed or an agent call checks consent without a round trip to a vendor's cloud.

**The difference from a crypto blockchain is that this one can forget.** A public blockchain is built so nothing written can be removed, which is exactly what personal data can't be: the GDPR and similar laws give people the right to erasure. A hash-chained ledger the business runs can do both things at once:

| | Public blockchain (Web3) | Xano and edge ledger (CRM Sync) |
|---|---|---|
| Who runs it | Everyone, by consensus | The business, on Cloudflare and Xano |
| Tamper evidence | Yes | Yes: each row's hash covers the one before |
| Erase a person | Not possible once written; the data is copied to every node | Yes. The person is removed; the proof that an event happened stays |
| How erasure is recorded | n/a | As a new row in the chain: "erased on this date, these planes", so the deletion itself can be verified later |
| Who can read it | Anyone | Only callers granted that purpose |

Erasure in CRM Sync is a **reset of the person, not of the history**. Consent evidence in R2 is overwritten with a redacted copy that keeps the event and its timestamp and drops the subject, so the business can still prove consent existed on a date without holding anything about who gave it. Financial rows stay, as the law requires, but the map linking them to a person is deleted: de-linked, not destroyed. And the erasure itself is appended to the chain, including what was withdrawn from Google, because "we deleted every copy" is a claim someone may need to check after the rows are gone. A public blockchain can prove history; this ledger proves history and lets the person leave it.


#### High-value events stay private: PHI, PCI and PII across a connected supply chain

The appeal of crypto is a shared record of high-value events that nobody can quietly rewrite. A supply chain wants the same thing: a payment captured, a prescription filled, a pallet shipped, a return received, a consent withdrawn, each provable to every partner it touches. But a public chain makes the event **and its data** visible to everyone, forever. For health data (PHI, under HIPAA), card data (PCI, under PCI DSS) and personal data (PII, under the GDPR and state privacy laws), that is the opposite of what the law asks. The record has to be shared and verifiable; the data inside it has to stay private.

The pattern this article uses keeps the proof and the data apart:

| Data class | What never goes in a shared event | What the event carries instead |
|---|---|---|
| **PCI** (card numbers, security codes) | The card number, in any form a partner could use or reverse | The payment processor's token and the last four digits; card data stays with the processor, which keeps the business's PCI scope small |
| **PHI** (diagnoses, prescriptions, patient identity) | Clinical details or anything that identifies the patient | A pointer to the record in the system that holds it, readable only by a caller granted that purpose: the minimum necessary, per partner |
| **PII** (names, emails, addresses) | Raw identity, or a plain hash of it | A keyed, per-tenant pseudonymous ID such as CRM Sync's `crm_uuid` v2, which can't be reversed by guessing inputs |
| **The value itself** (an amount, a quantity, a price) | Nothing hidden from the partners who need it | Signed, with the ledger head hash, so any partner can verify it wasn't altered |

Four rules make it hold across partners:

- **A plain hash is not privacy.** Hashing an email, a card number or a patient ID without a secret key can be reversed by hashing guesses until one matches. CRM Sync retired its unkeyed `crm_uuid` v1 for exactly this reason; v2 uses a key per tenant, and without the key nothing identifiable leaves.
- **Each partner gets its own view.** The WMS sees the shipment, the payment processor sees the payment, the pharmacy system sees the prescription, and the ad platform sees a consented hash or nothing. One event, several redacted projections, each signed.
- **Pointers in the shared record, data in the system of record.** The chain holds the event, the time, the signature and a pointer. The sensitive data stays in Xano, the processor or the clinical system, behind its own grant. That is what lets the person be erased later without breaking the chain.
- **Erase by key and by link.** Destroying a tenant's key makes every pseudonymous ID made with it unlinkable at once (crypto-shredding), and deleting the identity map de-links financial rows that the law requires the business to keep. A public blockchain can do neither.

So the business gets what crypto promised for high-value events (a shared record that can't be rewritten), without what it costs: card, health and personal data copied permanently to everyone who runs a node.

## The decision ladders

![Two decision ladders. Orchestration, bottom to top: Webflow publish; Cloudflare Worker; Durable Object; Xano as the system of record; hyperscaler or BYOC cluster. AI binding, bottom to top: no model; Workers AI binding; AI Gateway to a hosted model; agent with tools on Xano; dedicated GPUs. Each rung names the condition that earns the next. Rules on every rung: Xano wins disagreements, fail closed when the projection is stale, personal data stays home, data leaves only through the signed gate.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.svg) (1600 × 770) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-ladders.pdf).*

Start every decision at rung 0 and climb only when the *climb when* condition is true. Each rung adds cost, latency or audit scope, so a decision made higher than it needs to be is paying for something it doesn't use.

### Orchestration: where the logic runs

| Rung | Runs on | Use it for | Climb when… | What it gives up |
|---|---|---|---|---|
| 0 | Webflow publish | Pages, CMS collections, static output from a CDN | A request needs a decision, not a page | Per-request logic |
| 1 | Cloudflare Worker | Routing, caching, auth and consent checks, the gate | The decision needs memory of one subject | Durable state |
| 2 | Durable Object | Per-subject posture, rate limits, coordination | The action must change the record | Authority: it is a projection |
| 3 | Xano, the system of record | Business rules, Postgres, the append-only ledger, one instance per region | One instance can't meet residency or load | Edge latency |
| 4 | Hyperscaler or BYOC cluster | Xano Enterprise in your own AWS, Azure or Google Cloud account; warehouses; batch | A contract or a regulator requires it | Simplicity: you now run accounts, networks and licences |

#### The helm: steering every flow across the rungs

The ladder says where logic runs. The helm says how each flow is steered across those rungs: one manifest per flow sets its data direction, orchestration path, security and scaling, and is validated and rolled out in stages like any other data.

![The helm: one manifest per flow steers four duties. Sources on the left (Shopify webhooks; ERP and WMS with EDI and batch files; machines such as radar, VMS, IoT, LiDAR and trackers; shoppers and agents; design surfaces, outbound only unless allowed) flow into the helm, a control layer with one manifest per flow, versioned in git, validated, canaried and rolled back by pointer. It sets four duties. Data direction: inbound, outbound or both per flow, undeclared directions refused, nothing sent out read back. Orchestration: request, event and scheduled paths; load, validate, canary, switch; idempotent jobs; reads serve the last good copy. Security: one key per flow and device, signed messages with size and type limits, consent checked before personal data moves, agents propose and people approve. Scaling: a partition key per flow, bounded queues with backpressure, a memory budget per task, more instances rather than a bigger machine. Outputs on the right: Xano as the system of record, the edge cache with preloaded reads and A/B slots, channels (Merchant API, Meta, Amazon, Shopify), operations screens and the R2 archive. The helm steers three paths: the request path with Node preload at the edge, the event path with a queue feeding Rust and Tokio tasks, and the scheduled path with Xano background tasks.](https://persephonepunch.github.io/crm-sync-setup/assets/helm-orchestration.svg)

The full model, an example manifest and the rules for the helm itself are in [Copper to Fiber: Orchestration, the helm](COPPER-TO-FIBER-LEGACY-NETWORKS.md).

### AI binding: where the model runs, and what it may touch

| Rung | Runs on | Use it for | Climb when… | What it gives up |
|---|---|---|---|---|
| 0 | No model | Deterministic rules in a Worker or a Xano function | The input is language, images or a fuzzy match | Nothing; start here |
| 1 | Workers AI binding (`env.AI`) | Small models at the edge: classify, embed, moderate, translate | The task needs a frontier model | Model size |
| 2 | AI Gateway to a hosted model | Claude, Gemini or GPT behind one gateway with logs, caching and rate limits | The model must read or write records | Data stays outside the model, so it also has no context |
| 3 | Agent with tools on Xano | Tool calls to Xano endpoints, each write passing the gate under a mandate | Hosted models fail on cost, privacy or tuning | A smaller audit scope: the model now acts |
| 4 | Dedicated GPUs | Self-hosting, fine-tuning or training on neocloud or hyperscaler GPUs | The model weights are the product | Operational simplicity and a variable bill |

Rung 4 has a sideways exit. When the work is small and parallel rather than a large model, portable GPU bytecode can run on the user's device or your own server instead of a rented cluster. That keeps the data where it is, at the cost of the maturity limits above.

The ladders are independent. A Webflow page (orchestration rung 0) can call an edge classifier (AI rung 1), and a Xano agent (AI rung 3) still answers to the gate at orchestration rung 1. What they share is the four rules in the band under the diagram.

## Media, 3D render and the GPU

![Media, 3D render and the GPU: where each step runs and what protects it. Three workloads across five places, from closest to the person to closest to the GPU. Images: client preview on the device; Cloudflare Images transforms at the edge; a private original in R2 or S3, with Xano holding the record and key; batch processing in C with libvips or ImageMagick pods on Kubernetes; Adobe Firefly Services as a hosted API. 3D game render: real-time render on the player's GPU through WebGPU or native code; glTF and KTX2 asset delivery from the edge; an asset catalog in the system of record; build and bake jobs on Kubernetes with the GPU Operator; offline or streamed rendering on CoreWeave- or OCI-class GPUs. AI media: on-device models; Workers AI at the edge; consent and rights in the system of record; self-hosted models on GPU node pools; hosted generative APIs. Protection rules: base64 is not protection; Kubernetes Secrets are only base64 by default, so enable encryption at rest; lock down ImageMagick with policy.xml; strip EXIF and use signed, expiring URLs.](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.svg)

*[Open the SVG full size](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.svg) (1600 × 774) · [Download the image](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.jpg) · [Download the PDF](https://persephonepunch.github.io/crm-sync-setup/assets/hyperscaler-vs-distributed-media.pdf).*

Media is where the spectrum costs the most, because the payloads are large and they often carry people: faces, voices, locations. Read the grid left to right. The further right a step runs, the further the file travels and the more systems hold a copy. The heavy boxes on the left are the only places where the media never leaves the person's device.

### Media ladder

| Rung | Runs on | Use it for | Climb when… | What it gives up |
|---|---|---|---|---|
| 0 | The device | Previews, real-time 3D on the player's GPU, small on-device models | The work needs the original, or more GPU than the device has | Nothing leaves, so nothing to protect in transit |
| 1 | The edge | Resize, format and crop on request; cached asset delivery; Workers AI captions and moderation | The job is a batch, or needs a library the edge can't run | No GPU for your own code; CPU time limits |
| 2 | Kubernetes, CPU pods | libvips or ImageMagick batches in C; texture compression; bakes | The work is parallel enough to need a GPU | You now run the cluster and its secrets |
| 3 | Kubernetes, GPU pods | Lightmaps, upscaling, self-hosted image models, through the NVIDIA GPU Operator | Steady demand beats a rented cluster, or the GPUs you need aren't available | Media stays in your account, but you buy the capacity |
| 4 | Hosted GPU or API | Render farms and pixel streaming on CoreWeave- or OCI-class GPUs; Adobe Firefly Services | Only when the scale or the feature can't be had lower down | The file leaves your boundary under someone else's retention terms |

### Four terms the grid relies on

- **ImageMagick.** An open-source image library and toolset, written in C, from ImageMagick Studio. It isn't an Adobe product. Adobe's hosted equivalents are the Photoshop and Lightroom APIs in Firefly Services. ImageMagick reads hundreds of formats, and that breadth is its risk: a crafted file can reach a coder you never meant to use, as ImageTragick did in 2016. Run it with a `policy.xml` that allows only the formats you accept and caps memory, time and pixel count, and run it in a pod with no network access to the rest of the system.
- **C-level render optimization.** Making the native layer do less work, rather than adding hardware. In practice: decode once and stream in tiles instead of loading whole images (libvips works this way, and for resize pipelines it is usually faster and lighter on memory than ImageMagick), keep pixels in one buffer instead of copying between libraries, encode straight to the delivery format (AVIF or WebP for images, KTX2 for textures), and never re-encode an already-compressed file. Only move work to a GPU when it is parallel enough to repay the transfer. Resizing a single image rarely is; a lightmap bake or an upscaling model usually is.
- **base64.** A way to write bytes as text. It makes a file about a third larger and protects nothing: anyone who can read the text can decode it. Don't put media in base64 inside JSON, KV or the CMS. Store the binary in a private bucket and pass a signed, expiring URL.
- **Kubernetes Secrets.** By default these are only base64-encoded in etcd, not encrypted. Protected data in a cluster needs encryption at rest turned on (or an external KMS provider), RBAC that limits who can read Secrets, and media credentials scoped to one bucket and one job. CoreWeave runs its GPUs as a Kubernetes service, and Oracle's OKE runs GPU node pools, so the same rule applies whether the cluster is yours or rented.

**3D game render.** Real-time rendering belongs on the player's GPU. WebGPU in the browser takes WGSL shaders, and native engines take SPIR-V, which is where the Rust-to-bytecode path from the opening section is most useful. The edge delivers assets (glTF meshes, KTX2 textures) and never renders. The cluster bakes and compresses. Rented GPUs earn their place only for offline render farms, or for pixel streaming, when the player's device can't render the scene at all. The asset catalog in the system of record decides who receives which asset version under which licence, through the same gate as any other data.

### The 3D viewport: load out of sight, show only finished frames

A 3D viewport in a page works like the gate: the data is prepared out of sight and released to the visible layer only when it is complete. The person sees finished frames, never the work.

**Step 1: compress for the trip.** Three kinds of compression save bytes in three different places:

| Layer | Standard | What it saves | Still compressed on the GPU? |
|---|---|---|---|
| Mesh geometry | Draco (Google's library) or meshopt, carried inside glTF through Khronos extensions | Download size, often 5 to 10 times smaller | No. It is decoded to plain vertex buffers first |
| Textures | KTX2 with Basis Universal (Khronos) | Download size and GPU memory | Yes. It is converted into formats the GPU reads directly (BC7, ASTC, ETC2) |
| The program | SPIR-V or WGSL | Portability | It is compiled, not compressed |

Draco helps the download, not the drawing: the GPU never sees it. It is also lossy, since it rounds coordinates to fewer bits. That is fine for showing a product or a room, and wrong for engineering data. Use it on the display copy of a CAD model, and keep the STEP or native CAD file as the system of record.

**Step 2: load out of sight, show finished.** A 3D frame passes through five stages, and only the last is visible:

1. **Fetch** the glTF, Draco and KTX2 files from the edge.
2. **Decode** off the main thread: Three.js's `DRACOLoader` runs a Wasm decoder in a Web Worker, so the page keeps responding.
3. **Upload** the decoded buffers and textures to the GPU.
4. **Draw** into a *back buffer*, an off-screen frame. With `OffscreenCanvas`, a worker can do this away from the page's main thread.
5. **Present.** On the display's beat, the finished back buffer swaps to the front and the compositor layers it into the page.

**Shadow DOM is the boundary, not the backstage.** A *Shadow DOM* is a web component's private subtree: page styles and scripts can't rearrange what's inside by accident, which is how Google's `<model-viewer>` packages its canvas. It does not hide or delay anything; a component's shadow content renders like any other. The off-screen staging is the back buffer and the worker. Two cautions: a closed shadow root is encapsulation, not security, since other scripts on the page can still reach it; and what is hidden from the eye is not hidden from a machine reader. Shadow content is in the accessibility tree, and an agent reading the page reads it.

**The same pattern in a browser, an app and an operating system.** *Code* computes what the next frame should be; *animation* is the frames changing over time; the *frame rate* is how often the visible layer is allowed to change.

| | Browser | Native app | Operating system |
|---|---|---|---|
| The sealed component | A web component with a Shadow DOM | A view or scene with its own state | A process, isolated from other processes |
| Off-screen work | Web Worker, `OffscreenCanvas`, the WebGL or WebGPU back buffer | Background and render threads, the swap chain's back buffer (Metal, Vulkan, DirectX) | Each app's window drawn to its own off-screen surface |
| The beat that releases a frame | `requestAnimationFrame` | `CADisplayLink` on iOS, `Choreographer` on Android | The compositor (Windows DWM, macOS WindowServer, a Wayland compositor) on the display's refresh |
| The visible layer | The page's composited layers | The app's window | The screen |

The frame rate sets the budget. At 60 Hz each frame has 16.7 ms; at 120 Hz, 8.3 ms. In a browser, JavaScript, layout and drawing all share that budget on the main thread, so decoding a large mesh there misses frames, which the person sees as stutter. Moving the work to a worker, compressing what crosses the network, and drawing into a back buffer keeps the visible layer on the beat.

In business terms: a theater. The crew sets the next scene backstage (the worker and the back buffer) while the audience watches the current one. The stage manager calls the change on the beat (the display refresh), and the curtain opens only on a finished set. A Shadow DOM is a set piece built by its own crew, which the rest of the production can't rearrange. It isn't locked against the audience. The frame rate is how many scene changes the show promises each second.

The same rule runs through this article: prepare and check out of sight, release only finished and permitted work to the visible layer, and keep the budget for each release small enough to hit.

### Strip before egress

The media grid's last box is one rule: **clean the file before it leaves, and hand it out only through a link that expires.** *Egress* is data leaving your system: a photo sent to a customer, a partner, a CDN, a model or a social platform.

**Remove EXIF GPS and device IDs.** Phones and cameras write hidden metadata, EXIF, into every photo. It doesn't show in the picture, but anyone can read it from the file:

- **GPS coordinates:** where the photo was taken, often someone's home or a warehouse.
- **Device identifiers:** the camera or phone model, and sometimes a serial number that ties many photos to one person or device.
- **Timestamps and software:** when it was taken and what edited it.

Stripping deletes those fields and keeps the image. A product photo shot at someone's house and published unstripped publishes the house's location to everyone who downloads it.

**Signed, expiring URLs only.** Instead of a permanent public link such as `…/photos/1234.jpg`, the system issues a link with a signature and an expiry built in: this one file, for the next few minutes. Changing any part of the link breaks the signature, and after the expiry it stops working. A link that is forwarded, scraped or left in a log goes dead on its own, and no one can guess the next file's address.

The two halves cover different things. Stripping controls *what* is in the file when it leaves; signed URLs control *who* can fetch it, and for how long. The original stays in the private bucket, as the system of record; only a cleaned copy travels, briefly.

Two cautions:

- **Strip the copy that leaves, and check it.** Removing metadata in an editor doesn't clean copies made earlier, and some image services keep metadata unless told not to. Inspect the output, for example with `exiftool`, as part of the release check.
- **Expiry limits the link, not the copy.** Anyone who fetched the file while the link worked still has it. That is why stripping comes first: whatever does get saved has nothing in it you didn't mean to share.

### Why a GPU neocloud is too big to bind tightly

Two terms first, because the contrast is the point:

| | What it is | In business terms | What you send it |
|---|---|---|---|
| **Microservice** | A small service with one job and its own API, owned by one team: price a cart, check consent, resize an image | A specialist department with a service window: you hand over one form, it hands back one answer, and it only ever sees that form | A request: small, labeled, checked by the gate, gone when it is answered |
| **Neocloud** | A cloud provider that mostly rents GPUs for AI, such as CoreWeave, Lambda, Crusoe or Nebius, as opposed to a hyperscaler that sells everything | A heavy-equipment yard: you rent its machines by the hour or on a long contract, and bring your materials to its site | Your materials: whole datasets, long-running jobs, and the credentials to reach them |

#### CPU, GPU, hyperscaler and neocloud: who rents what to whom

AI infrastructure is a chain of rentals, and the names describe where each company sits in it. CPU and GPU are defined in [Six definitions](#six-definitions) at the top of this article; the providers that rent them are two kinds of cloud:

| Term | What it is | In business terms | Examples |
|---|---|---|---|
| **Hyperscaler** | A cloud that sells everything: CPUs, GPUs, storage, databases, identity, networking and security, under one account and one perimeter | A department store: every service under one roof and one membership card | AWS, Microsoft Azure, Google Cloud, Oracle Cloud Infrastructure (OCI) |
| **Neocloud** | A newer cloud built mainly to rent GPUs for AI, with little else around them. It competes on getting scarce chips running sooner and cheaper, often on long reserved contracts | A heavy-equipment yard: the machines are excellent, but you bring your own materials, security and paperwork | CoreWeave, Nebius, Lambda, Crusoe |

A CPU decides; a GPU calculates. That's why the gate in this article runs on CPUs at the edge, while training and large models need GPUs, and why most requests never need a GPU at all.

**A neocloud isn't a baby hyperscaler.** It's a specialist, not a small generalist: a department store and a specialist equipment yard are different businesses, and the yard can run more of one kind of machine than the store does. That's why Microsoft rents GPU capacity from CoreWeave and Nebius. The two are moving toward each other from opposite ends. Neoclouds add services around their GPUs, such as Kubernetes, storage and model APIs, often by partnership rather than building them. Meanwhile Oracle, a hyperscaler, grows its AI business the neocloud way, with huge dedicated GPU builds for a few customers.

**The supply chain: CoreWeave, Oracle and Nebius.** The lines blur because the same capacity is rented several times over:

- **NVIDIA** makes the chips. It is a supplier to CoreWeave and an investor in it, so it's paid on both sides of the deal.
- **Neoclouds rent to hyperscalers.** Microsoft has been one of CoreWeave's biggest customers, and in September 2025 it signed a deal with Nebius worth up to $19.4 billion for GPU capacity from a data center in Vineland, New Jersey. Hyperscalers rent from neoclouds when they can't build fast enough.
- **Model labs rent from both.** OpenAI rents from CoreWeave, and in July 2025 it agreed to develop 4.5 gigawatts of additional Stargate data center capacity with Oracle, on top of the first Stargate site in Abilene, Texas, which Crusoe built.
- **Oracle is a hyperscaler acting like a neocloud.** OCI sells a full cloud, but its AI growth comes from huge dedicated GPU builds for a few customers, which is the neocloud business model. So Oracle and CoreWeave are competitors for the same customers, with OpenAI chief among them, more than they are partners.
- **Your API call sits at the end of the chain.** A request to a hosted model may run on a hyperscaler's account, on a neocloud's GPUs, in a building another company developed. Each link has its own operators, logs and contracts.

In business terms: one landlord leases a warehouse to a logistics company, which subleases floor space to a retailer, which ships your parcel. You sign with the retailer, but your parcel spends time on every floor. Ask which floors before you send anything sensitive.

**The model and the host are different choices.** A neocloud that sells tokens isn't an alternative to Qwen or DeepSeek; it's one of the places they run.

| Layer | What it is | Examples |
|---|---|---|
| **The model** | The trained AI itself: a large file of weights | Qwen (Alibaba), DeepSeek, Kimi (Moonshot), GLM (Zhipu), gpt-oss (OpenAI), Llama (Meta) |
| **The host** | GPU servers that run a model and expose an API to call it | Nebius Token Factory, Together AI, Fireworks, Groq, Cloudflare Workers AI, AWS Bedrock |

Open-weight models can be downloaded and run by anyone, so the same model can be reached three ways:

| Route | Who runs the GPUs | Where prompts and data go |
|---|---|---|
| **The model maker's own API** | The maker | The maker's servers and jurisdiction: for Qwen and DeepSeek, servers in China |
| **A third-party host** | A neocloud or hyperscaler such as Nebius or Workers AI | The host's servers, under the host's privacy terms and data residency. The model maker never sees the data |
| **Your own hardware** | You, or GPUs you rent | Wherever you put them |

This makes the host a compliance decision as much as a technical one. Running an open-weight model on a host in the US or EU can avoid a cross-border transfer that calling the maker's API would add, and the host is the party that belongs in the privacy notice and the data processing agreement. Cloudflare Workers AI is this kind of host too, which is why a Worker can call an open-weight model through `env.AI` without the data leaving Cloudflare. A model choice doesn't settle residency; the host does.

In business terms: the model is the recipe, and the host is the kitchen that cooks it. A famous recipe can be cooked in the author's own restaurant abroad or in a licensed kitchen down the street. The dish is the same, but your ingredients only travel as far as the kitchen you choose.

**Use case: call an open-weight model, or reserve GPUs.** Qwen or DeepSeek through a token host, and a GPU contract with Oracle or CoreWeave, answer different questions. The first rents an answer; the second rents the machines.

| | Open-weight model through a token host (Qwen, DeepSeek on Workers AI or Nebius Token Factory) | Reserved GPUs (Oracle OCI, CoreWeave) |
|---|---|---|
| **What you buy** | Tokens: you pay per call for input and output | GPU capacity: whole machines or clusters, by the hour or on contracts of a year or more |
| **Commitment** | None. Start and stop any day | Large. Capacity is reserved ahead of demand and paid for whether it's used or not |
| **Who runs the model** | The host loads, scales and patches it | You do: drivers, serving software, scaling, the MPN and firmware record above |
| **What you send** | One request at a time: a prompt, already through the gate | Datasets, checkpoints and long-running jobs, with standing credentials |
| **Fits** | Translation, summaries, classification, drafting, retrieval answers, coding help: everyday inference | Training or fine-tuning your own model, serving at very high volume, or a model no host offers |
| **Who uses it that way** | Businesses of every size, from a single Worker upward | AI labs and hyperscalers: OpenAI on Oracle's Stargate sites and on CoreWeave, Microsoft on CoreWeave and Nebius |
| **Fit with this stack** | High. A Worker calls `env.AI`, the gate decides what goes in, and nothing is stored | Top rung only, under every control in the list below |

A rule of thumb:

1. **Start with an open-weight model on a host you already use.** For this stack that is Workers AI: the gate, the binding and the privacy notice already cover it.
2. **Move to a dedicated token host** such as Nebius Token Factory when you need a larger model, batch volume or fine-tuning that the first host doesn't offer. It's a new processor, so disclose it and keep calls going through the Worker.
3. **Reserve GPUs only when you train, or when volume makes per-token pricing cost more than the machines.** That's the Oracle and CoreWeave scale, and the point where the neocloud risks below apply in full.
4. **Don't call the maker's own API with personal data.** The weights are open; the maker's servers are in its own jurisdiction.

**Example: PIM Sync is step 1.** PIM Sync's AI runs only on open-weight models hosted by Cloudflare Workers AI, reached through a binding, with no neocloud and no model maker's API:

| What PIM Sync does | Model | Maker | How it's reached |
|---|---|---|---|
| Translates product content (a Xano task calls the crm-sync Worker's `/edge/translate`) | `@cf/meta/m2m100-1.2b` | Meta | Through the crm-sync Worker |
| Rewrites Simplified Chinese as Traditional, fixing vocabulary as well as characters (软件 → 軟體) | `@cf/qwen/qwen3.8-27b` | Alibaba | Through the crm-sync Worker |
| Reads product images in the Webflow extension | `@cf/meta/llama-3.2-11b-vision-instruct` | Meta | Workers AI |

Alibaba and Meta never receive a product description. The text goes from Xano to a Worker, through the gate, to a model running on Cloudflare's GPUs, and back. Nothing is kept there, and no new company joins the privacy notice.

The same setup shows the catch in step 1: **the host decides how long a model stays available.** Workers AI retired `qwen3-30b-a3b-fp8` on 20 November 2026. Every caller fell back to its backup without an error anyone could see, and Ask the Docs printed raw Markdown until the code moved to `qwen3.8-27b`, Cloudflare's listed replacement. Keep a fallback model for every call, log when the fallback fires, and watch the host's deprecation list the way you watch Shopify's API calendar.

Open weights are what make step 2 and step 3 possible without starting over. The same Qwen or DeepSeek model can move from one host to another, or onto your own GPUs, because the weights aren't tied to any one cloud.

**Security bought in, not built: Cloudflare and Nebius.** On 8 December 2026, Cloudflare and Nebius announced a partnership to put Cloudflare's protection inside the Nebius console and API. It is planned: neither company has given an availability date or pricing. Nebius already uses Cloudflare to protect its own platform; the partnership extends that to Nebius customers.

| Planned for Nebius customers | What it does |
|---|---|
| Global load balancing | Health checks and traffic routing across deployments, so a failed region fails over |
| Application-layer DDoS protection | Absorbs floods aimed at a model endpoint before they reach the GPUs |
| Web application firewall | Blocks known attack patterns in requests |
| API security | Checks calls to the model's API against its expected shape |

This is how neoclouds are answering the gap in the table above. Instead of building the department store, the equipment yard hires a security firm for the gate. Analysts read it as neoclouds competing for enterprise AI spending through partnerships rather than becoming hyperscalers.

What it changes, and what it doesn't:

- **It protects the front door:** the traffic coming in to a model served on Nebius. That is the same job Cloudflare already does in front of Xano in this stack.
- **It doesn't change what you send the neocloud.** Datasets, long-running jobs, standing credentials, RDMA networking and the GPU software stack are all behind that front door, so every point below still applies.
- **It is one more company in the chain,** and in the plaintext path for that traffic, so it belongs in the same contract and audit questions as the neocloud itself.


**For the business stakeholder: Cloudflare, Nebius and CUDA kernels in three paragraphs.**

*Why the pairing matters.* Every AI feature, from a chatbot answer to a product recommendation to a fraud check, runs as arithmetic on graphics chips (GPUs). CUDA kernels are the small, low-level programs that tell NVIDIA GPUs exactly how to do that arithmetic, and a well-tuned kernel gets more work out of the same chip: a lower cost per AI answer, and a faster one. Nebius is where that heavy work happens. It is a neocloud that rents GPUs, with access close enough to the hardware that engineers can write and benchmark their own kernels, fine-tune models and run large batch jobs. GPUs are scarce and rented on long commitments, so reserving capacity is a planning decision, not an IT purchase.

*Where Cloudflare fits.* Nebius is the factory; Cloudflare is the gate, the storefront and the delivery network. Workers AI runs models on Cloudflare's network with one API call and no GPUs to manage, close to customers almost everywhere. AI Gateway adds caching, rate limits, model fallback and logs to every AI call, which gives cost control and an audit trail. The partnership above puts Cloudflare's load balancing, DDoS protection, firewall and API checks in front of models served on Nebius. The split that keeps costs down: rent dedicated, kernel-tuned Nebius GPUs only for heavy, predictable work such as training, fine-tuning, batch scoring and evaluation, and send spiky, customer-facing requests to Cloudflare's pay-per-use edge, after the gate and the cache have removed most of them.

*Keep the evidence in R2, so evaluation doesn't pay an exit fee.* An AI evaluation (eval) is how a business proves a model is good enough to ship: the same test set of questions, products or cases, scored again every time the model, the prompt or the data changes. That means the test sets, the model outputs and the scores move often, between the GPUs that produce them and the people and tools that judge them. Kept in a hyperscaler's storage, every move out is billed as egress, and point 7 below is the result: the data stays where it is cheapest to leave it, not where it is best governed. Cloudflare's [R2](https://developers.cloudflare.com/r2/pricing/) charges for storage and operations but **not for egress**, so eval sets, checkpoints and results can live in one bucket the business controls, be read by Nebius for a run, by Workers AI for a quick check, and by the review tool for sign-off, without a transfer bill each time. Check the GPU provider's own network charges too; R2 removes Cloudflare's side of the bill, not anyone else's. The rule stays the same as for everything else in this article: the eval set is minimized and pseudonymized before it leaves, and each read is a grant with an expiry.

Everything in this article works because each request is small, short-lived, labeled and checked. A microservice fits that shape. A neocloud dependency breaks all four:

1. **It needs bulk data, not a request.** Training and batch inference need whole datasets copied into the provider's storage ahead of time. A dataset can't carry a per-request consent label, and once copied it can't be recalled.
2. **It needs standing access, not a per-call grant.** Jobs run for hours or weeks with credentials to datasets, checkpoints and model registries. In stack-and-heap terms, everything about it is heap.
3. **Your perimeter doesn't reach it.** SCPs and RCPs, VPC Service Controls and Azure Policy govern your own cloud accounts. A neocloud has its own identity system, control plane, administrators and logs; you rely on its operations and a contract.
4. **Its fast path skips the usual controls.** GPU clusters link machines with RDMA networking, InfiniBand or RoCE, to move data between GPUs outside the normal network stack. Network policy, service-mesh mTLS and egress gateways are built for ordinary IP traffic.
5. **Its software is large, native and privileged.** Drivers, CUDA libraries and container runtimes are C and C++ running with high privilege. In [CVE-2024-0132](https://wiz.io/blog/nvidia-ai-vulnerability-deep-dive-cve-2024-0132), a malicious container image could escape the NVIDIA Container Toolkit to the host; the first patch was incomplete and a second CVE followed, fixed in version 1.17.4. On a shared GPU cluster, an escape crosses tenants.
6. **Its outputs are derived data without a clean owner.** Checkpoints and weights can memorize training data, and embeddings can be inverted to recover text. A deletion request can't reach inside trained weights.
7. **Its economics keep data there.** Capacity is reserved by long contract, and egress fees discourage moving data back out.

**The NVIDIA container escape, explained.** A *CVE* (Common Vulnerabilities and Exposures) is a public ID for a known security flaw, so everyone refers to the same bug. A *container* is a sealed box a program runs in, kept away from the machine underneath and from everything else on it; an *escape* is the program breaking out of the box to reach the host.

- **What the toolkit does.** The NVIDIA Container Toolkit connects a container to the machine's GPU. To do that it reaches between the box and the host, which makes it one of the most sensitive pieces of software on a GPU server.
- **What went wrong.** [CVE-2024-0132](https://nvd.nist.gov/vuln/detail/CVE-2024-0132) is a time-of-check, time-of-use flaw in version 1.16.1 and earlier, in its default configuration. The toolkit checked what a container image was setting up, but a specially crafted image could change things between the check and the moment the toolkit acted on it, and so reach the host's files. From there an attacker could run code, escalate privileges, read data or tamper with it. NVIDIA rated it 9.0, critical. Setups using the Container Device Interface (CDI) weren't affected.
- **What an attacker needed.** Only to get their image run on a GPU machine with the vulnerable toolkit. Wiz Research, which found it, estimated a third of cloud environments were exposed.
- **Why the fix took two tries.** NVIDIA's first patch was incomplete, so a follow-up flaw, CVE-2025-23359, was issued. Version 1.17.4 fixes both.

In business terms: each customer's crate is supposed to stay locked in its own bay of the equipment yard. A clerk checks each crate before hooking it up to the shared machinery. A crate built to change its contents right after the check walks out of its bay holding keys to the yard: the machines, and every other customer's crates. On a shared GPU cluster that is the risk: one escape reaches other tenants' data and credentials, below anything a gate can bind. Run toolkit 1.17.4 or later, keep untrusted images off shared GPU hosts, and put sensitive work on dedicated nodes or virtual machines, so an escape reaches only your own host.

So the answer isn't a tighter leash on the neocloud. It is sending it less, later and already reduced:

- **Send the remainder.** The device, the gate, the cache and triage remove most requests before a GPU sees them: about 89% in the illustrative funnel.
- **Minimize the dataset in the sandbox.** Pseudonymize and redact before export; no direct identifiers unless a contract and a legal basis require them.
- **Give each job its own short-lived credentials,** scoped to one bucket prefix and expiring with the job.
- **Isolate the tenancy.** Dedicated nodes or bring-your-own-cloud, and confidential GPU computing where the provider offers it.
- **Write the contract as a control.** Residency, deletion on exit, no reuse of your data for the provider's models, audit rights and breach notice.
- **Own the outputs.** Every checkpoint and model gets an owner, a lineage back to its datasets and their consent basis, and a retirement date.

A microservice is bound by the gate on every call. A neocloud is bound by what you choose to send it, which is why it belongs on the top rung and only for the work nothing lower can do.

**The castle vault and the pockets of coins.** A neocloud is a castle vault: everything in one place, behind one huge wall that must never fail, trusting anyone already inside. The Webflow, Cloudflare and Xano design is coins in small pockets, carried between people who know each other.

| | Castle vault (a neocloud) | Pockets of coins (Webflow, Cloudflare, Xano) |
|---|---|---|
| What's held | Everything, in one place | A little in each place |
| Perimeter | One huge wall that must never fail | Many small walls, each easy to see around |
| One breach costs | The whole vault | One pocket |
| Who is trusted | Anyone inside the walls | Only parties who know each other: signed labels, allowlists, mutual TLS, the gate |
| Built for | Bulk storage and heavy machinery | Small amounts moving quickly between known parties |

Two things keep the image honest. Smaller is not risk-free: each pocket is still someone's, since Cloudflare's edge sees traffic in plaintext, Webflow serves the page and Xano holds the record. The risk is bounded, not gone. And there is still a vault, only a smaller one kept close to home: one Xano instance per region holding what that region needs, while the coins in circulation are the reduced, signed, short-lived payloads. Many pockets mean many small configurations to keep consistent, which is why the allowlists and rules live in one versioned policy bundle instead of being set up place by place.

A neocloud is a vault that is only as safe as its biggest wall. This design keeps small vaults near home and moves small, signed pockets of coins between parties who know each other.

## Impact on enterprise infrastructure

| Concern | Hyperscaler-centred | Distributed, with a system-of-record gate | What changes for the enterprise |
|---|---|---|---|
| Data residency | Chosen by region; replication is a configuration you have to audit | One Xano instance per jurisdiction; only routing keys cross borders | Residency becomes a deployment fact, not a policy document |
| Latency | Good near the region, worse elsewhere | Decisions at the edge; writes travel to the home region | The hot path and the write path are budgeted separately |
| Consistency | Strong inside a region | The ledger is strong; edge projections are eventual and fail closed | Stale data is denied rather than served |
| Egress cost | Charged per GB leaving the cloud | R2 has no egress fees; gated payloads are small | Moving data out costs less and is easier to justify |
| Failure mode | Regional outage stops everything in the region | A region outage stops its subjects; the rest keep working | Outages are scoped per jurisdiction |
| Audit scope | Everything in the account is in scope | Gate, ledger and signing keys are the audited core | A SOC 2 boundary you can draw on one page |
| AI exposure | Models sit next to all the data | Models reach records only through tools behind the gate | Prompt injection can't exfiltrate what the gate won't release |
| Licensing | Usage-based, committed spend | Xano licence per instance (Enterprise); Workers usage | Each new jurisdiction carries a fixed cost |
| Skills | Kubernetes, IAM, networking teams | Workers, Xano and gate design; little cluster operation | Platform headcount moves from operating clusters to writing policy |
| Media and render | Originals, transforms and render farms sit in one account next to everything else | Previews and real-time 3D on the device; transforms at the edge; originals private; GPUs rented per job | Fewer copies of large files that contain people, and a GPU bill that follows the work |
| Vendor concentration | One provider holds compute, data and AI | Edge, system of record and model provider are separate | No single contract can switch the whole system off |

The trade is real. The distributed pattern only pays off if the gate is the single way out. A team that adds a direct database export "just for analytics" has rebuilt the hyperscaler's blast radius without its tooling.

## Decision checklist

- [ ] Every data flow names its system of record, and only that system can change the truth.
- [ ] Each jurisdiction you serve maps to exactly one Xano instance, or a documented reason it shares one.
- [ ] Personal data never replicates between instances; only an opaque routing key is shared.
- [ ] The gate runs at the edge and is the only egress path to ad platforms, CRMs and agent tools.
- [ ] Durable Objects hold projections with a staleness threshold, and stale means deny.
- [ ] Gate decisions are signed, and the signature binds the posture and the ledger head hash.
- [ ] Each AI use names its rung, and the reason it can't run one rung lower.
- [ ] Models reach records only through tools that pass the gate, never through a direct connection.
- [ ] For every "edge" in a vendor diagram, you know whose network it runs on and under which data-processing terms.
- [ ] Rung 4 (BYOC or dedicated GPUs) is reached only by a written contract, regulatory or cost requirement.
- [ ] Untrusted files (SVG, SWF, images) are parsed by memory-safe renderers, or by C renderers isolated in a locked-down pod.
- [ ] Wasm bundles have a size budget, measured on each build, like a frame budget.
- [ ] New interactive work is Rust compiled to Wasm by Workers Builds and loaded by the Webflow page; Ruffle plays only existing SWF files; Xano parses neither.
- [ ] Checkout logic (prices, discounts, delivery, payment, validation) runs as a Shopify Function, in Rust, with an input query that names only the fields it needs and an instruction count measured against the largest cart you sell to.
- [ ] Media originals live in a private bucket, and only signed, expiring URLs leave it; no media travels as base64.
- [ ] EXIF location and device fields are stripped before any image leaves the system of record.
- [ ] ImageMagick runs with a restrictive `policy.xml`, in a pod with no route to the rest of the system.
- [ ] Every cluster that holds protected data has Secrets encryption at rest (or an external KMS) turned on, and checked.
- [ ] Each GPU job names its rung, and why the device or a CPU pod couldn't do it.
- [ ] GPU capacity is sized on the measured demand left after the device, gate, cache and triage stages, not on raw request volume.
- [ ] The gate runs before the cache, so no cached answer skips the posture check.
- [ ] Facts live in ranked, cited rows, not in fine-tuned weights; fine-tuning is kept for tone, format and narrow classification.
- [ ] Eligibility is a 0-or-1 factor set by the gate, so a disallowed source can't be retrieved however relevant it is.
- [ ] Answers from the larger-model fallback are flagged as low confidence and confirmed before use, and the fallback rate is tracked.
- [ ] Outbound and inbound context run as separate streams: outbound scaled by cache, inbound by partition per subject and region.
- [ ] Context is typed, gated and ranked before tokenization; no personal field is filtered by prompt instruction alone.
- [ ] Embeddings of personal data are made only after the gate, and kept in the subject's home region, never in a shared index.
- [ ] Every cluster has default-deny network policy, workload identity and an egress allowlist; the VM boundary isn't counted as a data boundary.
- [ ] Data moving between clusters or clouds carries a signed, short-lived label (purpose, consent, region, ledger head), and the receiver checks it again.
- [ ] Each cloud's perimeter (SCPs and RCPs, VPC Service Controls, Azure Policy and network security perimeter) refuses access that didn't come through the gate.
- [ ] Policy rules live as versioned, tested, two-person-approved records in Xano, and the gate denies on a stale bundle.
- [ ] Allowed origins are rows in the signed policy bundle; the Worker never reflects an unlisted `Origin`.
- [ ] Shopify App Proxy requests are verified by HMAC and timestamp in the Worker, and `logged_in_customer_id` is checked against the data returned.
- [ ] Kakao Pay redirect URLs are built only from origins also registered in Kakao's console; an unregistered domain is refused at the gate.
- [ ] Outside data lands in a sandbox with no route to on-prem; on-prem pulls only labeled, reduced records and opens no inbound port.
- [ ] The token vault is kept apart from tokenized data, and rejected records stay in the sandbox with a reason and an owner.
- [ ] No model or agent platform holds standing access to a system of record; every capability is a separate grant, checked outside the model.
- [ ] Request-scoped data (decrypted fields, consent decisions, a model's assembled context) is dropped at the end of the call; anything written to a lasting store goes through the gate with an owner, an expiry and a reader list.
- [ ] KV holds only immutable or write-rarely values, named by version; consent, entitlements, counters and personal data live in Durable Objects or Xano.
- [ ] Sign-in tokens carry identity only; account status is checked before any write; entitlements reach the page as hints, and the gate decides.
- [ ] Consent from every banner and platform is normalized into one posture per subject, which pages, agents and model calls all read.
- [ ] Every GPU you run or rent has an inventory record (MPN, firmware, driver and container toolkit versions) checked against vendor security bulletins; rented capacity gets the same record and a patch window by contract.
- [ ] Bytecode for people has a size and frame budget checked in the build; bytecode for models is compiled per GPU, tested against a reference output, and rebuilt when the GPU model or driver changes.
- [ ] Every base model, language adapter and data set has a manifest row (version, region, training data, consent basis, license, retirement date); only weights trained on public material ship to devices, and the Worker serves each audience only its own bundle.
- [ ] 3D assets ship as glTF with compressed meshes and KTX2 textures; decoding runs off the main thread, frames are drawn off-screen and presented on the display's beat, and lossy display copies never replace the CAD source.
- [ ] The Shopify app uses only current slots (Functions, UI extensions, app embeds, web pixels); no script tag remains after 1 March 2027, and the API version in use is checked against the response header each quarter.
- [ ] The three compliance webhooks are verified by HMAC, routed to the subject's home region and completed within 30 days; the Partner account has a named owner and a response deadline for Shopify review emails.
- [ ] Every app the store runs fetches only signed configuration with no code fields; inserted text never goes through `innerHTML`; checkout links resolve only to allowlisted origins, and a scheduled checkout test fails on any off-domain redirect.
- [ ] Every executable is gated after its check as well as before: config signed, images pinned by digest, firmware accepted only signed, rolled out in stages, and attested before a job receives data.
- [ ] The theme holds no secret, admin URL or vendor configuration endpoint; remote configuration reaches the page only through the App Proxy and a schema allowlist in the Worker, and every Wasm or JavaScript bundle is pinned by version and integrity hash.
- [ ] AI-proposed bindings (field mappings, labels, allowlist rows) are data until the schema allowlist, the tests and a person approve them; the model holds no credentials and sees only gated data.
- [ ] Gate thresholds (allowed fields, policy age, bundle budget) are Rust tests that run on save through a watcher and always before the compile in the build, so a failure stops the deploy.
- [ ] Shared in-memory values (`Arc`, `Rc`, module-level caches) hold only versioned data no person owns; claims, extras, status and entitlements are read per request through the row gate.
- [ ] Functions declare the fewest input fields; flows refer to extras by ID and never copy them into tags; Flow HTTP requests carry a secret to the Worker; bus events are thin (`include_fields`, `filter`), deduplicated by webhook ID and reconciled on a schedule.
- [ ] Consent defaults to denied, with a bounded wait for the banner; the gate treats a pending posture as denied, and agents and chatbots work only from public data until a signed posture arrives.
- [ ] Every agent, chatbot and customer-service action carries an idempotency key held in a Durable Object or Xano; agent requests also carry a signed identity, the consent posture reference and a mandate, checked separately from TLS.
- [ ] Chat transcripts have a notice, a purpose, an owner, a region and a retention date; order details are revealed only after the requester's claims match the order through the row gate.
- [ ] A Hydrogen storefront runs no App Store plugin: each vendor integration is pinned code calling an API, analytics wait for the Customer Privacy API, and the cart ID and consent state carry across any theme/Hydrogen split.
- [ ] Data sent to a GPU neocloud is minimized in the sandbox first; each job has its own expiring, prefix-scoped credentials; every checkpoint and model has an owner, a lineage and a retirement date.
- [ ] Before committing to Enterprise, Xano has confirmed region placement for BYOC on your timeline and whether direct Postgres access is available for verifying the ledger.

## Sources

- CircleCI, [CircleCI incident report for January 4, 2023 security incident](https://circleci.com/blog/jan-4-2023-incident-report/); HashiCorp, [Sensitive data in state](https://developer.hashicorp.com/terraform/language/state/sensitive-data) and [Dynamic provider credentials](https://developer.hashicorp.com/terraform/cloud-docs/workspaces/dynamic-provider-credentials); Kubernetes, [Role Based Access Control good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/).
- Dirk-jan Mollema, [One Token to rule them all: obtaining Global Admin in every Entra ID tenant via Actor tokens](https://dirkjanm.io/obtaining-global-admin-in-every-entra-id-tenant-with-actor-tokens/), 17 September 2025; Microsoft, [CVE-2025-55241](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-55241).
- Guardio Labs' SoftSeal research, as reported by [Dark Reading](https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365) and [IT-Connect](https://www.it-connect.tech/softseal-microsoft-365-flaw-let-attackers-send-phishing-emails-as-101-brands/), December 2026.
- Huntress, [Hostile Harbor Phishing Kit Launches a Scripted Account Takeover in Seconds](https://www.huntress.com/blog/hostile-harbor-phishing-kit), 14 December 2026.
- Okta, [Unauthorized Access to Okta's Support Case Management System: Root Cause and Remediation](https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/), November 2023; [Cross-Tenant Impersonation: Prevention and Detection](https://sec.okta.com/articles/2023/08/cross-tenant-impersonation-prevention-and-detection), 2023; [AD/LDAP Delegated Authentication: Username Above 52 Characters](https://trust.okta.com/security-advisories/okta-ad-ldap-delegated-authentication-username/), 2024.
- PCI Security Standards Council, [PCI DSS](https://www.pcisecuritystandards.org/standards/pci-dss/); HHS, [HIPAA minimum necessary requirement](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html).
- Cloudflare, [TCP sockets in Workers](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/) and [mTLS certificates for Workers](https://developers.cloudflare.com/workers/runtime-apis/bindings/mtls/); [Wasmtime](https://wasmtime.dev/); [WAMR](https://github.com/bytecodealliance/wasm-micro-runtime).
- [Tauri](https://tauri.app/); Unity, [Web requests (UnityWebRequest)](https://docs.unity3d.com/Manual/UnityWebRequest.html).
- Cloudflare, [R2 pricing](https://developers.cloudflare.com/r2/pricing/) and [AI Gateway](https://developers.cloudflare.com/ai-gateway/); MDN, [X-Content-Type-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options).
- Amazon, [Removal of Feeds API support for XML and flat file listings feeds, 31 July 2025](https://developer-docs.amazon/sp-api/changelog/update-removal-date-of-feeds-api-support-for-xml-and-flat-file-listings-feeds-changed-to-july-31-2025-1) and [Listings feed type values](https://developer-docs.amazon/sp-api/docs/listings-feed-type-values).
- Amazon, [Selling Partner API](https://developer-docs.amazon.com/sp-api/); Google, [Merchant API](https://developers.google.com/merchant/api); Cloudflare, [Durable Objects](https://developers.cloudflare.com/durable-objects/); Fastly, [Compute](https://www.fastly.com/products/edge-compute); Akamai, [EdgeWorkers](https://techdocs.akamai.com/edgeworkers/docs).
- Google, [Campaign Manager 360 Conversions API](https://developers.google.com/doubleclick-advertisers/guides/conversions_overview); Shopify, [Web Pixels API](https://shopify.dev/docs/api/web-pixels-api).
- Google, [Zanzibar: Google's Consistent, Global Authorization System](https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/) (USENIX ATC 2019); [OpenFGA](https://openfga.dev/); [Okta FGA documentation](https://docs.fga.dev/).
- Google Ads, [Customer Match](https://support.google.com/google-ads/answer/6379332) and [enhanced conversions](https://support.google.com/google-ads/answer/9888656); Google Cloud, [Vertex AI](https://cloud.google.com/vertex-ai/docs); Shopify, [Customer Account API](https://shopify.dev/docs/api/customer).
- OpenFGA authorization bypass advisories: [CVE-2024-42473](https://advisories.gitlab.com/golang/github.com/openfga/openfga/CVE-2024-42473/), [CVE-2025-48371](https://advisories.gitlab.com/pkg/golang/github.com/openfga/openfga/CVE-2025-48371/).
- Descope, nOAuth: account takeover in Microsoft Entra apps that trust the `email` claim, 2023.
- Adobe, [AEM Edge Functions](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/edge-functions) and the [Edge Functions overview](https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/edge-functions/overview): runs on Adobe's managed CDN, powered by Fastly Compute; beta.
- Adobe, [Set up AEM Edge Functions on AEM as a Cloud Service](https://experienceleague.adobe.com/en/docs/experience-manager-learn/cloud-service/edge-functions/edge-functions-setup/setup-aemcs): `cdn.yaml` origin selectors.
- Xano, [Xano for Enterprise](https://docs.xano.com/enterprise/xano-for-enterprise) and [Enterprise deployment](https://docs.xano.com/enterprise/enterprise-features/deployment): BYOC on AWS, Azure or Google Cloud; data sovereignty; multiple instances, each separately licensed.
- Xano, [Enterprise-grade multi-tenant control](https://community.xano.com/release-announcements/post/new-enterprise-grade-multi-tenant-control-2DNxiHH69FITNmt): Kubernetes-level tenant isolation and regional clusters in the Tenant Center add-on.
- Webflow, [About the Webflow Cloud edge environment](https://developers.webflow.com/webflow-cloud/environment) and [configuration](https://developers.webflow.com/webflow-cloud/environment/configuration): Webflow Cloud apps run on the Cloudflare Workers runtime and deploy with Wrangler.
- Oracle, [World's largest AI supercomputer in the cloud](https://blogs.oracle.com/cloud-infrastructure/post/worlds-largest-ai-supercomputer-in-the-cloud): OCI Superclusters with NVIDIA GPUs over RDMA networking.
- Khronos Group, [SPIR-V](https://www.khronos.org/spirv/): the portable intermediate language for GPU programs.
- wgpu, [wgpu.rs](https://wgpu.rs/) and [naga](https://github.com/gfx-rs/wgpu/tree/trunk/naga): the Rust GPU runtime over Vulkan, Metal, DirectX and WebGPU, and its shader translator.
- W3C, [WebGPU: GPUAdapterInfo](https://www.w3.org/TR/webgpu/#gpuadapterinfo): adapter details limited to reduce fingerprinting.
- Hu et al., [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685): small adapter weights that tune a frozen base model.
- Cloudflare, [R2 data location](https://developers.cloudflare.com/r2/reference/data-location/): enforced jurisdictions (EU, FedRAMP) versus location hints.
- NVIDIA, [TensorRT support matrix](https://docs.nvidia.com/deeplearning/tensorrt/latest/getting-started/support-matrix.html): supported GPUs, precisions and software versions for compiled inference engines.
- WebAssembly, [Binaryen](https://github.com/WebAssembly/binaryen): the toolkit behind `wasm-opt`.
- ONNX Runtime, [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/): running models in the browser through WebGPU or Wasm.
- NVIDIA, [Product Security](https://www.nvidia.com/en-us/security/): security bulletins by product and software version.
- Google, [Draco](https://github.com/google/draco), and Khronos, [KHR_draco_mesh_compression](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_draco_mesh_compression): mesh compression and its glTF extension.
- Khronos, [KTX](https://www.khronos.org/ktx/) and [KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu): textures that stay compressed on the GPU.
- MDN, [Using shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM), [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas) and [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame).
- Google, [`<model-viewer>`](https://modelviewer.dev/): a 3D viewport packaged as a web component.
- Rust GPU, [rust-gpu](https://github.com/Rust-GPU/rust-gpu): Rust to SPIR-V, maintained by the community since 2024, early-stage.
- [rustc_codegen_nvvm](https://lib.rs/crates/rustc_codegen_nvvm) (Rust CUDA): Rust to PTX, early development; NVIDIA, [The Rust + GPU ecosystem](https://nvidia.github.io/cuda-rust/appendix/ecosystem.html), which also covers cuda-oxide.
- Kubernetes, [Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) (stored unencrypted in etcd by default) and [Encrypting confidential data at rest](https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/).
- ImageMagick, [Security policy](https://imagemagick.org/script/security-policy.php): `policy.xml` coder, resource and path limits.
- [libvips](https://www.libvips.org/): a demand-driven, streaming image library in C.
- Cloudflare, [Images](https://developers.cloudflare.com/images/): transformations at the edge.
- Adobe, [Firefly Services](https://developer.adobe.com/firefly-services/): Photoshop, Lightroom and Firefly APIs.
- NVIDIA, [GPU Operator](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/index.html): GPU drivers and scheduling on Kubernetes.
- Morris et al., [Text Embeddings Reveal (Almost) As Much As Text](https://arxiv.org/abs/2310.06816), EMNLP 2023: embeddings can be inverted to recover much of the input text.
- Microsoft Security Response Center, [A proactive approach to more secure code](https://msrc.microsoft.com/blog/2019/07/a-proactive-approach-to-more-secure-code/): about 70% of Microsoft's security bugs are memory-safety issues.
- Chromium, [Memory safety](https://www.chromium.org/Home/chromium-security/memory-safety/): about 70% of serious Chromium security bugs are memory-safety problems.
- Adobe, [Flash Player end of life](https://www.adobe.com/products/flashplayer/end-of-life.html), 31 December 2020; [Ruffle](https://ruffle.rs/), a Flash Player emulator written in Rust.
- [librsvg](https://gitlab.gnome.org/GNOME/librsvg), the GNOME SVG library, now written in Rust; [resvg](https://github.com/linebender/resvg), an SVG renderer in Rust.
- NVIDIA, [Corporate timeline](https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/); Krizhevsky, Sutskever and Hinton, [ImageNet classification with deep convolutional neural networks](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks), NeurIPS 2012 (trained on two GTX 580 GPUs).
- Shopify, [Function APIs: limitations and resource limits](https://shopify.dev/docs/api/functions): binary, memory, instruction, input and output limits; no randomness or clock; fetch limited to custom apps on Enterprise stores.
- Shopify, [About Shopify Functions](https://shopify.dev/docs/apps/build/functions) and [WebAssembly for Functions](https://shopify.dev/docs/apps/build/functions/programming-languages/webassembly-for-functions): never invoked by URL; input read through imported API functions; Rust strongly recommended.
- Cloudflare, [Workers Builds build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) (Ubuntu 24.04; Rust is not among the preinstalled tools) and [Static assets headers](https://developers.cloudflare.com/workers/static-assets/headers/) (`Content-Type` from the file extension; `ETag` revalidation).
- Webflow, [Webflow Cloud](https://developers.webflow.com/webflow-cloud/intro): apps deploy from GitHub and are served at a path on the site's domain, on the Workers runtime.
- [Trunk](https://trunkrs.dev/): builds Rust to Wasm for the browser, fetching `wasm-bindgen` and `wasm-opt`.
- Ruffle, [Using Ruffle](https://github.com/ruffle-rs/ruffle/wiki/Using-Ruffle): self-hosting, `application/wasm`, `'wasm-unsafe-eval'`, CORS and network options.
- AWS, [Resource control policies](https://aws.amazon.com/about-aws/whats-new/2024/11/resource-control-policies-restrict-access-aws-resources) and [Building a data perimeter on AWS](https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-overview.html); [Amazon Verified Permissions](https://docs.aws.amazon.com/verifiedpermissions/latest/userguide/what-is-avp.html); [AWS App Mesh](https://docs.aws.amazon.com/app-mesh/latest/userguide/what-is-app-mesh.html) (support ended 30 September 2026).
- Google Cloud, [VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview) and [Model Armor with Vertex AI](https://docs.cloud.google.com/model-armor/model-armor-vertex-integration).
- Microsoft, [Azure Policy](https://learn.microsoft.com/en-us/azure/governance/policy/overview), [Network security perimeter](https://learn.microsoft.com/en-us/azure/private-link/network-security-perimeter-concepts) and [Prompt Shields](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection).
- Shopify, [App Store requirements](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) and [App requirements checklist](https://shopify.dev/docs/apps/launch/app-requirements-checklist): TLS, scopes, OAuth, session tokens, consequences including delisting (1.3), the 90-day deprecated-API rule.
- Shopify, [Privacy law compliance](https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance) and [Protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data): the three mandatory webhooks, the 30-day deadline, level 1 and level 2 requirements.
- Shopify, [API versioning](https://shopify.dev/docs/api/usage/versioning): quarterly releases, 12 months of support, falling forward.
- Shopify, [Shopify Scripts will be deprecated on June 30, 2026](https://shopify.dev/changelog/shopify-scripts-will-be-deprecated-on-june-30-2026) and [Script tags will stop running on March 1, 2027](https://shopify.dev/changelog/online-store-script-tags-deprecation).
- Shopify, [checkout.liquid](https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid) and [Order status script tags](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status): Thank you and Order status cutoffs for Plus (28 August 2025) and non-Plus (26 August 2026) stores.
- Rust standard library, [`std::sync::Arc`](https://doc.rust-lang.org/std/sync/struct.Arc.html); PostgreSQL, [Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html).
- The Rust Book, [How to Write Tests](https://doc.rust-lang.org/book/ch11-01-writing-tests.html); rust-analyzer, [check on save](https://rust-analyzer.github.io/book/configuration.html); [bacon](https://dystroy.org/bacon/): a background checker and test runner.
- MDN, [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity) and [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).
- Kaspersky, [Operation ShadowHammer](https://securelist.com/operation-shadowhammer-a-high-profile-supply-chain-attack/90380/): a signed, malicious update delivered through ASUS Live Update.
- NVIDIA, [Attestation](https://docs.nvidia.com/attestation/index.html): verifying GPU state for confidential computing.
- Roman Zipp, [Shopify shops hit with ongoing Checkout Hijack attack](https://romanzipp.com/blog/shopify-hit-with-phishing-attack): the `advanced_users.custom_js` field, the checkout-button handler and the lookalike domains.
- Proactivo Commerce, [Was Shopify Hacked? The October 2026 Checkout Hijack](https://proactivocommerce.com/blogs/insights/was-shopify-hacked-checkout-hijack), and Tech Business News, [Shopify stores caught in fake checkout attack](https://www.techbusinessnews.com.au/news/shopify-stores-caught-in-fake-checkout-attack-as-hijacked-apps-redirect-shoppers/): timeline, Selleasy's statement, Shopify's response.
- Shopify Developer Community, [No new legacy custom apps from January 1, 2026](https://community.shopify.dev/t/starting-january-1-2026-you-will-not-be-able-to-create-new-legacy-custom-apps-this-will-not-impact-any-existing-apps/26798), and developer reports of delisting after a missed governance email ([one](https://community.shopify.dev/t/my-app-has-been-temporarily-delisted/38502), [portfolio-wide](https://community.shopify.com/t/our-entire-app-portfolio-was-delisted-due-to-one-app-10-apps-offline-merchants-impacted-need-guidance/689638)): anecdotal.
- Shopify, [Function configuration](https://shopify.dev/docs/api/functions/configuration) and [Use variables in input queries](https://shopify.dev/docs/apps/build/functions/input-queries/use-variables-input-queries): configuration from metafields on the function's owner.
- Shopify, [Subscribe to webhooks](https://shopify.dev/docs/apps/build/webhooks/subscribe) and [Webhook best practices](https://shopify.dev/docs/apps/build/webhooks/best-practices): HTTPS, Pub/Sub and EventBridge delivery, `filter` and `include_fields`, no ordering guarantee, `X-Shopify-Webhook-Id`, reconciliation.
- Shopify Help Center, [Send HTTP request](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-http-request): Flow's HTTP action and the plans that include it.
- Klaviyo, [How to enable onsite tracking for Shopify](https://help.klaviyo.com/hc/en-us/articles/4425956184731) and [How to create a browse abandonment flow](https://help.klaviyo.com/hc/en-us/articles/115002775252): Viewed Product and Active on Site come from the app embed, which must be re-enabled on a new theme.
- Google, [Consent mode](https://developers.google.com/tag-platform/security/guides/consent): the four v2 signals, defaults and `wait_for_update`.
- Shopify, [Customer Privacy API](https://shopify.dev/docs/api/customer-privacy): reading and setting visitor consent on the storefront.
- Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests): the `Idempotency-Key` header and the stored-result convention.
- IETF, [RFC 9421: HTTP Message Signatures](https://www.rfc-editor.org/rfc/rfc9421), and Cloudflare, [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/): signed requests that identify an agent.
- Shopify, [About app proxies](https://shopify.dev/docs/apps/build/online-store/app-proxies) (prefix and subpath, `path_prefix`, `application/liquid`, stripped `Set-Cookie`) and [Authenticate app proxies](https://shopify.dev/docs/apps/build/online-store/app-proxies/authenticate-app-proxies) (HMAC-SHA256 over sorted parameters).
- Kakao Pay, [Developer center](https://developers.kakaopay.com/): online payment API, with redirect URLs on the merchant's registered domains.
- Cloudflare, [Queues pull consumers](https://developers.cloudflare.com/queues/configuration/pull-consumers/), [Queues limits](https://developers.cloudflare.com/queues/platform/limits/) (128 KB messages), [R2 object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/) and [restricting API tokens](https://developers.cloudflare.com/fundamentals/api/how-to/restrict-tokens/) by client IP and expiry.
- Wiz Research, [CVE-2024-0132](https://wiz.io/blog/nvidia-ai-vulnerability-deep-dive-cve-2024-0132): a container escape in the NVIDIA Container Toolkit; with its follow-up CVE-2025-23359, fixed in 1.17.4. NIST, [NVD entry for CVE-2024-0132](https://nvd.nist.gov/vuln/detail/CVE-2024-0132): a time-of-check, time-of-use flaw in 1.16.1 and earlier; CDI setups not affected.
- Cloudflare, [Write key-value pairs](https://developers.cloudflare.com/kv/api/write-key-value-pairs/) (visibility across locations, last write wins) and [Data Localization Suite compatibility](https://developers.cloudflare.com/data-localization/compatibility/) (no jurisdiction restriction for KV storage).
- OneTrust, [Cross domain and cross device consent](https://developer.onetrust.com/onetrust/docs/cross-domain-cross-device): a known user ID, a customer-signed JWT, an uploaded public key, a Consent Group and records of consent.
- The Rust Programming Language, [The stack and the heap](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html#the-stack-and-the-heap); Rust error [E0597](https://doc.rust-lang.org/error_codes/E0597.html), a borrowed value that does not live long enough.
- OpenJDK, [JEP 411: Deprecate the Security Manager for Removal](https://openjdk.org/jeps/411) and [JEP 486: Permanently Disable the Security Manager](https://openjdk.org/jeps/486), delivered in JDK 24.
- Shopify, [Hydrogen and Oxygen](https://shopify.dev/docs/storefronts/headless/hydrogen) (framework, hosting, deploys) and [Hydrogen analytics](https://shopify.dev/docs/storefronts/headless/hydrogen/analytics) (consent-aware events).
- Shopify Engineering, [How we built Oxygen](https://shopify.engineering/how-we-built-oxygen): a gateway Worker in Cloudflare routing to storefront Workers through Workers for Platforms' dynamic dispatch.
- Cloudflare, [Workers VPC](https://developers.cloudflare.com/workers-vpc/) (beta), [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/), [AI Gateway DLP](https://developers.cloudflare.com/ai-gateway/features/dlp/) and the [Data Localization Suite](https://developers.cloudflare.com/data-localization/).
- MDN, [WebAssembly.compileStreaming()](https://developer.mozilla.org/en-US/docs/WebAssembly/Reference/JavaScript_interface/compileStreaming_static): compiling while the module downloads.
- Nebius, [Cloudflare and Nebius partner to simplify and secure AI production for enterprises](https://nebius.com/newsroom/cloudflare-and-nebius-partner-to-simplify-and-secure-ai-production-for-enterprises), 8 December 2026: load balancing, DDoS protection, WAF and API security, planned for the Nebius console and API; SiliconANGLE, [Cloudflare partners with Nebius](https://siliconangle.com/2026/12/08/cloudflare-partners-with-nebius-to-secure-ai-applications-on-the-nebius-cloud/): no pricing or availability date; the Microsoft–Nebius capacity deal; Tirias Research, [Nebius and Cloudflare signal the next phase of neocloud competition](https://tiriasresearch.substack.com/p/nebius-and-cloudflare-signal-the).
- OpenAI, [Stargate advances with 4.5 GW partnership with Oracle](https://openai.com/index/stargate-advances-with-partnership-with-oracle/), July 2025; Blusas, [What is a neocloud?](https://www.blusas.co.uk/what-is-a-neocloud-coreweave-crusoe-nscale-and-oracle-vs-radiant/): CoreWeave's customers (Microsoft, OpenAI), NVIDIA as supplier and investor, Crusoe's Abilene campus.
- CNCF, [From data residency to digital sovereignty](https://cncf.io/blog/2026/06/16/from-data-residency-to-digital-sovereignty-architectural-patterns-for-cloud-native-platforms): a shared Kubernetes control plane still centralizes administrative authority.
