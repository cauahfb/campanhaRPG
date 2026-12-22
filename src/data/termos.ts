export interface Termo {
  slug: string;
  nome: string;
  /** Outras formas de escrever ou chamar o termo. */
  variantes?: string[];
  tipo: string;
  resumo: string;
  secoes: {
    titulo: string;
    /** Aceita a marcação inline de `scripts/doc-texto.ts` (**negrito**, *itálico*). */
    paragrafos?: string[];
    itens?: { nome: string; texto: string }[];
  }[];
  poema?: { titulo: string; versos: string[]; origem?: string };
  relacionados?: { nome: string; href: string }[];
}

export const termos: Termo[] = [
  {
    slug: "crianca-tocada-pelo-mal",
    nome: "Criança tocada pelo Mal",
    tipo: "Classificação · Elturel",
    resumo:
      "Nome dado em Elturel às crianças que tinham alguma ligação com os planos inferiores. Não é uma raça nem uma espécie: é um rótulo, criado para justificar uma perseguição.",
    secoes: [
      {
        titulo: "Origens",
        paragrafos: ["A ligação com os planos inferiores podia vir de três caminhos:"],
        itens: [
          { nome: "Descendência infernal", texto: "filhos de diabos com mortais, ou crianças geradas sob influência direta de Baator." },
          { nome: "Descendência abissal", texto: "filhos de demônios com mortais, ou crianças geradas sob influência direta do Abismo." },
          { nome: "Herança dos pactos", texto: "descendentes de mortais que firmaram acordos com entidades dos planos inferiores, como os Cavaleiros do Companheiro, ligados ao Abismo, e as famílias que aceitaram as ofertas de Baator. Bastava um pacto antigo na família." },
        ],
      },
      {
        titulo: "Sinais",
        paragrafos: [
          "Algumas nasciam com chifres, olhos incomuns ou pele de outra cor. Outras pareciam perfeitamente humanas e só mais tarde revelavam uma magia, uma resistência estranha ou uma ligação inexplicável.",
          "Nenhuma delas precisava ter feito um pacto ou invocado algo. Muitas sequer conheciam a origem da própria herança.",
        ],
      },
      {
        titulo: "A Inquisição de Elturel",
        paragrafos: [
          "Após o fim da Guerra de Elturel, em 1477 DR, Thavius Kreeg solicitou oficialmente a Inquisição, apresentada como medida de segurança. A **Casa Valencrest** financiou a operação com dinheiro, agentes, transporte e redes clandestinas. Para Kreeg, as crianças eram um risco; para os Valencrest, mercadoria.",
          "A Inquisição não distinguia as três origens: todas eram tratadas como ameaça futura. A operação seguia quatro passos: identificação, denúncia, captura e destino. Os destinos registrados eram três:",
        ],
        itens: [
          { nome: "Purificação", texto: "rituais violentos para remover a influência planar, aos quais nem todas sobreviviam." },
          { nome: "Contenção", texto: "instalações secretas, estudos e experimentos com as crianças de capacidades incomuns." },
          { nome: "Transferência", texto: "venda a compradores, cultos e mercadores interessados em sangue planar." },
        ],
      },
      {
        titulo: "O que restou",
        paragrafos: [
          "Kreeg declarou a Inquisição encerrada em 1482 DR, mas algumas instalações continuaram funcionando longe do público. Não existe lista confiável das capturadas, e muitas continuam desaparecidas.",
        ],
      },
      {
        titulo: "Casos conhecidos",
        itens: [
          { nome: "Othis", texto: "metamorfo de onze anos, com uma ligação incomum com o Abismo. Era procurado pelos agentes, que levaram outra criança em seu lugar." },
          { nome: "Yolla", texto: "jovem tiefling levada no lugar de Othis, classificada como Criança tocada pelo Mal e vendida a Barron Dusk." },
          { nome: "A menina que fugiu", texto: "descendente de um Cavaleiro do Companheiro, escapou de Elturel e alcançou a Feywild. Não se sabe quem a ajudou." },
        ],
      },
      {
        titulo: "No poema da Damonennacht",
        paragrafos: ["O surgimento da “criança tocada pelo mal” é um dos sinais que anunciam o início da Damonennacht."],
      },
    ],
    relacionados: [
      { nome: "Damonennacht", href: "#damonennacht" },
      { nome: "A Guerra Sagrada de Elturel, Tomo II", href: "/universo/cronicas-da-campanha/a-guerra-sagrada-de-elturel-tomo-ii/" },
      { nome: "Tomo I", href: "/universo/cronicas-da-campanha/a-guerra-sagrada-de-elturel/" },
    ],
  },
  {
    slug: "damonennacht",
    nome: "Damonennacht",
    variantes: ["Dämonennacht"],
    tipo: "Profecia · Presságio",
    resumo:
      "Uma noite anunciada em um poema, que começará após dois sinais e da qual nem vivos nem mortos escaparão. Em tradução literal, “noite dos demônios”.",
    poema: {
      titulo: "O poema da Dämonennacht",
      versos: [
        "Quando o décimo terceiro filho vier a morrer,",
        "e a criança tocada pelo mal enfim aparecer,",
        "alguém finalmente conseguirá se levantar.",
        "A Dämonennacht começará.",
        "A Dämonennacht começará.....",
        "A Dämonennacht começará.......",
        "A Dämonennacht começará........",
        "A Dämonennacht começará.........",
        "Tolos serão aqueles que tentarem fugir,",
        "piores aqueles que tentarem impedir.",
        "Pois quando a noite clamar por seu nome,",
        "nem os vivos poderão fugir,",
        "tampouco os mortos poderão descansar.",
        "E aquele que abrir os olhos ao fim da noite",
        "talvez já não seja quem os fechou.",
      ],
      origem: "Conhecido em Malatra, em 1493",
    },
    secoes: [
      {
        titulo: "Os sinais",
        itens: [
          { nome: "A morte do décimo terceiro filho", texto: "o primeiro acontecimento citado pelo poema." },
          { nome: "O surgimento da criança tocada pelo mal", texto: "expressão que também dá nome às crianças perseguidas em Elturel." },
          { nome: "Alguém se levantará", texto: "o poema não diz quem, nem de onde." },
        ],
      },
      {
        titulo: "O que o poema anuncia",
        paragrafos: [
          "Fugir será tolice, e tentar impedir, pior. Os vivos não poderão escapar e os mortos não poderão descansar. Quem abrir os olhos ao fim da noite talvez já não seja a mesma pessoa que os fechou.",
        ],
      },
      {
        titulo: "O aviso de Celeste",
        paragrafos: [
          "Em Nightal de 1496, depois de destruir os dragões que atacavam Luskan, Celeste, a primeira das 7 Astra Bellum, disse aos Corvonescos que voltariam a vê-la na Damonennacht. O aviso está nas memórias de Dahlia.",
        ],
      },
      {
        titulo: "O que não se sabe",
        paragrafos: ["Quando a noite começará, quem se levantará e se existe alguma forma de impedi-la."],
      },
    ],
    relacionados: [
      { nome: "Criança tocada pelo Mal", href: "#crianca-tocada-pelo-mal" },
      { nome: "As Memórias da Bruxa Dahlia - Primeiros dias", href: "/corvonescos/diario-de-bordo/as-memorias-da-bruxa-dahlia-primeiros-dias/" },
    ],
  },
  {
    slug: "idiomas",
    nome: "Idiomas",
    tipo: "Línguas",
    resumo:
      "As línguas faladas no mundo da campanha. Na mesa, a maioria é representada por uma língua já existente, como o Élfico, representado pelo Francês.",
    secoes: [
      {
        titulo: "Idiomas próprios",
        paragrafos: ["Grung, Thorass (o Antigo Comum) e Vedalken são idiomas próprios, sem correspondência com outra língua."],
      },
    ],
    relacionados: [{ nome: "Ver todos os Idiomas do Mundo", href: "/universo/idiomas/" }],
  },
];

export const termosOrdenados = [...termos].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
