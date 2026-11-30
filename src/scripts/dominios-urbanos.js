// @ts-nocheck
/* Domínios Urbanos — lógica do app (consulta pública + administração via Supabase).
   Origem: projeto "dominios-urbanos" v2.8.0, adaptado ao site: data.js e app.js
   foram unidos em um único módulo; a configuração do Supabase vem de
   window.SUPABASE_CONFIG (definida em pages/dominios-urbanos/index.astro). */

// Regras de Domínios Urbanos — dados. Construção: [nome, custo gp, meses, cobertura (milheiros; 0 = não escala), % receita, área, benefício]
const AREAS=[["g","Guarda e policiamento",18,"Segurança"],["d","Defesa militar",12,"Estabilidade"],["i","Infraestrutura",16,"Infraestrutura"],["s","Serviços públicos",14,"Confiança"],["h","Saúde e assistência",10,"Saúde"],["a","Administração e justiça",10,"Corrupção"]];
const IND=["Estabilidade","Prosperidade","Infraestrutura","Confiança Popular","Corrupção","Segurança","Saúde Pública"];
const NIV=[[.5,"Subfinanciado",-2,-4],[1,"Reduzido",-1,-2],[1.25,"Padrão",0,0],[1.5,"Reforçado",1,2],[2,"Intenso",2,4],[99,"Máximo",3,6]];
const IMP=[["Muito baixo",-30],["Baixo",-15],["Padrão",0],["Alto",15],["Muito alto",30]];
const CATEG=[[0,"Aldeia",10],[500,"Aldeia",10],[2000,"Vila",10],[5000,"Cidade pequena",10],[15000,"Cidade média",20],[50000,"Cidade grande",30],[100000,"Metrópole",40],[1e12,"Grande metrópole",50]];
const COND=[["Destruído",0],["Arruinado",.25],["Precário",.5],["Funcional",1],["Desenvolvido",1.1],["Próspero",1.2]];
const DISTRICT_UPGRADES=[{from:0,to:1,cost:2000,months:2,effect:"Remove o risco de colapso estrutural generalizado."},{from:1,to:2,cost:3000,months:3,effect:"Permite ocupação limitada e serviços básicos."},{from:2,to:3,cost:4000,months:4,effect:"Permite ocupação normal e construções comuns."},{from:3,to:4,cost:6000,months:6,effect:"+1 Infraestrutura."},{from:4,to:5,cost:10000,months:8,effect:"+1 Prosperidade."}];
const CAT=[["Comércio e economia",[["Mercado local",5000,2,10,2.0,"s","+2% de receita"],["Grande mercado",25000,5,50,4.0,"s","+4% de receita"],["Guilda mercantil",5000,2,10,2.0,"s","+2% de receita"],["Armazém público",5000,2,0,0,"s","−10% no custo de resposta a crises de abastecimento"],["Feira permanente",5000,2,10,0,"s","+1 Prosp após um trimestre"],["Casa de câmbio",5000,2,0,0,"s","+5 pp de eficiência de arrecadação"],["Banco municipal",25000,5,0,0,"s","Permite empréstimos e financiamento; retorno definido pelo Mestre"]]],["Portos e navais",[["Cais simples",5000,2,10,1.0,"i","+1% de receita (cidade portuária). Linha portuária"],["Docas comerciais",15000,4,30,2.0,"i","+2% de receita (cidade portuária). Linha portuária"],["Porto comercial",50000,14,100,4.0,"i","+4% de receita (cidade portuária). Linha portuária"],["Estaleiro",50000,14,0,0,"i","Constrói e repara embarcações"],["Farol",15000,4,0,0,"i","Reduz riscos de navegação e naufrágio"],["Alfândega",5000,2,0,0,"i","+5 pp de eficiência de arrecadação (não acumula com Casa de câmbio)"]]],["Administração e justiça",[["Prefeitura",5000,2,0,0,"a","+1 Estab; +10 pp de eficiência de arrecadação"],["Tribunal",15000,4,0,0,"a","+1 Estab"],["Arquivo público",5000,2,0,0,"a","Vantagem para localizar registros e documentos"],["Secretaria especializada",15000,4,0,0,"a","+1 PA (no máximo uma por cidade)"],["Casa de conselho",25000,5,0,0,"a","+1 PA (no máximo uma por cidade)"],["Embaixada ou delegação diplomática",25000,5,0,0,"a","Vantagem nas negociações com um reino ou potência específica (§11)"],["Solar nobre",25000,5,0,0,"a","Sede de uma casa nobre; vantagem em testes de negociação com essa facção"],["Palácio ou grande castelo",500000,40,0,0,"a","+1 Estab e +1 Conf; sede do governo; vantagem em diplomacia no local. Exige uma cidade com orçamento para sustentá-lo"]]],["Segurança e defesa",[["Posto de guarda",15000,4,0,0,"g","Melhora a segurança de um distrito"],["Quartel",15000,4,30,0,"g","+1 Seg"],["Prisão",15000,4,0,0,"g","Capacidade de contenção de criminosos"],["Torre de vigia",15000,4,0,0,"g","Vantagem para detectar ameaças externas"],["Muralha simples (trecho padrão)",50000,14,0,0,"d","Defesa contra ataques terrestres"],["Arsenal",15000,4,0,0,"d","−10% no custo de equipar forças locais"],["Quartel-general",50000,14,0,0,"d","Vantagem em testes de mobilização militar"],["Fortaleza",50000,14,100,0,"d","+1 Seg e defesa militar avançada"]]],["Saúde e assistência",[["Enfermaria",5000,2,10,0,"h","+1 Saúde. Linha de atendimento médico"],["Hospital",25000,5,50,0,"h","+1 Saúde; epidemias têm a intensidade reduzida em um nível (§13). Linha de atendimento médico"],["Banhos públicos",15000,4,30,0,"h","+1 Saúde após um trimestre"],["Aqueduto (unidade distrital)",50000,14,0,0,"h","+1 Saúde; inclui os efeitos do Reservatório de água no distrito"],["Casa de caridade",5000,2,10,0,"h","+1 Conf após um trimestre"],["Cemitério estruturado",5000,2,0,0,"h","Reduz riscos sanitários ligados a cadáveres"]]],["Educação e conhecimento",[["Escola",5000,2,10,0,"s","+1 Prosp após um trimestre"],["Biblioteca",15000,4,0,0,"s","Vantagem em pesquisas de conhecimento"],["Academia",25000,5,50,0,"s","+1 Prosp; forma especialistas; 1×/trimestre, repita um Teste de Administração de INT"],["Academia arcana",50000,14,0,0,"s","Pesquisa e formação mágica supervisionada"],["Universidade",100000,20,0,0,"s","+1 Prosp e +1 PA (no máximo uma por cidade)"]]],["Religião e cultura",[["Santuário",5000,2,10,0,"s","+1 Conf após um trimestre"],["Templo",50000,14,100,0,"s","+1 Conf; 1×/trimestre, repita um Teste de Administração de apoio popular"],["Abadia",50000,14,100,0,"s","+1 Conf; sede de uma ordem religiosa, que pode se tornar facção"],["Grande templo",100000,20,200,0,"s","+1 Conf; assistência religiosa: 2×/trimestre, repita um teste de apoio popular ou de saúde (substitui o efeito do Templo)"],["Teatro",25000,5,50,0,"s","+1 Prosp após um trimestre; vantagem no teste da ação Festival (§8)"],["Praça pública",5000,2,0,0,"s","Facilita festivais e reuniões públicas"],["Monumento",5000,2,0,0,"s","+1 Conf após um trimestre, se representar um valor reconhecido pela população"],["Museu",25000,5,0,0,"s","Preserva a memória da cidade; vantagem em testes de história e de apoio popular ligados à identidade local"],["Colégio de bardos",15000,4,30,0,"s","Vantagem no teste da ação Festival (§8); não acumula com o Teatro"]]],["Infraestrutura urbana",[["Estrada pavimentada (trecho padrão)",5000,2,0,0,"i","Melhora deslocamento e transporte"],["Ponte simples",15000,4,0,0,"i","Conecta regiões"],["Ponte reforçada",50000,14,0,0,"i","Conecta regiões e suporta tráfego pesado"],["Rede de esgoto (unidade distrital)",25000,5,0,0,"i","+1 Saúde"],["Sistema de drenagem (unidade distrital)",15000,4,0,0,"i","Reduz riscos de alagamento"],["Iluminação pública (setor padrão)",5000,2,0,0,"i","Melhora a segurança noturna"],["Reservatório de água",15000,4,0,0,"i","Reduz riscos de falta de água"]]],["Indústria e produção",[["Oficina de artesãos",5000,2,10,1.0,"i","+1% de receita"],["Serraria",5000,2,0,0,"i","Vantagem em testes de obras e reparos"],["Forja",15000,4,30,2.0,"i","+2% de receita; fornece armas e ferramentas à cidade"],["Mina (exige jazida)",25000,5,50,3.0,"i","+3% de receita; matéria-prima para oficinas e forjas"]]],["Agricultura e abastecimento",[["Fazenda ou campos cultivados",5000,2,10,1.0,"i","+1% de receita"],["Celeiro",5000,2,0,0,"i","Reserva de grãos: vantagem em testes de resposta a crises de abastecimento"],["Moinho",5000,2,10,1.0,"i","+1% de receita; processa os grãos locais"],["Sistema de irrigação (unidade distrital)",15000,4,0,0,"i","Reduz riscos de seca e de perda de colheita"]]],["Magia e pesquisa arcana",[["Torre arcana",25000,5,0,0,"s","Residência e laboratório de magos; vantagem em testes de pesquisa mágica"],["Laboratório alquímico",15000,4,0,0,"s","Produz reagentes e poções comuns; vantagem em testes de serviços mágicos"],["Círculo de proteção arcana",15000,4,0,0,"s","Reduz riscos de desastre mágico (evento 5)"]]]];
const CATALOG={};CAT.forEach(c=>c[1].forEach(b=>CATALOG[b[0]]=b));
const PORTUARIA=["Cais simples","Docas comerciais","Porto comercial"];
// Políticas: [nome, inicial/milheiro, mensal/milheiro, área, benefício]
const POL=[["Distribuição de alimentos",100,50,"s","+1 Conf após um trimestre"],["Programa de saneamento",200,30,"h","+1 Saúde após um trimestre"],["Reintegração social",150,30,"g","+1 Seg após um trimestre"],["Treinamento da guarda",100,20,"g","+1 Seg após um trimestre"],["Educação básica",200,50,"s","+1 Prosp após um ano"]];
// Eventos: [nome, indicador, área, custos por milheiro (negativo = ganho), efeitos P/M/G, positivo?]
const EV=[["Incêndio",2,2,[25,50,100],["","Infra −1","Infra −2"],0],["Motim popular",3,0,[25,50,100],["Conf −1","Conf −1, Estab −1","Conf −2, Estab −1"],0],["Piratas ou saqueadores",5,1,[25,75,150],["Prosp −1","Seg −1, Prosp −1","Seg −2, Prosp −1"],0],["Conspiração política",0,5,[25,50,100],["Estab −1","Estab −1, Conf −1","Estab −2, Corr +1"],0],["Desastre mágico",2,2,[25,75,150],["Infra −1","Infra −1, Saúde −1","Infra −2, Saúde −1"],0],["Epidemia",6,4,[25,75,150],["Saúde −1","Saúde −1, Prosp −1","Saúde −2, Conf −1"],0],["Desastre natural",2,2,[25,75,150],["Infra −1","Infra −1, Prosp −1","Infra −2, Saúde −1"],0],["Contrato mercantil",1,5,[-25,-50,-100],["","","Prosp +1"],1],["Festival",3,3,[10,25,50],["Conf +1","Conf +1, +25 gp/milheiro","Conf +1, Prosp +1"],1],["Espionagem ou infiltração",5,0,[25,50,100],["","Seg −1","Seg −1, Estab −1"],0],["Imigração inesperada",1,5,[0,25,50],["População +1%","População +2%","População +3%, Prosp +1"],1],["Pedido de favor / oportunidade",0,5,[-25,-50,-100],["","ou +1 de relacionamento","tratado ou concessão"],1]];
const ACOES=["Festival","Campanha de atração","Feira comercial","Campanha anticorrupção","Mobilização de trabalhadores","Venda de concessões","Quarentena","Toque de recolher","Importação de alimentos","Patrocinar expedição"];
const REL=[[-2,"−2 Hostil"],[-1,"−1 Desconfiada"],[0,"0 Neutra"],[1,"+1 Cooperativa"],[2,"+2 Aliada"]];
const CDREL={"-2":22,"-1":18,0:15,1:12,2:10};


// Especializações do homebrew (§15.1). Uma unidade concluída conta como uma construção.
const SPECIALIZATIONS=[{id:"comercial",name:"Comercial",benefit:"+3% de receita",buildings:["Mercado local", "Grande mercado", "Guilda mercantil", "Armazém público", "Feira permanente", "Casa de câmbio", "Banco municipal"]},{id:"portuaria",name:"Portuária",benefit:"+3% de receita em comércio marítimo",buildings:["Cais simples", "Docas comerciais", "Porto comercial", "Estaleiro", "Farol", "Alfândega"]},{id:"militar",name:"Militar",benefit:"Vantagem em testes de defesa",buildings:["Quartel", "Torre de vigia", "Muralha simples (trecho padrão)", "Arsenal", "Quartel-general", "Fortaleza"]},{id:"academica",name:"Acadêmica",benefit:"+1 Prosp após um ano",buildings:["Escola", "Biblioteca", "Academia", "Universidade"]},{id:"religiosa",name:"Religiosa",benefit:"+1 Conf após um ano",buildings:["Santuário", "Templo", "Abadia", "Grande templo", "Casa de caridade"]},{id:"arcana",name:"Arcana",benefit:"Vantagem em testes de pesquisa mágica e resposta a Desastre mágico (evento 5)",buildings:["Torre arcana", "Laboratório alquímico", "Círculo de proteção arcana"]},{id:"industrial",name:"Industrial",benefit:"−10% nos custos de produção local (reconstrução, expansão e equipamento; não acumula com Arsenal)",buildings:["Oficina de artesãos", "Serraria", "Forja", "Mina (exige jazida)"]},{id:"agricola",name:"Agrícola",benefit:"Vantagem em testes de resposta a crises e eventos de abastecimento",buildings:["Fazenda ou campos cultivados", "Celeiro", "Moinho", "Sistema de irrigação (unidade distrital)"]},{id:"cultural",name:"Cultural",benefit:"Atrai visitantes e melhora festivais",buildings:["Teatro", "Praça pública", "Monumento", "Museu", "Colégio de bardos"]}];

// ---------------------------------------------------------------------------
// Eventos de LUSKAN (documento "Domínios Urbanos – Luskan", §13.2, §13.4 e Anexo A).
// Tabela d20 (1–16 negativos, 17–20 positivos). Usada apenas pela cidade Luskan;
// as demais cidades continuam com a tabela EV (d12) acima.
// Campos: id estável (Anexo A), nome, categoria, pos (positivo), ind (índice em IND),
// area (índice em AREAS), cost (gp/milheiro; negativo = ganho), fx (efeitos por intensidade:
// [índice do indicador, valor]), txt (texto da tabela), hooks (§13.4).
// Opcionais: gain (ganho extra em gp/milheiro por intensidade) e pop (% de população).
const EVL_IND=["estabilidade","prosperidade","infraestrutura","confianca","corrupcao","seguranca","saude"];
const EVL=[
{id:"incendio",name:"Incêndio",cat:"desastre",pos:0,ind:2,area:2,cost:[25,50,100],fx:[[],[[2,-1]],[[2,-2]]],txt:["25 gp","50 gp · Infra −1","100 gp · Infra −2"],hooks:"Negligência, sabotagem, magia ou disputa entre facções."},
{id:"motim_popular",name:"Motim popular",cat:"política",pos:0,ind:3,area:3,cost:[25,50,100],fx:[[[3,-1]],[[3,-1],[0,-1]],[[3,-2],[0,-1]]],txt:["25 gp · Conf −1","50 gp · Conf −1, Estab −1","100 gp · Conf −2, Estab −1"],hooks:"Reivindicações legítimas, manipulação, conspiração ou agente provocador."},
{id:"piratas_saqueadores",name:"Piratas ou saqueadores",cat:"criminalidade",pos:0,ind:5,area:1,cost:[25,75,150],fx:[[[1,-1]],[[5,-1],[1,-1]],[[5,-2],[1,-1]]],txt:["25 gp · Prosp −1","75 gp · Seg −1, Prosp −1","150 gp · Seg −2, Prosp −1"],hooks:"Mercenários, piratas, monstros ou agentes de uma facção rival."},
{id:"conspiracao_politica",name:"Conspiração política",cat:"política",pos:0,ind:0,area:5,cost:[25,50,100],fx:[[[0,-1]],[[0,-1],[3,-1]],[[0,-2],[4,1]]],txt:["25 gp · Estab −1","50 gp · Estab −1, Conf −1","100 gp · Estab −2, Corr +1"],hooks:"Documentos falsos, chantagem, sabotagem, vazamento de informações, assassinato político ou golpe."},
{id:"desastre_magico",name:"Desastre mágico",cat:"desastre",pos:0,ind:2,area:2,cost:[25,75,150],fx:[[[2,-1]],[[2,-1],[6,-1]],[[2,-2],[6,-1]]],txt:["25 gp · Infra −1","75 gp · Infra −1, Saúde −1","150 gp · Infra −2, Saúde −1"],hooks:"Anomalia a investigar, artefato a localizar ou criatura extraplanar a conter."},
{id:"epidemia",name:"Epidemia",cat:"desastre",pos:0,ind:6,area:4,cost:[25,75,150],fx:[[[6,-1]],[[6,-1],[1,-1]],[[6,-2],[3,-1]]],txt:["25 gp · Saúde −1","75 gp · Saúde −1, Prosp −1","150 gp · Saúde −2, Conf −1"],hooks:"Encontrar a origem, obter medicamentos raros ou investigar contaminação deliberada."},
{id:"desastre_natural",name:"Desastre natural",cat:"desastre",pos:0,ind:2,area:2,cost:[25,75,150],fx:[[[2,-1]],[[2,-1],[1,-1]],[[2,-2],[6,-1]]],txt:["25 gp · Infra −1","75 gp · Infra −1, Prosp −1","150 gp · Infra −2, Saúde −1"],hooks:"Resgate, reparos ou investigação de uma causa sobrenatural."},
{id:"rumores_assassinato_vampirico",name:"Rumores de assassinato vampírico",cat:"conclave",pos:0,ind:3,area:0,cost:[25,50,100],fx:[[[3,-1]],[[3,-1],[5,-1]],[[3,-2],[0,-1]]],txt:["25 gp · Conf −1","50 gp · Conf −1, Seg −1","100 gp · Conf −2, Estab −1"],hooks:"Vampiro independente, membro do Conclave, crime comum encoberto ou armação política; rumor não é prova."},
{id:"irregularidade_encaminhamento",name:"Irregularidade em encaminhamento",cat:"conclave",pos:0,ind:4,area:5,cost:[25,50,100],fx:[[],[[4,1]],[[4,1],[0,-1]]],txt:["25 gp","50 gp · Corr +1","100 gp · Corr +1, Estab −1"],hooks:"Registro incompleto, enquadramento indevido, testemunha ausente, recusa de recebimento ou abuso de custódia."},
{id:"invasao_hosttower",name:"Tentativa de invasão à Hosttower",cat:"hosttower",pos:0,ind:5,area:1,cost:[25,75,150],fx:[[[5,-1]],[[5,-1],[0,-1]],[[5,-2],[2,-1]]],txt:["25 gp · Seg −1","75 gp · Seg −1, Estab −1","150 gp · Seg −2, Infra −1"],hooks:"Ladrões de artefatos, magos, cultistas, pesquisadores ou antigos agentes da Irmandade Arcana."},
{id:"assassinato_suspeito",name:"Assassinato suspeito",cat:"criminalidade",pos:0,ind:5,area:0,cost:[25,50,100],fx:[[[5,-1]],[[5,-1],[3,-1]],[[5,-2],[0,-1]]],txt:["25 gp · Seg −1","50 gp · Seg −1, Conf −1","100 gp · Seg −2, Estab −1"],hooks:"Assassinato político, execução de informante, crime de gangue ou vítima ligada a uma facção."},
{id:"conflito_jurisdicao",name:"Conflito de jurisdição",cat:"conclave",pos:0,ind:0,area:5,cost:[25,50,100],fx:[[[0,-1]],[[0,-1],[3,-1]],[[0,-2],[4,1]]],txt:["25 gp · Estab −1","50 gp · Estab −1, Conf −1","100 gp · Estab −2, Corr +1"],hooks:"Disputa sobre custódia, investigação, acesso a instalações ou competência entre Administração e Conclave."},
{id:"espionagem_infiltracao",name:"Espionagem ou infiltração",cat:"criminalidade",pos:0,ind:5,area:0,cost:[25,50,100],fx:[[],[[5,-1]],[[5,-1],[0,-1]]],txt:["25 gp","50 gp · Seg −1","100 gp · Seg −1, Estab −1"],hooks:"Agente estrangeiro, espião mercenário, informante duplo ou vazamento interno."},
{id:"disputa_gangues",name:"Disputa territorial entre gangues",cat:"criminalidade",pos:0,ind:5,area:0,cost:[25,75,150],fx:[[[5,-1]],[[5,-1],[1,-1]],[[5,-2],[1,-1]]],txt:["25 gp · Seg −1","75 gp · Seg −1, Prosp −1","150 gp · Seg −2, Prosp −1"],hooks:"Guerra entre gangues, assassinatos, extorsão, sabotagem ou disputa por armazéns e ruas."},
{id:"extorsao_portuaria",name:"Extorsão portuária",cat:"criminalidade",pos:0,ind:1,area:1,cost:[25,75,150],fx:[[[1,-1]],[[1,-1],[5,-1]],[[1,-2],[5,-1]]],txt:["25 gp · Prosp −1","75 gp · Prosp −1, Seg −1","150 gp · Prosp −2, Seg −1"],hooks:"Pirataria disfarçada, corrupção de guardas, cobrança ilegal de atracação ou organização criminosa."},
{id:"incidente_sepulcro",name:"Incidente no Sepulcro",cat:"sepulcro",pos:0,ind:5,area:1,cost:[25,75,150],fx:[[[5,-1]],[[5,-1],[0,-1]],[[5,-2],[0,-1]]],txt:["25 gp · Seg −1","75 gp · Seg −1, Estab −1","150 gp · Seg −2, Estab −1"],hooks:"Falha de contenção, sabotagem, tentativa de libertação ou manifestação sobrenatural ligada ao Dragão de Sangue."},
{id:"contrato_mercantil",name:"Contrato mercantil",cat:"economia",pos:1,ind:1,area:5,cost:[-25,-50,-100],fx:[[],[],[[1,1]]],txt:["+25 gp","+50 gp","+100 gp · Prosp +1"],hooks:"Escoltar uma caravana, negociar concessão, garantir rota ou proteger carga."},
{id:"festival",name:"Festival ou celebração pública",cat:"social",pos:1,ind:3,area:3,cost:[10,25,50],gain:[0,25,0],fx:[[[3,1]],[[3,1]],[[3,1],[1,1]]],txt:["Custo 10 gp · Conf +1","Custo 25 gp · Conf +1, +25 gp","Custo 50 gp · Conf +1, Prosp +1"],hooks:"Disputa entre organizadores, sabotagem, tensão religiosa ou celebração de uma conquista."},
{id:"imigracao_inesperada",name:"Imigração inesperada",cat:"social",pos:1,ind:1,area:5,cost:[0,25,50],pop:[1,2,3],fx:[[],[],[[1,1]]],txt:["População +1%","25 gp · População +2%","50 gp · População +3%, Prosp +1"],hooks:"Refugiados, trabalhadores especializados, criminosos ou fugitivos de uma ameaça."},
{id:"pedido_favor",name:"Pedido de favor ou oportunidade política",cat:"política",pos:1,ind:0,area:5,cost:[-25,-50,-100],fx:[[],[],[]],txt:["Recompensa de 25 gp","50 gp ou +1 de relacionamento","100 gp, tratado ou concessão"],hooks:"Missão diplomática, acordo, disputa territorial, exigência política ou concessão."}
];
// Anexo A.6: índice da tabela d12 antiga -> id novo (usado apenas para identificar registros antigos).
const EV_LEGACY_IDS=["incendio","motim_popular","piratas_saqueadores","conspiracao_politica","desastre_magico","epidemia","desastre_natural","contrato_mercantil","festival","espionagem_infiltracao","imigracao_inesperada","pedido_favor"];


const root=()=>document.querySelector(".du-root")||document.body;
const KEY="dominios-urbanos-v2",$=id=>document.getElementById(id),n=v=>Number(v)||0,fm=v=>Math.round(v).toLocaleString("pt-BR");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const def=()=>({nome:"",regiao:"",gov:"",pop:10000,capm:0,esp:[],specFocus:[],specs:[],specTrack:{},tes:0,imp:2,mimp:0,grupo:1,juros:0,vass:false,outros:0,pau:0,rod:"",ind:[10,10,10,10,10,10,10],pct:[18,12,16,14,10,10],ms:[0,0,0,0,0,0],bld:{},bldSites:[],deteriorated:{},proj:[],dist:[],fac:[],pot:[],pat:[],pol:[],acoes:{},ganhos:0,gastos:0,inv:0,mes:1,sd:0,ss:0,ev:null,log:[],ano:1496,popAnnualMods:0,popCampaign:null,
passiveQueue:[0,0,0,0,0,0,0],fundingStreak:[0,0,0,0,0,0],fundingLevel:[-1,-1,-1,-1,-1,-1],taxStreak:0,
epidemiaPendente:false,temporary:{},policyProgress:{},patronageDonations:{},diplomaticActions:[],annualAgendaYear:0,eventHistory:[]});
let WORLD={cities:[],activeCityId:null},S;
const ADMIN_UID="427b1fbc-035a-4d61-8832-5589f7420289";
let db=null,session=null,isAdmin=false,saveTimer=null,saveInFlight=Promise.resolve();
const friendlyDbError=(err)=>{
 const code=err?.code||"",msg=String(err?.message||"");
 const map={
  "invalid_credentials":"E-mail ou senha incorretos. Confira os dados e tente novamente.",
  "23502":"Um campo obrigatório não foi preenchido. Confira os campos destacados e tente novamente.",
  "23503":"Este registro depende de outro item que não existe mais. Atualize a seleção relacionada.",
  "23505":"Já existe um registro com esses mesmos dados. Verifique se ele já foi cadastrado.",
  "23514":"Algum valor está fora dos limites permitidos pelas regras do sistema. Revise os campos informados.",
  "22P02":"Um dos valores possui formato inválido. Confira números, datas e identificadores.",
  "42501":"Você não tem permissão para realizar essa alteração.",
  "PGRST116":"O registro solicitado não foi encontrado ou não está disponível.",
  "PGRST301":"Sua sessão expirou. Entre novamente para continuar."
 };
 if(map[code])return map[code];
 const constraint=String(err?.constraint||msg.match(/constraint ["\']([^"\']+)["\']/i)?.[1]||"");
 if(/period_check/.test(constraint))return "Informe o período completo: ano e mês precisam ser preenchidos juntos.";
 if(/chronology_check|validity_period_check|active_period_check/.test(constraint))return "A data final não pode ser anterior à data inicial.";
 if(/deteriorated_lte_quantity/.test(constraint))return "A quantidade deteriorada não pode ser maior que a quantidade total.";
 if(/tax_level_check/.test(constraint))return "O nível de imposto precisa estar entre 0 e 4.";
 if(/allocation_percent_check/.test(constraint))return "A distribuição orçamentária deve estar entre 0% e 100%.";
 if(/indicator.*check|value_check/.test(constraint))return "O indicador precisa respeitar a escala permitida.";
 if(/JWT|token.*expired/i.test(msg))return "Sua sessão expirou. Entre novamente para continuar.";
 if(/row-level security|policy/i.test(msg))return "Esta operação não está autorizada para sua conta.";
 if(/duplicate key/i.test(msg))return "Este item já está cadastrado. Verifique se não há duplicidade.";
 if(/violates check constraint/i.test(msg))return "Um valor não atende às regras do sistema. Revise os campos e tente novamente.";
 if(/violates not-null constraint/i.test(msg))return "Preencha todos os campos obrigatórios antes de salvar.";
 return "Não foi possível concluir a operação. Confira os dados e tente novamente.";
};
function notify(message,type="info"){
 let host=document.getElementById("notice-host");
 if(!host){host=document.createElement("div");host.id="notice-host";host.className="notice-host";root().appendChild(host)}
 const item=document.createElement("div");item.className=`notice ${type}`;item.setAttribute("role","status");item.textContent=message;host.appendChild(item);
 setTimeout(()=>{item.classList.add("out");setTimeout(()=>item.remove(),250)},5200);
}
window.alert=(message)=>notify(String(message),"warning");
function addAccessBar(){
 let el=document.getElementById("access-bar");
 if(!el){el=document.createElement("div");el.id="access-bar";el.className="access-bar";const shell=document.querySelector(".bar-in");if(shell)shell.appendChild(el)}
 el.innerHTML=isAdmin?`<span class="access-state admin-state">Administrador conectado</span><button type="button" id="admin-signout" class="sm" aria-label="Sair da conta administrativa">Sair</button>`:`<button type="button" id="admin-login-open" class="admin-login-button" aria-label="Entrar como administrador" title="Entrar como administrador"><span class="login-button-icon" aria-hidden="true">♙</span><span>Login administrador</span></button>`;
}
function showLogin(){
 let modal=document.getElementById("admin-login");
 if(!modal){modal=document.createElement("div");modal.id="admin-login";modal.className="login-backdrop";modal.innerHTML=`<form class="login-card" id="admin-login-form"><button type="button" class="login-close" id="admin-login-close" aria-label="Fechar">×</button><span class="eyebrow">ÁREA RESTRITA</span><h2>Acesso administrativo</h2><p>Entre com a conta autorizada para editar as cidades.</p><label class="f">E-mail<input id="admin-email" type="email" autocomplete="username" required></label><label class="f">Senha<input id="admin-password" type="password" autocomplete="current-password" required></label><button class="primary" type="submit">Entrar</button><p class="login-feedback" id="login-feedback" aria-live="polite"></p></form>`;root().appendChild(modal)}
 modal.hidden=false;
}
function closeLogin(){const m=document.getElementById("admin-login");if(m)m.hidden=true}
function applyReadOnly(){
 root().classList.toggle("public-mode",!isAdmin);
 const savedLabel=$("saved");if(savedLabel&&!isAdmin)savedLabel.textContent="consulta pública · somente leitura";
 document.querySelectorAll("#app input,#app select,#app textarea,#city-manager input,#city-manager select,#city-manager textarea").forEach(x=>{x.disabled=!isAdmin});
 document.querySelectorAll("#app button,#city-manager button").forEach(b=>{
  const d=b.dataset;
  const safe=!!(d.openCity||d.act==="manager"||d.act==="history"||d.tab||d.historyKey);
  b.hidden=!isAdmin&&!safe;
 });
}
function renderAccessHeader(){addAccessBar();applyReadOnly()}
function initSupabase(){
 const cfg=window.SUPABASE_CONFIG||{};
 if(!window.supabase?.createClient||!cfg.url||!cfg.anonKey||cfg.url.includes("SEU-PROJETO")||cfg.anonKey.includes("SUA-CHAVE")){
  document.getElementById("app").innerHTML=`<div class="acard setup-warning"><h2>Conexão com o Supabase pendente</h2><p>Configure PUBLIC_SUPABASE_URL e PUBLIC_SUPABASE_PUBLISHABLE_KEY no arquivo <code>.env</code> do site e gere o build novamente para carregar as cidades.</p><p>Não utilize a chave <code>service_role</code> neste aplicativo.</p></div>`;
  showManager();notify("Falta configurar a URL e a chave publicável do Supabase.","warning");return;
 }
 db=window.supabase.createClient(cfg.url,cfg.anonKey);
 db.auth.getSession().then(({data,error})=>{if(error)notify(friendlyDbError(error),"error");session=data?.session||null;refreshAdminAndLoad()});
 db.auth.onAuthStateChange((_event,newSession)=>{const changed=(session?.user?.id||null)!==(newSession?.user?.id||null);session=newSession;if(changed)refreshAdminAndLoad()});
}
async function refreshAdminAndLoad(){
 const previous=isAdmin;
 isAdmin=!!session?.user?.id&&session.user.id===ADMIN_UID;
 if(isAdmin&&db){
  const {data,error}=await db.rpc("is_system_admin");
  if(error||data!==true)isAdmin=false;
 }
 renderAccessHeader();
 if(previous!==isAdmin)notify(isAdmin?"Acesso administrativo liberado.":"Modo público: edição bloqueada.",isAdmin?"success":"info");
 await loadRemoteWorld();
}
async function loadRemoteWorld(){
 if(!db)return;
 try{
  const [{data:cities,error:ce},{data:states,error:se}]=await Promise.all([
   db.from("cities").select("*").order("name"),
   db.from("city_app_states").select("city_id,state,active_tab")
  ]);
  if(ce)throw ce;if(se)throw se;
  // Migração assistida: se o banco estiver vazio, importa o backup local
  // somente após autenticação do administrador.
  if((cities||[]).length===0&&isAdmin){
   try{
    const raw=localStorage.getItem(KEY);
    const legacy=raw?JSON.parse(raw):null;
    if(Array.isArray(legacy?.cities)&&legacy.cities.length){
     WORLD={cities:legacy.cities.map(c=>({...c,id:/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(c.id)?c.id:uid(),current:normalizeState(c.current),history:c.history||{}})),activeCityId:legacy.activeCityId||null};
     if(!activeCity())WORLD.activeCityId=WORLD.cities[0]?.id||null;
     await persistAllCities();
     notify("Dados locais encontrados e migrados para o Supabase.","success");
     return await loadRemoteWorld();
    }
   }catch(migrationError){notify("Não foi possível migrar automaticamente os dados locais. Exporte um backup JSON antes de continuar.","warning")}
  }
  const byId=new Map((states||[]).map(x=>[x.city_id,x]));
  WORLD.cities=(cities||[]).map(row=>{
   const saved=byId.get(row.id)?.state||{};
   const current=normalizeState(saved.current||saved.state||{});
   current.nome=row.name;current.regiao=row.region||"";current.gov=row.government||current.gov;
   current.ano=row.calendar_year;current.mes=row.calendar_month;current.pop=Number(row.population);current.tab=byId.get(row.id)?.active_tab||current.tab||"mes";
   current.capm=Number(row.manual_capacity);current.tes=Number(row.treasury);current.imp=row.tax_level;
   current.mimp=row.tax_months;current.grupo=row.group_level;current.juros=Number(row.interest_cost);
   current.vass=row.vassal_tax;current.outros=Number(row.other_income);current.pau=row.administration_points;
   current.rod=row.turn_order;current.sd=row.deficit_streak;current.ss=row.surplus_streak;
   current.popAnnualMods=Number(row.annual_population_modifier);current.epidemiaPendente=row.pending_epidemic;
   current.popCampaign=row.population_campaign||current.popCampaign;current.notes=row.notes||"";
   return {id:row.id,name:row.name,region:row.region||"",startYear:row.start_year,startMonth:row.start_month,current,history:saved.history||{}};
  });
  WORLD.activeCityId=WORLD.cities.some(c=>c.id===WORLD.activeCityId)?WORLD.activeCityId:(WORLD.cities[0]?.id||null);
  if(WORLD.activeCityId){const c=activeCity();S=normalizeState(c.current);openCity(WORLD.activeCityId)}else{S=def();showManager()}
  renderAccessHeader();
 }catch(err){notify(friendlyDbError(err),"error");document.getElementById("app").innerHTML=`<div class="acard"><h2>Não foi possível carregar as cidades</h2><p>${esc(friendlyDbError(err))}</p><button onclick="location.reload()">Tentar novamente</button></div>`}
}
function cityPayload(c){
 const x=c.current||def();
 return {id:c.id,owner_id:ADMIN_UID,name:c.name||x.nome||"Cidade sem nome",region:c.region||x.regiao||"",government:x.gov||"",calendar_year:n(x.ano)||1496,calendar_month:n(x.mes)||1,start_year:n(c.startYear)||n(x.ano)||1496,start_month:n(c.startMonth)||n(x.mes)||1,population:Math.max(0,n(x.pop)),manual_capacity:Math.max(0,n(x.capm)),treasury:n(x.tes),tax_level:Math.min(4,Math.max(0,n(x.imp))),tax_months:Math.max(0,n(x.mimp)),group_level:Math.max(1,n(x.grupo)||1),interest_cost:n(x.juros),vassal_tax:!!x.vass,other_income:n(x.outros),administration_points:Math.max(0,n(x.pau)),turn_order:x.rod||"",deficit_streak:Math.max(0,n(x.sd)),surplus_streak:Math.max(0,n(x.ss)),annual_population_modifier:n(x.popAnnualMods),pending_epidemic:!!x.epidemiaPendente,population_campaign:x.popCampaign||null,notes:x.notes||""};
}
function persistWorld(){
 if(!db||!isAdmin)return;
 const c=activeCity();if(!c)return;
 c.current=S;c.name=S.nome||c.name;c.region=S.regiao||"";
 clearTimeout(saveTimer);
 $("saved").textContent="salvando…";
 saveTimer=setTimeout(()=>{
  saveInFlight=saveInFlight.then(async()=>{
   const {error:e1}=await db.from("cities").upsert(cityPayload(c),{onConflict:"id"});
   if(e1)throw e1;
   const {error:e2}=await db.from("city_app_states").upsert({city_id:c.id,schema_version:2,state:{current:c.current,history:c.history||{}},active_tab:c.current.tab||"mes",saved_at:new Date().toISOString()},{onConflict:"city_id"});
   if(e2)throw e2;
   const el=$("saved");if(el)el.textContent="salvo na nuvem "+new Date().toLocaleTimeString("pt-BR");
  }).catch(err=>{const el=$("saved");if(el)el.textContent="erro ao salvar";notify(friendlyDbError(err),"error")});
 },450);
}
const save=()=>persistWorld();

const uid=()=>crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&3|8)).toString(16)});
const recordName=x=>[x?.nome,x?.name,x?.factionName,x?.faction,x?.powerName,x?.power].map(v=>String(v??"").trim()).find(Boolean)||"";
const normalizeState=x=>{const d=def(),v=Object.assign(d,x||{});v.ano=Math.max(1,n(v.ano)||1496);v.mes=Math.min(12,Math.max(1,n(v.mes)||1));v.ind=Array.isArray(v.ind)?v.ind:d.ind;v.pct=Array.isArray(v.pct)?v.pct:d.pct;
v.specFocus=Array.isArray(v.specFocus)?v.specFocus:(Array.isArray(v.esp)?v.esp:[]);
v.specs=Array.isArray(v.specs)?v.specs:[];
v.specTrack=v.specTrack&&typeof v.specTrack==="object"?v.specTrack:{};
v.specAcquiredAt=v.specAcquiredAt&&typeof v.specAcquiredAt==="object"?v.specAcquiredAt:{};
v.specAnnual=v.specAnnual&&typeof v.specAnnual==="object"?v.specAnnual:{};
v.deteriorated=v.deteriorated&&typeof v.deteriorated==="object"?v.deteriorated:{};
v.passiveQueue=Array.isArray(v.passiveQueue)?v.passiveQueue:[0,0,0,0,0,0,0];
v.fundingStreak=Array.isArray(v.fundingStreak)?v.fundingStreak:[0,0,0,0,0,0];
v.eventHistory=Array.isArray(v.eventHistory)?v.eventHistory:[];v.bldSites=Array.isArray(v.bldSites)?v.bldSites:[];v.fac=Array.isArray(v.fac)?v.fac.map(f=>({...f,nome:recordName(f)})):[];v.pot=Array.isArray(v.pot)?v.pot.map(f=>({...f,nome:recordName(f)})):[];v.policyProgress=v.policyProgress||{};v.temporary=v.temporary||{};v.dist=Array.isArray(v.dist)?v.dist.map(d=>({...d,id:d.id||uid()})):[];v.popAnnualMods=n(v.popAnnualMods);

return v};
function loadWorld(){}
function activeCity(){return WORLD.cities.find(c=>c.id===WORLD.activeCityId)||null}
function openCity(id){const c=WORLD.cities.find(x=>x.id===id);if(!c)return;WORLD.activeCityId=id;S=normalizeState(c.current);if(!S.dist.length){S.dist=[{id:uid(),nome:"Centro",pop:Math.max(0,n(S.pop)),cap:Math.max(0,n(S.capm)||n(S.pop)),c:3,fac:""}]}S.tab=S.tab||"mes";if(S.tab==="obras")S.tab="politica";persistWorld();$("dash").hidden=false;$("city-manager").hidden=true;$("app").hidden=false;$("nav").hidden=false;$("city-context").hidden=false;build();calc();showEv();updateCityContext();renderAccessHeader()}
function showManager(){
 const dm=$("city-manager");if(!dm)return;
 $("dash").hidden=true;$("app").hidden=true;$("nav").hidden=true;$("city-context").hidden=true;dm.hidden=false;
 const cities=[...WORLD.cities].sort((a,b)=>(a.name||"").localeCompare(b.name||"","pt-BR",{sensitivity:"base"}));
 dm.innerHTML=`<div class="city-modal"><div class="manager-head"><span class="eyebrow">DOMÍNIOS URBANOS</span><h2>Conheça as cidades</h2><p class="hint">${isAdmin?"Selecione uma cidade para administrar seu domínio.":"Consulte publicamente os domínios registrados na campanha."}</p>${isAdmin?'<button data-act="new-city">＋ Cadastrar cidade</button>':''}</div><div class="city-grid">${cities.map(c=>`<article class="city-card"><button class="city-select" data-open-city="${c.id}"><span class="city-glyph">◈</span><b>${esc(c.name||"Cidade sem nome")}</b><small>${esc(c.region||"Região não definida")}</small><small>${fm(c.current.pop)} habitantes</small><small>${c.current.mes}/${c.current.ano} · Tesouro ${fm(c.current.tes)} gp</small></button>${isAdmin?`<div class="city-actions"><button class="sm" data-export-city="${c.id}">Exportar</button><button class="sm" data-edit-city="${c.id}">Editar</button><button class="sm danger" data-delete-city="${c.id}">Excluir</button></div>`:''}</article>`).join("")||`<p class="hint">${isAdmin?"Nenhuma cidade cadastrada. Crie a primeira cidade para começar.":"Ainda não há cidades públicas cadastradas."}</p>`}</div><div id="city-form"></div></div>`;
 applyReadOnly();
}
function updateCityContext(){const c=activeCity();if(!c)return;const el=$("city-context");if(el)el.innerHTML=`<button data-act="manager">← Todas as cidades</button><strong>${esc(c.name)}</strong><span>${S.mes}/${S.ano}</span><button data-act="history">Histórico</button>`}

const gp=k=>k.split(".").reduce((o,p)=>o?.[p],S),sp=(k,v)=>{const a=k.split("."),l=a.pop();a.reduce((o,p)=>o[p],S)[l]=v};
const F=(l,k,t="number",x="",w="")=>`<label class="f ${w}">${l}<input data-k="${k}" type="${t}" ${x}></label>`;
const SEL=(l,k,o,w="")=>`<label class="f ${w}">${l}<select data-k="${k}">${o.map((x,i)=>`<option value="${i}">${x}</option>`).join("")}</select></label>`;
const K=(l,id,c="")=>`<div class="k ${c}"><span>${l}</span><b id="${id}">—</b></div>`;
const TABS=[["mes","Visão geral"],["cidade","Cidade"],["dinheiro","Economia"],["politica","Ações"],["relacoes","Relações"],["crises","Crises"],["historico","Histórico"]];
const TAB={guia:"mes",ev:"mes",ciclo:"mes",ident:"cidade",ind:"cidade",dist:"cidade",eco:"dinheiro",orc:"dinheiro",cons:"politica",acoes:"politica",soc:"relacoes",pat:"relacoes",crises:"crises",historico:"historico"};
function showTab(t){S.tab=t;document.querySelectorAll(".sec").forEach(e=>e.hidden=e.dataset.tab!==t);document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));if(t==="historico")renderHistory();save()}
const sec=(id,eb,t,h,b)=>`<section class="sec" id="${id}" data-tab="${TAB[id]}"><h2><small>${eb}</small>${t}</h2><p class="hint">${h}</p>${b}</section>`;
const AT=["30 gp/milheiro · CAR CD 12 · Conf +1. Troca dinheiro por legitimidade.","Imposto Baixo por até 3 meses · população +1%/mês · Prosp +1 no fim.","40 gp/milheiro · INT CD 15 · +50 gp/milheiro e Prosp +1.","20 gp/milheiro · SAB CD 15 · Corrupção −1; se falhar, Estab −1.","Grátis · CAR CD 15 · mão de obra +50% por 2 meses; se falhar, Conf −1.","Grátis · INT CD 12 · +100 gp/milheiro; sempre Corr +1 e Conf −1.","30 gp/milheiro por mês · SAB CD 15 · epidemia perde um nível; Prosp −1.","Grátis · CAR CD 12 · Seg +1 por até 3 meses; Conf −1.","50 gp/milheiro · INT CD 12 · cancela um evento de abastecimento.","50 gp/milheiro · aventura dos personagens · recompensa em materiais, gp ou aliança."];
const COLS={dist:[["nome","Distrito"],["pop","População","number"],["cap","Cap. nominal","number"],["c","Condição","number",COND.map(c=>c[0])],["fac","Facção designada"]],
fac:[["nome","Facção"],["rel","Relacionamento","number",REL],["inf","Influência 0–5","number"],["int","Interesses"]],
pot:[["nome","Potência"],["poder","Poder 1–5","number"],["rel","Relacionamento","number",REL],["trat","Tratados"],["venc","Vencimento"]],
pat:[["pers","Personagem"],["area","Área","number",AREAS.map(a=>a[1])],["ap","Aporte no trimestre (gp)","number"],["ate","Patronato até"]],
pol:[["nome","Política / crise"],["custo","Custo"],["prazo","Prazo"],["resp","Responsável"],["sit","Situação"]]};
const ADD={dist:{nome:"",pop:0,cap:0,c:3,fac:""},fac:{nome:"",rel:0,inf:0,int:""},pot:{nome:"",poder:1,rel:0,trat:"",venc:""},pat:{pers:"",area:0,ap:0,ate:""},pol:{nome:"",custo:"",prazo:"",resp:"",sit:""}};
const LIST=(l,x="")=>`<div class="tw"><table><thead><tr>${COLS[l].map(c=>`<th>${c[1]}</th>`).join("")}<th></th></tr></thead><tbody id="L-${l}"></tbody></table></div><p><button data-add="${l}">+ Adicionar</button> ${x}</p>`;
const cell=(l,i,[k,,t,o],v)=>{const a=`data-l="${l}" data-i="${i}" data-c="${k}"`;if(l==="dist"&&k==="fac"){const opts=[...new Set((S.fac||[]).map(f=>f.nome).filter(Boolean))];return`<select ${a}><option value="">Sem facção designada</option>${opts.map(name=>`<option value="${esc(name)}" ${name===v?"selected":""}>${esc(name)}</option>`).join("")}${v&&!opts.includes(v)?`<option value="${esc(v)}" selected>${esc(v)} (não cadastrada)</option>`:""}</select>`}if(o)return`<select ${a}>${o.map((x,j)=>{const val=Array.isArray(x)?x[0]:j;return`<option value="${val}" ${val==v?"selected":""}>${Array.isArray(x)?x[1]:x}</option>`}).join("")}</select>`;return`<input ${a} type="${t||"text"}" value="${esc(v??"")}">`};
const rows=l=>{$("L-"+l).innerHTML=S[l].map((r,i)=>`<tr>${COLS[l].map(c=>`<td>${cell(l,i,c,r[c[0]])}</td>`).join("")}<td><button class="sm" data-del="${l}.${i}" aria-label="Remover">✕</button></td></tr>`).join("")||`<tr><td colspan="9" class="hint">Nada registrado.</td></tr>`};
const catSel=id=>`<select id="${id}">${CAT.map(c=>`<optgroup label="${c[0]}">${c[1].map(b=>`<option>${b[0]}</option>`).join("")}</optgroup>`).join("")}</select>`;
function diplomaticCost(type){return ["war","embargo"].includes(type)?2:1}
function renderDiplomaticActions(){
 const action=$("dipl-action"),target=$("dipl-target");if(!action||!target)return;
 const type=action.value,fac=type.startsWith("fac-"),items=fac?S.fac:S.pot;
 target.innerHTML=`<option value="">Selecione…</option>`+(items||[]).map((x,i)=>{const name=recordName(x);return `<option value="${i}" ${name?"":"disabled"}>${esc(name||"Facção/potência sem nome — corrija o cadastro")}</option>`}).join("");
 const info={"fac-neg":"Negociação prevista no §10. Custo operacional de 1 PA para registrar e conduzir a negociação.","fac-conflict":"Disputa de influência entre facções (§10): teste oposto ou resolução por aventura. 1 PA.","ext-neg":"Negociação diplomática (§11.2): Teste de Administração; CD ajustada por relacionamento, interesses e financiamento. 1 PA.",treaty:"Tratados (§11.3): exigem consentimento das partes e votação prevista no estatuto. 1 PA para negociar/firmar ou renovar.",alliance:"Aliança: negociação diplomática (§11.2), sujeita aos interesses e consentimento da potência. 1 PA.",trade:"Acordo comercial: negociação diplomática (§11.2), sujeito aos interesses e consentimento da potência. 1 PA.",war:"Declarar guerra (§11.4): matéria protegida e maioria qualificada quando houver conselho. 2 PA.",embargo:"Declarar embargo/bloqueio comercial (§11.4). 2 PA; alvo perde 25% da receita enquanto durar."};
 $("dipl-info").textContent=`Custo: ${diplomaticCost(type)} PA. ${info[type]||""}`;
 const log=$("diplomatic-log");if(log)log.innerHTML=(S.diplomaticActions||[]).map(a=>`<div><b>${esc(a.action)}</b> · ${esc(a.target)} · ${a.pa} PA · ${a.month}/${a.year}<br>${esc(a.purpose||"")}${a.result?`<br>Resultado: ${esc(a.result)}`:""}</div>`).join("")||"Nenhuma ação diplomática registrada.";
 renderAnnualAgenda();
}
function renderAnnualAgenda(){
 const due=(S.pot||[]).filter(p=>String(p.trat||"").trim()&&(!p.venc||Number.parseInt(p.venc,10)<=S.ano));
 const html=S.mes===1?`<div class="acard annual-card"><div class="ah"><h3>Agenda anual · ${S.ano}</h3><span class="badge">Início do ano</span></div><p>Revise os compromissos anuais antes de avançar o ciclo.</p><ul><li><b>Tratados a renovar:</b> ${due.length?due.map(p=>esc(p.nome)).join(", "):"nenhum vencimento registrado"}.</li><li>Revisar patronatos, aportes e benefícios anuais.</li><li>Confirmar especializações reconhecidas na revisão do ano anterior.</li><li>Planejar novas negociações, alianças e acordos comerciais.</li></ul><p class="hint">Tratados duram 1 ano e são renovados se Relacionamento for 0 ou maior e as obrigações estiverem em dia (§11.3). A renovação exige consentimento das partes.</p></div>`:"";
 ["annual-agenda-overview","annual-agenda-actions"].forEach(id=>{const el=$(id);if(el)el.innerHTML=html});
}
function build(){$("nav").innerHTML=TABS.map(s=>`<button data-tab="${s[0]}">${s[1]}</button>`).join("");
$("app").innerHTML=
sec("ident","§19 · Ficha","Identificação","Preencha os dados básicos da cidade. A população total e a capacidade são calculadas automaticamente pelos distritos cadastrados na seção Cidade.",`<div class="grid">${F("Nome","nome","text")}${F("Região","regiao","text")}${F("Ano atual","ano","number",'min="1"')}${F("Mês atual (1–12)","mes","number",'min="1" max="12"')}${F("Governo e governante","gov","text","","wide")}${F("População total (calculada pelos distritos)","pop","number",'min="0"')}${F("Tesouro (gp)","tes")}${SEL("Nível de imposto","imp",IMP.map(i=>`${i[0]} (${i[1]>0?"+":""}${i[1]}%)`))}${F("PA usados neste mês","pau","number",'min="0"')}${F("Nível médio do grupo (ajusta as CDs)","grupo","number",'min="1" max="20"')}</div><div id="specialization-panel" class="specialization-panel-right"></div><details class="adv"><summary>Opções avançadas (dívidas, vassalagem e modificadores…)</summary><div class="grid">${F("Meses seguidos neste imposto","mimp","number",'min="0"')}${F("Juros de dívidas (gp/mês)","juros","number",'min="0"')}<label class="f">Vassalagem (tributo 10%)<input type="checkbox" data-k="vass"></label>${F("Outros modificadores de receita (%)","outros")}${F("Modificador populacional anual (%)","popAnnualMods")}${F("Rodízio de testes (quem já rolou)","rod","text","","wide")}</div></details><details class="adv" open><summary>Resumo da cidade</summary><div class="out">${K("Categoria","o-cat")}${K("Teto de bônus de construções","o-teto")}${K("Milheiros","o-m")}${K("Capacidade efetiva","o-cap")}${K("Ocupação","o-ocu","hl")}${K("Crescimento populacional anual estimado","o-pop-rate")}${K("PA por ciclo","o-pa")}${K("Mão de obra (20/milheiro)","o-mo")}${K("Reserva mínima do Tesouro","o-res")}${K("Ajuste de CD pelo nível","o-adj")}${K("Dívidas","o-div")}</div></details><div id="m-ident"></div>`)+
sec("ind","§3 · Indicadores","Os sete indicadores","A saúde da cidade, de 0 a 20. A barra verde é bom, a vermelha é crítico. Cada cartão diz o que o valor atual causa. Corrupção é o contrário: quanto menor, melhor.",`<div class="inds">${IND.map((t,i)=>`<div class="ind"><h4>${t}</h4><div class="row"><button class="sm" data-ind="${i}:-1">−</button><input type="number" min="0" max="20" data-k="ind.${i}"><button class="sm" data-ind="${i}:1">+</button></div><div class="meter"><i id="im-${i}"></i></div><p class="al"><span class="tag" id="il-${i}"></span></p><p class="hint" id="ie-${i}"></p></div>`).join("")}</div>`)+
sec("eco","§5 · Economia","Receita do mês","Calculada com construções (cobertura), indicadores, imposto e eficiência de arrecadação.",`<div class="out">${K("Receita base (5.000 gp × milheiros)","e-base")}${K("Bônus de construções","e-bonus")}${K("Receita potencial","e-pot")}${K("Modificadores (indicadores, imposto, outros)","e-mod")}${K("Receita ajustada","e-adj")}${K("Eficiência de arrecadação","e-ef")}${K("Receita efetiva","e-eff","hl")}${K("Juros + tributo de vassalagem","e-desc")}${K("Receita distribuível","e-dist","hl")}</div>`)+
sec("orc","§5.3 · Orçamento","Orçamento e financiamento das áreas","Planejamento (0 PA) vale para o mês seguinte. A soma das áreas + Saldo livre deve ser 100%.",`<p><button data-pre="18,12,16,14,10,10">Equilibrado</button> <button data-pre="18,18,14,12,10,10">Mobilização</button> <button data-pre="14,9,12,10,8,8">Austeridade</button></p><div class="msg"><b>Como funciona:</b> a receita do mês (<b id="a-rec">—</b>) é dividida entre 6 áreas. O que não for dado a nenhuma área vira <b>Saldo livre</b>: é o dinheiro que vai para o Tesouro, para você construir. Dar mais a uma área = tirar de outra (ou do Saldo livre). A marca dourada no meio da barra é o valor de referência: acima dela, a área ganha bônus; abaixo, penalidade.</div><div class="acards">${AREAS.map((a,i)=>`<div class="acard"><div class="ah"><h4>${a[1]}</h4><span class="hint">protege: ${a[3]}</span></div><div class="ar"><input type="range" min="0" max="${a[2]*2.5}" step="0.5" data-k="pct.${i}"><input type="number" step="0.5" min="0" data-k="pct.${i}"><b>%</b></div><div class="meter"><i id="a-f${i}"></i><u></u></div><p class="al"><b id="a-v${i}"></b> gp/mês · <span id="a-n${i}"></span> <span class="hint">(referência ${a[2]}%)</span></p><p class="hint" id="a-t${i}"></p><p class="hint" id="a-ev${i}"></p><details class="adv"><summary>Detalhes</summary><p class="hint">Bônus nos testes: <b id="a-b${i}"></b> · Mod. evento: <b id="a-m${i}"></b> · Manutenção + políticas mensais: <b id="a-mt${i}"></b></p><label class="f">Meses seguidos neste nível<input type="number" min="0" data-k="ms.${i}"></label></details></div>`).join("")}</div><div class="acard free"><div class="ah"><h4>Saldo livre → Tesouro</h4></div><p class="al"><b id="a-lv"></b> gp/mês · <b id="a-lp"></b> da receita</p><div class="meter"><i id="a-tot"></i></div><p class="hint">Distribuído às áreas: <b id="a-sum"></b></p></div><div id="m-orc"></div><div class="out">${K("Saldo livre","b-sl")}${K("Ganhos extraordinários","b-g")}${K("Gastos emergenciais","b-e")}${K("Variação operacional","b-op","hl")}${K("Investimentos do mês (já descontados)","b-inv")}${K("Tesouro após fechar","b-tes")}</div><div class="grid" style="margin-top:12px">${F("Ganhos extraordinários (gp)","ganhos")}${F("Gastos emergenciais (gp)","gastos")}${F("Investimentos do mês (gp, informativo)","inv")}</div>`)+
sec("cons","§6 · Construções","Construções e obras","Escolha uma construção para ver o custo e o que ela faz. \"Já existente\" só registra; \"Iniciar obra\" gasta do Tesouro. Cidade maior precisa de mais unidades para o bônus cheio.",`<div class="construction-entry"><label class="f">Construção${catSel("c-sel")}</label><label class="f">Distrito de instalação<select id="c-district-select"></select></label><button data-act="have">+ Já existente</button><button data-act="start">Iniciar obra (1 PA)</button></div><div class="msg" id="c-info"></div><div id="m-cons"></div><div class="acard district-workshop"><h3>Reconstrução e melhoria de distritos</h3><p class="hint">Recupere um distrito por etapas ou eleve sua infraestrutura ao próximo Tier. Custos por 1.000 de capacidade nominal, conforme §6.4.</p><div class="row"><label class="f">Distrito<select id="district-work-select"></select></label><button data-act="district-upgrade" id="district-upgrade-btn">Iniciar reconstrução</button></div><div id="district-work-info" class="msg"></div></div><h3>Construções da cidade</h3><div class="acards" id="bld"></div><h3>Obras em andamento</h3><div class="acards" id="proj"></div>`)+
sec("dist","§6.1 · Distritos","Distritos e população","Cadastre os distritos da cidade. A população total e a capacidade máxima são calculadas automaticamente pela soma dos distritos, ajustada pela condição de cada um. É obrigatório manter ao menos um distrito.",`<div class="district-summary out">${K("População total","district-pop")}${K("Capacidade máxima","district-cap")}${K("Ocupação","district-occupancy")}</div>${LIST("dist")}`)+
sec("guia","Comece aqui","Passo a passo do mês","Siga a ordem. Cada passo diz onde clicar; os números do painel no topo se atualizam sozinhos.",`<div class="annual-agenda" id="annual-agenda-overview"></div><ol class="steps"><li><b>Veja o dinheiro.</b> A receita distribuível deste mês é <b id="g-dist">—</b> (detalhes na aba Dinheiro).</li><li><b>Registre o evento.</b> Escolha manualmente o evento e a intensidade definidos pelo Mestre.</li><li><b>Decida com seus PA.</b> Restam <b id="g-pa">—</b>. <button class="sm" data-tab="politica">Iniciar obra</button> <button class="sm" data-tab="politica">Usar ação ou facção</button></li><li><b>Feche o mês.</b> Botão "Fechar mês" no fim desta aba: o Tesouro é atualizado e as obras avançam.</li><li><b>Planeje o próximo.</b> <button class="sm" data-tab="dinheiro">Ajustar orçamento e imposto</button></li></ol><p class="hint">Primeira vez? Preencha a aba <b>Cidade</b> (população, Tesouro, indicadores) e depois volte aqui.</p>`)+sec("ev","§13 · Eventos","Evento mensal","Registre manualmente o evento e sua intensidade conforme a decisão do Mestre. O sistema não rola dados nem determina o acontecimento.",`<div class="grid"><label class="f">Evento<select id="ev-sel"><option value="">Selecione…</option></select></label><label class="f">Intensidade<select id="ev-tier"><option value="0">Pequeno</option><option value="1">Moderado</option><option value="2">Grave / Grande</option></select></label><label class="f">Resolução<select id="ev-result"><option value="none">Não enfrentado / falha</option><option value="success">Sucesso</option><option value="extra">Sucesso extraordinário (+10)</option></select></label></div><p class="hint" id="ev-set-note"></p><p><button data-act="set-event">Registrar evento</button></p><div id="ev-out"></div><details class="adv" id="luskan-notes" hidden><summary>Particularidades de Luskan (§13.5)</summary><div class="hint" style="margin-top:12px;line-height:1.65"><p><b>Conclave Belladonna.</b> A condição vampírica, isoladamente, não prova vínculo institucional com o Conclave: apure identidade, vínculo, circunstâncias e evidências. A responsabilidade depende de vínculo institucional ou de pessoa sob sua autoridade, nos termos do Acordo de Cooperação.</p><p><b>Consentimento e alimentação.</b> Concordância sob encantamento, dominação ou controle mágico não torna o doador voluntário; havendo suspeita, investigue e trate como possível violação. Recusar verificação mágica não é, por si só, prova de culpa.</p><p><b>Captura e encaminhamento.</b> O regime transitório não autoriza entregar qualquer suspeito: valem só as hipóteses taxativas do Acordo, com Registro Individual de Captura e Destinação que acompanha a pessoa e é atualizado. Termina quando houver autoridade judicial penal competente.</p><p><b>Competência e instalações.</b> Conflitos entre Administração e Conclave seguem as áreas de atuação, as instalações de acesso restrito e os procedimentos de ingresso do Acordo. Mudanças em áreas, autonomia, Conselho, garantias, obrigações essenciais, protocolo de alimentação ou extensão a novos estabelecimentos exigem concordância expressa de ambas as Partes.</p><p><b>Crises derivadas.</b> Um evento não resolvido pode virar crise se a ameaça persistir ou crescer; a decisão é do Mestre (use o botão do painel do evento). Usa as regras do §14, sem penalidade duplicada.</p></div></details><div id="ev-hist-wrap" hidden><h3>Registro de eventos (Luskan)</h3><div class="log" id="ev-history"></div></div>`)+
sec("soc","§10–11 · Política","Facções e potências externas","Cadastre os grupos que atuam na cidade e as potências com influência externa. As facções cadastradas também ficam disponíveis para designação nos distritos.",`<h3>Facções</h3>${LIST("fac")}<h3>Potências externas e tratados</h3>${LIST("pot")}`)+
sec("pat","§5.3 · §7 · Patronos","Patronos e aportes","Acompanhe os patronos, suas áreas de apoio e os aportes realizados no trimestre.",`<h3>Patronos e aportes pessoais</h3>${LIST("pat")}`)+
sec("crises","§12 · Administração","Crises e políticas ativas","Acompanhe situações que exigem resposta e programas contínuos em vigor. Novas políticas são iniciadas pela página Ações.",`<h3>Registro de crises e políticas em andamento</h3>${LIST("pol")}`)+
 sec("acoes","§8–11 · Administração","Ações e decisões","Todas as decisões que consomem Pontos de Administração (PA), incluindo ações administrativas, facções e diplomacia externa. Os custos seguem o documento; negociações com facções usam 1 PA como ação administrativa.",`<div class="annual-agenda" id="annual-agenda-actions"></div><h3>Mobilização política e diplomática</h3><div class="grid"><label class="f">Ação<select id="dipl-action"><option value="fac-neg">Negociar com uma facção · 1 PA</option><option value="fac-conflict">Intervir em conflito entre facções · 1 PA</option><option value="ext-neg">Negociar com potência externa · 1 PA</option><option value="treaty">Firmar / renovar tratado · 1 PA</option><option value="alliance">Negociar aliança · 1 PA</option><option value="trade">Negociar acordo comercial · 1 PA</option><option value="war">Declarar guerra · 2 PA</option><option value="embargo">Declarar embargo / bloqueio · 2 PA</option></select></label><label class="f">Facção / potência<select id="dipl-target"><option value="">Selecione…</option></select></label><label class="f wide">Objetivo / termos<input id="dipl-purpose" placeholder="O que a administração pretende obter ou oferecer?"></label><label class="f wide">Resultado / observações<input id="dipl-result" placeholder="Preencha após a resolução pelo Mestre (opcional)"></label></div><p><button data-act="diplomatic">Registrar ação e gastar PA</button></p><div class="msg" id="dipl-info">Selecione a ação para consultar seu custo em PA.</div><h3>Registro de ações diplomáticas e políticas</h3><div id="diplomatic-log" class="log"></div><h3>Iniciar política</h3><p class="hint">Programas contínuos que consomem orçamento e PA.</p><div class="row"><select id="p-sel">${POL.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join("")}</select><button data-act="pol">Iniciar política · 1 PA</button></div><div class="acards">${ACOES.map((a,i)=>`<div class="acard"><div class="ah"><h4>${a}</h4></div><p class="hint">${AT[i]}</p>${i===1?`<button data-act="attraction">Iniciar campanha de atração · 1 PA</button>`:`<label class="f" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" data-a="${a}" data-f="u">Usada neste trimestre · 1 PA</label>`}<input placeholder="Resultado (opcional)" data-a="${a}" data-f="r"></div>`).join("")}</div>`)+
sec("ciclo","§2.2 · Ciclo","Fechamento do mês","Fechar: atualiza o Tesouro, aplica os gatilhos mensais, avança obras e executa revisões trimestrais e anuais quando cabíveis.",`<div class="out">${K("Mês / trimestre","c-mes")}${K("Meses seguidos de déficit","c-sd")}${K("Meses seguidos de superávit","c-ss")}</div><div class="msg" id="c-prev"></div><p><button data-act="close">Fechar mês</button></p><div id="m-ciclo"></div><h3>Histórico</h3><div class="log" id="log"></div>`)+
sec("historico","§20 · Arquivo","Histórico mensal","Cada fechamento gera um snapshot completo. Os registros anteriores são somente para consulta.",`<div class="row"><label class="f">Ano<select id="history-year"></select></label></div><div id="history-months" class="city-grid"></div><div id="history-detail"></div>`);
if(S.popCampaign?.started){const ab=document.querySelector('[data-act="attraction"]');if(ab){ab.dataset.act="stop-attraction";ab.textContent="Encerrar campanha antecipadamente";}}
sync();Object.keys(COLS).forEach(rows);renderSpecializations();renderDiplomaticActions();fillEventSelect();showTab(S.tab||"cidade")}
function sync(){document.querySelectorAll("[data-k]").forEach(e=>{const v=gp(e.dataset.k);e.type==="checkbox"?e.checked=!!v:e.value=v??""});document.querySelectorAll("[data-a]").forEach(e=>{const a=S.acoes[e.dataset.a]||{};e.type==="checkbox"?e.checked=!!a.u:e.value=a.r||""})}
const lab=(v,c)=>c?(v<=5?["Controlada",1]:v<=10?["Regular"]:v<=15?["Elevada",2]:["Capturado",2]):(v<=0?["Colapso",2]:v<=5?["Crítico",2]:v<=10?["Regular"]:v<=15?["Bom",1]:["Excelente",1]);
const lvl=r=>NIV.findIndex(x=>r<x[0]);
const ideal=(c,m)=>Math.max(1,Math.ceil([8,12,20,40][c<=5000?0:c<=25000?1:c<=100000?2:3]*m));
const cnt=k=>S.bld[k]||0,activeCnt=k=>Math.max(0,cnt(k)-n(S.deteriorated[k])),set=(id,t,c)=>{const e=$(id);if(e){e.textContent=t;e.className=c||""}};
let C={};
function calc(){if(S.dist.length){S.pop=S.dist.reduce((sum,d)=>sum+Math.max(0,n(d.pop)),0)}const pop=n(S.pop),m=pop/1000,I=S.ind.map(n),cat=CATEG.find(c=>pop<=c[0]),teto=cat[2];
let cap=S.dist.length?S.dist.reduce((s,d)=>s+n(d.cap)*COND[n(d.c)][1],0):n(S.capm);
const port=PORTUARIA.reduce((s,k)=>s+activeCnt(k)*CATALOG[k][3],0),best=[...PORTUARIA].reverse().find(k=>activeCnt(k)>0);let bonus=0;C.cov={};
for(const k in S.bld){const b=CATALOG[k],q=activeCnt(k);if(!b||q<=0)continue;let cv=q*b[3],rv=b[4];if(PORTUARIA.includes(k)){cv=port;if(k!==best)rv=0}const fr=b[3]&&m>0?Math.min(1,cv/m):0;C.cov[k]=fr;bonus+=rv*fr}
const activeSpecs=new Set(S.specs||[]);
if(activeSpecs.has("comercial"))bonus+=3;
if(activeSpecs.has("portuaria")&&port>0)bonus+=3*Math.min(1,port/Math.max(m,0.001));
bonus=Math.min(bonus,teto);const base=5000*m,pot=base*(1+bonus/100);
let mod=I[1]<=0?-30:I[1]<=5?-10:I[1]>=16?10:I[1]>=11?5:0;if(I[3]<=5)mod-=10;if(I[6]<=5)mod-=10;mod+=IMP[n(S.imp)][1]+n(S.outros);
const adj=pot*(1+mod/100),pct=S.pct.map(n),lv=pct.map((p,i)=>lvl(p/AREAS[i][2]));
const cr=I[4],corr=cr<=5?10:cr<=10?0:cr<=15?-5:cr<=19?-10:-20;
let ef=70+(activeCnt("Prefeitura")?10:0)+(lv[5]>=4?10:lv[5]==3?5:0)+(activeCnt("Casa de câmbio")||activeCnt("Alfândega")?5:0)+corr;ef=Math.max(0,Math.min(100,ef));
const eff=adj*ef/100,desc=n(S.juros)+(S.vass?eff*.1:0),dist=Math.max(0,eff-desc);
const sum=pct.reduce((a,b)=>a+b,0),sl=(100-sum)/100*dist,op=sl+n(S.ganhos)-n(S.gastos);
const pa=Math.min(6,3+(activeCnt("Secretaria especializada")?1:0)+(activeCnt("Casa de conselho")?1:0)+(activeCnt("Universidade")?1:0)),mo=Math.round(20*m),oc=cap>0?pop/cap:(pop>0?9:0);
const infraFactor=I[2]===0?1.25:I[2]<=5?1.10:1;
const mt=AREAS.map(a=>Object.keys(S.bld).reduce((s,k)=>{const b=CATALOG[k];if(!b||b[5]!==a[0])return s;const active=Math.max(0,cnt(k)-n(S.deteriorated[k]));const factor=I[2]>=16&&b[5]==="i"?.90:infraFactor;return s+active*b[1]*.01*factor},0));
const polCost=AREAS.map(a=>(S.pol||[]).filter(p=>p.active!==false).reduce((sum,p)=>{const defp=POL.find(x=>x[0]===p.nome);return sum+((p.area||defp?.[3])===a[0]?n(p.monthlyPerThousand!==undefined?p.monthlyPerThousand*m:(p.monthly??(defp?defp[2]*m:0))):0)},0));
const areaCost=mt.map((v,i)=>v+polCost[i]);
C={...C,m,cap,pa,mo,dist,op,sl,mt,polCost,areaCost,infraFactor,infraIndicator:I[2],adj:S.grupo<=4?0:S.grupo<=10?2:S.grupo<=16?4:5,lv,pct,sum,ef,res:.4*dist};
set("o-cat",cat[1]);set("o-teto","+"+teto+"%");set("o-m",m.toLocaleString("pt-BR"));set("o-cap",fm(cap)+(S.dist.length?" · calculada pelos distritos":" · capacidade manual"));const capInput=document.querySelector('[data-k="capm"]');if(capInput)capInput.disabled=true;const popInput=document.querySelector('[data-k="pop"]');if(popInput){popInput.disabled=true;popInput.title="Calculada automaticamente pela soma da população dos distritos."}set("district-pop",fm(pop));set("district-cap",fm(cap));set("district-occupancy",cap?(oc*100).toFixed(0)+"%":"—");set("o-ocu",cap?(oc*100).toFixed(0)+"% · "+(oc<=.8?"Confortável":oc<=1?"Elevada":oc<=1.2?"Sobrecarga":"Superlotação"):"defina a capacidade",oc>1.2?"neg":"");set("o-pop-rate",(annualPopulationRate()>=0?"+":"")+annualPopulationRate()+"% / ano");
set("o-pa",`${Math.max(0,pa-n(S.pau))} de ${pa}`,n(S.pau)>pa?"neg":"");set("o-mo",fm(mo));set("o-res",fm(C.res)+" gp");set("o-adj","+"+C.adj);set("o-div",fm(desc)+" gp/mês");
set("e-base",fm(base)+" gp");set("e-bonus","+"+bonus.toFixed(1)+"%");set("e-pot",fm(pot)+" gp");set("e-mod",(mod>0?"+":"")+mod+"%");set("e-adj",fm(adj)+" gp");set("e-ef",ef+"%");set("e-eff",fm(eff)+" gp");set("e-desc","− "+fm(desc)+" gp");set("e-dist",fm(dist)+" gp");
I.forEach((v,i)=>{const[t,f]=lab(v,i==4);set("il-"+i,t+" · "+v,"tag "+(f==2?"t-bad":f==1?"t-ok":""));const mm=$("im-"+i);if(mm){mm.style.width=v/20*100+"%";mm.className=f==2?"bad":f==1?"good":""}});
const IX=[["Continuidade do governo.","Desvantagem em testes de governança.","16+: repete 1 teste de ordem política por ciclo."],["Comércio e riqueza.","Receita −10% (−30% se 0).","11+: receita +5%; 16+: +10%."],["Qualidade das obras e vias.","Manutenção +10% (+25% se 0).","11+: +1 em testes de obras."],["Aprovação do governo.","Receita −10%; risco de revolta se 0.","11+: +1 em testes de cooperação popular."],["Desvio de recursos (alto é ruim).","16+: arrecadação −10 pontos.","0–5: arrecadação +10 pontos."],["Crimes e ameaças.","Desvantagem em testes de segurança.","11+: +1 em testes de segurança."],["Saneamento e doenças.","Receita −10%.","11+: +1 em testes sanitários."]];
I.forEach((v,i)=>{const c=i==4,bad=c?v>=16:v<=5,good=c?v<=5:v>=11;set("ie-"+i,IX[i][0]+" "+(bad?"⚠ "+IX[i][1]:good?"✓ "+IX[i][2]:"Sem efeito especial."))});
AREAS.forEach((a,i)=>{const val=pct[i]/100*dist,N=NIV[lv[i]];set("a-v"+i,fm(val));set("a-n"+i,N[1],"tag "+(lv[i]<=1?"t-bad":lv[i]>=3?"t-ok":""));set("a-b"+i,(N[2]>0?"+":"")+N[2]);set("a-m"+i,(N[3]>0?"+":"")+N[3]);set("a-mt"+i,`${fm(mt[i])} + ${fm(polCost[i])} gp`,areaCost[i]>val?"neg":"")});
set("a-lp",(100-sum).toFixed(1)+"%",sum>100?"neg":"");set("a-lv",fm(sl));set("a-rec",fm(dist)+" gp");set("a-sum",sum.toFixed(1)+"% de 100%",sum>100?"neg":"");
const tf=$("a-tot");if(tf){tf.style.width=Math.min(100,sum)+"%";tf.className=sum>100?"bad":""}
const TX=["Penalidade nos testes e o indicador piora com o tempo.","Penalidade nos testes e o indicador piora com o tempo.","Nível normal, sem bônus nem penalidade.","Bônus nos testes; custa mais do Saldo livre.","Bônus maior e o indicador melhora com o tempo.","Bônus máximo e o indicador melhora rápido."];
AREAS.forEach((a,i)=>{const f=$("a-f"+i);if(f){f.style.width=Math.min(100,pct[i]/a[2]*40)+"%";f.className=lv[i]<=1?"bad":lv[i]>=3?"good":""}set("a-t"+i,TX[lv[i]]);set("a-ev"+i,isLuskan()?"Eventos ligados (Luskan): "+(EVL.map((x,j)=>x.area===i?j+1:0).filter(Boolean).join(", ")||"nenhum"):"")});
$("m-orc").innerHTML=(sum>100?`<div class="msg bad">As áreas somam ${sum.toFixed(1)}%: acima de 100%.</div>`:"")+(areaCost.some((x,i)=>x>pct[i]/100*dist)?`<div class="msg bad">Manutenção e políticas excedem a verba em uma ou mais áreas. Realocar orçamento ou marcar manualmente as unidades que serão deterioradas; seus benefícios ficam suspensos até o reparo.</div>`:"");
set("b-sl",fm(sl)+" gp");set("b-g",fm(S.ganhos)+" gp");set("b-e",fm(S.gastos)+" gp");set("b-op",(op>=0?"+":"")+fm(op)+" gp · "+(op>0?"superávit":op<0?"déficit":"neutro"),op>0?"pos":op<0?"neg":"");set("b-inv",fm(S.inv)+" gp");set("b-tes",fm(n(S.tes)+op)+" gp",n(S.tes)+op<0?"neg":"");
$("m-ident").innerHTML=n(S.tes)<0?`<div class="msg bad">Tesouro negativo: a cidade está insolvente. Serviços e obras podem parar.</div>`:"";
set("c-mes",`${S.mes} · trim. ${Math.ceil(S.mes/3)}`);set("c-sd",S.sd,S.sd>=2?"neg":"");set("c-ss",S.ss,S.ss>=3?"pos":"");
set("c-prev",`Se fechar agora: entram ${fm(sl)} gp de Saldo livre${n(S.ganhos)?` + ${fm(S.ganhos)} de ganhos`:""}${n(S.gastos)?` e saem ${fm(S.gastos)} de gastos`:""}. O Tesouro vai de ${fm(S.tes)} para ${fm(n(S.tes)+op)} gp (${op>0?"superávit":op<0?"déficit":"neutro"}).`);const hasClosedMonth=Object.keys(activeCity()?.history||{}).length>0;set("s-tes",fm(S.tes)+" gp",n(S.tes)<0?"neg":"");set("s-dist",fm(hasClosedMonth?dist:0)+" gp");set("s-op",(hasClosedMonth&&op>0?"+":"")+fm(hasClosedMonth?op:0)+" gp",hasClosedMonth&&op>0?"pos":hasClosedMonth&&op<0?"neg":"");set("s-pa",`${Math.max(0,pa-n(S.pau))}/${pa}`);set("s-mes","Mês "+S.mes);set("g-dist",fm(dist)+" gp");set("g-pa",Math.max(0,pa-n(S.pau))+" de "+pa+" PA");
bldRows();projRows();info();renderConstructionDistrictSelect();renderDistrictWork();renderSpecializations();$("log").innerHTML=S.log.map(l=>`<div>${esc(l)}</div>`).join("")||"Sem registros.";save()}
function bldRows(){const m=C.m;const summary=`<div class="acard maintenance-card"><div class="maintenance-head"><h4>Manutenção mensal</h4><span class="hint">Infraestrutura: ${C.infraIndicator===0?"+25%":C.infraIndicator<=5?"+10%":C.infraIndicator>=16?"−10% na área":"sem modificador"}</span></div><p class="hint">Custo e verba disponível por área, incluindo construções operacionais e políticas ativas.</p><div class="maintenance-grid">${AREAS.map((a,i)=>`<div class="maintenance-row"><span>${a[1]}</span><b class="${C.areaCost[i]>C.pct[i]/100*C.dist?'neg':''}">${fm(C.areaCost[i])} <small>/ ${fm(C.pct[i]/100*C.dist)} gp</small></b></div>`).join("")}</div></div>`;$("bld").innerHTML=summary+Object.keys(S.bld).filter(k=>CATALOG[k]&&cnt(k)>0).map(k=>{const b=CATALOG[k],q=cnt(k),sites=(S.bldSites||[]).filter(x=>x.name===k),bad=Math.min(q,n(S.deteriorated[k])),active=q-bad,fr=C.cov[k]||0,need=b[3]?Math.max(0,Math.ceil(m/b[3])-active):0;return`<div class="acard"><div class="ah"><h4>${k}</h4><span class="hint">${b[6]}</span></div><div class="ar"><button class="sm" data-bq="${k}:-1">−</button><b>${q}</b> unidade(s)<button class="sm" data-bq="${k}:1">+</button><button class="sm" data-bq="${k}:-99" style="margin-left:auto">Remover</button></div>${b[3]?`<div class="meter"><i class="${fr>=1?"good":""}" style="width:${fr*100}%"></i></div><p class="al">Cobre ${(fr*100).toFixed(0)}% da população. ${fr>=1?"Cobertura completa ✓":`Faltam ${need} unidade(s) para o bônus cheio.`}</p>`:`<p class="hint">Vale para a cidade toda${b[6].includes("distrital")?" ou para o distrito designado":""}.</p>`}<p class="hint">Manutenção ativa: ${fm(active*b[1]*.01*(C.infraIndicator>=16&&b[5]==="i"?.90:C.infraFactor))} gp/mês · ${active} em funcionamento · ${bad} deteriorada(s)</p><p class="hint"><b>Localização:</b> ${sites.length?sites.map(x=>esc(x.districtName||"Distrito não definido")).join(" · "):"Não registrada (construção preexistente ou cadastro antigo)"}</p><div class="ar"><button class="sm" data-deteriorate="${encodeURIComponent(k)}:1" ${bad>=q?"disabled":""}>Marcar 1 deteriorada</button><button class="sm" data-deteriorate="${encodeURIComponent(k)}:-1" ${bad<=0?"disabled":""}>Registrar reparo concluído</button></div></div>`}).join("")||summary+`<p class="hint">Nenhuma construção ainda. Escolha uma acima.</p>`}
function renderConstructionDistrictSelect(){
 const sel=$("c-district-select");if(!sel)return;const previous=sel.value;
 sel.innerHTML=S.dist.map((d,i)=>`<option value="${esc(d.id||String(i))}">${esc(d.nome||`Distrito ${i+1}`)}</option>`).join("")||`<option value="">Nenhum distrito cadastrado</option>`;
 if(S.dist.some((d,i)=>(d.id||String(i))===previous))sel.value=previous;
}
function selectedConstructionDistrict(){const id=$("c-district-select")?.value||"";const d=S.dist.find((x,i)=>(x.id||String(i))===id);return d?{districtId:d.id||String(S.dist.indexOf(d)),districtName:d.nome||`Distrito ${S.dist.indexOf(d)+1}`}:{districtId:"",districtName:"Distrito não definido"}}
function renderDistrictWork(){
 const sel=$("district-work-select"),infoEl=$("district-work-info"),btn=$("district-upgrade-btn");
 if(!sel||!infoEl||!btn)return;
 const previous=sel.value;
 sel.innerHTML=S.dist.map((d,i)=>`<option value="${esc(d.id||String(i))}">${esc(d.nome||`Distrito ${i+1}`)} · ${COND[n(d.c)]?.[0]||"Condição inválida"}</option>`).join("")||`<option value="">Nenhum distrito cadastrado</option>`;
 if(S.dist.some((d,i)=>(d.id||String(i))===previous))sel.value=previous;
 const d=S.dist.find((x,i)=>(x.id||String(i))===sel.value);
 if(!d){infoEl.innerHTML="Cadastre um distrito na aba Cidade antes de iniciar uma reconstrução.";btn.disabled=true;return}
 const tier=n(d.c),next=DISTRICT_UPGRADES.find(x=>x.from===tier);
 if(!next){infoEl.innerHTML=`<b>${esc(d.nome||"Distrito")}</b> já está no Tier máximo: ${COND[5][0]}.`;btn.disabled=true;return}
 const capacity=Math.max(0,n(d.cap)),thousands=capacity/1000;
 const cost=Math.ceil(next.cost*thousands/5)*5;
 const idealWorkers=Math.max(1,Math.ceil(30*thousands));
 const minWorkers=Math.max(1,Math.ceil(8*thousands));
 const used=S.proj.reduce((sum,p)=>sum+(p.status==="suspended"?0:n(p.eq)),0),free=Math.max(0,C.mo-used),workers=Math.min(idealWorkers,free);
 const months=workers>0?Math.ceil(next.months*idealWorkers/workers):next.months;
 const pa=cost>=10000?2:1;
 const reasons=[];
 if(capacity<=0)reasons.push("Defina uma capacidade nominal maior que zero.");
 if(n(S.tes)<cost)reasons.push(`Tesouro insuficiente: faltam ${fm(cost-n(S.tes))} gp.`);
 if(workers<minWorkers)reasons.push(`Mão de obra insuficiente: ${free} disponível(is), mínimo ${minWorkers}.`);
 if(n(S.pau)+pa>C.pa)reasons.push(`PA insuficientes: a ação exige ${pa} PA.`);
 const occupied=S.proj.some(p=>p.kind==="district"&&p.districtId===(d.id||String(S.dist.indexOf(d))));
 if(occupied)reasons.push("Este distrito já possui uma etapa de reconstrução em andamento.");
 infoEl.innerHTML=`<b>${esc(d.nome||"Distrito")}: ${COND[tier][0]} → ${COND[next.to][0]}</b><br>Custo: <b>${fm(cost)} gp</b> (${fm(next.cost)} gp por 1.000 de capacidade) · Prazo-base: ${next.months} meses · Prazo com ${workers} trabalhador(es): <b>${months} mês(es)</b><br>Equipe ideal: ${idealWorkers} · mínima: ${minWorkers} · disponível: ${free}<br>Efeito ao concluir: ${next.effect}${reasons.length?`<br><span class="hint">${reasons.map(esc).join(" ")}</span>`:""}`;
 btn.textContent=`Iniciar etapa · ${pa} PA`;
 btn.disabled=!!reasons.length;
}
function projRows(){
 $("proj").innerHTML=S.proj.map((p,i)=>{
  const suspended=p.status==="suspended",extraWorkers=Math.max(1,Math.ceil(n(p.idealEq||p.eq)*.25)),extraCost=Math.ceil(n(p.cost)*.10/5)*5;
  const used=S.proj.reduce((sum,x)=>sum+(x.status==="suspended"?0:n(x.eq)),0),free=Math.max(0,C.mo-used);
  const acceleratedThisMonth=p.acceleratedAt===`${S.ano}-${S.mes}`;
  const canAccelerate=!suspended&&!acceleratedThisMonth&&n(p.left)>1&&free>=extraWorkers&&n(S.tes)>=extraCost&&n(S.pau)<C.pa;
  return `<div class="acard project-card"><div class="ah"><h4>${esc(p.n)}</h4><span class="hint">${suspended?"Suspensa":"Em andamento"}</span></div><div class="meter"><i class="${suspended?"":"good"}" style="width:${Math.max(0,Math.min(100,(1-p.left/(p.tot||p.left))*100))}%"></i></div><p class="al">${suspended?"Progresso preservado · ":""}Faltam <b>${p.left}</b> mês(es) · equipe ${p.eq} · ${fm(p.cost)} gp</p>${p.kind==="district"?`<p class="hint">Etapa: ${esc(p.fromLabel)} → ${esc(p.toLabel)}</p>`:`<p class="hint">Distrito: ${esc(p.districtName||"Não definido")}</p>`}
  ${suspended?`<div class="project-actions"><button class="sm primary" data-proj-action="resume" data-proj-index="${i}">Retomar obra</button><button class="sm danger" data-proj-action="cancel" data-proj-index="${i}">Cancelar obra</button></div><p class="hint">Equipe liberada enquanto suspensa. Retomar exige disponibilidade de ${p.eq} trabalhador(es).</p>`:`<div class="project-accel"><b>Acelerar 1 mês</b><p class="hint">Mobilização extra: ${extraWorkers} trabalhador(es) + ${fm(extraCost)} gp + 1 PA. Trabalhadores extras são temporários.</p><button class="sm" data-proj-action="accelerate" data-proj-index="${i}" ${canAccelerate?"":"disabled"}>Acelerar construção</button>${n(p.left)<=1?`<p class="hint">A obra já está no último mês.</p>`:acceleratedThisMonth?`<p class="hint">Esta obra já foi acelerada neste mês.</p>`:!canAccelerate?`<p class="hint">${free<extraWorkers?`Mão de obra insuficiente (disponível: ${free}). `:""}${n(S.tes)<extraCost?`Tesouro insuficiente. `:""}${n(S.pau)>=C.pa?"Sem PA disponível.":""}</p>`:""}<div class="project-actions"><button class="sm" data-proj-action="suspend" data-proj-index="${i}">Suspender obra</button><button class="sm danger" data-proj-action="cancel" data-proj-index="${i}">Cancelar obra</button></div></div>`}
  </div>`;
 }).join("")||`<p class="hint">Nenhuma obra em andamento.</p>`;
}
function info(){const b=CATALOG[$("c-sel").value];if(!b)return;const id=ideal(b[1],C.m);$("c-info").innerHTML=`<b>${b[0]}</b>: custa ${fm(b[1])} gp, leva ${b[2]} meses (com a equipe ideal de ${id} trabalhadores) e a manutenção-base é ${fm(b[1]*.01)} gp/mês, ajustada pela Infraestrutura atual (${fm(b[1]*.01*(C.infraIndicator>=16&&b[5]==="i"?.90:C.infraFactor))} gp/mês). ${b[6]}. ${b[3]?"Para cobrir a cidade inteira você precisa de "+Math.ceil(C.m/b[3])+" unidade(s).":"Uma unidade vale para a cidade toda."}`}
const msg=(id,t,c="")=>$(id).innerHTML=t?`<div class="msg ${c}">${t}</div>`:"";
const normName=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const isLuskan=()=>/\bluskan\b/.test(normName(S.nome));
const sgn=v=>(v>0?"+":v<0?"−":"")+Math.abs(v);
const EV_TIER_PT=["Pequeno","Moderado"],EV_RES_PT={none:"Não enfrentado / falha",success:"Sucesso",extra:"Sucesso extraordinário"};
function fillEventSelect(){
 const el=$("ev-sel");if(!el)return;
 const key=isLuskan()?"luskan":"padrao";
 const note=$("ev-set-note"),lus=$("luskan-notes"),hw=$("ev-hist-wrap");
 if(note)note.textContent=key==="luskan"?"Tabela de eventos de Luskan (d20, eventos 1–20): 1–16 negativos e 17–20 positivos. Intensidade: indicador relacionado e financiamento da área ligada (§13.1).":"Tabela de eventos padrão (d12).";
 if(lus)lus.hidden=key!=="luskan";if(hw)hw.hidden=key!=="luskan";
 if(el.dataset.set===key)return;
 el.dataset.set=key;
 const list=key==="luskan"?EVL.map((e,i)=>`${i+1} · ${e.name}`):EV.map((e,i)=>`${i+1} · ${e[0]}`);
 el.innerHTML=`<option value="">Selecione…</option>`+list.map((t,i)=>`<option value="${i}">${t}</option>`).join("");el.value="";
}
function normalizeEvent(){
 const E=S.ev;if(!E||E.set)return;
 if(isLuskan()){const j=EVL.findIndex(x=>x.id===EV_LEGACY_IDS[E.i]);if(j>=0){E.set="luskan";E.id=EVL[j].id;E.i=j}else E.set="padrao"}
 else E.set="padrao";
}
function renderEventHistory(){
 const el=$("ev-history");if(!el)return;
 el.innerHTML=(S.eventHistory||[]).map(h=>`<div><b>${esc(h.date)}</b> · ${esc(h.eventName)} · ${esc(h.intensityLabel||h.intensity)} · ${esc(h.resolutionLabel||h.resolution)} · ${h.costApplied<0?"recebido":"debitado"} ${fm(Math.abs(h.costApplied))} gp${(h.effectsApplied||[]).length?" · "+h.effectsApplied.map(x=>x.indicator?`${esc(IND[EVL_IND.indexOf(x.indicator)]||x.indicator)} ${sgn(x.value)}`:`População ${sgn(x.populationPct)}%`).join(", "):""}${h.notes?" · "+esc(h.notes):""}</div>`).join("")||"Nenhum evento de Luskan registrado.";
}
function showEvLuskan(E){
 const e=EVL[E.i];if(!e){$("ev-out").innerHTML="";return}
 const m=n(S.pop)/1000,c=e.cost[E.tier]*m,nm=EV_TIER_PT[E.tier]||(e.pos?"Grande":"Grave");
 const lv=C.lv?.[e.area]??2,N=NIV[lv]||NIV[2],cd=[10,15,18][E.tier]+n(C.adj),weak=!e.pos&&e.area<=1&&lv<=1;
 const result=E.result||"none",cap=n(C.cap),occ=cap>0?n(S.pop)/cap:0;
 const hospital=e.id==="epidemia"&&n(C.cov?.["Hospital"])>=.999;
 const adv=[];
 if(hospital)adv.push("Hospital com cobertura completa: a intensidade da Epidemia cai um nível (Grave vira Moderado; Moderado vira Pequeno). Registre a intensidade já reduzida.");
 if(e.id==="imigracao_inesperada")adv.push(`A imigração só ocorre se houver capacidade disponível (ocupação atual ${cap>0?(occ*100).toFixed(0)+"%":"sem capacidade definida"}).`);
 if(e.id==="pedido_favor")adv.push("O governo decide como aproveitar a oportunidade. O ganho em gp é lançado automaticamente; se escolher relacionamento, tratado ou concessão, ajuste os Ganhos extraordinários.");
 if(e.id==="rumores_assassinato_vampirico"||e.id==="assassinato_suspeito"||e.id==="irregularidade_encaminhamento"||e.id==="conflito_jurisdicao")adv.push("Aplique os procedimentos institucionais do §13.5 (Conclave Belladonna).");
 $("ev-out").innerHTML=`<div class="msg ${!e.pos&&E.tier===2?"bad":""}">
 <b>${E.i+1} · ${e.name} — ${nm}</b> <span class="tag">${e.cat}</span><br>Indicador: ${IND[e.ind]} · Área ligada: ${AREAS[e.area][1]} (${N[1]}; modificador de intensidade ${sgn(N[3])})<br>
 ${c<0?"Ganho":"Custo"}: <b>${fm(Math.abs(c))} gp</b> · Efeitos previstos: ${e.txt[E.tier]}<br>
 ${e.pos?"Evento positivo: ocorre sozinho, sem teste e sem PA.":`Teste de Administração: CD ${cd} · ${E.tier===0?"0 PA":"1 PA"} · bônus do nível ${sgn(N[2])}${weak?" · desvantagem (Guarda/Defesa em nível Reduzido ou pior)":""}`}<br>
 Resultado: <b>${EV_RES_PT[result]}</b><br>
 <span class="hint">Ganchos: ${e.hooks}</span>${adv.map(t=>`<br><span class="hint">${t}</span>`).join("")}<br>
 <button data-act="evapply" style="margin-top:8px" ${E.done?"disabled":""}>${E.done?"Evento aplicado":"Aplicar evento ao mês"}</button>
 ${E.done&&!e.pos&&result==="none"?`<button data-act="ev-crisis" style="margin-top:8px" ${E.crisis?"disabled":""}>${E.crisis?"Crise derivada registrada":"Registrar como crise derivada (§14)"}</button>`:""}
 </div>`;
}
function applyEventLuskan(E){
 const e=EVL[E.i];if(!e||E.done)return;
 const tier=E.tier,m=n(S.pop)/1000,success=E.result==="success"||E.result==="extra",extra=E.result==="extra";
 const fx=[];let deb=0,rec=0,note="",popPct=0,occurred=true;
 const cost=e.cost[tier]*m;
 if(e.id==="imigracao_inesperada"){
  const cap=n(C.cap),pop=n(S.pop);
  if(cap>0&&pop>=cap){occurred=false;note="sem capacidade disponível: a imigração não ocorreu"}
  else{popPct=e.pop[tier];const target=Math.round(pop*(1+popPct/100));setTotalPopulation(cap>0?Math.min(target,cap):target);if(cap>0&&target>cap)note="crescimento limitado pela capacidade disponível"}
 }
 if(occurred){
  if(cost<0)rec+=-cost;else deb+=cost*(success&&!e.pos?.5:1);
  if(e.gain&&e.gain[tier])rec+=e.gain[tier]*m;
  if(!e.pos&&success){if(extra){changeIndicator(e.ind,1);fx.push({indicator:EVL_IND[e.ind],value:1})}}
  else for(const [idx,val] of e.fx[tier]){changeIndicator(idx,val);fx.push({indicator:EVL_IND[idx],value:val})}
  if(e.id==="epidemia"&&!success)S.epidemiaPendente=2;
  if(deb)S.gastos+=deb;if(rec)S.ganhos+=rec;
  if(popPct)fx.push({populationPct:popPct});
 }
 E.done=true;
 const nm=EV_TIER_PT[tier]||(e.pos?"Grande":"Grave");
 S.eventHistory=S.eventHistory||[];
 S.eventHistory.unshift({eventId:e.id,eventName:e.name,category:e.cat,type:e.pos?"positive":"negative",intensity:["small","moderate",e.pos?"great":"severe"][tier],intensityLabel:nm,resolution:extra?"extraordinary":success?"success":"not_attempted",resolutionLabel:EV_RES_PT[E.result||"none"],costApplied:Math.round(deb-rec),effectsApplied:fx,done:true,date:`${S.ano}-${String(S.mes).padStart(2,"0")}`,notes:note});
 S.log.unshift(`Evento ${e.name} (${nm}): ${!occurred?"não ocorreu":success?"resolvido":"efeitos aplicados"}${note?" ("+note+")":""}.`);
}
function showEv(){
 normalizeEvent();
 const E=S.ev;if(!E){$("ev-out").innerHTML="";renderEventHistory();return}
 renderEventHistory();
 if(E.set==="luskan")return showEvLuskan(E);
 const e=EV[E.i],m=n(S.pop)/1000,c=e[3][E.tier]*m,nm=["Pequeno","Moderado",e[5]?"Grande":"Grave"][E.tier];
 const result=E.result||"none";
 $("ev-out").innerHTML=`<div class="msg ${!e[5]&&E.tier===2?"bad":""}">
 <b>${E.i+1} · ${e[0]} — ${nm}</b><br>Indicador: ${IND[e[1]]} · Área: ${AREAS[e[2]][1]}<br>
 ${c<0?"Ganho":"Custo"}: <b>${fm(Math.abs(c))} gp</b> · Efeitos previstos: ${e[4][E.tier]||"—"}<br>
 Resultado: <b>${result==="extra"?"Sucesso extraordinário":result==="success"?"Sucesso":"Não enfrentado / falha"}</b><br>
 <button data-act="evapply" style="margin-top:8px" ${E.done?"disabled":""}>${E.done?"Evento aplicado":"Aplicar evento ao mês"}</button>
 </div>`;
}
function changeIndicator(idx,delta,passive=false){
 if(!delta)return;
 if(passive){S.passiveQueue[idx]=n(S.passiveQueue[idx])+delta;return}
 S.ind[idx]=Math.max(0,Math.min(20,n(S.ind[idx])+delta));
}
function applyCurrentEvent(){
 const E=S.ev;if(!E||E.done)return;
 if(E.set==="luskan")return applyEventLuskan(E);
 const e=EV[E.i],tier=E.tier,m=n(S.pop)/1000,positive=!!e[5],success=E.result==="success"||E.result==="extra",extra=E.result==="extra";
 const cost=e[3][tier]*m;
 if(cost<0)S.ganhos+=-cost;else S.gastos+=cost*(success&&!positive?.5:1);
 const deltas={
  0:[{}, {2:-1},{2:-2}],
  1:[{3:-1},{3:-1,0:-1},{3:-2,0:-1}],
  2:[{1:-1},{5:-1,1:-1},{5:-2,1:-1}],
  3:[{0:-1},{0:-1,3:-1},{0:-2,4:1}],
  4:[{2:-1},{2:-1,6:-1},{2:-2,6:-1}],
  5:[{6:-1},{6:-1,1:-1},{6:-2,3:-1}],
  6:[{2:-1},{2:-1,1:-1},{2:-2,6:-1}],
  7:[{},{},{1:1}],
  8:[{3:1},{3:1},{3:1,1:1}],
  9:[{},{5:-1},{5:-1,0:-1}],
  10:[{},{},{1:1}],
  11:[{},{},{}]
 };
 if(!positive&&!success){
  const d=deltas[E.i]?.[tier]||{};for(const [k,v] of Object.entries(d))changeIndicator(Number(k),v);
  if(E.i===5)S.epidemiaPendente=2;
  if(E.i===1&&tier===2){} // efeitos já aplicados acima
  if(E.i===9&&tier>=1){}
 }else if(positive){
  const d=deltas[E.i]?.[tier]||{};for(const [k,v] of Object.entries(d))changeIndicator(Number(k),v);
  if(E.i===8&&tier===1)S.ganhos+=25*m;
  if(E.i===10){const pct=[1,2,3][tier];setTotalPopulation(Math.round(n(S.pop)*(1+pct/100)));S.popAnnualMods=n(S.popAnnualMods);}
  if(E.i===11)S.eventOpportunity=S.eventOpportunity||{pending:true,tier};
 }else if(extra){
  changeIndicator(e[1],1);
 }
 E.done=true;
 S.log.unshift(`Evento ${e[0]} (${["Pequeno","Moderado",positive?"Grande":"Grave"][tier]}): ${success?"resolvido":"efeitos aplicados"}.`);
}
function reconcileBuildingBenefits(out){
 const map={"Prefeitura":[[0,1]],"Tribunal":[[0,1]],"Palácio ou grande castelo":[[0,1],[3,1]],
 "Quartel":[[5,1]],"Fortaleza":[[5,1]],"Academia":[[1,1]],"Universidade":[[1,1]],
 "Templo":[[3,1]],"Abadia":[[3,1]],"Grande templo":[[3,1]]};
 S.buildingBenefits=S.buildingBenefits||{};
 const desired=[0,0,0,0,0,0,0];
 for(const [name,effects] of Object.entries(map)){
  if(name==="Templo"&&activeCnt("Grande templo")>0)continue;
  const active=activeCnt(name);if(!active)continue;
  const b=CATALOG[name],full=!b||!b[3]||n(C.cov[name])>=.999;
  if(!full)continue;
  for(const [idx,per] of effects)desired[idx]+=per;
 }
 const medicalCoverage=activeCnt("Enfermaria")*(CATALOG["Enfermaria"]?.[3]||0)+activeCnt("Hospital")*(CATALOG["Hospital"]?.[3]||0);
 if(C.m>0&&medicalCoverage>=C.m)desired[6]+=1;
 for(let i=0;i<7;i++){
  const prev=n(S.buildingBenefits[i]),next=desired[i],delta=next-prev;
  if(delta>0){for(let k=0;k<delta;k++)changeIndicator(i,1,true);out.push(`Construções operacionais: benefício permanente de ${IND[i]} +${delta} reconhecido.`)}
  else if(delta<0){S.ind[i]=Math.max(0,n(S.ind[i])+delta);out.push(`Construções perdidas ou sem cobertura: benefício de ${IND[i]} ${delta} removido.`)}
  S.buildingBenefits[i]=next;
 }
}
function setTotalPopulation(target){
 target=Math.max(0,Math.round(n(target)));
 if(!S.dist.length){S.pop=target;return}
 const cur=S.dist.reduce((s,d)=>s+Math.max(0,n(d.pop)),0);
 if(cur<=0){S.dist[0].pop=target;S.pop=target;return}
 let assigned=0;
 S.dist.forEach(d=>{const v=Math.round(Math.max(0,n(d.pop))*target/cur);d.pop=v;assigned+=v});
 const big=S.dist.reduce((a,b)=>n(b.pop)>n(a.pop)?b:a,S.dist[0]);
 big.pop=Math.max(0,n(big.pop)+(target-assigned));
 S.pop=S.dist.reduce((s,d)=>s+Math.max(0,n(d.pop)),0);
}
function annualPopulationRate(){
 const I=S.ind.map(n);let rate=1;
 if(I[1]>=11&&I[6]>=11)rate++;
 if(I[3]>=11)rate++;
 for(let i=0;i<7;i++){const critical=i===4?I[i]>=16:I[i]<=5;if(critical)rate-=2}
 if(n(S.imp)===0)rate++;if(n(S.imp)===4)rate--;
 return rate+n(S.popAnnualMods);
}
function applyPopulationGrowth(out){
 const rate=annualPopulationRate(),cap=C.cap||0,occ=cap>0?n(S.pop)/cap:0;
 let applied=rate;
 if(rate>0&&occ>1)applied=0;
 const before=n(S.pop),after=Math.max(0,Math.round(before*(1+applied/100)));
 setTotalPopulation(after);
 out.push(`Revisão populacional anual: ${rate>=0?"+":""}${rate}% calculados; ${applied>=0?"+":""}${applied}% aplicados. População: ${fm(before)} → ${fm(after)} habitantes${rate>0&&occ>1?" (crescimento natural suspenso: ocupação acima de 100%)":""}.`);
 S.popAnnualMods=0;
}
function quarterlyReview(out){
 const delayed={"Feira permanente":1,"Banhos públicos":6,"Casa de caridade":3,"Escola":1,"Santuário":3,"Teatro":1};
 for(const [name,idx] of Object.entries(delayed)){
  const b=CATALOG[name],covered=!b||!b[3]||n(C.cov[name])>=.999;
  if(activeCnt(name)>0&&covered&&n(S.buildingQuarterProgress?.[name])>=3&&!S.buildingQuarterApplied?.[name]){
   changeIndicator(idx,1,true);S.buildingQuarterApplied=S.buildingQuarterApplied||{};S.buildingQuarterApplied[name]=true;
   out.push(`${name}: benefício trimestral +1 entrou na fila passiva.`);
  }
  if((activeCnt(name)<=0||!covered)&&S.buildingQuarterApplied?.[name]){
   S.buildingQuarterApplied[name]=false;S.ind[idx]=Math.max(0,n(S.ind[idx])-1);
  }
 }
 // Conta benefícios que completaram o período e só então aplica a fila do trimestre.
 for(const p of S.pol||[]){
  if(p.active===false)continue;
  const defp=POL.find(x=>x[0]===p.nome);if(!defp)continue;
  const areaIndex=AREAS.findIndex(x=>x[0]===p.area);
  const funded=areaIndex>=0&&(C.pct[areaIndex]/100*C.dist)>=C.areaCost[areaIndex];
  if(!funded)p.fundedMonths=0;
  const idx=p.nome==="Distribuição de alimentos"?3:p.nome==="Programa de saneamento"?6:["Reintegração social","Treinamento da guarda"].includes(p.nome)?5:p.nome==="Educação básica"?1:-1;
  const required=p.nome==="Educação básica"?12:3;
  if(idx>=0&&!p.benefitApplied&&n(p.fundedMonths)>=required){
   changeIndicator(idx,1,true);p.benefitApplied=true;out.push(`Política ${p.nome}: benefício de +1 entrou na fila passiva após ${required===12?"um ano":"um trimestre"} financiado.`);
  }
 }
 // Patronos ativos concedem Confiança +1 por trimestre.
 for(const p of S.pat||[]){
  if(p.ativo&&p.ate){
   const parts=String(p.ate).split(/[/-]/).map(Number),year=parts[0],month=parts[1]||1;
   if(year&&(S.ano>year||(S.ano===year&&S.mes>month)))p.ativo=false;
  }
  const ai=n(p.area),required=ai>=0&&ai<6?3*(AREAS[ai][2]/100)*C.dist:Infinity;
  if(n(p.ap)>=required&&required>0){
   p.ativo=true;p.ate=`${S.ano+1}-${String(S.mes).padStart(2,"0")}`;
   out.push(`Patronato reconhecido para ${p.pers||"personagem"} na área ${AREAS[ai][1]} por 1 ano.`);
  }
  if(p.ativo)changeIndicator(3,1,true);
  p.ap=0;
 }
 // Melhorias passivas: no máximo +1 por indicador neste trimestre; excedente permanece na fila.
 const q=S.passiveQueue||[0,0,0,0,0,0,0];
 for(let i=0;i<7;i++){
  const pending=n(q[i]),max=i===4?5:15,room=Math.max(0,max-n(S.ind[i]));
  const grant=Math.min(1,pending,room);
  if(grant){S.ind[i]=Math.min(20,n(S.ind[i])+grant);q[i]-=grant;out.push(`Melhoria passiva aplicada: ${IND[i]} +${grant}.`)}
  if(q[i]>0&&n(S.ind[i])>=max)q[i]=0;
 }
 S.passiveQueue=q;
 // Sobrecarga entre 101% e 120%: Saúde e Infraestrutura −1 por trimestre.
 const cap=C.cap||0,occ=cap>0?n(S.pop)/cap:0;
 if(occ>1&&occ<=1.2){changeIndicator(6,-1);changeIndicator(2,-1);out.push("Sobrecarga populacional: Saúde −1 e Infraestrutura −1.")}
 S.acoes={};
 out.push("Revisão trimestral concluída: fila passiva aplicada, benefícios trimestrais liberados, ocupação recalculada e ações do catálogo renovadas.");
}
function close(){
 if(!S.dist.length){msg("m-ciclo","Cadastre ao menos um distrito antes de fechar o mês. População e capacidade dependem dos distritos.","bad");showTab("cidade");return}
 if(!confirm(`Fechar ${S.mes}/${S.ano}?`))return;
 const closing={ano:S.ano,mes:S.mes},op=C.op,out=[];
 // Operação e gatilhos financeiros.
 S.tes=n(S.tes)+op;
 if(op<0){S.sd++;S.ss=0}else if(op>0){S.ss++;S.sd=0}else S.sd=S.ss=0;
 if(S.sd===2){changeIndicator(3,-1);out.push("2 meses de déficit: Confiança −1.")}
 if(S.sd>=3){changeIndicator(0,-1);out.push("3 meses de déficit: Estabilidade −1 (além da perda de Confiança já aplicada).")}
 if(S.ss>=3&&S.tes>=C.res&&C.lv.every(v=>v>=2)){changeIndicator(3,1,true);out.push("3 meses de superávit e reserva mínima: Confiança +1 passiva, na fila trimestral.")}
 // Acompanha se cada política recebeu financiamento mensal integral pela sua área.
 for(const pol of S.pol||[]){
  if(pol.active===false)continue;
  const ai=AREAS.findIndex(x=>x[0]===pol.area);
  const funded=ai>=0&&(C.pct[ai]/100*C.dist)>=C.areaCost[ai];
  pol.fundedMonths=funded?n(pol.fundedMonths)+1:0;
 }
 // Gatilhos de financiamento por área.
 const related=[5,0,2,3,6,4],thresholdLow=[2,3,0,0,0,0],thresholdHigh=[0,0,0,0,0,0];
 for(let i=0;i<6;i++){
  const lv=C.lv[i];if(S.fundingLevel[i]===lv)S.fundingStreak[i]=n(S.fundingStreak[i])+1;else{S.fundingLevel[i]=lv;S.fundingStreak[i]=1;}
  if(lv===0&&S.fundingStreak[i]>=2){changeIndicator(related[i],i===5?1:-1);out.push(`${AREAS[i][1]} subfinanciada por 2 meses: indicador relacionado ${i===5?"Corrupção +1": "−1"}.`);S.fundingStreak[i]=0}
  if(lv===1&&S.fundingStreak[i]>=3){changeIndicator(related[i],i===5?1:-1);out.push(`${AREAS[i][1]} reduzida por 3 meses: indicador relacionado ${i===5?"Corrupção +1":"−1"}.`);S.fundingStreak[i]=0}
  if(lv===4&&S.fundingStreak[i]>=3){changeIndicator(related[i],i===5?-1:1,true);out.push(`${AREAS[i][1]} em Intenso por 3 meses: melhoria passiva na fila.`);S.fundingStreak[i]=0}
  if(lv===5&&S.fundingStreak[i]>=2){changeIndicator(related[i],i===5?-1:1,true);out.push(`${AREAS[i][1]} em Máximo por 2 meses: melhoria passiva na fila.`);S.fundingStreak[i]=0}
 }
 // Imposto: mudança de nível reinicia o contador; perdas são imediatas e ganhos passivos.
 S.taxStreak=n(S.taxStreak)+1;
 if(S.imp===0&&S.taxStreak%3===0){changeIndicator(3,1,true);out.push("Imposto Muito baixo por 3 meses: Confiança +1 na fila passiva.")}
 if(S.imp===1&&S.taxStreak%6===0){changeIndicator(3,1,true);out.push("Imposto Baixo por 6 meses: Confiança +1 na fila passiva.")}
 if(S.imp===3&&S.taxStreak%3===0){changeIndicator(3,-1);out.push("Imposto Alto por 3 meses: Confiança −1.")}
 if(S.imp===4&&S.taxStreak%2===0){changeIndicator(3,-1);out.push("Imposto Muito alto por 2 meses: Confiança −1.")}
 if(S.imp===4&&S.taxStreak%6===0){changeIndicator(0,-1);out.push("Imposto Muito alto por 6 meses: Estabilidade −1.")}
 if(n(S.epidemiaPendente)>0){S.epidemiaPendente=n(S.epidemiaPendente)-1;if(S.epidemiaPendente===0){changeIndicator(6,-1);out.push("Epidemia não controlada: Saúde −1 adicional no mês seguinte.")}}
 // Superlotação: consequência mensal acima de 120%.
 const occ=C.cap>0?n(S.pop)/C.cap:0;
 if(occ>1.2){changeIndicator(6,-1);changeIndicator(2,-1);out.push("Superlotação acima de 120%: Saúde −1 e Infraestrutura −1.")}
 // Campanha de atração: crescimento mensal condicionado à capacidade.
 if(S.popCampaign?.started){
  const cap=C.cap||0,occ=cap>0?n(S.pop)/cap:0;
  if(occ<=1){setTotalPopulation(Math.round(n(S.pop)*1.01));out.push("Campanha de atração: população +1%.");}
  else out.push("Campanha de atração: crescimento suspenso por falta de capacidade.");
  S.popCampaign.remaining=n(S.popCampaign.remaining)-1;
  if(S.popCampaign.remaining<=0){
   S.imp=n(S.popCampaign.previousTax);S.taxStreak=0;S.mimp=0;S.popCampaign=null;
   const ab=document.querySelector('[data-act="stop-attraction"]');if(ab){ab.dataset.act="attraction";ab.textContent="Iniciar campanha de atração";}
   const newOcc=C.cap>0?n(S.pop)/C.cap:0;
   if(newOcc<=1){changeIndicator(1,1,true);out.push("Campanha concluída com ocupação até 100%: Prosperidade +1 passiva na fila.");}
   else out.push("Campanha concluída acima de 100% de ocupação: sem bônus de Prosperidade.");
  }
 }
 // Obras em andamento.
 const done=[];S.proj=S.proj.filter(p=>{if(p.status==="suspended")return true;if(--p.left<=0){if(p.kind==="district"){const d=S.dist.find((x,i)=>(x.id||String(i))===p.districtId);if(d){d.c=p.to;done.push(`${p.districtName}: ${p.toLabel}`);if(p.to===4)changeIndicator(2,1,true);if(p.to===5)changeIndicator(1,1,true)}else done.push(`${p.n} (distrito não encontrado; verificar cadastro)`)}else{S.bld[p.n]=cnt(p.n)+1;S.bldSites=S.bldSites||[];S.bldSites.push({id:uid(),name:p.n,districtId:p.districtId||"",districtName:p.districtName||"Distrito não definido"});done.push(`${p.n} (${p.districtName||"Distrito não definido"})`)}return false}return true});
 if(done.length)out.push("Obras concluídas: "+done.join(", ")+".");
 calc();reconcileBuildingBenefits(out);
 // Conta os meses de funcionamento das construções com benefício após um trimestre.
 S.buildingQuarterProgress=S.buildingQuarterProgress||{};
 S.buildingQuarterApplied=S.buildingQuarterApplied||{};
 for(const name of ["Feira permanente","Banhos públicos","Casa de caridade","Escola","Santuário","Teatro"]){
  const b=CATALOG[name],covered=!b||!b[3]||n(C.cov[name])>=.999;
  const operational=activeCnt(name)>0&&covered;
  S.buildingQuarterProgress[name]=operational?n(S.buildingQuarterProgress[name])+1:0;
 }
 // Revisão trimestral e anual ocorrem depois do fechamento.
 if(closing.mes%3===0)quarterlyReview(out);
 reviewSpecializations(closing,out);
 if(closing.mes===12){applyPopulationGrowth(out);out.push("Revisão anual: especializações avaliadas; tratados, patronatos e benefícios anuais devem ser revistos pelo Mestre.");}
 S.log.unshift(`Mês ${closing.mes}/${closing.ano}: variação operacional ${op>=0?"+":""}${fm(op)} gp · Tesouro ${fm(S.tes)} gp.`+(out.length?" "+out.join(" "):""));
 const c=activeCity();if(c){c.history=c.history||{};c.history[`${closing.ano}-${String(closing.mes).padStart(2,"0")}`]=JSON.parse(JSON.stringify(S));}
 if(S.mes===12){S.mes=1;S.ano++}else S.mes++;
 S.ganhos=S.gastos=S.inv=S.pau=0;S.mimp++;S.ev=null;sync();showEv();renderDiplomaticActions();calc();updateCityContext();renderHistory();msg("m-ciclo",out.join("<br>")||"Mês fechado.","");save()
}
function renderHistory(){const c=activeCity(),ys=$("history-year"),wrap=$("history-months");if(!c||!ys||!wrap)return;const entries=Object.keys(c.history||{}).sort();const years=[...new Set(entries.map(k=>k.slice(0,4)))].sort();ys.innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join("")||`<option value="">Sem registros</option>`;const year=ys.value||years.at(-1);if(year)ys.value=year;const months=entries.filter(k=>k.startsWith(year+"-"));wrap.innerHTML=months.map(k=>{const h=c.history[k];return `<button class="city-card" data-history-key="${k}"><b>${k.slice(5)}/${year}</b><span class="hint">${fm(h.pop)} habitantes · ${fm(h.tes)} gp</span></button>`}).join("")||`<p class="hint">Nenhum mês registrado neste ano. Feche um mês para criar o primeiro snapshot.</p>`;const detail=$("history-detail");if(detail)detail.innerHTML=""}
function showHistorySnapshot(key){const c=activeCity(),h=c?.history?.[key],el=$("history-detail");if(!h||!el)return;el.innerHTML=`<div class="acard"><h3>Snapshot ${key.slice(5)}/${key.slice(0,4)} — ${esc(c.name)}</h3><div class="out"><div class="k"><span>População</span><b>${fm(h.pop)}</b></div><div class="k"><span>Tesouro</span><b>${fm(h.tes)} gp</b></div><div class="k"><span>Imposto</span><b>${IMP[h.imp]?.[0]||"—"}</b></div>${IND.map((x,i)=>`<div class="k"><span>${x}</span><b>${h.ind[i]}</b></div>`).join("")}</div><h4>Especializações reconhecidas</h4><p>${(h.specs||[]).map(id=>SPECIALIZATIONS.find(sp=>sp.id===id)?.name||id).join(" · ")||"Nenhuma"}</p><h4>Construções</h4><p>${Object.entries(h.bld||{}).filter(([k,v])=>v>0).map(([k,v])=>`${esc(k)}: ${v}`).join(" · ")||"Nenhuma registrada"}</p><h4>Obras em andamento</h4><p>${(h.proj||[]).map(p=>`${esc(p.n)} (${p.left} mês(es) restantes)`).join(" · ")||"Nenhuma"}</p><h4>Distritos</h4><p>${(h.dist||[]).map(d=>`${esc(d.nome)} (${fm(d.pop)} habitantes)`).join(" · ")||"Nenhum registrado"}</p><h4>Facções e políticas</h4><p>${(h.fac||[]).map(f=>esc(f.nome)).join(" · ")||"Nenhuma facção"} · ${(h.pol||[]).map(p=>esc(p.nome)).join(" · ")||"Nenhuma política"}</p><h4>Registro administrativo</h4><div class="log">${(h.log||[]).map(l=>`<div>${esc(l)}</div>`).join("")||"Sem registros"}</div><p class="hint">Registro somente para leitura. O estado atual da cidade não foi alterado.</p></div>`}


function specOperational(spec){
 if(spec.id==="portuaria"&&!PORTUARIA.some(name=>activeCnt(name)>0))return 0;
 const available=spec.buildings.filter(name=>CATALOG[name]&&cnt(name)>n(S.deteriorated[name]));
 const lines=new Set();let count=0;
 for(const name of available){
  const line=PORTUARIA.includes(name)?"portuaria":(["Enfermaria","Hospital"].includes(name)?"medica":name);
  if(lines.has(line))continue;lines.add(line);count++;
 }
 return count;
}
function renderSpecializations(){
 const el=$("specialization-panel");if(!el)return;
 const wasOpen=el.querySelector("details")?.open||false;
 const active=new Set(S.specs||[]),focus=new Set(S.specFocus||[]);
 const tracked=focus.size,recognized=active.size;
 el.innerHTML=`<details class="specialization-details" ${wasOpen?"open":""}><summary><span><b>Especializações da cidade</b><small>Homebrew §15.1 · ${tracked} acompanhada(s) · ${recognized} reconhecida(s)</small></span><span class="spec-chevron">⌄</span></summary><div class="specialization-card">
 <p class="hint">Marcar temas não concede benefícios. A aquisição exige 3 linhas distintas de construções operacionais durante 3 meses e reconhecimento na revisão anual.</p>
 <div class="spec-grid">${SPECIALIZATIONS.map(sp=>{
  const count=specOperational(sp),tr=S.specTrack[sp.id]||{},done=active.has(sp.id);
  const progress=tr.qualifiedYear?"Trimestre qualificado · revisão anual pendente":`${count}/3 construções operacionais · ${tr.quarterMonths||0}/3 meses neste trimestre`;
  return `<label class="spec-option ${done?"spec-active":""}"><span><input type="checkbox" data-spec-focus="${sp.id}" ${focus.has(sp.id)?"checked":""} ${isAdmin?"":"disabled"}> <b>${sp.name}</b></span><small>${sp.benefit}</small><small class="hint">${done?"Reconhecida":progress}</small></label>`;
 }).join("")}</div></div></details>`;
}
function reviewSpecializations(closing,out){
 const qMonth=closing.mes;
 for(const sp of SPECIALIZATIONS){
  const tr=S.specTrack[sp.id]||(S.specTrack[sp.id]={quarterMonths:0,qualifiedYear:false});
  if(specOperational(sp)>=3)tr.quarterMonths=(tr.quarterMonths||0)+1;
  else tr.quarterMonths=0;
  if(qMonth%3===0){if(tr.quarterMonths>=3)tr.qualifiedYear=true;tr.quarterMonths=0;}
 }
 if(qMonth===12){
  const newly=[],lost=[];
  for(const sp of SPECIALIZATIONS){
   const tr=S.specTrack[sp.id]||{},active=(S.specs||[]).includes(sp.id);
   if(active&&specOperational(sp)<3){S.specs=S.specs.filter(x=>x!==sp.id);lost.push(sp.name);if(S.specAnnual?.[sp.id]){const idx=sp.id==="academica"?1:sp.id==="religiosa"?3:-1;if(idx>=0)S.ind[idx]=Math.max(0,n(S.ind[idx])-1);delete S.specAnnual[sp.id];}}
   else if(tr.qualifiedYear&&!active&&specOperational(sp)>=3){S.specs.push(sp.id);S.specAcquiredAt[sp.id]=closing.ano;newly.push(sp.name)}
   tr.qualifiedYear=false;
  }
  if(newly.length)out.push("Especializações reconhecidas na revisão anual: "+newly.join(", ")+".");
  if(lost.length)out.push("Especializações perdidas por falta de 3 construções distintas em funcionamento: "+lost.join(", ")+".");
  for(const id of ["academica","religiosa"]){
   if((S.specs||[]).includes(id)&&n(S.specAcquiredAt[id])<closing.ano){
    const idx=id==="academica"?1:3;
    S.specAnnual=S.specAnnual||{};
    if(!S.specAnnual[id]){S.specAnnual[id]=true;changeIndicator(idx,1,true);out.push((id==="academica"?"Acadêmica":"Religiosa")+": +1 após um ano entrou na fila passiva.");}
   }
  }
 }
}

function downloadJSON(data,filename){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download=filename;a.click()}
async function persistAllCities(){
 if(!db||!isAdmin)throw new Error("Acesso administrativo necessário.");
 for(const c of WORLD.cities){
  if(!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(c.id))c.id=crypto.randomUUID();
  c.current=normalizeState(c.current);
  const {error:e1}=await db.from("cities").upsert(cityPayload(c),{onConflict:"id"});
  if(e1)throw e1;
  const {error:e2}=await db.from("city_app_states").upsert({city_id:c.id,schema_version:2,state:{current:c.current,history:c.history||{}},active_tab:c.current.tab||"mes",saved_at:new Date().toISOString()},{onConflict:"city_id"});
  if(e2)throw e2;
 }
}
async function saveCityNow(c){
 if(!db||!isAdmin)throw new Error("Acesso administrativo necessário.");
 c.current=normalizeState(c.current);
 const {error:e1}=await db.from("cities").upsert(cityPayload(c),{onConflict:"id"});
 if(e1){notify(friendlyDbError(e1),"error");throw e1}
 const {error:e2}=await db.from("city_app_states").upsert({city_id:c.id,schema_version:2,state:{current:c.current,history:c.history||{}},active_tab:c.current.tab||"mes",saved_at:new Date().toISOString()},{onConflict:"city_id"});
 if(e2){notify(friendlyDbError(e2),"error");throw e2}
 notify("Cidade salva no banco de dados.","success");
}
function renderCityForm(c){const el=$("city-form");if(!el)return;const st=c?.current||def();el.innerHTML=`<div class="acard"><h3>${c?"Editar cidade":"Nova cidade"}</h3><input id="cf-id" type="hidden" value="${c?.id||""}"><div class="grid"><label class="f">Nome<input id="cf-name" value="${esc(c?.name||"")}" required></label><label class="f">Região<input id="cf-region" value="${esc(c?.region||"")}"></label><label class="f">Ano inicial<input id="cf-year" type="number" min="1" value="${c?.startYear||st.ano||1496}"></label><label class="f">Mês inicial (1–12)<input id="cf-month" type="number" min="1" max="12" value="${c?.startMonth||st.mes||1}"></label></div><p><button data-act="save-city">Salvar cidade</button></p></div>`}
document.addEventListener("input",e=>{if(!isAdmin)return;const t=e.target,d=t.dataset;if(d.k){sp(d.k,t.type==="checkbox"?t.checked:t.type==="number"||t.type==="range"||t.tagName==="SELECT"?n(t.value):t.value);if(d.k==="mes"){S.mes=Math.min(12,Math.max(1,S.mes));t.value=S.mes;updateCityContext()}if(d.k==="ano"){S.ano=Math.max(1,S.ano);t.value=S.ano;updateCityContext()}
if(d.k==="imp"){S.taxStreak=0;S.mimp=0}
if(d.k==="nome"||d.k==="regiao")updateCityContext();if(d.k==="nome"){fillEventSelect();showEv()}document.querySelectorAll(`[data-k="${d.k}"]`).forEach(x=>{if(x!==t)x.value=t.value})}else if(d.l){S[d.l][d.i][d.c]=(d.l==="dist"&&d.c==="fac")?t.value:(t.tagName==="SELECT"||t.type==="number"?n(t.value):t.value);if(d.l==="fac"&&d.c==="nome")rows("dist");if(d.l==="dist")renderConstructionDistrictSelect()}else if(d.a){const a=S.acoes[d.a]=S.acoes[d.a]||{};a[d.f]=t.type==="checkbox"?t.checked:t.value;if(d.f==="u"){S.pau=Math.max(0,n(S.pau)+(t.checked?1:-1));sync()}}else if(t.id==="ev-res"){S.ev.res=t.checked}else return;calc()});
document.addEventListener("click",async e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;if(!isAdmin&&!d.openCity&&!d.tab&&d.act!=="manager"&&d.act!=="history"&&!d.historyKey)return;
if(d.deteriorate){const [raw,delta]=d.deteriorate.split(":");const k=decodeURIComponent(raw);S.deteriorated[k]=Math.max(0,Math.min(cnt(k),n(S.deteriorated[k])+n(delta)));if(!S.deteriorated[k])delete S.deteriorated[k];calc();save();return}
if(d.projAction){
 const i=n(d.projIndex),p=S.proj[i];if(!p)return;
 if(d.projAction==="cancel"){
  if(!confirm(`Cancelar "${p.n}"? A obra será removida, os trabalhadores serão liberados e ${fm(p.cost)} gp já investidos não serão devolvidos.`))return;
  S.proj.splice(i,1);calc();notify("Obra cancelada. Trabalhadores liberados; não houve reembolso.","success");return;
 }
 if(d.projAction==="suspend"){
  if(p.status==="suspended")return;
  p.status="suspended";calc();notify("Obra suspensa. Progresso e equipe foram preservados; trabalhadores liberados.","success");return;
 }
 if(d.projAction==="resume"){
  if(p.status!=="suspended")return;
  const used=S.proj.reduce((sum,x)=>sum+(x.status==="suspended"?0:n(x.eq)),0),free=Math.max(0,C.mo-used);
  if(free<n(p.eq))return notify(`Mão de obra insuficiente para retomar. Disponível: ${free}; necessário: ${p.eq}.`,"warning");
  p.status="active";calc();notify("Obra retomada sem novo pagamento. Progresso e equipe preservados.","success");return;
 }
 if(d.projAction==="accelerate"){
  if(p.status==="suspended")return;
  if(n(p.left)<=1)return notify("A obra já está no último mês e não pode ser acelerada novamente.","warning");
  if(p.acceleratedAt===`${S.ano}-${S.mes}`)return notify("Esta obra já foi acelerada neste mês.","warning");
  const extraWorkers=Math.max(1,Math.ceil(n(p.idealEq||p.eq)*.25)),extraCost=Math.ceil(n(p.cost)*.10/5)*5;
  const used=S.proj.reduce((sum,x)=>sum+(x.status==="suspended"?0:n(x.eq)),0),free=Math.max(0,C.mo-used);
  if(free<extraWorkers)return notify(`Mão de obra insuficiente: ${free} disponível(is), ${extraWorkers} necessário(s).`,"warning");
  if(n(S.tes)<extraCost)return notify(`Tesouro insuficiente: são necessários ${fm(extraCost)} gp.`,"warning");
  if(n(S.pau)>=C.pa)return notify("Não há PA disponível para acelerar esta obra.","warning");
  S.tes=n(S.tes)-extraCost;S.inv=n(S.inv)+extraCost;S.pau=n(S.pau)+1;p.left-=1;p.acceleratedAt=`${S.ano}-${S.mes}`;
  calc();notify(`Obra acelerada em 1 mês: ${extraWorkers} trabalhadores temporários e ${fm(extraCost)} gp investidos.`,"success");return;
 }
}
if(d.openCity){openCity(d.openCity);return}
if(d.historyKey){showHistorySnapshot(d.historyKey);return}
if(d.exportCity){const c=WORLD.cities.find(x=>x.id===d.exportCity);if(c)downloadJSON({format:"dominios-urbanos-city",city:c,state:c.current},(c.name||"cidade")+".json");return}
if(d.editCity){const c=WORLD.cities.find(x=>x.id===d.editCity);if(c)renderCityForm(c);return}
if(d.deleteCity){if(!isAdmin)return notify("Somente o administrador pode excluir cidades.","warning");if(confirm("Excluir esta cidade e todo o seu histórico? Esta ação não pode ser desfeita.")){const {error}=await db.from("cities").delete().eq("id",d.deleteCity);if(error){notify(friendlyDbError(error),"error");return}WORLD.cities=WORLD.cities.filter(x=>x.id!==d.deleteCity);if(WORLD.activeCityId===d.deleteCity)WORLD.activeCityId=null;showManager();notify("Cidade excluída com sucesso.","success")}return}
if(d.act==="manager"){showManager();return}
if(d.act==="history"){showTab("historico");return}
if(d.act==="new-city"){renderCityForm(null);return}
if(d.act==="save-city"){if(!isAdmin)return notify("Apenas o administrador pode cadastrar ou editar cidades.","warning");const id=$("cf-id").value,name=$("cf-name").value.trim();if(!name)return alert("Informe o nome da cidade.");const year=Math.max(1,n($("cf-year").value)||1496),month=Math.min(12,Math.max(1,n($("cf-month").value)||1));let c=id?WORLD.cities.find(x=>x.id===id):null;if(!c){const st=def();st.nome=name;st.regiao=$("cf-region").value;st.ano=year;st.mes=month;c={id:uid(),name,region:st.regiao,startYear:year,startMonth:month,current:st,history:{}};WORLD.cities.push(c);WORLD.activeCityId=c.id;S=st}else{c.name=name;c.region=$("cf-region").value;c.startYear=year;c.startMonth=month;c.current.nome=name;c.current.regiao=c.region;if(WORLD.activeCityId===c.id){S.nome=name;S.regiao=c.region;c.current=S}}await saveCityNow(c);if(!id){openCity(c.id)}else showManager();return}
if(d.tab){showTab(d.tab);scrollTo(0,0);return}
if(d.ind){const[i,v]=d.ind.split(":");S.ind[i]=Math.max(0,Math.min(20,n(S.ind[i])+n(v)));sync()}
else if(d.pre){S.pct=d.pre.split(",").map(Number);sync()}
else if(d.bq){const[k,v]=d.bq.split(":");const delta=n(v),before=cnt(k);S.bld[k]=Math.max(0,before+delta);S.bldSites=S.bldSites||[];if(delta<0){const removeCount=Math.min(before,Math.abs(delta));for(let j=0;j<removeCount;j++){const ix=S.bldSites.map((x,i)=>x.name===k?i:-1).filter(i=>i>=0).at(-1);if(ix!==undefined&&ix>=0)S.bldSites.splice(ix,1)}}if(!S.bld[k]){delete S.bld[k];delete S.deteriorated[k];S.bldSites=S.bldSites.filter(x=>x.name!==k)}else S.deteriorated[k]=Math.min(n(S.deteriorated[k]),S.bld[k])}
else if(d.add){S[d.add].push({...ADD[d.add],...(d.add==="dist"?{id:uid()}:{})});rows(d.add);if(d.add==="fac")rows("dist");if(d.add==="dist")renderConstructionDistrictSelect();if(d.add==="fac"||d.add==="pot")renderDiplomaticActions()}
else if(d.del){const[l,i]=d.del.split(".");if(l==="dist"&&S.dist.length<=1){alert("A cidade precisa manter ao menos um distrito.");return}const removed=S[l][i];S[l].splice(i,1);if(l==="fac"&&removed?.nome)S.dist.forEach(d=>{if(d.fac===removed.nome)d.fac=""});l==="proj"?0:rows(l);if(l==="fac")rows("dist");if(l==="dist")renderConstructionDistrictSelect();if(l==="fac"||l==="pot")renderDiplomaticActions()}
else if(d.act==="district-upgrade"){
 const d=S.dist.find((x,i)=>(x.id||String(i))===$("district-work-select").value);
 if(!d)return msg("district-work-info","Selecione um distrito válido.","bad");
 const next=DISTRICT_UPGRADES.find(x=>x.from===n(d.c));
 if(!next)return msg("district-work-info","Este distrito já está no Tier máximo.","bad");
 const cap=Math.max(0,n(d.cap)),thousands=cap/1000,cost=Math.ceil(next.cost*thousands/5)*5;
 const idealWorkers=Math.max(1,Math.ceil(30*thousands)),minWorkers=Math.max(1,Math.ceil(8*thousands));
 const used=S.proj.reduce((sum,p)=>sum+(p.status==="suspended"?0:n(p.eq)),0),free=Math.max(0,C.mo-used),workers=Math.min(idealWorkers,free),left=workers>0?Math.ceil(next.months*idealWorkers/workers):next.months,pa=cost>=10000?2:1;
 if(cap<=0)return msg("district-work-info","A capacidade nominal do distrito deve ser maior que zero.","bad");
 if(n(S.tes)<cost)return msg("district-work-info",`Tesouro insuficiente: são necessários ${fm(cost)} gp.`,"bad");
 if(workers<minWorkers)return msg("district-work-info",`Mão de obra insuficiente: ${free} disponível(is); mínimo ${minWorkers}.`,"bad");
 if(n(S.pau)+pa>C.pa)return msg("district-work-info",`PA insuficientes: esta etapa exige ${pa} PA.`,"bad");
 if(S.proj.some(p=>p.kind==="district"&&p.districtId===(d.id||String(S.dist.indexOf(d)))))return msg("district-work-info","Já existe uma etapa em andamento para este distrito.","bad");
 S.tes=n(S.tes)-cost;S.inv=n(S.inv)+cost;S.pau=n(S.pau)+pa;
 S.proj.push({kind:"district",n:`Reconstrução: ${d.nome||"Distrito"}`,districtId:d.id||String(S.dist.indexOf(d)),districtName:d.nome||"Distrito",idealEq:idealWorkers,from:n(d.c),to:next.to,fromLabel:COND[n(d.c)][0],toLabel:COND[next.to][0],cost,eq:workers,left,tot:left});
 msg("district-work-info",`${d.nome||"Distrito"}: etapa iniciada por ${fm(cost)} gp. Equipe de ${workers} trabalhadores; conclusão estimada em ${left} mês(es).`,"");
}
else if(d.act==="have"){
 const k=$("c-sel").value,loc=selectedConstructionDistrict();
 if(!loc.districtId)return msg("m-cons","Cadastre e selecione o distrito onde a construção está localizada.","bad");
 S.bld[k]=cnt(k)+1;S.bldSites=S.bldSites||[];S.bldSites.push({id:uid(),name:k,...loc});sync();
}
else if(d.act==="start"){
 const b=CATALOG[$("c-sel").value],loc=selectedConstructionDistrict(),m=C.m,id=ideal(b[1],m),mn=Math.max(1,Math.ceil(id*.25)),free=C.mo-S.proj.reduce((s,p)=>s+(p.status==="suspended"?0:n(p.eq)),0),eq=Math.min(id,free);
 if(!loc.districtId)return msg("m-cons","Cadastre e selecione o distrito onde a construção será instalada.","bad");
 if(n(S.tes)<b[1])return msg("m-cons","Tesouro insuficiente: a obra custa "+fm(b[1])+" gp.","bad");
 if(eq<mn)return msg("m-cons",`Mão de obra livre insuficiente (${free}); a equipe mínima é ${mn}.`,"bad");
 S.tes=n(S.tes)-b[1];S.inv=n(S.inv)+b[1];S.pau=n(S.pau)+(b[1]>=10000?2:1);const left=Math.ceil(b[2]*id/eq);
 S.proj.push({n:b[0],cost:b[1],eq,left,tot:left,...loc});sync();msg("m-cons",`${b[0]} em ${loc.districtName} iniciada: ${fm(b[1])} gp do Tesouro, equipe ${eq} (ideal ${id}), ${left} meses.`);
}
else if(d.act==="pol"){
 const p0=POL[$("p-sel").value],m=C.m,initial=p0[1]*m;
 if(n(S.tes)<initial){alert("Tesouro insuficiente para iniciar esta política.");return}
 if(n(S.pau)>=C.pa){alert("Não há PA disponível neste ciclo.");return}
 S.tes-=initial;S.inv=n(S.inv)+initial;S.pau=n(S.pau)+1;
 S.pol.push({nome:p0[0],area:p0[3],monthlyPerThousand:p0[2],custoInicial:initial,custo:`${fm(initial)} gp + ${fm(p0[2]*m)} gp/mês (${AREAS.find(a=>a[0]===p0[3])[1]})`,prazo:"Contínua enquanto financiada",resp:"",sit:p0[4],active:true,startedAt:`${S.ano}-${S.mes}`,quarterCount:0,annualCount:0,benefitApplied:false});
 rows("pol");msg("m-ciclo",`Política ${p0[0]} iniciada. ${fm(initial)} gp pagos do Tesouro; custo mensal sai da área indicada.`,"")
}
else if(d.act==="attraction"){
 if(S.acoes["Campanha de atração"]?.u||S.popCampaign?.started){alert("A campanha já foi usada neste trimestre ou ainda está ativa.");return}
 if(n(S.pau)>=C.pa){alert("Não há PA disponível.");return}
 S.popCampaign={remaining:3,previousTax:S.imp,started:true};S.imp=1;S.taxStreak=0;S.mimp=0;
 S.acoes["Campanha de atração"]={u:true,r:"Campanha ativa por até 3 meses"};S.pau++;
 const ab=document.querySelector('[data-act="attraction"]');if(ab){ab.dataset.act="stop-attraction";ab.textContent="Encerrar campanha antecipadamente";}
 msg("m-ciclo","Campanha de atração iniciada: imposto Baixo por até 3 meses. A população crescerá 1% ao mês enquanto houver capacidade.","");
}
else if(d.act==="stop-attraction"){
 if(S.popCampaign?.started){
  S.imp=n(S.popCampaign.previousTax);S.taxStreak=0;S.mimp=0;S.popCampaign=null;
  const ab=document.querySelector('[data-act="stop-attraction"]');if(ab){ab.dataset.act="attraction";ab.textContent="Iniciar campanha de atração";}
  msg("m-ciclo","Campanha encerrada antes dos 3 meses. O imposto anterior foi restaurado e não há bônus final de Prosperidade.","");
 }
}
else if(d.act==="diplomatic"){
 const type=$("dipl-action").value,idx=$("dipl-target").value,fac=type.startsWith("fac-"),list=fac?S.fac:S.pot,pa=diplomaticCost(type);
 if(idx===""||!list?.[n(idx)]){alert("Selecione uma facção ou potência cadastrada.");return}
 if(n(S.pau)+pa>C.pa){alert(`PA insuficientes. Esta ação exige ${pa} PA; disponíveis: ${Math.max(0,C.pa-n(S.pau))}.`);return}
 const item=list[n(idx)],itemName=recordName(item);if(!itemName){alert("Esta facção ou potência está sem nome. Corrija o cadastro antes de registrar a ação.");return}const names={"fac-neg":"Negociação com facção","fac-conflict":"Intervenção em conflito entre facções","ext-neg":"Negociação diplomática","treaty":"Firmar / renovar tratado","alliance":"Negociar aliança","trade":"Negociar acordo comercial",war:"Declarar guerra",embargo:"Declarar embargo / bloqueio"};
 const action=names[type];S.pau+=pa;S.diplomaticActions=S.diplomaticActions||[];S.diplomaticActions.unshift({action,target:itemName,pa,purpose:$("dipl-purpose").value.trim(),result:$("dipl-result").value.trim(),year:S.ano,month:S.mes});
 if(type==="treaty"){item.trat=[String(item.trat||"").trim(),`Tratado firmado/renovado em ${S.ano}`].filter(Boolean).join("; ");item.venc=String(S.ano+1)}
 if(type==="war"||type==="embargo"){S.pol.push({nome:`${type==="war"?"Guerra":"Embargo"}: ${itemName}`,custo:`${pa} PA`,prazo:"Acompanhar como crise",resp:"Administração",sit:"Declarado",active:true,startedAt:`${S.ano}-${S.mes}`});}
 renderDiplomaticActions();rows("pol");$("dipl-purpose").value="";$("dipl-result").value="";notify(`${action} registrada: ${pa} PA gastos.`);
 }
 else if(d.act==="set-event"){
 const i=$("ev-sel").value,tier=n($("ev-tier").value),result=$("ev-result").value;
 if(i===""){alert("Selecione um evento.");return}
 const evKey=$("ev-sel").dataset.set||(isLuskan()?"luskan":"padrao");S.ev=evKey==="luskan"?{set:"luskan",id:EVL[n(i)].id,i:n(i),tier,done:false,result}:{set:"padrao",i:n(i),tier,done:false,result};
 showEv();save()
}
else if(d.act==="evapply"){applyCurrentEvent();showEv()}
else if(d.act==="ev-crisis"){const E=S.ev;if(!E||E.set!=="luskan"||E.crisis||!E.done)return;const e=EVL[E.i];S.pol.push({nome:`Crise derivada: ${e.name}`,custo:"",prazo:"A definir pelo Mestre",resp:"",sit:`Originada do evento de ${S.mes}/${S.ano} (§14)`,active:true,startedAt:`${S.ano}-${S.mes}`});E.crisis=true;rows("pol");showEv();notify("Crise derivada registrada na aba Crises.","success")}
else if(d.act==="close")close();
else if(d.act==="export"){downloadJSON({format:"dominios-urbanos-world",world:WORLD},"dominios-urbanos-backup.json")}
else if(d.act==="reset"){if(confirm("Reiniciar os dados administrativos desta cidade? O histórico já registrado será preservado.")){const c=activeCity(),year=S.ano,month=S.mes,name=S.nome,region=S.regiao;S=def();S.ano=year;S.mes=month;S.nome=name;S.regiao=region;if(c)c.current=S;build();showEv();updateCityContext()}}
else return;calc()});
$("imp").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;f.text().then(async x=>{try{const data=JSON.parse(x);if(data.format==="dominios-urbanos-world"&&data.world&&Array.isArray(data.world.cities)){if(confirm("Importar backup completo? As cidades atuais serão substituídas.")){WORLD={cities:data.world.cities.map(c=>({...c,id:/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(c.id)?c.id:uid(),current:normalizeState(c.current),history:c.history||{}})),activeCityId:data.world.activeCityId||null};if(!activeCity())WORLD.activeCityId=WORLD.cities[0]?.id||null;S=activeCity()?normalizeState(activeCity().current):def();await persistAllCities();showManager()}}else if(data.format==="dominios-urbanos-city"){const st=normalizeState(data.state);const c={id:uid(),name:st.nome||"Cidade importada",region:st.regiao||"",startYear:st.ano,startMonth:st.mes,current:st,history:{}};WORLD.cities.push(c);WORLD.activeCityId=c.id;await saveCityNow(c);showManager()}else{S=normalizeState(data);let c=activeCity();if(!c){c={id:uid(),name:S.nome||"Cidade importada",region:S.regiao||"",startYear:S.ano,startMonth:S.mes,current:S,history:{}};WORLD.cities.push(c);WORLD.activeCityId=c.id;}else{c.current=S;c.name=S.nome||c.name;c.region=S.regiao||c.region;}build();showEv();calc();updateCityContext()}}catch(err){alert("Arquivo inválido.")}})});

document.addEventListener("click",async e=>{
 if(e.target.closest?.("#admin-login-open")){showLogin();return}
 if(e.target.closest?.("#admin-login-close")){closeLogin();return}
 if(e.target.closest?.("#admin-signout")){
  if(db){const {error}=await db.auth.signOut();if(error)notify(friendlyDbError(error),"error");else notify("Sessão encerrada.","success")}
 }
});
document.addEventListener("submit",async e=>{
 if(e.target.id!=="admin-login-form")return;
 e.preventDefault();
 const email=$("admin-email").value.trim(),password=$("admin-password").value;
 const feedback=$("login-feedback");feedback.textContent="Verificando acesso…";
 const {data,error}=await db.auth.signInWithPassword({email,password});
 if(error){feedback.textContent=friendlyDbError(error);return}
 if(data.user?.id!==ADMIN_UID){await db.auth.signOut();feedback.textContent="Esta conta não possui autorização administrativa.";return}
 feedback.textContent="Acesso autorizado.";closeLogin();
});

S=def();showManager();addAccessBar();initSupabase();

document.addEventListener("change",e=>{
 if(!isAdmin&&e.target.dataset.specFocus)return;
 if(e.target.id==="history-year"){renderHistory();return}if(e.target.id==="dipl-action"){renderDiplomaticActions();return}if(e.target.id==="district-work-select"){renderDistrictWork();return}
 const id=e.target.dataset.specFocus;
 if(id){const set=new Set(S.specFocus||[]);e.target.checked?set.add(id):set.delete(id);S.specFocus=[...set];renderSpecializations();save()}
});
