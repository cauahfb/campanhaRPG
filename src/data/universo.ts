import type { HubItem } from "./hub";
import { documentos } from "./documentos";
import { termos } from "./termos";
import { idiomas } from "./idiomas";

export const universoHub: HubItem[] = [
  {
    title: "Crônicas da Campanha",
    description: "Acompanhe os grandes acontecimentos e os registros oficiais da jornada.",
    href: "/universo/cronicas-da-campanha/",
    icon: "scroll-text",
    eyebrow: "A história",
    status: "available",
  },
  {
    title: "Regiões e Localidades",
    description: "Explore mapas, territórios, cidades, vilas e lugares conhecidos.",
    href: "/universo/regioes-e-localidades/",
    icon: "map",
    eyebrow: "Geografia",
    status: "available",
  },
  {
    title: "Biblioteca de Documentos",
    description: "Consulte livros, manuscritos, músicas, cartas e documentos encontrados ou destruídos ao longo da campanha.",
    href: "/universo/documentos/",
    icon: "file-text",
    eyebrow: "Arquivos",
    count: documentos.length,
    countLabel: documentos.length === 1 ? "documento" : "documentos",
    status: "available",
  },
  {
    title: "Bestiário do Melvis",
    description: "Quase um blog pessoal do Melvis com registros de criaturas, relacionamentos interespecíficos e sei lá mais o que deveria ser isso...",
    href: "/universo/bestiario-do-melvis/",
    icon: "book-open",
    eyebrow: "Crônicas de Melvis",
    status: "available",
  },
  {
    title: "Criações dos Jogadores",
    description: "Descubra personagens, obras, organizações e ideias criadas pelos jogadores.",
    href: "/universo/criacoes-dos-jogadores/",
    icon: "hammer",
    eyebrow: "A mesa",
    status: "available",
  },
  {
    title: "Marcos de Desenvolvimento",
    description: "Veja como o mundo percebe vocês: reconhecimento social, influência perante autoridades e reputação conforme a progressão e o nível do grupo.",
    href: "/universo/marcos-de-desenvolvimento/",
    icon: "network",
    eyebrow: "Linha do tempo",
    status: "available",
  },
  {
    title: "Termos e Conceitos do Mundo",
    description: "Relembre nomes, expressões, povos, costumes e conceitos que você ouviu pelo mundo, mas pode não lembrar com precisão.",
    href: "/universo/termos-e-conceitos/",
    icon: "book-open",
    eyebrow: "Conhecimento",
    count: termos.length,
    countLabel: termos.length === 1 ? "termo" : "termos",
    status: "available",
  },
  {
    title: "Idiomas do Mundo",
    description: "Consulte os idiomas canonizados da campanha e a língua que representa cada um deles na mesa.",
    href: "/universo/idiomas/",
    icon: "languages",
    eyebrow: "Línguas",
    count: idiomas.length,
    countLabel: idiomas.length === 1 ? "idioma" : "idiomas",
    status: "available",
  },
];
