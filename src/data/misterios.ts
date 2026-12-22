interface MisterioBase {
  id: string;
  pergunta: string;
  pistas?: string[];
  sessaoSurgiu?: number;
  personagens?: string[];
  vinculos?: string[];
  /** Retrato preso à ficha no quadro investigativo. */
  foto?: { src: string; legenda: string; foco?: string };
  /** Ids de outros mistérios ligados a este pelo fio vermelho. */
  ligacoes?: string[];
}

export interface MisterioAberto extends MisterioBase {
  status: "aberta";
}

/** Pergunta cuja resposta não pode mais ser descoberta: riscada de vermelho no quadro. */
export interface MisterioPerdido extends MisterioBase {
  status: "perdida";
}

export interface MisterioRespondido extends MisterioBase {
  status: "respondida";
  resposta: string;
  sessaoResposta?: number;
}

export type Misterio = MisterioAberto | MisterioPerdido | MisterioRespondido;

export const statusMisterio: Record<Misterio["status"], string> = {
  aberta: "Em aberto",
  perdida: "Perdida",
  respondida: "Respondida",
};

export const misterios: Misterio[] = [
  {
    id: "pais-da-yolla-archibald",
    pergunta: "Por que os pais da Yolla salvaram Archibald?",
    status: "aberta",
    personagens: ["othis"],
    vinculos: ["othis"],
    foto: { src: "/images/inimigos/Othis.png", legenda: "Archibald" },
  },
  {
    id: "morte-de-aurelio-malrec",
    pergunta: "Quem matou Aurelio Malrec? Por quê?",
    status: "aberta",
    vinculos: ["aurelio-malrec"],
    foto: { src: "/images/mencoes-honrosas/Aurelio.png", legenda: "Aurelio Malrec" },
  },
  {
    id: "morte-de-alric-drakov",
    pergunta: "Quem matou Alric Drakov? Por quê?",
    status: "aberta",
    personagens: ["alric"],
  },
  {
    id: "poderes-da-tia",
    pergunta: "Como Tia desenvolveu seus poderes?",
    status: "aberta",
    vinculos: ["thialetra-valencrest"],
    foto: { src: "/images/inimigos/Thialetra.png", legenda: "Tia" },
    ligacoes: ["zoar-sabiam", "primeira-morte-de-thialetra"],
  },
  {
    id: "zoar-sabiam",
    pergunta: "Os Zoar sabiam sobre isso?",
    status: "aberta",
    vinculos: ["familia-zoar"],
    foto: { src: "/images/inimigos/Zoarr.jpg", legenda: "Família Zoar" },
  },
  {
    id: "fruto-de-oakhuster",
    pergunta: "O que foi feito sobre o 1/4 do fruto de Oakhuster?",
    status: "aberta",
  },
  {
    id: "primeira-morte-de-thialetra",
    pergunta: "Quem matou Thialetra a primeira vez? Vampiros?",
    status: "aberta",
    vinculos: ["thialetra-valencrest"],
    foto: { src: "/images/inimigos/Thialetra.png", legenda: "Thialetra" },
  },
  {
    id: "disfarce-de-aiki",
    pergunta: "Quem era a pessoa disfarçada de Aiki no porão do Barron Dusk?",
    status: "perdida",
    personagens: ["kiei"],
    vinculos: ["barron-dusk"],
  },
];
