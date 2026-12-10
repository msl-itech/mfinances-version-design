/**
 * Empreintes de contenu utilisées pour garder les dates `lastmod` du sitemap exactes.
 * Une empreinte ne garde que les lettres et les chiffres du contenu : un changement de
 * couleur, de mise en forme, de ponctuation ou d'import ne la modifie pas.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export interface PageSource {
  file: string;
  /** Ne garder que les exports dont le nom commence par ce préfixe (fichier partagé entre plusieurs pages). */
  exportPrefix?: string;
}

const ROOT = resolve(__dirname, "..");
const HOME_SECTIONS = ["EntryPointsBentoSection", "BeforeAfterSection", "DiagnosticSection", "DisqualificationSection", "LeadMagnetSection"];

/** Fichiers de contenu d'une page, en plus du fichier de la page elle-même. */
export const EXTRA_SOURCES: Record<string, PageSource[]> = {
  "/": HOME_SECTIONS.map((s) => ({ file: `src/components/sections/${s}.tsx` })),
  "/qui-nous-accompagnons/asbl/": [{ file: "src/data/profile-faqs.ts", exportPrefix: "asbl" }],
  "/qui-nous-accompagnons/independants-et-startups/": [{ file: "src/data/profile-faqs.ts", exportPrefix: "independants" }],
  "/societe-en-veille/": [{ file: "src/data/profile-faqs.ts", exportPrefix: "veille" }],
};

/** Associe chaque adresse au fichier de sa page, d'après les routes de src/App.tsx. */
export function routeFiles(appSource = readFileSync(resolve(ROOT, "src/App.tsx"), "utf8")): Record<string, string> {
  const app = appSource.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const imports: Record<string, string> = {};
  for (const m of app.matchAll(/const (\w+) = \w+\(\(\) =>\s*import\("\.\/([^"]+)"\)/g)) imports[m[1]] = m[2];
  for (const m of app.matchAll(/import (\w+) from "\.\/([^"]+)"/g)) imports[m[1]] = m[2];
  const files: Record<string, string> = {};
  for (const m of app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{\s*<(\w+)/g)) {
    const file = imports[m[2]];
    if (file) files[m[1]] = `src/${file}${/\.tsx?$/.test(file) ? "" : ".tsx"}`;
  }
  return files;
}

export function pageSources(path: string, routes = routeFiles()): PageSource[] {
  const file = routes[path];
  if (!file) throw new Error(`Aucun fichier de page trouvé pour ${path} dans src/App.tsx`);
  return [{ file }, ...(EXTRA_SOURCES[path] ?? [])];
}

/** Réduit un fichier source à son contenu : sans imports, sans classes de style, lettres et chiffres seulement. */
export function contentKey(text: string, source?: PageSource): string {
  let t = text;
  if (source?.exportPrefix) {
    t = t
      .split(/\n(?=export )/)
      .filter((part) => new RegExp(`^export (const|function) ${source.exportPrefix}`).test(part))
      .join("\n");
  }
  return t
    .replace(/^import[\s\S]*?from\s+"[^"]+";?$/gm, "")
    .replace(/^import\s+"[^"]+";?$/gm, "")
    .replace(/^\s*const \w+ = \w+Asset\.url;?$/gm, "")
    .replace(/className=(\{`[^`]*`\}|"[^"]*")/g, "")
    .replace(TECHNICAL_ATTRIBUTES, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

/** Attributs techniques ou d'accessibilité qui ne changent pas le contenu lu par un moteur de recherche. */
const TECHNICAL_ATTRIBUTES =
  /\b(id|htmlFor|role|tabIndex|style|width|height|loading|decoding|sizes|fetchPriority|aria-[\w-]+|data-[\w-]+)=(\{[^{}]*\}|"[^"]*")/g;

export const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 16);

export function pageFingerprint(path: string, routes = routeFiles()): string {
  return hash(pageSources(path, routes).map((s) => contentKey(readFileSync(resolve(ROOT, s.file), "utf8"), s)).join("|"));
}

const DATE_FIELDS = new Set(["date", "dateModified", "published"]);

/** Empreinte d'un article : ses textes (fiche, corps, FAQ), sans ses dates ni son statut. */
export function articleFingerprint(...parts: unknown[]): string {
  const text = JSON.stringify(parts, (key, value) => (DATE_FIELDS.has(key) ? undefined : value)) ?? "";
  return hash(text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""));
}
