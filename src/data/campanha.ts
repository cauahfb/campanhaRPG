export interface DestaqueCampanha {

  periodico: string;
  edicao: string;

  dataNoMundo: string;
  manchete: string;
  subtitulo: string;
  paragrafos: string[];

  link?: { label: string; href: string };

  imagem?: { src: string; alt: string };
}

export const destaque: DestaqueCampanha | null = {
  periodico: "Destaque da Campanha",
  edicao: "Acordo histórico",
  dataNoMundo: "27 de Nightall de 1496",
  manchete: "Assinatura do Grande Contrato de Luskan",
  subtitulo: "Os Corvonescos e o Conclave Vampírico Belladonna dividem o poder, e o futuro de uma cidade em ruínas",
  paragrafos: [
    "Em 27 de Nightall de 1496, os Corvonescos formalizam sua aliança com o Conclave Vampírico Belladonna. Ao assinar o Grande Contrato, aceitam governar Luskan ao lado do Conclave e dividir com seus representantes as decisões do Conselho.",
    "Agora começa o verdadeiro desafio: reconstruir uma cidade marcada por ruínas, proteger quem ainda vive entre seus escombros e decidir que futuro ela merece. Mas fica a pergunta: os Corvonescos vão reconstruir Luskan, ou terminar de destruí-la?",
  ],
  link: { label: "Ler Contrato", href: "/universo/documentos/o-contrato-do-grande-conselho-de-luskan/" },
  imagem: {
    src: "/images/cronicas/grande-contrato-luskan.webp",
    alt: "Representantes dos Corvonescos e do Conclave Belladonna apertam as mãos diante do contrato de Luskan.",
  },
};




export const estatisticas: { sessoesJogadas?: number; horasJogadas?: number } = {
  sessoesJogadas: 67,
  horasJogadas: 352,
};