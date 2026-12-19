---
title: "CSP Security with a Vanilla JS Stack: Web, Games, Unity, TV, DeX and Native Apps"
description: "A strict Content Security Policy works when the page has nothing to hide from it. Two live vanilla JS pages show the pattern: no third-party script, one allowed API, no framing. Covers Subresource Integrity, lessons from the Trimble Cityworks and Unity runtime vulnerabilities, phone-to-TV household pairing, and how the same policy carries to games, Unity, Samsung TV, Android DeX, native mobile builds and Tauri."
category: "Security"
date: 2026-12-19
source: https://github.com/persephonepunch/crm-sync-setup/blob/master/VANILLA-JS-CSP-SECURITY.md
licence: CC-BY-4.0
links:
  - "https://preview-wall-example1.yoonsunlee150.workers.dev/|Live: the 3D image wall"
  - "https://tv.ysl150.com/|Live: the TV home screen"
  - "https://github.com/persephonepunch/wall-tv|Source: wall-tv (Samsung TV, MIT)"
  - "https://github.com/persephonepunch/wall-dex|Source: wall-dex (Android and DeX, MIT)"
  - "https://v2.tauri.app/|Tauri"
tags:
  - security
  - csp
  - sri
  - games
  - unity
  - iot
  - dex
  - native-mobile
  - tauri
keywords:
  - Content Security Policy
  - CSP hash
  - Subresource Integrity
  - SRI
  - vanilla JavaScript
  - connect-src
  - frame-ancestors
  - CVE-2025-0994
  - Trimble Cityworks
  - CVE-2025-59489
  - Unity runtime
  - Unity UI Toolkit USS
  - Addressables
  - WebAssembly wasm-unsafe-eval
  - Samsung Tizen TV app
  - Samsung DeX
  - Capacitor
  - Tauri 2
  - next/image
  - ImageMagick
  - ImageTragick
  - PHP Imagick
  - Encrypted Media Extensions
  - Client Hints Device-Memory
  - ARINC 665
  - ARINC 835
about:
  - Content Security Policy
  - Subresource Integrity
  - Application security
---
# CSP Security with a Vanilla JS Stack: Web, Games, Unity, TV, DeX and Native Apps

A Content Security Policy tells the browser which code may run and where a page may send data. Frameworks, tag managers and inline bootstraps usually force it open. A vanilla stack lets it stay shut. Two live pages below run with no third-party script, one allowed API and no framing, and the same pattern carries to games, Unity, a Samsung TV, Android DeX and native app builds.

[Open the 3D wall](https://preview-wall-example1.yoonsunlee150.workers.dev/) · [Open the TV home screen](https://tv.ysl150.com/) · Source: [wall-tv](https://github.com/persephonepunch/wall-tv) and [wall-dex](https://github.com/persephonepunch/wall-dex) (MIT)

![The 3D image wall: rows of film posters and streaming app tiles curving away in perspective, with a remote-control panel for pan, tilt, zoom, favourites and colour groups](https://persephonepunch.github.io/crm-sync-setup/assets/csp-vanilla-wall.jpg)
*The 3D image wall: one HTML file, one inline script, no framework, no third-party request.*

The rule: **the page holds no keys and no one else's code.** Then the policy can say exactly that, and the browser enforces it on every device.

## Two live pages, one policy pattern

Both pages send their policy as a response header from a Cloudflare Worker. Neither loads a script from another host.

| Page | Scripts allowed | May send data to | May be framed by | Third-party scripts |
|---|---|---|---|---|
| [tv.ysl150.com](https://tv.ysl150.com/) | Its own files only (`'self'`), no inline code | Itself | No one | 0 |
| [3D wall](https://preview-wall-example1.yoonsunlee150.workers.dev/) | One inline script, allowed by its SHA-256 hash | Itself and the wall-sync API | No one | 0 |

The wall's whole header set, as it ships in `_headers`:

```
Content-Security-Policy: default-src 'self';
  script-src 'sha256-PT6DWMcpMGYVHRZA0pTPTjnEDV/qHpIIAJEtS4lo6VE=';
  connect-src 'self' https://wall-sync.yoonsunlee150.workers.dev;
  img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:;
  frame-src 'none'; object-src 'none'; frame-ancestors 'none';
  base-uri 'self'; form-action 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

An injected `<script>` doesn't match the hash, so it never runs. If something did run, `connect-src` leaves it one place to send data: the wall's own API. In a headless Chromium run of both pages on 19 December 2026, all 50 wall images loaded and the browser reported no policy violations. The TV page's consent banner puts Reject all first; nothing that measures runs until a choice is made.

## Why a vanilla stack can keep the policy shut

A strict policy is cheap to write and expensive to keep. Three things usually break it open:

- **Hydration and inline bootstraps.** Server-rendered frameworks inject per-render inline state and loader scripts, which pushes teams to `'unsafe-inline'` or a nonce pipeline on every response.
- **Tag managers.** A container loads code chosen later by someone else, so the policy has to trust whole hosts, and often `'unsafe-inline'` and `'unsafe-eval'` too.
- **Whole-CDN allowances.** Allowing `cdn.jsdelivr.net`, `unpkg.com` or `esm.sh` allows every package ever published there. An attacker who can inject a tag can load any of them.

A vanilla page has no build step to inject anything. Its scripts are files you can hash. Behaviour that would come from a framework (GSAP, UIkit, petite-vue or HTMX) loads on demand, at a pinned version, with an integrity hash.

## CSP chooses hosts. SRI chooses bytes.

A policy can say "scripts from crm-sync.dev". It can't say "only this exact file". Subresource Integrity can: the tag carries a hash, and the browser refuses the file if one byte differs.

```html
<script src="https://crm-sync.dev/v/1719b0d082a49955/stack-loader.js"
        integrity="sha384-Fxmw0IKkmVVQe/KISnwC0gWiDRowRFjh+H8Vl3aPLIuB0RLqj8FCOuN9yKGDwezE"
        crossorigin="anonymous"></script>
```

Hashes only hold on files that never change, so the address carries a version: a new release gets a new address. crm-sync.dev lists each storefront script's versioned address and hash at `/embed/sri.json`. Webflow's script registration takes the hash as a required field and writes the tag itself. Tested on a published Webflow site: the right hash loads, and a wrong one is refused.

### Aviation got here first

When aircraft software loading moved from disks to network data loaders (ARINC 615A), integrity had to travel with the part, not with the cable. ARINC 665 gives every loadable software part a part number and a CRC for each file. ARINC 835 adds digital signatures, checked end to end by the data loader. A browser loading a script over broadband has the same problem: the network is not the trust boundary, the part is. Version it, hash it, refuse it on mismatch.

## Layered, not lattice

The front end does no lattice cryptography. The post-quantum part is the TLS 1.3 handshake, which runs in the browser and at the Cloudflare edge before any page code loads. It combines classical X25519 with lattice-based ML-KEM (X25519MLKEM768), so a connection stays safe if either one holds: an attacker has to break both.

The rest of the stack follows the same principle. Each layer stops a different failure, so an attacker has to beat every one, not one:

| Layer | What it stops on its own |
|---|---|
| Hybrid TLS (X25519 + ML-KEM) | Recording traffic now and decrypting it later |
| CSP header | Injected code running, or data going anywhere but the one API |
| SRI hashes | A changed file from an allowed host |
| Xano claims and release gate | Data leaving without a claim, even from a trusted page |
| Short-lived keys | A stolen key staying useful |

"Lattice" names the maths; "layered" names the architecture. Lattice security is a measured mathematical hardness. Layering only multiplies an attacker's work while the layers fail independently: one key that unlocks every layer would turn five layers into one.

## What Trimble and Unity show

### Trimble Cityworks, CVE-2025-0994

A deserialization flaw in Cityworks let an authenticated user run code on the customer's Microsoft IIS web server. Trimble confirmed exploitation; CISA added it to the Known Exploited Vulnerabilities catalog in February 2025, and attackers used it to break into IIS servers. Fixed in Cityworks 15.8.9 and 23.10.

**The lesson:** the web server is the trust root for every page it serves. Once an attacker runs code there, the pages are theirs. Keep keys and business rules out of the web tier, and limit what a compromised page could send: `connect-src` to one API is that limit.

### Unity runtime, CVE-2025-59489

An argument-injection flaw in the Unity runtime, present in games built with Unity versions back to 2017.1, could let crafted launch input load code from an unintended place. Found in June 2025 and patched on 2 October 2025; Unity reported no evidence of exploitation. The fix meant rebuilding and re-shipping every affected game. Valve blocked the risky launch parameters in Steam, and Microsoft advised uninstalling affected games until they were updated.

**The lesson:** code that ships inside a client is a patch you push to every device and store. A web page is patched by publishing it once.

## Pairing a phone to a household

Favourites follow a household from phone to TV without an account, an email or a password. From the wall-sync Worker:

1. The phone starts a household. The Worker makes a 32-byte random key and returns it once. The database stores only its SHA-256 hash and the favourites: no personal data.
2. The phone asks for a pairing code: 8 digits, valid for 10 minutes, usable once.
3. On the TV, hold 0 on the remote and type the code. The TV receives the household key, and the code is deleted.
4. Wrong guesses are capped at 10 per network per 10 minutes, and new households at 5 per network per hour.

The TV ends up holding one random key that unlocks one list of favourites, and the page may send it only to the one API its policy allows.

## What a client-free data policy buys

Client-free means the page keeps no secrets and no one's data beyond its own session, and talks to one API. Data and keys live behind the Worker (Xano, D1, R2). That makes three kinds of publishing safe that are usually risky:

| Publishing | The usual risk | What the policy does |
|---|---|---|
| SVG | An SVG can carry script | Shown as an image, its script never runs; served on its own, a policy with no script source stops it. The TV tile catalogue checks each logo SVG before serving it. |
| Games | Game code runs with the page's cookies and APIs | Builds run from an isolated origin in a sandboxed frame; the parent lists only that origin in `frame-src`, and the game can't reach the parent's data. |
| IoT and TV | A device app holds keys and needs store updates | The device holds one household key; the page and its policy come from the server, so a fix ships by publishing. |

**DRM stays with the app that owns it.** The wall plays no video. Its streaming tiles launch the installed Netflix, HBO Max or Hulu app on the TV, and that app handles licences and keys, so the page never sees a licence or a content key. A page that played protected video itself would use Encrypted Media Extensions: page script sends the licence request, so the licence proxy must be in `connect-src` (Widevine requires a proxy; devices never call its licence service directly).

**Next, not built yet: a device budget in JSON.** The Worker can read Client Hints (`Sec-CH-Device-Memory`, opted into with `Accept-CH`) and answer with a budget the page follows, rather than the page probing the device:

```json
{
  "device": { "memoryGB": 4, "cores": 4, "downlinkMbps": 50 },
  "budget": { "wallImages": 50, "imageWidth": 640, "preload": 12,
              "reflections": true, "parallelFetches": 4 },
  "media":  { "playback": "native-app", "drm": "the streaming app" }
}
```

Device Memory is a W3C working draft and not in every browser, so the budget needs a default. The hints are coarse by design (memory rounds to a power of two), and nothing about them is stored.

## No server-side decoding of untrusted bytes

A browser policy governs the page. It can't see what the server does before the page exists. Two common setups make the server open images that someone else chose:

| Setup | What the server does | What has gone wrong |
|---|---|---|
| Next.js image optimizer (`next/image`, served at `/_next/image`) | Fetches images from allowed hosts, resizes them, caches them and serves them from your domain | Private images cached without their login headers and served to other people (CVE-2025-57752); an attacker's image host making your domain serve a file download with its content and filename (CVE-2025-55173). Fixed in 14.2.31 and 15.4.5. `dangerouslyAllowSVG` serves SVGs, which can carry script, from your own domain. |
| PHP with the Imagick extension (ImageMagick) | Decodes uploads in any of 200+ formats, each a decoder written in C; the file, not its name, picks the decoder | ImageTragick (2016, CVE-2016-3714): an uploaded "image" ran shell commands, fetched internal URLs and read files. CVE-2022-44268: a crafted PNG copied a server file into the resized thumbnail. Decoder memory bugs still ship, such as CVE-2026-23876 in XBM. |

Same gap in both: attacker-chosen bytes or URLs are processed on the server, where CSP doesn't reach. The fix is structural, not a header:

- **Don't fetch on anyone's behalf.** The wall's images are static files on its own origin (`img-src 'self' data:`); no route takes a URL and fetches it.
- **Don't cache anything personal.** No image depends on a login, so nothing private can land in a shared cache.
- **Don't decode uploads on your server.** Images go to R2 and are resized by Cloudflare Images, which accepts a short list of formats and runs outside the Worker.
- **Check SVGs before serving, and show them through `<img>`,** where script never runs.

If ImageMagick has to run, set `policy.xml` to `rights="none"` for every coder you don't use, check magic bytes against an allow-list first, run it in a sandbox with no network, strip metadata from the output, and keep it patched.

## Where the same policy goes

### Games

Run every game build from its own origin, in a sandboxed `<iframe>`, under its own strict policy. The page lists only that origin in `frame-src` and talks to the game through a small set of DOM or `postMessage` events, so swapping engines never changes the page. A game never needs the page's cookies, keys or API.

### Unity

- **WebGL builds** compile WebAssembly, so their policy needs `'wasm-unsafe-eval'`. Give that to the game's origin only, never to the main site.
- **UI Toolkit styles (USS)** can't be loaded from a URL at runtime; a stylesheet is a built asset. Brand tokens become USS in CI and ship in the app, or in an Addressables remote group on R2 so a token change reaches players without a store release.
- **Addressables' bundle CRC** catches a corrupted download, not a deliberate swap. Tamper protection comes from HTTPS and a private bucket.
- **Native Unity builds** carry the runtime with them: CVE-2025-59489 is the cost of that, paid as a rebuild of every title.

### IoT and Samsung TV (Tizen)

[wall-tv](https://github.com/persephonepunch/wall-tv) packages the wall as a Tizen web app so the remote's number, colour and channel keys reach it, and its tiles open installed apps. The package carries its own copy of the web files, so the server's headers don't reach it: **its policy has to be set in the package's `config.xml`** (Tizen's `content-security-policy` element), with the same string the website sends. wall-tv does this, and its build script recomputes the inline script's hash and refuses to package if `config.xml` no longer matches, so a page change can't ship a blank TV app. The tv.ysl150.com TV app works the other way round: its packaged shell fetches the live page and runs it inside the package, so its `config.xml` policy allows scripts, styles, images and API calls from that one host only, with no inline scripts, frames or plugins.

### Samsung DeX and Android

[wall-dex](https://github.com/persephonepunch/wall-dex) is a Capacitor wrapper that loads the live preview page over HTTPS, with navigation limited to the wall and the wall-sync API. Because the page comes from the server, its headers apply in the app, and a wall change ships by uploading to the preview: no rebuild. DeX runs Android apps on the phone, so the same `.apk` is the DeX build. Don't call `requestFullscreenMode`: in DeX it moves the app onto the phone and covers the touchpad.

### Native mobile app builds

| Build | Wrapper | Where the policy comes from | How a fix ships |
|---|---|---|---|
| Android and DeX | Capacitor, loading the live page | The page's response header | Publish the page |
| Samsung TV | Tizen package (copied files, or a shell that runs the live page) | `config.xml` in the package | Copied files: rebuild and reinstall. Shell: publish the page |
| Desktop, iOS and Android | Tauri 2 | `tauri.conf.json`, plus the page's header for remote content | Publish the page, or ship an update for bundled files |

On iPhone, a wrapped web app follows the same App Store rules as any native app: digital items go through in-app purchase. A release build for anyone but you needs a release keystore or signing certificate, kept off the build machine's repository.

### Tauri

[Tauri](https://v2.tauri.app/) builds desktop apps (Windows, macOS, Linux) and, since version 2, iOS and Android apps around the system web view, with a Rust core. Its security model fits this pattern:

- **CSP in the app config.** Set the policy in `tauri.conf.json` under `app.security.csp`. At build time Tauri hashes your bundled scripts and adds nonces to styles and external scripts, so the policy stays strict without `'unsafe-inline'`. Leave `dangerousDisableAssetCspModification` off. See [Tauri: Content Security Policy](https://v2.tauri.app/security/csp/).
- **Capabilities, not blanket access.** The page can call only the native commands its capability files grant, per window. Remote content gets nothing unless a capability names its URL.
- **Remote pages bring their own policy.** The CRM Sync desktop app is built this way: its window loads `https://crm-sync.dev/configure`, so crm-sync.dev's response headers set the policy, and its one capability grants that remote page only the opener plugin (to open external links in the system browser). Every other native API stays closed to it.
- **One codebase, five targets.** The same vanilla page and policy run as a website, a Tauri desktop app and a Tauri mobile app; a Rust core holds anything that must not live in the page.

## Field note: from routers to a header file

HBO on Broadband launched in January 2008 for Time Warner Cable Road Runner subscribers in Wisconsin, and HBO GO succeeded it nationally in February 2010. DevOps in that era was physical: setting up routers and origin hardware so subscribers could stream at all. The author worked on that generation of the service. The same job today, deciding what runs, where data may go and who may embed the page, is the ten-line header file above, published at the edge in seconds.

## Copy the pattern

1. List every script the page loads. Anything from another host is pinned to an exact version and given an integrity hash, or removed.
2. Move inline code into files, or allow each inline script by its hash. Never `'unsafe-inline'` for scripts.
3. Set `connect-src` to your own API and nothing else.
4. Set `frame-ancestors 'none'`, unless being embedded is the product; then list the sites.
5. Ship the policy as `Content-Security-Policy-Report-Only` first, load every page in a browser, fix what it reports, then enforce.
6. For packaged apps (Tizen, Tauri bundles), put the same policy in the package config; the server's header doesn't reach bundled files.

Hash an inline script, and a file for SRI:

```bash
node -e 'const h=require("fs").readFileSync("index.html","utf8");const s=h.match(/<script>([\s\S]*?)<\/script>/)[1];console.log("sha256-"+require("crypto").createHash("sha256").update(s).digest("base64"))'
openssl dgst -sha384 -binary file.js | openssl base64 -A
```

## Sources

- Trimble Cityworks: [NVD CVE-2025-0994](https://nvd.nist.gov/vuln/detail/CVE-2025-0994) · [CISA alert](https://www.cisa.gov/news-events/alerts/2025/02/07/trimble-releases-security-updates-address-vulnerability-cityworks-software) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-exploit-cityworks-rce-bug-to-breach-microsoft-iis-servers/)
- Unity: [Unity security advisory](https://unity.com/en/security/sept-2025-01) · [NVD CVE-2025-59489](https://nvd.nist.gov/vuln/detail/cve-2025-59489) · [SecurityWeek](https://www.securityweek.com/microsoft-and-steam-take-action-as-unity-vulnerability-puts-games-at-risk/)
- Aviation software loading: [ARINC 835-2](https://saemobilus.sae.org/standards/arinc835-2-arinc-835-2-guidance-security-loadable-software-parts-using-digital-signatures) · [AIA software distribution security white paper](https://www.aia-aerospace.org/wp-content/uploads/AIA-Civil-Aviation-Cyber-Security-Subcommittee-Software-Distribution-Security-White-Paper-2022.pdf)
- Image processing: [NVD CVE-2025-57752](https://nvd.nist.gov/vuln/detail/CVE-2025-57752) · [NVD CVE-2025-55173](https://nvd.nist.gov/vuln/detail/CVE-2025-55173) · [NVD CVE-2016-3714](https://nvd.nist.gov/vuln/detail/CVE-2016-3714) · [NVD CVE-2022-44268](https://nvd.nist.gov/vuln/detail/CVE-2022-44268) · [Red Hat CVE-2026-23876](https://access.redhat.com/security/cve/CVE-2026-23876) · [ImageMagick security policy](https://imagemagick.org/script/security-policy.php)
- Tauri: [Tauri 2](https://v2.tauri.app/) · [Content Security Policy](https://v2.tauri.app/security/csp/)
- Device hints: [MDN Device Memory API](https://developer.mozilla.org/en-US/docs/Web/API/Device_Memory_API) · [MDN Sec-CH-Device-Memory](https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Sec-CH-Device-Memory)
- DRM: [web.dev EME basics](https://web.dev/articles/eme-basics) · [Widevine DRM overview](https://developers.google.com/widevine/drm/overview)
- History: [HBO Go](https://en.wikipedia.org/wiki/HBO_Go)
