export interface GrandeRegiao {
  slug: string;
  nome: string;
  populacao: string;
  descricao: string;
}

export const populacaoTotalToril = "437.500.000";

export const grandesRegioes: GrandeRegiao[] = [
  {
    slug: "faerun",
    nome: "Faerûn",
    populacao: "187,5 milhões",
    descricao: "O continente mais conhecido dos Reinos Esquecidos, marcado por reinos humanos, grandes cidades comerciais, civilizações antigas, florestas ancestrais e territórios selvagens. Abriga importantes centros políticos, religiosos e arcanos, como Waterdeep, Neverwinter, Cormyr e Calimshan.",
  },
  {
    slug: "kara-tur",
    nome: "Kara-Tur",
    populacao: "125 milhões",
    descricao: "Um vasto continente oriental composto por antigos impérios, dinastias e reinos independentes. Suas sociedades são marcadas por tradições filosóficas, hierarquias políticas, códigos de honra, artes marciais e práticas espirituais ancestrais.",
  },
  {
    slug: "zakhara",
    nome: "Zakhara",
    populacao: "50 milhões",
    descricao: "Conhecida como a Terra do Destino, é uma região de desertos, cidades-oásis, grandes rotas comerciais e sultanatos. Possui forte tradição mercantil e religiosa, além de uma profunda relação cultural e sobrenatural com os gênios.",
  },
  {
    slug: "maztica",
    nome: "Maztica",
    populacao: "50 milhões",
    descricao: "Um continente de florestas tropicais, montanhas e civilizações ancestrais, conhecido por suas cidades monumentais, tradições religiosas e sociedades independentes. Sua história é marcada por grandes culturas nativas e pelo contato com exploradores estrangeiros.",
  },
  {
    slug: "anchorome-e-outras-regioes",
    nome: "Anchorôme e outras regiões",
    populacao: "25 milhões",
    descricao: "Anchorôme é um continente vasto e relativamente desconhecido pelas potências de Faerûn, composto por extensas regiões selvagens, florestas, montanhas e civilizações pouco documentadas. Suas terras preservam culturas isoladas, ruínas antigas e territórios ainda pouco explorados. A estimativa agrupa Anchorôme e outras regiões menos documentadas.",
  },
];
