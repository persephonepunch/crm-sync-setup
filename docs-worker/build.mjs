// Copies the repo's committed public files into dist/, builds the book, and writes the
// _redirects and _headers files Cloudflare reads. Only files tracked by git are copied, so an
// untracked local file can never be published.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const dist = path.join(here, "dist");
const run = (cmd, args, cwd, env = {}) =>
  execFileSync(cmd, args, { cwd, stdio: "inherit", env: { ...process.env, ...env } });

rmSync(dist, { recursive: true, force: true });

const skip = (f) => /(^|\/)\./.test(f) || /^(book-src|docs-worker)\//.test(f) || /\.(sh|py)$/.test(f);
const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" })
  .split("\0")
  .filter((f) => f && !skip(f));
for (const f of files) {
  mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
  cpSync(path.join(root, f), path.join(dist, f));
}

// The book writes to ../book (git-ignored). Here it lives at /book/, not /crm-sync-setup/book/.
rmSync(path.join(root, "book"), { recursive: true, force: true });
run("npm", ["ci", "--silent"], path.join(root, "book-src"));
run("npx", ["--no-install", "eleventy", "--quiet"], path.join(root, "book-src"), { BOOK_PREFIX: "/book/" });
cpSync(path.join(root, "book"), path.join(dist, "book"), { recursive: true });

// html_handling is "none", so each folder with an index.html needs its own rule.
const folders = readdirSync(dist, { recursive: true })
  .map((f) => f.split(path.sep).join("/"))
  .filter((f) => f === "index.html" || f.endsWith("/index.html"))
  .map((f) => "/" + f.slice(0, -"index.html".length))
  .sort();
const rules = folders.flatMap((d) => [
  `${d} ${d}index.html 200`,
  ...(d === "/" ? [] : [`${d.slice(0, -1)} ${d} 301`]),
]);
writeFileSync(path.join(dist, "_redirects"), rules.join("\n") + "\n");

// GitHub Pages sends Access-Control-Allow-Origin: *, and other sites read these files.
// no-transform on HTML stops Cloudflare adding its Web Analytics script, which would run
// before a visitor has given consent.
const html = "  Cache-Control: public, max-age=0, must-revalidate, no-transform";
writeFileSync(
  path.join(dist, "_headers"),
  `/*
  Access-Control-Allow-Origin: *
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/
${html}
/*.html
${html}
/book/*
${html}
`,
);
console.log(`dist: ${files.length} repo files, ${folders.length} folder pages`);
