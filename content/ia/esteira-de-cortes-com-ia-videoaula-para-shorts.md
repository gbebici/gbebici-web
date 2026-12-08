---
title: Esteira de cortes com IA: de uma videoaula longa a Shorts, TikTok e Reels
description: Como funciona a esteira que transforma videoaula horizontal em cortes verticais com gancho e legenda, usando IA para escolher os trechos e aprovação humana.
date: 2026-12-11
publishAt: 2026-12-11T18:30:00-03:00
---

A esteira de cortes é um sistema que pega uma videoaula horizontal e longa e devolve cortes verticais prontos para Shorts, TikTok e Reels, já com gancho e legenda na tela. Um modelo de linguagem (LLM) escolhe os trechos que funcionam sozinhos, o computador renderiza tudo no formato 1080x1920, e nenhum corte sai sem uma aprovação humana pelo Telegram. Gabriel Bebici montou a esteira para levar o curso de Suno, a ferramenta de música com IA, para as redes em vídeos curtos.

## O problema: aula boa, formato errado

Uma videoaula é gravada na horizontal, tem ritmo de aula e dura muitos minutos. As redes de vídeo curto pedem o contrário: tela vertical, uma ideia por vídeo e um começo que prenda nos primeiros segundos. Cortar isso à mão, aula por aula, leva horas e vira o gargalo de qualquer canal.

## As quatro etapas da esteira

A esteira divide o trabalho em etapas separadas, cada uma com uma função só:

- **Transcrever**: a fala da aula vira texto com marcação de tempo. A transcrição roda em lote de madrugada, enquanto o computador está livre.
- **Selecionar**: o LLM lê a transcrição e aponta os trechos que fazem sentido sozinhos, sem depender do resto da aula.
- **Renderizar**: cada trecho vira um vídeo vertical em 1080x1920, com um gancho no começo e a legenda queimada na imagem.
- **Agendar**: os cortes aprovados seguem para a fila de postagem.

Separar as etapas tem uma vantagem prática: quando algo dá errado, dá para refazer só a parte que falhou, sem rodar tudo de novo.

## A IA escolhe, uma pessoa aprova

O ponto mais importante da esteira não é a IA, e sim onde ela para. Antes de qualquer corte ir para a fila, ele chega pelo Telegram para aprovação. A IA faz o trabalho pesado de ler a aula inteira e sugerir os trechos. A decisão do que vai ao ar continua com uma pessoa.

Esse desenho evita o erro mais comum de automação de conteúdo: publicar em volume o que ninguém revisou.

## Documentar o que falhou

A especificação da esteira guarda também a lista do que não funcionou ao longo do caminho. Parece detalhe, mas é o que impede de repetir o mesmo erro quando o sistema cresce ou quando outra pessoa, ou outro assistente de IA, pega o projeto para continuar.

## O próximo passo: um motor de edição separado

A esteira nasceu para um conteúdo específico, o curso de Suno. O passo seguinte, ainda em planejamento, é separar o motor de edição, que serve para qualquer canal, do que é próprio de cada conteúdo. Assim a mesma base pode cortar vídeos de música, de jogos ou de qualquer outro tema, trocando só as regras de cada canal.

## Para quem uma esteira assim faz sentido

Para quem já tem muito vídeo longo gravado, como aulas, lives, podcasts ou palestras, e quer presença constante nas redes de vídeo curto sem passar dias editando. Gabriel Bebici desenvolve projetos com inteligência artificial em Vitória, no Espírito Santo. Veja os [outros projetos com IA](/ia/blog).
