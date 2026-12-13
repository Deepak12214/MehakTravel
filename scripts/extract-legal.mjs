// One-off extraction: legal pages (privacy, terms, refund) from the raw source HTML
// -> src/data/legal/*.ts (typed blocks). Run from jetsave-web/:
//   node scripts/extract-legal.mjs
// No dependencies. Tokenizer + stack tree builder (same approach as extract-popups.mjs).
// Exits non-zero if the extracted words differ from the words in the source HTML.

import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = join(here, "..", "..", "source-mirror", "jetsavetours.in");
const OUT_DIR = join(here, "..", "src", "data", "legal");

const PAGES = [
  { slug: "privacy-policy", source: "privacy-policy", exportName: "privacyPolicy", file: "privacy-policy.ts" },
  { slug: "terms-conditions", source: "terms-conditions", exportName: "termsConditions", file: "terms-conditions.ts" },
  { slug: "refund-policy", source: "refund-policy", exportName: "refundPolicy", file: "refund-policy.ts" },
];

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const INLINE = new Set(["a", "abbr", "b", "cite", "code", "em", "i", "small", "span", "strong", "sub", "sup", "u", "br"]);
const SKIP = new Set(["script", "style", "svg", "noscript", "img"]);
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…",
};

function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => {
      if (!(n in NAMED)) throw new Error(`Unknown entity ${m}`);
      return NAMED[n];
    });
}

// ---- tokenizer + tree -------------------------------------------------------
const TOKEN =
  /<!--[\s\S]*?-->|<![^>]*>|<(script|style)\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)|</gi;

function parseHtml(html) {
  const root = { tag: "#root", attrs: "", children: [] };
  const stack = [root];
  for (const m of html.matchAll(TOKEN)) {
    const tok = m[0];
    if (tok.startsWith("<!")) continue;
    if (m[1]) continue;
    if (m[3]) {
      const tag = m[3].toLowerCase();
      const attrs = m[4] ?? "";
      if (m[2]) {
        for (let i = stack.length - 1; i > 0; i--) {
          if (stack[i].tag === tag) {
            stack.length = i;
            break;
          }
        }
        continue;
      }
      const selfClosing = /\/\s*$/.test(attrs) || VOID.has(tag);
      const node = { tag, attrs, children: [] };
      stack[stack.length - 1].children.push(node);
      if (!selfClosing) stack.push(node);
      continue;
    }
    stack[stack.length - 1].children.push({ text: m[5] !== undefined ? m[5] : tok });
  }
  return root;
}

function attr(node, name) {
  const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`).exec(node.attrs);
  if (!m) return undefined;
  return decode(m[1] ?? m[2] ?? "");
}

const classes = (node) => (attr(node, "class") ?? "").split(/\s+/);

function findNode(node, pred) {
  if (node.tag && pred(node)) return node;
  for (const c of node.children) {
    if (!c.tag) continue;
    const hit = findNode(c, pred);
    if (hit) return hit;
  }
  return undefined;
}

function plain(node) {
  let s = "";
  for (const c of node.children) {
    if (c.text !== undefined) s += decode(c.text);
    else if (c.tag === "br") s += " ";
    else if (!SKIP.has(c.tag)) s += " " + plain(c) + " ";
  }
  return s.replace(/\s+/g, " ").trim();
}

// ---- inline / block extraction ---------------------------------------------
function inlineChild(c, out) {
  if (c.text !== undefined) {
    out.push({ type: "text", text: decode(c.text) });
    return;
  }
  if (SKIP.has(c.tag)) return;
  if (c.tag === "br") out.push({ type: "br" });
  else if (c.tag === "strong" || c.tag === "b") out.push({ type: "strong", text: plain(c) });
  else if (c.tag === "a") {
    let href = attr(c, "href") ?? "";
    if (href.includes("@") && !href.includes(":")) href = `mailto:${href}`;
    out.push({ type: "link", text: plain(c), href });
  } else if (INLINE.has(c.tag)) for (const k of c.children) inlineChild(k, out);
  else throw new Error(`Block <${c.tag}> inside inline content`);
}

function normalize(segs) {
  const merged = [];
  for (const s of segs) {
    if (s.type === "text") {
      const t = s.text.replace(/\s+/g, " ");
      const last = merged[merged.length - 1];
      if (last && last.type === "text") last.text += t;
      else merged.push({ type: "text", text: t });
    } else merged.push({ ...s });
  }
  for (let i = 0; i < merged.length; i++) {
    if (merged[i].type !== "br") continue;
    if (merged[i - 1]?.type === "text") merged[i - 1].text = merged[i - 1].text.replace(/ $/, "");
    if (merged[i + 1]?.type === "text") merged[i + 1].text = merged[i + 1].text.replace(/^ /, "");
  }
  if (merged[0]?.type === "text") merged[0].text = merged[0].text.replace(/^ /, "");
  const last = merged[merged.length - 1];
  if (last?.type === "text") last.text = last.text.replace(/ $/, "");
  return merged.filter((s) => s.type !== "text" || s.text !== "");
}

function inlineOf(node) {
  const out = [];
  for (const c of node.children) inlineChild(c, out);
  return normalize(out);
}

function collectBlocks(node, skip, out) {
  let run = [];
  const flush = () => {
    const segs = normalize(run);
    run = [];
    if (segs.some((s) => s.type !== "br" && (s.type !== "text" || s.text.trim() !== ""))) out.push({ type: "p", content: segs });
  };
  for (const c of node.children) {
    if (c.text !== undefined) {
      run.push({ type: "text", text: decode(c.text) });
      continue;
    }
    if (SKIP.has(c.tag) || skip.has(c)) continue;
    if (INLINE.has(c.tag)) {
      inlineChild(c, run);
      continue;
    }
    flush();
    if (/^h[1-6]$/.test(c.tag)) {
      const text = plain(c);
      if (text) out.push({ type: "h", level: Number(c.tag[1]), text });
    } else if (c.tag === "p") {
      const content = inlineOf(c);
      if (content.length) out.push({ type: "p", content });
    } else if (c.tag === "ul" || c.tag === "ol") {
      const items = [];
      for (const li of c.children) {
        if (!li.tag) continue;
        if (li.tag !== "li") throw new Error(`Unexpected <${li.tag}> in list`);
        if (li.children.some((k) => k.tag === "ul" || k.tag === "ol")) throw new Error("Nested list not supported");
        items.push(inlineOf(li));
      }
      out.push({ type: c.tag, items });
    } else collectBlocks(c, skip, out);
  }
  flush();
}

// ---- per-page extraction ----------------------------------------------------
const tokens = (s) => s.split(/\s+/).filter(Boolean);

function segsText(segs) {
  return segs.map((s) => (s.type === "br" ? " " : s.text)).join("");
}

function extractPage(page) {
  const html = readFileSync(join(SOURCE_ROOT, page.source, "index.html"), "utf8");
  const start = html.indexOf('data-elementor-type="wp-page"');
  const end = html.indexOf("<!-- ast-container -->", start);
  if (start < 0 || end < 0) throw new Error(`${page.slug}: content region not found`);

  // Sidebar (sub-navigation) container = the hidden-on-mobile element holding the icon list.
  const iconIdx = html.indexOf("elementor-widget-icon-list", start);
  const widgetStart = html.lastIndexOf('<div class="elementor-element ', iconIdx);
  const sidebarStart = html.lastIndexOf('<div class="elementor-element ', widgetStart - 1);
  if (!html.slice(sidebarStart, widgetStart).includes("elementor-hidden-mobile")) {
    throw new Error(`${page.slug}: sidebar container not where expected`);
  }

  const root = parseHtml(html.slice(html.lastIndexOf("<div", start), end));
  const wp = findNode(root, (n) => n.attrs.includes('data-elementor-type="wp-page"'));
  if (!wp) throw new Error(`${page.slug}: wp-page node missing`);

  const titleNode = findNode(wp, (n) => n.tag === "h2" && classes(n).includes("elementor-heading-title"));
  const sidebar = findNode(wp, (n) => classes(n).includes("elementor-hidden-mobile") && !!findNode(n, (k) => classes(k).includes("elementor-widget-icon-list")));
  const iconList = findNode(sidebar, (n) => classes(n).includes("elementor-widget-icon-list"));
  const nav = [];
  const anchors = [];
  (function gather(n) {
    for (const c of n.children) {
      if (c.tag === "a") anchors.push(c);
      else if (c.tag) gather(c);
    }
  })(iconList);
  for (const a of anchors) {
    nav.push({ label: plain(a), href: attr(a, "href"), active: classes(a).includes("active") });
  }

  const blocks = [];
  collectBlocks(wp, new Set([titleNode, sidebar]), blocks);
  return { title: plain(titleNode), blocks, nav, html, start: html.lastIndexOf("<", start), sidebarStart };
}

function countCheck(page, result) {
  // Raw words of the content region (before the sidebar), tags replaced by spaces.
  const region = result.html.slice(result.start, result.sidebarStart);
  const raw = decode(region.replace(/<!--[\s\S]*?-->|<(script|style|noscript)\b[\s\S]*?<\/\1>|<[^>]+>/g, " "));
  const rawTokens = tokens(raw);
  const parts = [result.title];
  for (const b of result.blocks) {
    if (b.type === "h") parts.push(b.text);
    else if (b.type === "p") parts.push(segsText(b.content));
    else for (const it of b.items) parts.push(segsText(it));
  }
  const outTokens = tokens(parts.join(" "));
  // Raw HTML "Ltd.<br>" etc. only matter for tokens; compare as word lists.
  const mismatch = rawTokens.findIndex((t, i) => t !== outTokens[i]);
  const ok = rawTokens.length === outTokens.length && mismatch === -1;
  console.log(`${page.slug}: source words=${rawTokens.length} extracted words=${outTokens.length} ${ok ? "OK" : "MISMATCH at " + mismatch}`);
  return ok;
}

function tsFile(doc, exportName, comment) {
  return `// ${comment}\n// Generated by scripts/extract-legal.mjs. Do not edit by hand.\nimport type { LegalDocument } from "./types";\n\nexport const ${exportName}: LegalDocument = ${JSON.stringify(doc, null, 2)};\n`;
}

let allOk = true;
let navWritten = false;
for (const page of PAGES) {
  const result = extractPage(page);
  allOk = countCheck(page, result) && allOk;
  const doc = { slug: page.slug, title: result.title, blocks: result.blocks };
  writeFileSync(join(OUT_DIR, page.file), tsFile(doc, page.exportName, `${result.title} (source: source-mirror/jetsavetours.in/${page.source}/index.html)`));
  if (!navWritten) {
    const nav = result.nav.map((n) => ({ label: n.label, href: n.href }));
    writeFileSync(
      join(OUT_DIR, "legal-nav.ts"),
      `// Legal sub-navigation (source: right-hand column of the legal pages).\n// Generated by scripts/extract-legal.mjs. Do not edit by hand.\nexport const legalNav = ${JSON.stringify(nav, null, 2)} as const;\n`,
    );
    navWritten = true;
  }
  console.log(`  wrote ${page.file}: ${result.blocks.length} blocks, nav active: ${result.nav.filter((n) => n.active).map((n) => n.label).join(", ")}`);
}
if (!allOk) {
  console.error("Word check failed");
  process.exit(1);
}
