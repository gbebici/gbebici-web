# Como publicar um post no blog

Cada post é um arquivo `.md` dentro de `content/blog/`. Publicar = adicionar o arquivo e fazer o deploy (push na `main`).

## Nome do arquivo

O nome vira o endereço do post. Só letras minúsculas sem acento, números e hífen.

Exemplo: `content/blog/musica-ao-vivo-para-casamento-em-vitoria.md` vira `gabrielbebici.com/blog/musica-ao-vivo-para-casamento-em-vitoria`.

## Formato

```
---
title: Título do post (com as palavras que as pessoas buscam)
description: Resumo de uma ou duas frases (aparece no Google, até ~155 caracteres)
date: 2026-12-04
---

Primeiro parágrafo.

## Subtítulo

Outro parágrafo, com **negrito** e [link](/shows).

- item de lista
- outro item
```

Campos `title`, `description` e `date` (AAAA-MM-DD) são obrigatórios. Post sem eles é ignorado no build.

## O que o site faz sozinho

- Lista o post em `/blog`, do mais novo para o mais antigo.
- Coloca no sitemap e nos dados estruturados de artigo (BlogPosting).
- Fecha todo post com o botão "Consultar Disponibilidade" (WhatsApp) e link para `/shows`.
- Enquanto não existe nenhum post, `/blog` fica fora do Google (noindex) e fora do sitemap.

## Método da coluna diária (referência)

1. Texto todo dia: a IA rascunha a partir de um tema, uma pessoa revisa.
2. 4 temas fixos em rodízio, cada texto responde uma dúvida real que as pessoas buscam, com as palavras delas no título.
3. Todo texto termina no pedido e cita a cidade e as vizinhas.
4. Não mudar a estratégia quando o número cai: o crescimento aparece depois de alguns meses.
