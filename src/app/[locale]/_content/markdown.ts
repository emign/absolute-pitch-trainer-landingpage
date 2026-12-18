import "server-only";
import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import type { Locale } from "../_dictionaries/config";
import { entryById, learnHref } from "./learn";

/**
 * Article files: _content/articles/<id>/<locale>.md, read at build time (all
 * Learn pages are prerendered). Format:
 *
 *   ---
 *   title: Can adults learn perfect pitch?          (H1 and <title>)
 *   description: One or two sentences for Google.   (meta description)
 *   eyebrow: Research                               (tape label above the H1)
 *   lead: The short answer in a sentence or two.    (shown big under the H1)
 *   ---
 *   Markdown body. "## " headings make the table of contents.
 *
 * Extras in the body:
 *   [text](learn:<id>)  links to another Learn entry in the same language
 *   ::app               app box (App Store button)
 *   ::test              box that sends to the pitch test
 *   ::game              box that sends to the "Who did it?" game
 * A directive stands alone on its line.
 */

export type Directive = "app" | "test" | "game";
export type Block = { type: "html"; html: string } | { type: "directive"; name: Directive };

export type Article = {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  blocks: Block[];
  toc: Array<{ id: string; text: string }>;
  words: number;
};

const ROOT = path.join(process.cwd(), "src/app/[locale]/_content/articles");
const DIRECTIVES: Directive[] = ["app", "test", "game"];

export function hasArticle(id: string, locale: Locale): boolean {
  return fs.existsSync(path.join(ROOT, id, `${locale}.md`));
}

function parseFrontmatter(src: string): { meta: Record<string, string>; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  if (!m) return { meta: {}, body: src };
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: src.slice(m[0].length) };
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "");

export function loadArticle(id: string, locale: Locale): Article {
  const src = fs.readFileSync(path.join(ROOT, id, `${locale}.md`), "utf8");
  const { meta, body } = parseFrontmatter(src);
  const toc: Article["toc"] = [];

  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 2) {
          const id = `s${toc.length + 1}`;
          toc.push({ id, text: stripTags(inner) });
          return `<h2 id="${id}">${inner}</h2>\n`;
        }
        return `<h${depth}>${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const t = title ? ` title="${title}"` : "";
        if (href.startsWith("learn:")) {
          const entry = entryById(href.slice(6));
          if (!entry) throw new Error(`Unknown learn link "${href}" in ${id}/${locale}.md`);
          return `<a href="${learnHref(locale, entry)}"${t}>${inner}</a>`;
        }
        if (/^https?:/.test(href)) {
          return `<a href="${href}"${t} target="_blank" rel="noopener">${inner}</a>`;
        }
        return `<a href="${href}"${t}>${inner}</a>`;
      },
    },
  });
  // Wide tables scroll inside their own box on phones.
  const wrapTables = (html: string) =>
    html.replace(/<table>/g, '<div class="ap-table"><table>').replace(/<\/table>/g, "</table></div>");

  // Split on directive lines; everything in between is ordinary Markdown.
  const blocks: Block[] = [];
  let chunk: string[] = [];
  const flush = () => {
    const md = chunk.join("\n").trim();
    if (md) blocks.push({ type: "html", html: wrapTables(marked.parse(md, { async: false }) as string) });
    chunk = [];
  };
  for (const line of body.split("\n")) {
    const d = /^::([a-z]+)\s*$/.exec(line.trim());
    if (d && (DIRECTIVES as string[]).includes(d[1])) {
      flush();
      blocks.push({ type: "directive", name: d[1] as Directive });
    } else {
      chunk.push(line);
    }
  }
  flush();

  const text = blocks.map((b) => (b.type === "html" ? stripTags(b.html) : "")).join(" ");
  // CJK has no spaces: count characters there (~ 2 per "word" for reading time).
  const cjk = (text.match(/[\u3040-\u30ff\u3400-\u9fff]/g) ?? []).length;
  const words = cjk > 200 ? Math.round(cjk / 2) : text.split(/\s+/).filter(Boolean).length;

  for (const key of ["title", "description", "eyebrow", "lead"]) {
    if (!meta[key]) throw new Error(`Missing "${key}" in ${id}/${locale}.md`);
  }
  return {
    title: meta.title,
    description: meta.description,
    eyebrow: meta.eyebrow,
    lead: meta.lead,
    blocks,
    toc,
    words,
  };
}
