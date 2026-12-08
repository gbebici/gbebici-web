// Leitura dos posts do blog.
// Três áreas, cada uma com sua pasta de arquivos .md (instruções em content/COMO_PUBLICAR_POST.md):
//   shows  -> content/blog/    -> /blog/<slug>
//   bebici -> content/bebici/  -> /bebici/blog/<slug>
//   ia     -> content/ia/      -> /ia/blog/<slug>
//
// Agendamento: um post com "publishAt" (ex.: 2026-12-09T09:40:00-03:00) só aparece no site
// de produção depois desse horário. As páginas do blog se atualizam sozinhas a cada hora
// (revalidate), então não é preciso fazer deploy no dia. Nas prévias da Vercel aparece tudo,
// com um aviso de "agendado".

import fs from "node:fs";
import path from "node:path";

export type BlogArea = "shows" | "bebici" | "ia";

const AREA_DIRS: Record<BlogArea, string> = {
  shows: path.join(process.cwd(), "content", "blog"),
  bebici: path.join(process.cwd(), "content", "bebici"),
  ia: path.join(process.cwd(), "content", "ia"),
};

// Prévia da Vercel ou máquina local: mostra também os posts agendados.
export const isPreviewBuild = () =>
  process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

// Bloco de conteúdo já interpretado (subconjunto simples de Markdown).
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "youtube"; id: string; start?: number };

export type BlogPost = {
  area: BlogArea;
  slug: string; // vem do nome do arquivo (sem .md)
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  publishAt?: string; // data e hora com fuso, ex.: 2026-12-09T09:40:00-03:00
  blocks: BlogBlock[];
};

// Já pode aparecer no site de produção?
export const isLive = (post: BlogPost, now = Date.now()) =>
  !post.publishAt || now >= Date.parse(post.publishAt);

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

// Converte o corpo em blocos: "## " título, "### " subtítulo, "- " lista,
// "@youtube ID [segundos]" vídeo do YouTube, resto parágrafo.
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
    } else if (/^@youtube [\w-]{11}( \d+)?$/.test(line)) {
      flushParagraph();
      flushList();
      const [, id, start] = line.split(" ");
      blocks.push({ type: "youtube", id, start: start ? Number(start) : undefined });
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
const readPost = (area: BlogArea, fileName: string): BlogPost | null => {
  const raw = fs.readFileSync(path.join(AREA_DIRS[area], fileName), "utf8");
  const { data, body } = parseFrontmatter(raw);
  const slug = fileName.replace(/\.md$/, "");
  if (!data.title || !data.description || !/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? "")) {
    console.warn(`[blog] Post ignorado (faltam title, description ou date AAAA-MM-DD): ${area}/${fileName}`);
    return null;
  }
  if (data.publishAt && Number.isNaN(Date.parse(data.publishAt))) {
    console.warn(`[blog] Post ignorado (publishAt inválido): ${area}/${fileName}`);
    return null;
  }
  return {
    area,
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    publishAt: data.publishAt || undefined,
    blocks: parseBody(body),
  };
};

// Posts da área, do mais novo para o mais antigo.
// Em produção, só os já publicados; na prévia, também os agendados.
export const getAllPosts = (area: BlogArea = "shows"): BlogPost[] => {
  const dir = AREA_DIRS[area];
  if (!fs.existsSync(dir)) return [];
  const showScheduled = isPreviewBuild();
  const sortKey = (p: BlogPost) => p.publishAt ?? `${p.date}T12:00:00Z`;
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && /^[a-z0-9-]+\.md$/.test(f))
    .map((f) => readPost(area, f))
    .filter((p): p is BlogPost => p !== null && (showScheduled || isLive(p)))
    .sort((a, b) => Date.parse(sortKey(b)) - Date.parse(sortKey(a)));
};

// Há post publicado de verdade (não só agendado) nesta área?
export const hasLivePosts = (area: BlogArea) => getAllPosts(area).some((p) => isLive(p));

export const getPostBySlug = (area: BlogArea, slug: string): BlogPost | undefined =>
  getAllPosts(area).find((p) => p.slug === slug);

// Horário de publicação por extenso, no horário de Brasília (ex.: 9 de dezembro, 09:40).
export const formatPublishAt = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));

// Data por extenso em português (ex.: 4 de dezembro de 2026), sem depender do fuso do servidor.
export const formatDate = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
};
