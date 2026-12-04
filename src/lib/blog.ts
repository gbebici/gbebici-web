// Leitura dos posts do blog.
// Cada post é um arquivo .md em content/blog/ (instruções em content/COMO_PUBLICAR_POST.md).
// Tudo é lido na hora do build: publicar um post = adicionar o arquivo e fazer o deploy.

import fs from "node:fs";
import path from "node:path";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

// Bloco de conteúdo já interpretado (subconjunto simples de Markdown).
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string; // vem do nome do arquivo (sem .md)
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  blocks: BlogBlock[];
};

// Separa o cabeçalho (entre linhas ---) do corpo do texto.
const parseFrontmatter = (raw: string) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
};

// Converte o corpo em blocos: "## " título, "### " subtítulo, "- " lista, resto parágrafo.
const parseBody = (body: string): BlogBlock[] => {
  const blocks: BlogBlock[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) blocks.push({ type: "p", text: paragraph.join(" ") });
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push({ type: "ul", items: list });
    list = [];
  };

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
    } else if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h3", text: line.slice(4).trim() });
    } else if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
    } else if (/^[-*] /.test(line)) {
      flushParagraph();
      list.push(line.slice(2).trim());
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return blocks;
};

// Lê um arquivo e valida os campos obrigatórios. Post incompleto é ignorado (não quebra o build).
const readPost = (fileName: string): BlogPost | null => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = fileName.replace(/\.md$/, "");
  if (!data.title || !data.description || !/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? "")) {
    console.warn(`[blog] Post ignorado (faltam title, description ou date AAAA-MM-DD): ${fileName}`);
    return null;
  }
  return { slug, title: data.title, description: data.description, date: data.date, blocks: parseBody(body) };
};

// Todos os posts, do mais novo para o mais antigo.
export const getAllPosts = (): BlogPost[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && /^[a-z0-9-]+\.md$/.test(f))
    .map(readPost)
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
};

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  getAllPosts().find((p) => p.slug === slug);

// Data por extenso em português (ex.: 4 de dezembro de 2026), sem depender do fuso do servidor.
export const formatDate = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
};
