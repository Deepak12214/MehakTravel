// One-off extraction: every Elementor popup (data-elementor-type="popup") in the
// raw source HTML -> src/data/visa-popups.ts. Run from jetsave-web/:
//   node scripts/extract-popups.mjs
// No dependencies. Uses a small tag tokenizer + stack-based tree builder.

import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = join(here, "..", "..", "source-mirror", "jetsavetours.in");
const OUT_FILE = join(here, "..", "src", "data", "visa-popups.ts");

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const INLINE = new Set(["a", "abbr", "b", "cite", "code", "del", "em", "font", "i", "ins", "label", "mark", "q", "s", "small", "span", "strong", "sub", "sup", "time", "u", "br"]);
const BLOCK = new Set(["address", "article", "aside", "blockquote", "dd", "div", "dl", "dt", "figure", "footer", "form", "header", "hr", "li", "main", "nav", "ol", "p", "section", "table", "tr", "td", "th", "ul", "h1", "h2", "h3", "h4", "h5", "h6"]);
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", sbquo: "‚",
  ldquo: "“", rdquo: "”", hellip: "…", bull: "•", middot: "·",
  copy: "©", reg: "®", trade: "™", deg: "°", times: "×",
  eacute: "é", egrave: "è", aacute: "á", iacute: "í", oacute: "ó", uacute: "ú",
  ntilde: "ñ", ccedil: "ç", auml: "ä", ouml: "ö", uuml: "ü", euro: "€", pound: "£",
};
const unknownEntities = new Set();

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z][a-z0-9]*);/gi, (m, n) => {
      if (n in NAMED) return NAMED[n];
      unknownEntities.add(n);
      return m;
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
    if (tok.startsWith("<!")) continue; // comment or doctype
    if (m[1]) continue; // raw script/style body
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
    if (m[5] !== undefined) stack[stack.length - 1].children.push({ text: m[5] });
    else stack[stack.length - 1].children.push({ text: tok }); // stray "<"
  }
  return root;
}

function attr(node, name) {
  const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`).exec(node.attrs);
  if (!m) return undefined;
  return m[1] ?? m[2] ?? "";
}

function hasClass(node, cls) {
  return (attr(node, "class") ?? "").split(/\s+/).includes(cls);
}

function walk(node, visit) {
  visit(node);
  for (const c of node.children) if (c.tag) walk(c, visit);
}

// ---- text helpers -----------------------------------------------------------
const norm = (s) => s.replace(/\s+/g, " ").trim();

// Inline text of a node. Line breaks (<br>, block boundaries) become spaces.
// skipLists: omit nested ul/ol (used for list items, whose sub-lists are emitted separately).
function inlineText(node, skipLists = false) {
  let out = "";
  for (const c of node.children) {
    if (c.text !== undefined) {
      out += decodeEntities(c.text);
      continue;
    }
    if (c.tag === "ul" || c.tag === "ol") {
      if (!skipLists) out += " " + inlineText(c, false) + " ";
      continue;
    }
    if (c.tag === "br") {
      out += " ";
      continue;
    }
    if (c.tag === "img" || c.tag === "script" || c.tag === "style") continue;
    const block = BLOCK.has(c.tag);
    if (block) out += " ";
    out += inlineText(c, skipLists);
    if (block) out += " ";
  }
  return out;
}

// ---- block extraction -------------------------------------------------------
function listItems(list) {
  const items = [];
  for (const child of list.children) {
    if (child.text !== undefined) continue;
    if (child.tag === "li") {
      const own = norm(inlineText(child, true));
      if (own) items.push(own);
      for (const sub of child.children) {
        if (sub.tag === "ul" || sub.tag === "ol") items.push(...listItems(sub));
      }
    } else if (child.tag === "ul" || child.tag === "ol") {
      items.push(...listItems(child));
    }
  }
  return items;
}

function collectBlocks(node, out, skip) {
  let buf = "";
  const flush = () => {
    const t = norm(buf);
    if (t) out.push({ type: "p", text: t });
    buf = "";
  };
  for (const c of node.children) {
    if (c.text !== undefined) {
      buf += decodeEntities(c.text);
      continue;
    }
    if (c === skip) continue;
    if (INLINE.has(c.tag)) {
      buf += inlineText(c);
      continue;
    }
    flush();
    if (c.tag === "img" || c.tag === "script" || c.tag === "style") continue;
    if (/^h[1-6]$/.test(c.tag) || hasClass(c, "elementor-widget-heading")) {
      const t = norm(inlineText(c));
      if (t) out.push({ type: "h", text: t });
    } else if (c.tag === "ul" || c.tag === "ol") {
      const items = listItems(c);
      if (items.length) out.push({ type: c.tag, items });
    } else if (c.tag === "p") {
      const t = norm(inlineText(c));
      if (t) out.push({ type: "p", text: t });
    } else {
      collectBlocks(c, out, skip);
    }
  }
  flush();
}

// ---- main -------------------------------------------------------------------
function findHtmlFiles(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files.push(...findHtmlFiles(full));
    else if (name === "index.html") files.push(full);
  }
  return files.sort();
}

const pageLabel = (file) => {
  const rel = relative(SOURCE_ROOT, dirname(file)).split(sep).join("/");
  return rel === "" ? "/" : `/${rel}/`;
};

const popups = new Map(); // id -> { id, title, blocks, settings, pages: Set, sig }
const openers = new Map(); // id -> Map(key -> { text, page })
const warnings = new Set();

for (const file of findHtmlFiles(SOURCE_ROOT)) {
  const page = pageLabel(file);
  const tree = parseHtml(readFileSync(file, "utf8"));

  walk(tree, (node) => {
    if (node.tag === "a") {
      const href = attr(node, "href") ?? "";
      let decoded = href;
      try {
        decoded = decodeURIComponent(href);
      } catch {
        /* keep raw */
      }
      const m = /popup:open&settings=([A-Za-z0-9+/=]+)/.exec(decoded);
      if (m) {
        const id = JSON.parse(Buffer.from(m[1], "base64").toString("utf8")).id;
        const text = norm(inlineText(node)) || attr(node, "aria-label") || attr(node, "title") || "(no text)";
        const key = `${text}|${page}`;
        if (!openers.has(String(id))) openers.set(String(id), new Map());
        openers.get(String(id)).set(key, { text, page });
      }
    }
  });

  walk(tree, (node) => {
    if (attr(node, "data-elementor-type") !== "popup") return;
    const id = attr(node, "data-elementor-id");
    if (!id) {
      warnings.add(`popup without id in ${page}`);
      return;
    }
    // Title: first heading widget inside the popup.
    let titleNode = null;
    walk(node, (n) => {
      if (!titleNode && n !== node && hasClass(n, "elementor-widget-heading")) titleNode = n;
    });
    const title = titleNode ? norm(inlineText(titleNode)) : "";
    if (!title) warnings.add(`popup ${id} has no heading title (image-only or form popup)`);

    const blocks = [];
    collectBlocks(node, blocks, titleNode);

    const rawSettings = attr(node, "data-elementor-settings") ?? "{}";
    let settings = {};
    try {
      settings = JSON.parse(decodeEntities(rawSettings));
    } catch {
      warnings.add(`popup ${id}: unparseable settings`);
    }

    const sig = JSON.stringify({ title, blocks });
    const existing = popups.get(id);
    if (existing) {
      existing.pages.add(page);
      if (existing.sig !== sig) warnings.add(`popup ${id} differs between pages (${page} vs ${[...existing.pages][0]}); keeping first`);
    } else {
      popups.set(id, { id, title, blocks, settings, pages: new Set([page]), sig });
    }
  });
}

const ids = [...popups.keys()].sort((a, b) => Number(a) - Number(b));

// ---- report -----------------------------------------------------------------
console.log(`Found ${ids.length} unique popups`);
for (const id of ids) {
  const p = popups.get(id);
  console.log(`${id}\t${p.title}\tblocks=${p.blocks.length}\tpages=${p.pages.size}`);
}
for (const w of warnings) console.warn(`WARN: ${w}`);
if (unknownEntities.size) console.warn(`WARN: unknown named entities: ${[...unknownEntities].join(", ")}`);

// ---- generate TS ------------------------------------------------------------
const commentLine = (s) => `// ${s.replace(/\s+/g, " ").trim()}`;
const describeTriggers = (settings) => {
  const parts = [];
  const t = settings.triggers;
  if (t && !Array.isArray(t)) {
    if (t.page_load === "yes") parts.push(`page_load trigger (delay ${t.page_load_delay ?? 0})`);
    for (const [k, v] of Object.entries(t)) if (k !== "page_load" && k !== "page_load_delay") parts.push(`trigger ${k}=${JSON.stringify(v)}`);
  }
  if (settings.open_selector) parts.push(`open_selector "${settings.open_selector}"`);
  if (settings.timing && (Array.isArray(settings.timing) ? settings.timing.length : Object.keys(settings.timing).length)) {
    parts.push(`timing ${JSON.stringify(settings.timing)}`);
  }
  if (settings.entrance_animation) parts.push(`entrance ${settings.entrance_animation}`);
  return parts.length ? parts.join("; ") : "no trigger settings (opened only by a link)";
};

const header = [
  "// GENERATED by jetsave-web/scripts/extract-popups.mjs from the raw source HTML",
  "// (source-mirror/jetsavetours.in/**/index.html). Do not edit by hand: re-run",
  "// `node scripts/extract-popups.mjs` from jetsave-web/.",
  "//",
  "// Every Elementor popup (data-elementor-type=\"popup\") on the site, keyed by its",
  "// Elementor id, de-duplicated across pages. Text is verbatim (entities decoded,",
  "// line breaks inside items turned into spaces, sub-lists flattened into their list).",
  "//",
  "// HOW POPUPS ARE OPENED (from the HTML):",
  "// - Links to a popup carry href=\"#elementor-action:action=popup:open&settings=<base64 {id,toggle}>\".",
  "//   Popups with a page_load trigger open on their own; popups with open_selector open on",
  "//   the element matching that selector (e.g. the Services menu).",
  "// - Trigger settings and the openers found in the HTML, per popup id:",
];
for (const id of ids) {
  const p = popups.get(id);
  const pageText = p.pages.size > 3 ? `${p.pages.size} pages` : [...p.pages].join(", ");
  header.push(commentLine(`${id} "${p.title}": ${describeTriggers(p.settings)}; on ${pageText}`));
  const ops = openers.get(id);
  if (ops && ops.size) {
    const list = [...ops.values()].slice(0, 6).map((o) => `"${o.text.slice(0, 60)}" on ${o.page}`);
    header.push(commentLine(`    opened by: ${list.join("; ")}${ops.size > 6 ? `; ... (${ops.size} total)` : ""}`));
  } else {
    header.push("//     opened by: no link in the HTML (auto/selector trigger only)");
  }
}

const body = {};
for (const id of ids) {
  const p = popups.get(id);
  body[id] = { id, title: p.title, blocks: p.blocks };
}

const out = [
  ...header,
  "",
  "export type PopupBlock =",
  '  | { type: "p"; text: string }',
  '  | { type: "h"; text: string }',
  '  | { type: "ul"; items: string[] }',
  '  | { type: "ol"; items: string[] };',
  "",
  "export type VisaPopup = { id: string; title: string; blocks: PopupBlock[] };",
  "",
  "/** Keyed by Elementor popup id, e.g. \"2505\". */",
  `export const visaPopups: Record<string, VisaPopup> = ${JSON.stringify(body, null, 2)};`,
  "",
];
writeFileSync(OUT_FILE, out.join("\n"), "utf8");
console.log(`Wrote ${OUT_FILE}`);
