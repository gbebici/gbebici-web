// Conteúdo dos blocos "Trabalhos e reconhecimento" de cada página, em português e inglês.
// Fontes (todas enviadas pelo Gabriel em 11/12/2026):
// - Dossiê "Portfólio Bebici 2025" (PDF): infância nos palcos, Chorou Bebel, festivais, DIV.co,
//   músico freelance, Bravo Estúdio, lives e podcasts, gravações institucionais, direção de áudio.
// - Cartões e certificado do Prêmio da Música Capixaba (1ª e 3ª edições).
// - Fotos: tiradas do próprio dossiê (sem dizer quem está em cada uma quando o dossiê não diz).
// Fora de propósito: o trabalho atual de rádio e TV não é citado (pedido dele, 08/12/2026).
import type { Locale } from "@/lib/i18n";
import type { WorkGroup, WorkPhoto } from "@/components/WorkSection";

type Block = { kicker: string; title: string; intro?: string; photos: WorkPhoto[]; groups: WorkGroup[]; quote?: { text: string; author: string } };

export const showsWork: Record<Locale, Block> = {
  pt: {
    kicker: "Portfólio",
    title: "Trabalhos e reconhecimento",
    intro:
      "Começou aos 2 anos e meio, tocando com a família de músicos em casamentos, festas, formaturas e eventos particulares no Paraná, em Santa Catarina, no Rio Grande do Sul e em São Paulo.",
    photos: [
      { src: "/portfolio/show-teatro.jpg", alt: "Apresentação ao vivo em teatro", ratio: "wide" },
      { src: "/portfolio/show-banda.jpg", alt: "Show com banda completa", ratio: "wide" },
      { src: "/portfolio/show-palco.jpg", alt: "Apresentação em palco com luzes", ratio: "wide" },
      { src: "/portfolio/multi-instrumentista.jpg", alt: "Gabriel Bebici com violão e teclado", ratio: "wide" },
    ],
    groups: [
      {
        heading: "Festivais e palcos",
        text: "Com o Chorou Bebel: Festival Voadora e Baile Voador, Festival Deixa A Gira Girar, Teatro Sônia Cabral, Festival da Moqueca Capixaba e Feira de Municípios (Vitória), Delírio Tropical e Festival BigStep (Vila Velha), Festival Cerveja na Praça (Muqui), Cultura em Toda Parte (Afonso Cláudio) e Orquestra Pop&Jazz (Serra).",
      },
      {
        heading: "Multi-instrumentista",
        text: "Teclado, violão, cavaquinho, baixo e zabumba, em shows com Roberta de Razão, Chorou Bebel, Zé Maholics e Los Pollos Hermanos.",
      },
      {
        heading: "Reconhecimento",
        text: "Finalista em Produtor Musical no 3º Prêmio da Música Capixaba (2024).",
      },
    ],
  },
  en: {
    kicker: "Portfolio",
    title: "Work and recognition",
    intro:
      "He started at 2 and a half, playing with his family of musicians at weddings, parties, graduations and private events in the Brazilian states of Paraná, Santa Catarina, Rio Grande do Sul and São Paulo.",
    photos: [
      { src: "/portfolio/show-teatro.jpg", alt: "Live performance in a theater", ratio: "wide" },
      { src: "/portfolio/show-banda.jpg", alt: "Show with a full band", ratio: "wide" },
      { src: "/portfolio/show-palco.jpg", alt: "Stage performance with lights", ratio: "wide" },
      { src: "/portfolio/multi-instrumentista.jpg", alt: "Gabriel Bebici with a guitar and a keyboard", ratio: "wide" },
    ],
    groups: [
      {
        heading: "Festivals and stages",
        text: "With the band Chorou Bebel: Festival Voadora and Baile Voador, Festival Deixa A Gira Girar, Teatro Sônia Cabral, Festival da Moqueca Capixaba and Feira de Municípios (Vitória), Delírio Tropical and Festival BigStep (Vila Velha), Festival Cerveja na Praça (Muqui), Cultura em Toda Parte (Afonso Cláudio) and Orquestra Pop&Jazz (Serra).",
      },
      {
        heading: "Multi-instrumentalist",
        text: "Keyboards, guitar, cavaquinho, bass and zabumba, in shows with Roberta de Razão, Chorou Bebel, Zé Maholics and Los Pollos Hermanos.",
      },
      {
        heading: "Recognition",
        text: "Finalist for Music Producer at the 3rd Prêmio da Música Capixaba, the music award of Espírito Santo (2024).",
      },
    ],
  },
};

export const producaoWork: Record<Locale, Block> = {
  pt: {
    kicker: "Trajetória",
    title: "Trabalhos e reconhecimento",
    intro: "Na adolescência já trabalhava em estúdio no Paraná, como editor contratado e produtor independente.",
    photos: [
      { src: "/portfolio/premio-3-produtor-musical.jpg", alt: "Cartão de finalista em Produtor Musical no 3º Prêmio da Música Capixaba", ratio: "square", caption: "3º Prêmio da Música Capixaba" },
      { src: "/portfolio/premio-1-tecnico-audio.jpg", alt: "Cartão de finalista em Melhor Técnico de Áudio no 1º Prêmio da Música Capixaba", ratio: "square", caption: "1º Prêmio da Música Capixaba" },
      { src: "/portfolio/estudio.jpg", alt: "Sessão em estúdio de gravação", ratio: "square" },
    ],
    groups: [
      {
        heading: "Prêmio da Música Capixaba",
        text: "Finalista em Produtor Musical na 3ª edição (2024) e em Melhor Técnico de Áudio na 1ª edição (2022), pelos trabalhos de 2021.",
      },
      {
        heading: "DIV.co",
        text: "Produtora independente com VT, Mateus Tavares e Gabriel Tosi, desde 2014. Singles e álbuns de Chorou Bebel, Gastação Infinita, SJ, Conchá, Alice Coelho, Solveris, Pura Vida, Camus, Renata Portella e outros artistas capixabas.",
      },
      {
        heading: "Bravo Estúdio",
        text: "Na equipe de produção musical do estúdio, com Rodolfo Simor. Produção, gravação e faixas instrumentais para artistas como Silva, André Prando, Letrux, Alice Caymmi, Karol Conka, Péricles, Budah e Tunico da Vila.",
      },
      {
        heading: "Lives e podcasts",
        text: "Na pandemia, dirigiu a engenharia de som de mais de 450 lives e podcasts. Gravações para Itaú Cultural (2021), Camerata SESI, Vale Música, Shopping Vitória, um audiolivro da Editora Planeta e mais de 100 podcasts da Wine.",
      },
      {
        heading: "Direção de áudio",
        text: "Festival de Cinema de Vitória (2021), Festival Luz Del Fuego, Festival Batalha de Bandas, Festival Deixa A Gira Girar e o programa infantil Vila Musical.",
      },
    ],
  },
  en: {
    kicker: "Background",
    title: "Work and recognition",
    intro: "As a teenager he was already working in studios in Paraná, Brazil, as a hired editor and independent producer.",
    photos: [
      { src: "/portfolio/premio-3-produtor-musical.jpg", alt: "Finalist card for Music Producer at the 3rd Prêmio da Música Capixaba", ratio: "square", caption: "3rd Prêmio da Música Capixaba" },
      { src: "/portfolio/premio-1-tecnico-audio.jpg", alt: "Finalist card for Best Audio Engineer at the 1st Prêmio da Música Capixaba", ratio: "square", caption: "1st Prêmio da Música Capixaba" },
      { src: "/portfolio/estudio.jpg", alt: "Recording studio session", ratio: "square" },
    ],
    groups: [
      {
        heading: "Prêmio da Música Capixaba",
        text: "The music award of Espírito Santo, Brazil. Finalist for Music Producer at the 3rd edition (2024) and for Best Audio Engineer at the 1st edition (2022), for his work in 2021.",
      },
      {
        heading: "DIV.co",
        text: "Independent production company with VT, Mateus Tavares and Gabriel Tosi, since 2014. Singles and albums by Chorou Bebel, Gastação Infinita, SJ, Conchá, Alice Coelho, Solveris, Pura Vida, Camus, Renata Portella and other artists from Espírito Santo.",
      },
      {
        heading: "Bravo Estúdio",
        text: "Part of the studio's music production team, with Rodolfo Simor. Production, recording and instrumental tracks for artists such as Silva, André Prando, Letrux, Alice Caymmi, Karol Conka, Péricles, Budah and Tunico da Vila.",
      },
      {
        heading: "Live streams and podcasts",
        text: "During the pandemic he led the sound engineering of more than 450 live streams and podcasts. Recordings for Itaú Cultural (2021), Camerata SESI, Vale Música, Shopping Vitória, an audiobook for Editora Planeta and more than 100 podcasts for Wine.",
      },
      {
        heading: "Audio direction",
        text: "Vitória Film Festival (2021), Festival Luz Del Fuego, Festival Batalha de Bandas, Festival Deixa A Gira Girar and the children's show Vila Musical.",
      },
    ],
  },
};

export const bebiciWork: Record<Locale, Block> = {
  pt: {
    kicker: "Trabalhos e reconhecimento",
    title: "Chorou Bebel",
    intro:
      "Cofundador do Chorou Bebel, com Bozi e Rany, e responsável pela produção musical da banda. O trio lançou o álbum P/QTCDA (2023), com 11 faixas, além de singles e clipes, e Bebici fez a direção musical do show do disco.",
    photos: [{ src: "/portfolio/chorou-bebel.jpg", alt: "Chorou Bebel", caption: "Chorou Bebel", ratio: "wide" }],
    groups: [
      { heading: "Som", text: "Influências de jazz, MPB, bossa nova, forró, neo soul, hip hop e funk." },
      { heading: "Palcos", text: "Lançamento do disco no Teatro Sônia Cabral (2023), Festival Voadora, Festival Deixa A Gira Girar, Delírio Tropical e Festival BigStep, entre outros." },
    ],
    quote: {
      text: "“[…] o trio passeia no circuito local, sendo um dos nomes capixabas mais magnéticos a despontarem no ano passado.”",
      author: "Guilherme Guio, Road Cydonia, sobre o Chorou Bebel",
    },
  },
  en: {
    kicker: "Work and recognition",
    title: "Chorou Bebel",
    intro:
      "Co-founder of the band Chorou Bebel, with Bozi and Rany, and in charge of the band's music production. The trio released the album P/QTCDA (2023), with 11 tracks, plus singles and music videos, and Bebici was the musical director of the album's live show.",
    photos: [{ src: "/portfolio/chorou-bebel.jpg", alt: "Chorou Bebel", caption: "Chorou Bebel", ratio: "wide" }],
    groups: [
      { heading: "Sound", text: "Influences from jazz, MPB, bossa nova, forró, neo soul, hip hop and funk." },
      { heading: "Stages", text: "Album launch at Teatro Sônia Cabral (2023), Festival Voadora, Festival Deixa A Gira Girar, Delírio Tropical and Festival BigStep, among others." },
    ],
    quote: {
      text: "“[…] the trio moves through the local circuit, as one of the most magnetic names from Espírito Santo to emerge last year.” (translated)",
      author: "Guilherme Guio, Road Cydonia, about Chorou Bebel",
    },
  },
};
