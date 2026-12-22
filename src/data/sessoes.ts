export interface Sessao {
  id: string;
  /** Posição no diário: ordena a linha do tempo e forma a âncora #sessao-N. */
  numero: number;
  /** Nome exibido no lugar de "Sessão NN" (ex.: a data no mundo). */
  rotulo?: string;
  titulo: string;
  dataSessao?: string;
  dataNoMundo?: string;
  resumo: string;
  destaques?: string[];
  locais?: string[];
  personagens?: string[];
  vinculos?: string[];
  misterios?: string[];
  autor?: string;
  marco?: boolean;
  /** Relato completo, em src/content/diarios/<slug>.md. */
  relato?: { slug: string; autorSlug?: string; assinatura?: string };
}

export const rotuloSessao = (sessao: Sessao): string =>
  sessao.rotulo ?? `Sessão ${String(sessao.numero).padStart(2, "0")}`;

export const sessoes: Sessao[] = [
  {
    id: "as-memorias-da-bruxa-dahlia-primeiros-dias",
    numero: 1,
    rotulo: "20 Nightal 1496",
    titulo: "As Memórias da Bruxa Dahlia - Primeiros dias",
    dataNoMundo: "20 Nightal 1496",
    autor: "Dahlia",
    resumo:
      "Dahlia chega a Luskan em busca de uma cura para a maldição de seu reino, conhece os Corvonescos e registra seus primeiros dias ao lado deles: vampiros, dragões, um pergaminho do abismo e uma viagem a Neverwinter.",
    destaques: [
      "O encontro com os Corvonescos no mercado e a proposta de aliança dos Belladonna.",
      "O pergaminho de Graz'zt que trouxe de volta o pai de Félypo, a um grande preço.",
      "A libertação de Celeste, a primeira das 7 Astra Bellum, contra os dragões.",
      "A construção do autômato de Novrik, primeiro representante para Luskan.",
    ],
    locais: ["Luskan", "Neverwinter"],
    personagens: ["dahlia", "corvalina", "felypo", "melvis", "novrik"],
    vinculos: ["belladonna", "cassandra", "karev", "grazzt"],
    relato: {
      slug: "as-memorias-da-bruxa-dahlia-primeiros-dias",
      autorSlug: "dahlia",
      assinatura: "F.V.M 🏵",
    },
  },
];
