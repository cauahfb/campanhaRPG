---
layout: ../../layouts/RulesLayout.astro
title: "Domínios Urbanos | Regras da Casa"
description: "Regras de administração de cidades e reinos: tesouro, indicadores, construções, facções, eventos mensais próprios de cada cidade e crises."
---
<main class="section-shell section-shell--detail">
<div class="rule-detail-hero">
  <a class="back-link" href="/regras-da-casa/">← Todas as regras</a>
  <div class="rule-art rule-art--dominios-urbanos">
    <img src="/images/regras/apresentacao/dominios-urbanos.png" alt="Conselheiros e símbolos de poder político sobre um mapa de uma cidade portuária ao entardecer." loading="eager" />
  </div>
  <div class="rule-detail-heading">
    <span class="rule-category">Sistemas especiais</span>
    <h1>Domínios Urbanos</h1>
    <p>Administração de cidades e reinos</p>
  </div>
</div>

<article class="rule-prose">

> **Ferramenta online.** Acompanhe o tesouro, os indicadores, as obras e o histórico de cada cidade da campanha no [Domínios Urbanos](/dominios-urbanos/).

## Cada cidade tem a sua própria história

Domínios Urbanos é um sistema único, mas **cada cidade o vive de um jeito**. Nenhuma cidade é igual à outra:

- **Eventos próprios.** Cada cidade pode ter a sua tabela de eventos mensais, com problemas e oportunidades que só fazem sentido ali: gangues num porto, um conclave numa torre, uma festa de colheita numa vila (§13.5).
- **Facções e potências próprias.** Cada cidade tem as suas guildas, casas nobres, templos e vizinhos, com interesses que não obedecem ao governo (§10 e §11).
- **Distritos e obras próprios.** A população, a capacidade e as construções são registradas por cidade, e cada obra segue o seu próprio prazo e custo (§6).
- **Orçamento e imposto próprios.** Cada governo decide como dividir a receita entre as áreas e que imposto cobrar (§5).
- **Histórico próprio.** Cada mês fica registrado: o evento, a intensidade, as decisões e o resultado. A cidade tem memória.

Isso significa que o que funcionou em uma cidade pode falhar em outra, e que o Mestre pode e deve **adaptar eventos, facções e ganchos** à história de cada lugar.

## Sumário

<div style="columns: 2 300px; column-gap: 40px;">

- [1. Visão geral](#secao-1)
- [2. Folha de referência](#secao-2)
- [3. A cidade: escala, capacidade e indicadores](#secao-3)
- [4. Governo e administração](#secao-4)
- [5. Economia](#secao-5)
- [6. Distritos, construções e reconstrução](#secao-6)
- [7. Políticas públicas](#secao-7)
- [8. Ações administrativas](#secao-8)
- [9. População](#secao-9)
- [10. Facções](#secao-10)
- [11. Relações externas](#secao-11)
- [12. Segurança e defesa](#secao-12)
- [13. Eventos mensais](#secao-13)
- [14. Crises](#secao-14)
- [15. Especialização, declínio e colapso](#secao-15)
- [16. Aventuras administrativas e modos de jogo](#secao-16)
- [17. Exemplo de ciclo mensal](#secao-17)
- [18. Adaptação e escala](#secao-18)
- [19. Ficha de administração](#secao-19)

</div>

<h2 id="secao-1">1. Visão geral</h2>

Domínios Urbanos transforma decisões administrativas em consequências claras: quanto custa manter uma cidade, quando um investimento se paga, o que acontece quando o povo perde a confiança no governo. O objetivo não é simular uma economia, e sim gerar **escolhas interessantes** e **motivos para aventuras**.

### 1.1. Princípios

- A cidade é um organismo: economia, segurança, saúde e política estão ligadas.

- Toda construção tem custo, manutenção e benefício.

- Não é possível financiar tudo ao mesmo tempo.

- Indicadores baixos têm consequências mecânicas reais.

- Facções e reinos vizinhos têm interesses próprios e não obedecem automaticamente ao governo.

- Problemas podem ser resolvidos com dinheiro, política ou aventura.

### 1.2. Como ler este documento

| **Se você quer...** | **Vá para** |
|---|---|
| Jogar o ciclo mensal | §2 (folha de referência) |
| Jogar de forma leve | §16 (modo simplificado) |
| Saber o que construir e quanto custa | §6 (obras, cobertura e catálogo) |
| Entender como as regras escalam com a população (milheiro) | §2.1, §6.2 e §18 |
| Ver um ciclo completo, passo a passo | §17 |
| Registrar a sua cidade | §19 (ficha) |

### 1.3. Como usar na mesa

- Cada ciclo mensal representa **um mês** de tempo narrativo. A maioria das mesas resolve **1 ciclo por sessão**, ou 1 ciclo por período de descanso entre aventuras.

- Um jogador (o **condutor** do ciclo) cuida das contas, do orçamento e do planejamento. Os testes têm um **responsável** escolhido pelo grupo, em rodízio (§4.3).

- Se o grupo passar meses fora da cidade, resolva os ciclos acumulados no modo simplificado (§16).

- Se o grupo estiver longe, um regente nomeado conduz o ciclo e o Mestre rola os testes usando apenas o bônus do nível de financiamento da área.

<h2 id="secao-2">2. Folha de referência</h2>

### 2.1. Base de cálculo: o milheiro

Quase todos os valores deste documento são dados **por milheiro**, isto é, por 1.000 habitantes. Para uma cidade qualquer, multiplique o valor por milheiro por **população ÷ 1.000**. Cidades com menos de 1.000 habitantes usam frações (500 habitantes = 0,5 milheiro).

Valores em gp arredondam para cima, de 5 em 5 gp. Trabalhadores arredondam para cima, em números inteiros (mínimo 1).

| **Escala com a população (por milheiro)** | **Não escala** |
|---|---|
| Receita base, mão de obra, equipes das obras e cobertura das construções | Preço, prazo e manutenção de cada construção (§6.3) |
| Custos e ganhos de políticas (§7), ações (§8) e eventos (§13) | PA por ciclo, CDs, bônus e penalidades de indicadores |
| Custo de reconstrução e expansão, por milheiro de capacidade (§6.4) | Efeitos de tratados e de facções |

### 2.2. O ciclo de administração

A administração corre em três ritmos. O **ciclo mensal** é o principal. A cada 3 ciclos há uma **revisão trimestral**, e a cada 12, uma **revisão anual**.

| **Ritmo** | **\#** | **O que acontece** | **Onde** |
|---|---|---|---|
| **Mensal** | 1 | **Receita.** Calcule a receita efetiva e desconte juros e tributo de vassalagem. Use o imposto e o orçamento **em vigor** (definidos no mês anterior) | §5.2 |
| | 2 | **Evento.** Role 1d12 (evento) e 1d20 (intensidade, com o modificador do financiamento em vigor) | §13 |
| | 3 | **Decisões.** Gaste os PA: resolver o evento do mês (Moderado ou Grave custa 1 PA), resolver crises, iniciar obras e políticas, usar ações do catálogo, negociar. Cada teste tem um responsável (§4.3) | §4, §8, §11, §13, §14 |
| | 4 | **Andamento.** As verbas das áreas pagam manutenção e custos mensais; obras e políticas avançam; a população varia | §5.3, §6, §9 |
| | 5 | **Fechamento.** Calcule a variação operacional (déficit ou superávit), leve o Saldo livre ao Tesouro e confira os gatilhos de meses seguidos | §3.4, §5.4 |
| | 6 | **Planejamento.** Defina as porcentagens das áreas e o nível de imposto **para o mês seguinte** (0 PA) | §5.3, §5.7 |
| **Trimestral** | — | Depois do Fechamento do 3º mês: aplique a fila de melhorias passivas (+1 por indicador, teto 15); libere os benefícios "após um trimestre"; recalcule ocupação, sobrecarga e cobertura; some os aportes dos patronos; zere o limite das ações do catálogo | §3.4, §5.3, §8 |
| **Anual** | — | Depois do Fechamento do 12º mês: avalie especializações (conceda as que cumprirem a exigência e retire as que não estiverem funcionando, §15.1); renove ou reveja tratados; renove ou encerre patronatos; libere os benefícios "após um ano" | §11, §15 |

O orçamento e o imposto só mudam no passo 6. Durante o mês, só os aportes pessoais dos personagens (§5.6) alteram a verba. Na criação da cidade, defina o orçamento e o imposto iniciais.

### 2.3. Limites por período

| **Recurso** | **Limite** | **Observação** |
|---|---|---|
| PA por ciclo | 3 (máximo recomendado: 6). Não acumulam | +1 PA por Secretaria especializada, Casa de conselho e Universidade (uma de cada por cidade) |
| Resolver eventos | Pequeno: 0 PA. Moderado ou Grave: 1 PA | Sem tentar resolver, o governo sofre o evento por completo (§13.3) |
| Iniciar obras | 1 PA por obra (2 PA se custar 10.000 gp ou mais) | Na prática, limitado por PA, Tesouro e mão de obra |
| Obras simultâneas | A soma dos trabalhadores alocados não pode passar de **20 por milheiro** (2% da população). Cada obra recebe pelo menos a equipe mínima | Equipes são proporcionais à população (§6.2) |
| Ações do catálogo (§8) | Cada ação pode ser usada **1 vez por trimestre** | Zera na revisão trimestral |
| Melhorias passivas de indicador | **+1 por indicador por trimestre**, até o teto de **15** (Corrupção: até 5) | O excedente entra em fila para o trimestre seguinte (§3.4) |
| Crises resolvidas e reformas | Sem limite de uso; podem passar do teto de 15 | Não entram no limite passivo (§3.4) |
| Acelerar obra | 1 PA por aceleração; no máximo 1 vez por obra por mês | Exige trabalhadores temporários adicionais e pagamento extra; reduz 1 mês do prazo restante (§6.2) |

### 2.4. Ritmo esperado de crescimento

Um milheiro com Prosperidade 12 (+5%), Prefeitura (eficiência de 80%) e imposto Padrão gera receita efetiva de **4.200 gp por mês**. No orçamento Equilibrado (§5.3), 20% disso, **840 gp por milheiro**, vão ao Tesouro como Saldo livre.

| **Período** | **Por milheiro** | **Cidade de 10 milheiros** | **O que costuma caber (10 milheiros)** |
|---|---|---|---|
| Mês | 840 gp | 8.400 gp | Uma obra pequena (5.000 gp) com folga, ou uma política e uma ação |
| Trimestre | 2.520 gp | 25.200 gp | Uma obra média (25.000 gp) ou várias pequenas |
| Ano | 10.080 gp | 100.800 gp | Uma obra grande (50.000 gp) e várias pequenas, ou formação de reserva |

O preço de cada construção é fixo. O que cresce com a população é a arrecadação e **o número de unidades de que a cidade precisa** para cobrir todos os habitantes (§6.2).

### 2.5. Fórmulas essenciais

| **Nome** | **Fórmula** |
|---|---|
| Receita base | 5.000 gp × milheiros |
| Bônus efetivo de uma construção | bônus pleno × (cobertura ÷ população, no máximo 100%) (§6.2) |
| Receita potencial | base × (1 + soma dos bônus efetivos, limitada ao teto da categoria) |
| Receita ajustada | potencial × (1 + modificadores de indicadores, imposto e eventos) |
| Eficiência de arrecadação | 70% + bônus de Prefeitura, Administração, Casa de câmbio ou Alfândega e Corrupção (§5.2). Mínimo 0%, máximo 100% |
| Receita efetiva | receita ajustada × eficiência |
| Receita distribuível | receita efetiva − juros − tributo de vassalagem |
| Nível de financiamento de uma área | (valor destinado + aportes) ÷ (percentual de referência × receita distribuível) |
| Saldo livre | parcela da receita distribuível não destinada às seis áreas |
| Variação operacional | Saldo livre + ganhos extraordinários − gastos emergenciais (§5.4) |
| Variação do Tesouro | variação operacional − investimentos (§5.4) |
| Mão de obra | 20 trabalhadores × milheiros |
| Equipe ideal e mínima de uma obra | trabalhadores por milheiro conforme o porte (8 a 40); mínima = 25% da ideal (§6.2) |
| Prazo ajustado | prazo-base × (equipe ideal ÷ trabalhadores alocados), arredondado para cima |
| Manutenção | 1% do custo da construção por mês |
| Crescimento populacional anual | +1% (base) +1% (Prosp e Saúde ≥ 11) +1% (Conf ≥ 11) −2% por indicador crítico ±1% pelo imposto (§9) |
| Modificador de intensidade de evento | 2 × bônus do nível de financiamento da área ligada ao evento (§13) |
| Teste de Administração | 1d20 + atributo + proficiência pertinente + bônus do nível de financiamento da área + outros modificadores, contra uma CD (com ajuste por nível do grupo, §4.3) |
| Custo para acelerar uma obra | 10% do custo original, arredondado para cima em múltiplos de 5 gp; exige trabalhadores adicionais equivalentes a 25% da equipe ideal (§6.2) |

**Abreviações:** Estab (Estabilidade), Prosp (Prosperidade), Infra (Infraestrutura), Conf (Confiança Popular), Corr (Corrupção), Seg (Segurança), Saúde (Saúde Pública), PA (Pontos de Administração), pp (pontos percentuais).

<h2 id="secao-3">3. A cidade: escala, capacidade e indicadores</h2>

### 3.1. Escala e capacidade populacional

| **Categoria** | **População** | **Teto de bônus econômico de construções** |
|---|---|---|
| Aldeia | Até 500 | +10% |
| Vila | 501–2.000 | +10% |
| Cidade pequena | 2.001–5.000 | +10% |
| Cidade média | 5.001–15.000 | +20% |
| Cidade grande | 15.001–50.000 | +30% |
| Metrópole | 50.001–100.000 | +40% |
| Grande metrópole | Acima de 100.000 | +50% |

As categorias são referências administrativas, não regras oficiais de D&D.

**Capacidade populacional** é o número de pessoas que a infraestrutura consegue sustentar: a soma da capacidade efetiva dos distritos (§6.1). Ela pode ser maior ou menor que a população atual. Para aumentá-la, reconstrua ou melhore distritos, ou crie novos com a Expansão urbana (§6.4).

| **Ocupação (população ÷ capacidade)** | **Situação** | **Consequência** |
|---|---|---|
| Até 80% | Confortável | Nenhuma |
| 81–100% | Elevada | Novos habitantes exigem planejamento |
| 101–120% | Sobrecarga | Saúde −1 e Infra −1 por trimestre |
| Acima de 120% | Superlotação | Saúde −1 e Infra −1 por mês; eventos de epidemia e abastecimento têm intensidade com desvantagem |

> **Atenção. Capacidade não é cobertura.** Capacidade (§3.1) é quanta gente a cidade abriga. Cobertura (§6.2) é quanta gente cada construção atende. São medidas diferentes e não se misturam.

### 3.2. Os sete indicadores

Cada indicador varia de 0 a 20 e começa em 10, salvo quando o cenário definir outro valor.

| **Indicador** | **Representa** |
|---|---|
| Estabilidade | Continuidade do governo, das instituições e da ordem política |
| Prosperidade | Comércio, produção e capacidade de gerar riqueza |
| Infraestrutura | Qualidade de construções, vias, redes e serviços urbanos |
| Confiança Popular | Legitimidade do governo perante os habitantes |
| Corrupção | Desvio de recursos e influência ilícita. **É o único em que valores altos são ruins** |
| Segurança | Capacidade de prevenir crimes e responder a ameaças |
| Saúde Pública | Saneamento, assistência médica e controle de doenças |

| **Valor** | **Condição** |
|---|---|
| 0 | Colapso |
| 1–5 | Crítico |
| 6–10 | Regular |
| 11–15 | Bom |
| 16–20 | Excelente |

Para Corrupção a leitura é inversa: 0–5 é uma administração controlada e 16–20 é um governo capturado por interesses ilícitos. Nas regras, **melhorar** Corrupção é reduzi-la (−1) e **piorar** é aumentá-la (+1).

### 3.3. Efeitos mecânicos

As faixas 6–10 não têm efeito. O valor 0 inclui os efeitos da faixa 1–5 e substitui o modificador numérico quando houver um mais severo. A mesma penalidade não se aplica duas vezes ao mesmo acontecimento.

| **Indicador** | **0 (colapso)** | **1–5 (crítico)** | **11–15 (bom)** | **16–20 (excelente)** |
|---|---|---|---|---|
| Estab | Governo sem autoridade efetiva | Desvantagem em testes de governança e controle político | — | 1×/ciclo, repita um teste de ordem política |
| Prosp | Receita −30% | Receita −10% | Receita +5% | Receita +10% |
| Infra | Manutenção +25% | Manutenção +10% | +1 em testes de obras | Manutenção de infraestrutura −10% |
| Conf | Risco de revolta ou deposição | Receita −10%; desvantagem em testes de apoio popular | +1 em testes de cooperação popular | 1×/ciclo, vantagem em uma ação que dependa de apoio popular |
| Seg | Perda de controle de áreas | Desvantagem em testes de segurança | +1 em testes de segurança | 1×/ciclo, repita um teste de segurança |
| Saúde | Crise sanitária generalizada | Receita −10% | +1 em testes sanitários | 1×/ciclo, repita um teste sanitário |

| **Corrupção** | **Efeito na eficiência de arrecadação (§5.2)** |
|---|---|
| 0–5 | +10 pp |
| 6–10 | 0 |
| 11–15 | −5 pp |
| 16–19 | −10 pp; desvantagem em auditorias |
| 20 | −20 pp; risco de captura institucional |

### 3.4. Evolução dos indicadores

Os gatilhos abaixo são conferidos no passo 5 (Fechamento) do ciclo. **Déficit** e **superávit** são sempre operacionais (§5.4).

| **Situação** | **Alteração** |
|---|---|
| 2 meses seguidos de déficit operacional | Conf −1 |
| 3 meses seguidos de déficit operacional | Estab −1 (além do anterior) |
| 3 meses seguidos de superávit operacional, com todas as áreas em Padrão ou melhor e o Tesouro na reserva mínima (§5.4) | Conf +1 (ganho passivo) |
| Nível de financiamento de uma área mantido por meses seguidos | O indicador relacionado piora ou melhora conforme o nível (§5.3) |
| Nível de imposto mantido por meses seguidos | Conf, Estab e população variam conforme o nível (§5.7) |
| Epidemia não controlada | Saúde −1 por mês |
| Evento de criminalidade não resolvido | Seg −1 |
| Corrupção comprovada no governo | Corr +1 |
| Reforma administrativa bem-sucedida | Estab +1 |
| Crise resolvida com sucesso | +1 no indicador relacionado |
| Falha grave de abastecimento | Prosp −1 |
| Motim ou revolta não resolvido | Estab −1 e Conf −1 |

Os benefícios de construções e políticas (+1 em um indicador) são incrementos permanentes enquanto a estrutura existir e sua manutenção estiver paga. Se ela for destruída ou abandonada, o incremento se perde.

**Limite de crescimento passivo.** Construções, políticas, ações do catálogo, patronatos, especializações, superávit prolongado, financiamento Intenso e imposto baixo concedem no máximo **+1 por indicador a cada trimestre**. O excedente entra em fila para o trimestre seguinte.

**Teto de 15.** Essas melhorias passivas nunca levam um indicador acima de **15**. Para Corrupção, o equivalente é **5**: melhorias passivas não a reduzem abaixo de 5. Passar disso só é possível por crises resolvidas, reformas administrativas, resoluções extraordinárias de eventos e acontecimentos extraordinários. Esses ganhos não entram no limite de +1 por trimestre nem sofrem o teto.

**Efeitos temporários** (como o +1 Seg do Toque de recolher, §8) não contam no limite passivo, mas desaparecem quando a duração termina.

**Recuperação.** Um indicador crítico não se recupera sozinho. É preciso uma ação, uma obra ou uma política que justifique a melhora.

<h2 id="secao-4">4. Governo e administração</h2>

### 4.1. Estrutura e conselho

O governo pode ser uma monarquia, república, oligarquia mercantil, teocracia, governo militar, regência, administração colonial ou governo compartilhado. O sistema não decide quem tem legitimidade para governar; isso depende do cenário.

Para governos com conselho, defina o número de assentos, quem vota, como os representantes são escolhidos e quais matérias exigem:

- **Maioria simples:** mais votos favoráveis que contrários entre os votos válidos.

- **Maioria qualificada:** proporção definida pelo estatuto, como dois terços.

- **Consentimento específico:** aprovação expressa de uma parte determinada.

Empates não aprovam propostas. Abstenções e ausências não contam como consentimento.

**Matérias protegidas** (tratados, direitos de organizações, confisco de propriedades protegidas, declaração de guerra, mudanças na constituição local) exigem consentimento expresso das partes envolvidas, independentemente da votação.

### 4.2. Capacidade administrativa e financiamento das áreas

A capacidade administrativa da cidade não depende de contratar um especialista para cada teste. Ela é representada pelo **nível de financiamento** da área pertinente (§5.3), que dá um modificador de **−2 a +3** aos testes ligados àquela área.

Cargos, conselheiros e agentes podem existir na ficção, mas não concedem bônus numérico individual. Contratar alguém pode justificar vantagem, acesso a informações, redução de prazo ou uma consequência narrativa, mas não substitui o bônus do financiamento. Sabotagem, vazamento de informações e corrupção são tratados como elementos de eventos e conspirações (§13).

Um personagem pode ajudar em um teste quando participar diretamente da atividade (§4.3).

### 4.3. Teste de Administração

Use quando uma decisão tiver resultado incerto.

> **Regra. 1d20 + modificador de atributo + proficiência pertinente + bônus do nível de financiamento da área + outros modificadores**, contra uma CD.

| **Atributo** | **Aplicação** |
|---|---|
| Inteligência | Planejamento, economia, engenharia, burocracia |
| Sabedoria | Saúde pública, fiscalização, avaliação social, prevenção de crises |
| Carisma | Diplomacia, liderança, negociação, apoio popular |

O Mestre escolhe a perícia que faça sentido (Investigação para auditorias, Persuasão para diplomacia, Medicina para saúde, História para planejamento com precedentes, e assim por diante). A proficiência só entra se for pertinente. Vantagem e desvantagem seguem as circunstâncias (informação confiável, participação de especialistas e apoio popular de um lado; sabotagem, falta de recursos e oposição política de outro), sem contar a mesma circunstância duas vezes.

| **Dificuldade** | **CD** |
|---|---|
| Simples | 10 |
| Moderada | 12 |
| Desafiadora (padrão) | 15 |
| Difícil | 18 |
| Muito difícil | 22 |
| Extraordinária | 25 |

**Ajuste de CD por nível do grupo (recomendado).** Personagens de nível alto têm bônus muito maiores que os de níveis iniciais. Some o acréscimo abaixo a todas as CDs deste documento (testes de Administração, ações do catálogo, eventos, crises e diplomacia). Em mesas com níveis variados, use o nível médio.

| **Nível do grupo** | **Acréscimo à CD** |
|---|---|
| 1–4 | +0 |
| 5–10 | +2 |
| 11–16 | +4 |
| 17–20 | +5 |

| **Resultado** | **Efeito** |
|---|---|
| Sucesso por 10 ou mais | Extraordinário: benefício extra, prazo ou custo reduzido |
| Sucesso por 5–9 | Expressivo: pequeno benefício (por exemplo, −10% do custo) |
| Sucesso por 0–4 | Executado como planejado |
| Falha por 1–4 | Parcial: atraso, custo extra de 10% ou benefício menor |
| Falha por 5–9 | Com consequência: objetivo não atingido; custo extra, Conf −1 ou Corr +1 |
| Falha por 10 ou mais | Grave: interrupção, sabotagem ou crise. Nunca uma catástrofe automática |

**Ajuda.** Um personagem ou especialista com participação real na atividade concede vantagem. Uma mesma pessoa não ajuda vários projetos independentes.

#### Quem rola o teste

> **Regra.** Antes de rolar, o grupo escolhe um **responsável** pelo teste: o personagem cuja atuação a ficção justifica (quem negocia, quem inspeciona, quem comanda). O responsável usa o **próprio atributo e as próprias proficiências**. Cada personagem rola um teste antes que qualquer um role o segundo; quando todos já rolaram, a ordem recomeça.

- **Por que rodízio.** Sem ele, a administração viraria função do personagem com o melhor atributo. Com o rodízio, todos participam, e o grupo decide em que ordem cada um assume os testes do ciclo.

- **Sem média nem soma.** Não se tira média de atributos nem se somam modificadores de vários personagens. Os demais só participam como ajuda (vantagem), conforme acima.

- **Grupo pequeno.** Em um grupo de um personagem, ele rola todos os testes. Em um grupo de dois, a ordem alterna.

- **Personagem ausente.** Se o responsável escolhido não estiver na cidade, o grupo escolhe outro. Se ninguém estiver, o Mestre rola por um regente nomeado (§1.3), sem atributo nem proficiência: apenas o bônus do nível de financiamento da área e a CD normal.

- **Testes opostos.** Em negociações e conflitos com facções ou potências (§10, §11), o Mestre rola pelo outro lado.

### 4.4. Pontos de Administração (PA)

A cidade começa com **3 PA por ciclo**. Secretaria especializada, Casa de conselho e Universidade concedem +1 cada, no máximo uma de cada por cidade. O limite recomendado é 6. PA não usados não acumulam.

| **Tipo** | **Custo** | **Exemplos** |
|---|---|---|
| Ordinária | 0 PA | Planejar o orçamento e o imposto do mês seguinte, aprovar manutenção, fiscalizar setores, enfrentar um evento Pequeno (§13) |
| Estratégica | 1 PA | Enfrentar um evento Moderado ou Grave (§13), iniciar obra ou reconstrução, financiar política, usar uma ação do catálogo (§8), negociar com facção ou reino, investigar corrupção, reorganizar a guarda, reforma administrativa, resolver crise, negociar tratado |
| Grande projeto ou extraordinária | 2 PA | Obra de 10.000 gp ou mais, declarar guerra, reformar o governo, declarar estado de emergência |

Os PA são gastos ao iniciar a ação. Projetos em andamento não consomem PA nos meses seguintes. Ações podem exigir dinheiro adicional.

Acelerar uma obra em andamento custa **1 PA por aceleração**, além do investimento adicional em gp e da mão de obra temporária exigida (§6.2).

<h2 id="secao-5">5. Economia</h2>

### 5.1. Tesouro

O Tesouro é o dinheiro do governo. Ele é separado da riqueza pessoal dos governantes e dos recursos de comerciantes, templos, guildas e cidadãos. Serve para custear obras, reconstruções, o início de políticas, ações, eventos, respostas a crises e dívidas. O Saldo livre mensal entra no Tesouro.

O documento não define um Tesouro inicial: cada mesa decide com quanto a cidade começa.

### 5.2. Receita

**Receita base:** **5.000 gp por milheiro** (população ÷ 1.000 × 5.000). É uma referência abstrata de capacidade tributária, não a riqueza da cidade.

**Bônus de construções:** some os bônus efetivos (§6.2) das construções econômicas, limitados ao teto da categoria (§3.1), e aplique sobre a base. O resultado é a **receita potencial**.

**Modificadores:** some os percentuais abaixo e aplique sobre a receita potencial. O resultado é a **receita ajustada**.

| **Fonte** | **Modificador** |
|---|---|
| Prosp, Conf e Saúde | Conforme §3.3 |
| Nível de imposto | Conforme §5.7 |
| Bloqueio comercial ou embargo | −25% |
| Guerra ou conflito prolongado (mais de 3 meses) | −20% |
| Desastre natural (temporário) | −10% a −30% |

Não aplique duas vezes o mesmo problema (por exemplo, crime que já está refletido em Seg).

**Eficiência de arrecadação:** começa em 70%.

- +10 pp se houver Prefeitura.

- +5 pp se Administração e justiça estiver em Reforçado, ou +10 pp se estiver em Intenso ou melhor.

- +5 pp por Casa de câmbio ou Alfândega (não acumulam entre si).

- Some o modificador de Corrupção (§3.3). Mínimo 0%, máximo 100%.

**Receita efetiva** = receita ajustada × eficiência.

**Receita distribuível** = receita efetiva − juros de dívidas − tributo de vassalagem (§11.3). Juros e tributo são descontados **antes** da distribuição. É a receita distribuível que o orçamento divide (§5.3).

### 5.3. Orçamento e financiamento das áreas

A receita distribuível é dividida em seis áreas mais o Saldo livre. A cada mês, no passo de Planejamento (0 PA), os jogadores escolhem a porcentagem destinada a cada área **para o mês seguinte**. A soma deve ser 100%.

**Referências de uma cidade funcional.** Os valores ilustram **um milheiro** com receita distribuível de 4.200 gp (Prosperidade 12, Prefeitura, Administração em Padrão, imposto Padrão, sem juros). Em 10 milheiros, multiplique por 10. Calcule sempre a partir da receita distribuível real.

| **Área** | **Referência** | **Valor por milheiro** | **Indicador relacionado** | **Testes e eventos que ela bonifica** |
|---|---|---|---|---|
| Guarda e policiamento | 18% | 756 gp | Seg | Segurança e crime; eventos 2 (motim) e 10 (espionagem) |
| Defesa militar | 12% | 504 gp | Estab | Mobilização e defesa; evento 3 (piratas), invasões e guerra |
| Infraestrutura | 16% | 672 gp | Infra | Obras e reparos; eventos 1, 5 e 7 |
| Serviços públicos | 14% | 588 gp | Conf | Apoio popular, festivais, cultura; evento 9 |
| Saúde e assistência | 10% | 420 gp | Saúde | Epidemias e saúde; evento 6 |
| Administração e justiça | 10% | 420 gp | Corr (melhora ao descer) | Auditorias, burocracia, diplomacia; eventos 4, 8, 11 e 12 |
| **Saldo livre** | **20%** | **840 gp** | — | Vai ao Tesouro; não concede bônus |

O Saldo livre não é uma sétima área operacional: é o que sobra depois das áreas e vai ao Tesouro, para obras, políticas, ações, reservas e imprevistos. Não é dinheiro pessoal dos governantes.

**Nível de financiamento.** Compare o percentual efetivamente destinado à área com a referência dela. Exemplo: destinar 27% à Guarda, cuja referência é 18%, é financiá-la a 150% da referência (Intenso).

| **Nível** | **Financiamento (% da referência)** | **Bônus nos testes** | **Modificador de intensidade de eventos** | **Consequência** |
|---|---|---|---|---|
| Subfinanciado | Abaixo de 50% | −2 | −4 | Após 2 meses seguidos, o indicador relacionado piora em 1 (repete a cada 2 meses) |
| Reduzido | 50% a 99% | −1 | −2 | Após 3 meses seguidos, o indicador relacionado piora em 1 (repete a cada 3 meses) |
| Padrão | 100% a 124% | +0 | 0 | — |
| Reforçado | 125% a 149% | +1 | +2 | Custa 25% a mais que a referência |
| Intenso | 150% a 199% | +2 | +4 | Custa 50% a mais. Após 3 meses seguidos, o indicador relacionado melhora em 1 |
| Máximo | 200% ou mais | +3 | +6 | Custa 100% a mais. Após 2 meses seguidos, o indicador relacionado melhora em 1 |

Para Administração e justiça, o indicador relacionado é Corrupção: "piorar" é subir 1 e "melhorar" é descer 1. Os ganhos de Intenso e Máximo são passivos e respeitam o limite de +1 por trimestre e o teto (§3.4). O modificador de intensidade é explicado no §13.

**Percentual da receita necessário em cada nível** (% da receita distribuível):

| **Área (referência)** | **Subfinanciado** | **Reduzido** | **Padrão** | **Reforçado** | **Intenso** | **Máximo** |
|---|---|---|---|---|---|---|
| Guarda (18%) | \< 9 | 9 a 17,9 | 18 a 22,4 | 22,5 a 26,9 | 27 a 35,9 | 36 ou mais |
| Defesa (12%) | \< 6 | 6 a 11,9 | 12 a 14,9 | 15 a 17,9 | 18 a 23,9 | 24 ou mais |
| Infraestrutura (16%) | \< 8 | 8 a 15,9 | 16 a 19,9 | 20 a 23,9 | 24 a 31,9 | 32 ou mais |
| Serviços públicos (14%) | \< 7 | 7 a 13,9 | 14 a 17,4 | 17,5 a 20,9 | 21 a 27,9 | 28 ou mais |
| Saúde e assistência (10%) | \< 5 | 5 a 9,9 | 10 a 12,4 | 12,5 a 14,9 | 15 a 19,9 | 20 ou mais |
| Administração e justiça (10%) | \< 5 | 5 a 9,9 | 10 a 12,4 | 12,5 a 14,9 | 15 a 19,9 | 20 ou mais |

**Custo extra mensal para subir de nível** (acima da referência, por milheiro, com receita distribuível de 4.200 gp):

| **Área** | **Reforçado (+25%)** | **Intenso (+50%)** | **Máximo (+100%)** |
|---|---|---|---|
| Guarda e policiamento | 189 gp | 378 gp | 756 gp |
| Defesa militar | 126 gp | 252 gp | 504 gp |
| Infraestrutura | 168 gp | 336 gp | 672 gp |
| Serviços públicos | 147 gp | 294 gp | 588 gp |
| Saúde e assistência | 105 gp | 210 gp | 420 gp |
| Administração e justiça | 105 gp | 210 gp | 420 gp |

Esse extra sai do Saldo livre ou de outra área. Em 10 milheiros, multiplique por 10. Reforçar a Guarda custa 22,5% do Saldo livre de referência; levá-la a Intenso custa 45%.

**Perfis de orçamento prontos.** Escolha um perfil e ajuste só o que importa, em vez de refazer as seis porcentagens todo mês.

| **Perfil** | **Guarda** | **Defesa** | **Infra** | **Serviços** | **Saúde** | **Admin** | **Livre** | **Observação** |
|---|---|---|---|---|---|---|---|---|
| Equilibrado | 18 | 12 | 16 | 14 | 10 | 10 | 20 | Todas em Padrão |
| Mobilização | 18 | 18 | 14 | 12 | 10 | 10 | 18 | Defesa Intensa; Infra e Serviços Reduzidas |
| Austeridade | 14 | 9 | 12 | 10 | 8 | 8 | 39 | Todas Reduzidas; acumula Tesouro, mas gera penalidades após 3 meses |

#### O que a verba de cada área paga

- A verba paga a **operação corrente** e a **manutenção** das construções da categoria correspondente (§6.3), além do **custo mensal das políticas** ligadas a ela (§7). Nunca são cobradas à parte do Tesouro.

- O que sobra da verba é consumido e **não se acumula** para o mês seguinte. Só o Saldo livre vai ao Tesouro.

- Se manutenção e custos mensais de uma área passarem da verba reservada, o governo realoca recursos de outra área ou aceita que as construções se deteriorem (perdem o benefício até serem reparadas).

- O **custo inicial** de obras, políticas, reconstruções, ações do catálogo e eventos sai do **Tesouro**, não das áreas.

- Serviços já cobertos por um tratado ou contrato com uma facção ou reino não são cobrados duas vezes: o Mestre reduz o custo de manutenção correspondente da área, sem alterar a referência.

- Juros de dívidas e tributo de vassalagem saem do topo (§5.2). As porcentagens das áreas incidem sobre o que sobra.

- A distribuição só muda no passo de Planejamento e vale para o mês seguinte. Durante o mês, apenas os aportes pessoais dos personagens (§5.6) alteram a verba. Aumentar uma área exige reduzir outra ou o Saldo livre: a realocação não cria dinheiro.

#### Patronos das áreas

Um personagem que aporte, em um mesmo trimestre, o equivalente a pelo menos **3 meses do valor de referência** de uma área torna-se patrono dela. O valor de referência mensal é o percentual de referência da área multiplicado pela receita distribuível atual (por milheiro: Guarda 2.268 gp em 3 meses, Saúde 1.260 gp; em 10 milheiros, 22.680 gp e 12.600 gp).

- Enquanto for patrono, o personagem recebe Conf +1 (ganho passivo, sujeito ao limite e ao teto da §3.4) e vantagem em um teste de Persuasão com a população por trimestre.

- O patronato dura **1 ano** e é renovado por um novo aporte qualificado dentro desse prazo.

- Cada personagem pode ter um patronato por vez, e ele não se acumula com novos aportes na mesma área.

- O título pode gerar influência política, cobranças públicas e expectativas de continuidade, a critério do Mestre.

### 5.4. Saldo, déficit e superávit

O documento separa o dinheiro que **mantém a cidade funcionando** (operação) do dinheiro que **constrói o futuro** (investimento). Só a operação define déficit e superávit.

> **Regra. Variação operacional** = Saldo livre + ganhos extraordinários − gastos emergenciais.
>
> **Variação do Tesouro** = variação operacional − investimentos.

| **Item** | **O que entra** |
|---|---|
| Ganhos extraordinários | Contratos, recompensas de expedições, vendas de concessões, eventos positivos |
| Gastos emergenciais | Custos de eventos, de crises e do estado de emergência, ações do catálogo (§8) e mobilização militar |
| Investimentos | Custo inicial e parcelas de obras, reconstruções e expansões; custo inicial de políticas |

**Déficit:** a variação operacional do mês é negativa. **Superávit:** é positiva. Variação zero não conta como nenhum dos dois e interrompe as duas sequências.

Empréstimos recebidos e amortização do principal de dívidas não entram no cálculo (os juros já foram descontados na distribuição).

**Investimento exige Tesouro.** Uma obra, reconstrução ou política só começa se o Tesouro cobrir o custo inicial (ou a primeira parcela, se for parcelada). O pagamento adicional para acelerar uma obra também é investimento. Investir não causa déficit. Gastar além do Tesouro, sim: se o Tesouro ficar negativo, a cidade está **insolvente**. O governo escolhe o que sacrificar: serviços são suspensos, pagamentos a prestadores e funcionários atrasam, contratos são suspensos e obras param.

**Reserva mínima.** O superávit prolongado só rende Conf +1 (§3.4) se o Tesouro tiver pelo menos **40% de uma receita distribuível mensal**, o equivalente a 2 meses de Saldo livre de referência (por milheiro: 1.680 gp).

Os efeitos de meses seguidos de déficit ou superávit estão em §3.4. Um único mês de déficit não causa colapso.

### 5.5. Dívidas

Bancos, casas mercantes, nobres, templos, organizações e governos estrangeiros podem emprestar. Cada empréstimo define valor, juros (1% a 5% ao mês, conforme o risco), prazo, garantias e consequências do calote. Os juros são pagos antes da distribuição do orçamento (§5.2). Uma dívida também gera dependência política e concessões.

### 5.6. Investimentos pessoais dos personagens

Os personagens podem usar sua própria riqueza para acelerar o desenvolvimento da cidade. Os aportes são voluntários e não substituem as decisões do governo.

- **Aporte ao orçamento:** o personagem doa gp diretamente a uma das seis áreas. O valor é somado à verba daquela área no mês e entra no cálculo do nível de financiamento (§5.3). Feito depois da rolagem do evento (passo 3 do ciclo), conta para o bônus dos testes e para os gatilhos de meses seguidos, mas não muda a intensidade já rolada. O efeito dura somente naquele mês; manter o nível exige novos aportes mensais. O aporte não aumenta a receita efetiva nem o Saldo livre.

- **Obra ou política paga pelo personagem:** o personagem paga todo ou parte do custo inicial, reduzindo o desembolso do Tesouro. A obra ou política pertence à cidade e concede seus benefícios normais. A manutenção continua sendo paga pela área correspondente, salvo se o personagem assumir expressamente esse custo.

- **Empréstimo pessoal ao Tesouro:** o personagem empresta dinheiro ao governo, com juros de 1% a 5% ao mês, prazo, garantias e condições definidos por contrato (§5.5). O personagem recebe o pagamento e a cidade assume uma dívida. O empréstimo não é uma doação nem concede patronato.

**Patronato.** Contam apenas aportes efetivamente doados à mesma área dentro do trimestre (§5.3). Empréstimos e pagamentos diretos de obras não contam. O patronato não dá controle administrativo nem direito automático a cargos, contratos ou votos.

### 5.7. Imposto

O nível de imposto é definido no passo de Planejamento e vale para o mês seguinte. O imposto troca **ouro por aceitação popular**: o que se ganha em gp se perde em pontos, e vice-versa. Mudar de nível reinicia a contagem de meses seguidos.

| **Nível** | **Receita** | **Efeito enquanto o nível durar** |
|---|---|---|
| Muito baixo | −30% | Conf +1 a cada 3 meses seguidos; população +1% ao ano; vantagem na intensidade dos eventos 8 e 11 |
| Baixo | −15% | Conf +1 a cada 6 meses seguidos; vantagem na intensidade dos eventos 8 e 11 |
| Padrão | 0% | Nenhum |
| Alto | +15% | Conf −1 a cada 3 meses seguidos |
| Muito alto | +30% | Conf −1 a cada 2 meses seguidos; Estab −1 a cada 6 meses seguidos; população −1% ao ano |

- A variação de receita soma-se aos demais modificadores (§5.2). Em 10 milheiros, com eficiência de 80%, Alto e Baixo mudam a receita efetiva em cerca de ±6.000 gp por mês, e Muito alto e Muito baixo em cerca de ±12.000 gp.

- Os **ganhos** de Conf são passivos: respeitam o limite de +1 por trimestre e o teto de 15 (§3.4). As **perdas** não têm limite, então imposto alto sustentado leva a Conf crítico.

- A ação Campanha de atração (§8) impõe o nível Baixo por até 3 meses.

<h2 id="secao-6">6. Distritos, construções e reconstrução</h2>

### 6.1. Distritos

Cada distrito tem nome, população, capacidade nominal, condição, construções, influência de facções e problemas locais. Em reinos, trate províncias ou regiões como distritos.

A **capacidade nominal** é a população que o distrito comportaria funcionando normalmente. A **capacidade efetiva** depende da condição:

| **Condição** | **Descrição** | **Capacidade efetiva** |
|---|---|---|
| Destruído | Infraestrutura praticamente inexistente | 0% |
| Arruinado | Estruturas danificadas, serviços interrompidos | 25% |
| Precário | Funciona com limitações | 50% |
| Funcional | Serviços básicos disponíveis | 100% |
| Desenvolvido | Infraestrutura consolidada | 110% |
| Próspero | Altamente desenvolvido e produtivo | 120% |

### 6.2. Regras de construção

Esta seção responde a três perguntas: **quanto custa**, **quanta gente atende** e **quantos trabalhadores e quanto tempo exige**.

#### Custo fixo

O preço de uma construção é fixo em gp e representa **uma unidade física padronizada**, com materiais e mão de obra. A mesma estrutura custa o mesmo em uma aldeia, em uma vila ou em uma metrópole. Prazo e manutenção também não mudam com a população. Se a cidade precisar de mais alcance, ela constrói **mais unidades**, e cada uma paga o próprio custo.

**Referência de preços.** Custos e prazos partem do *Dungeon Master's Guide* (2014, p. 128), adaptados e estimados onde o livro não lista (§6.3).

**Pagamento.** O custo sai do Tesouro ao iniciar a obra. Se preferir, o governo pode parcelá-lo em parcelas mensais iguais ao longo do prazo. Obra é investimento (§5.4).

**Prazo em meses.** O catálogo traz o prazo em dias e em meses. Arredonde sempre para cima: um projeto de 100 dias ocupa 4 meses.

Equipamentos especiais, itens mágicos, componentes raros, terreno, licenças e mão de obra extraordinária são custos à parte, salvo quando o Mestre decidir incluí-los.

#### Cobertura

**Cobertura** é o número de milheiros de habitantes que uma construção atende. É o que faz o benefício acompanhar o tamanho da cidade sem mudar o preço.

> **Regra. Regra de bolso do catálogo: 2 milheiros de cobertura por 1.000 gp de custo.** Um Mercado local (5.000 gp) atende 10 milheiros. Um Hospital (25.000 gp) atende 50 milheiros.
>
> Construções com "—" na coluna de cobertura não dependem da população (como Prefeitura, Farol ou Muralha): valem para a cidade inteira e não escalam.
>
> Construções "Distritais" atendem um distrito: a cobertura é a população do distrito atendido.

A cobertura funciona de duas formas:

- **Bônus de receita (%).** Cada tipo de construção rende o bônus pleno multiplicado pela fração da população que ela cobre: **bônus × (cobertura total do tipo ÷ população), no máximo 100%.**

- **Bônus de +1 em indicador.** O +1 vale quando a cobertura total do tipo **alcança a população da cidade**. Cobertura parcial não dá o +1, mas conta para completá-lo depois.

Para saber de quantas unidades precisa, divida a população pela cobertura e arredonde para cima.

> **Exemplo.** Uma cidade de 30 milheiros tem 2 Mercados locais (cobertura total de 20 milheiros, ou 67%). Cada Mercado vale +2% de receita, então o bônus efetivo é 2% × 0,67 ≈ **+1,3%**. Com o terceiro Mercado, a cobertura chega a 30 milheiros e o bônus fica cheio, **+2%**.
>
> Para um +1 de Saúde por Enfermaria (cobertura 10 milheiros), a mesma cidade precisa de 3 Enfermarias. Duas não dão nada.

**Linhas de construção.** Algumas construções cumprem a mesma função em portes diferentes. Elas formam uma **linha**: as coberturas se somam, mas só o benefício do edifício de **maior porte presente** conta (uma vez).

| **Linha** | **Construções** | **Função** |
|---|---|---|
| Atendimento médico | Enfermaria, Hospital | Saúde |
| Portuária | Cais simples, Docas comerciais, Porto comercial | Comércio marítimo |

> **Exemplo.** Uma cidade portuária de 50 milheiros tem Docas comerciais (cobertura 30) e um Cais simples (10). A cobertura da linha é 40 (80%). Vale o benefício das Docas, +2%, multiplicado por 0,8: **+1,6%**.

**Unidades distritais.** Aqueduto, Rede de esgoto, Sistema de drenagem e Posto de guarda atendem um distrito por unidade. O +1 de Saúde do Aqueduto ou do esgoto vale quando os distritos atendidos somam a população da cidade, ou seja, quando todos os distritos têm a unidade.

**Tetos.** O bônus total de receita continua limitado ao teto da categoria da cidade (§3.1). O +1 de indicador continua sujeito ao limite de +1 por trimestre e ao teto de 15 (§3.4). Construções de tipos diferentes somam entre si, salvo quando formarem uma linha.

#### Mão de obra e equipes

A cidade tem trabalhadores equivalentes a **2% da população**, ou **20 por milheiro**: a *mão de obra*. A soma dos trabalhadores alocados às obras em andamento não pode ultrapassar esse total.

Cada obra tem uma **equipe ideal** e uma **equipe mínima**, ambas **proporcionais à população** e dadas em trabalhadores por milheiro, conforme o porte da obra (definido pelo custo). A mínima é 25% da ideal.

| **Porte** | **Custo da obra** | **Equipe ideal (por milheiro)** | **Equipe mínima (por milheiro)** | **Exemplos** |
|---|---|---|---|---|
| Pequena | Até 5.000 gp | 8 | 2 | Mercado local, Prefeitura, Enfermaria |
| Média | 5.001 a 25.000 gp | 12 | 3 | Posto de guarda, Hospital, Teatro |
| Grande | 25.001 a 100.000 gp | 20 | 5 | Templo, Fortaleza, Universidade |
| Monumental | Acima de 100.000 gp | 40 | 10 | Palácio ou grande castelo |

Arredonde o número de trabalhadores para cima (mínimo 1). Como as equipes acompanham a população, **uma aldeia e uma metrópole levam o mesmo prazo** para erguer a mesma obra com a equipe ideal. Muda só o número de pessoas.

**Menos gente, mais tempo.** É possível alocar menos que a equipe ideal, nunca menos que a mínima. Com mais que a ideal (até o dobro), o prazo cai. O custo não muda.

> **Regra. Prazo ajustado = prazo-base × (equipe ideal ÷ trabalhadores alocados)**, arredondado para cima em meses. Com a equipe mínima, o prazo nunca passa de 4 vezes o prazo-base. Com o dobro da ideal, cai até a metade.

Uma obra nova só começa quando houver gente livre para atingir pelo menos a equipe mínima.

> **Exemplo. Cidade de 10 milheiros** (mão de obra: 200). Um Mercado local pede equipe ideal de 80 (8 por milheiro) e mínima de 20. Com 200 trabalhadores, a cidade toca dois Mercados com equipe ideal (160) e um Posto de guarda com a mínima (30), um total de 190.
>
> **Aldeia de 0,5 milheiro** (mão de obra: 10). Um Mercado local pede equipe ideal de 4 e mínima de 1. A aldeia constrói em 2 meses com 4 trabalhadores, ou em 8 meses com 1.
>
> **Palácio** (equipe ideal de 40 por milheiro, o dobro da mão de obra de 20). Usando toda a mão de obra, leva 40 × (40 ÷ 20) = **80 meses**, em qualquer cidade. É um projeto de gerações.

#### Gestão de obras em andamento

As regras abaixo valem para construções, reconstruções e expansões. Cada projeto mantém seu custo original, prazo-base, prazo restante, progresso e equipe originalmente alocada. As ações de gestão não devolvem automaticamente valores já investidos.

**Suspender obra.** O governo pode suspender uma obra em andamento sem custo adicional e sem gastar PA. A obra para imediatamente: não consome meses de prazo nem avança durante o período suspenso. O progresso já realizado e o tamanho da equipe originalmente alocada ficam registrados. Os trabalhadores são liberados e podem ser destinados a outros projetos. A suspensão não devolve pagamentos já feitos nem elimina o saldo de investimento já realizado.

**Retomar obra.** Uma obra suspensa pode ser retomada sem novo pagamento e sem novo custo de PA. Para retomá-la, a cidade precisa ter trabalhadores livres em quantidade igual à equipe que estava registrada no momento da suspensão. Ao retomar, a obra continua do prazo restante e do progresso preservado; a equipe volta a ficar alocada e deixa de estar disponível para outros projetos.

**Cancelar obra.** O governo pode cancelar uma obra ativa ou suspensa. O projeto é encerrado e removido da lista de obras; os trabalhadores que estavam alocados são liberados. Nenhum valor já pago é devolvido, inclusive parcelas, materiais adquiridos ou investimentos adicionais de aceleração. A obra cancelada não concede benefícios, cobertura ou melhorias de distrito, salvo se o Mestre determinar que uma etapa concluída tenha utilidade independente na ficção.

**Acelerar obra.** Uma obra ativa pode ser acelerada para reduzir imediatamente **1 mês do prazo restante**. Cada projeto pode receber no máximo uma aceleração por mês e não pode ser acelerado quando restar apenas 1 mês ou menos. A aceleração custa **1 PA**, exige trabalhadores temporários adicionais equivalentes a **25% da equipe ideal** do projeto (arredondados para cima, mínimo 1) e um pagamento adicional igual a **10% do custo original da obra**, arredondado para cima em múltiplos de 5 gp. O pagamento sai do Tesouro e é registrado como investimento, não como gasto emergencial. Os trabalhadores extras são usados somente para a aceleração e não alteram a equipe permanente nem o cálculo do prazo dos meses seguintes.

**Restrições.** A aceleração só pode ser realizada se houver PA, Tesouro e trabalhadores livres suficientes para atender ao reforço temporário. Ela não pode reduzir o prazo restante abaixo de 1 mês nem concluir uma obra instantaneamente. Obras suspensas não podem ser aceleradas; primeiro devem ser retomadas. Acelerar não substitui a equipe mínima exigida para manter uma obra ativa.

| **Ação** | **Custo** | **Efeito** |
|---|---|---|
| Suspender | 0 PA; sem gp | Interrompe o avanço; preserva progresso e equipe registrada; libera trabalhadores. |
| Retomar | 0 PA; sem novo pagamento | Reativa com o prazo e a equipe preservados; exige trabalhadores livres suficientes. |
| Cancelar | 0 PA; sem reembolso | Encerra o projeto e libera trabalhadores; investimentos já feitos são perdidos. |
| Acelerar | 1 PA + 10% do custo original + trabalhadores temporários | Reduz 1 mês do prazo restante; no máximo uma vez por obra por mês. |

Referência para 10 milheiros:

| **Obra** | **Custo** | **Prazo-base** | **Equipe ideal** | **Equipe mínima** | **Porte** |
|---|---|---|---|---|---|
| Mercado local | 5.000 gp | 60 dias (2 meses) | 80 | 20 | Pequena |
| Posto de guarda | 15.000 gp | 100 dias (4 meses) | 120 | 30 | Média |
| Templo | 50.000 gp | 400 dias (14 meses) | 200 | 50 | Grande |
| Palácio ou grande castelo | 500.000 gp | 1.200 dias (40 meses) | 400 | 100 | Monumental |

#### Manutenção

A manutenção é uma regra de **1% do custo da construção por mês**, paga pela área orçamentária indicada em cada grupo do catálogo (§5.3). Como cada unidade adicional paga a própria manutenção, **cidades maiores gastam mais com manutenção**, na mesma proporção em que precisam de mais unidades.

O benefício só começa após a conclusão e só vale com a manutenção em dia.

#### Retorno de investimento

- Retorno mensal = aumento da receita efetiva − manutenção.

- Prazo de retorno = custo ÷ retorno mensal.

- Se o retorno for zero ou negativo, a construção vale por seus benefícios sociais, políticos ou defensivos.

Quando a cobertura é completa, o prazo de retorno de uma construção econômica é **parecido em qualquer cidade** (§17.7). Em cidades pequenas, o excesso de cobertura não rende bônus extra, então o retorno é mais lento (§18).

### 6.3. Catálogo de construções

Os custos são fixos por unidade. Os prazos usam as referências do *Dungeon Master's Guide* (2014, p. 128) quando há estrutura equivalente; os demais são estimativas homebrew calibradas por porte e complexidade. A manutenção mensal é 1% do custo e sai da área indicada em cada grupo.

**Como ler as colunas:** *Prazo* mostra dias e meses (arredondados para cima); *Cobertura* é o número de milheiros atendidos (§6.2); "—" significa que o benefício não depende da população; "Distrital" significa uma unidade por distrito.

#### Comércio e economia · área: Serviços públicos

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Mercado local | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +2% de receita |
| Grande mercado | 25.000 gp | 150 d · 5 m | 250 gp | 50 | +4% de receita |
| Guilda mercantil | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +2% de receita |
| Armazém público | 5.000 gp | 60 d · 2 m | 50 gp | — | −10% no custo de resposta a crises de abastecimento |
| Feira permanente | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1 Prosp após um trimestre |
| Casa de câmbio | 5.000 gp | 60 d · 2 m | 50 gp | — | +5 pp de eficiência de arrecadação |
| Banco municipal | 25.000 gp | 150 d · 5 m | 250 gp | — | Permite empréstimos e financiamento; retorno definido pelo Mestre |

#### Portos e estruturas navais · área: Infraestrutura

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Cais simples | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1% de receita (cidade portuária). Linha portuária |
| Docas comerciais | 15.000 gp | 100 d · 4 m | 150 gp | 30 | +2% de receita (cidade portuária). Linha portuária |
| Porto comercial | 50.000 gp | 400 d · 14 m | 500 gp | 100 | +4% de receita (cidade portuária). Linha portuária |
| Estaleiro | 50.000 gp | 400 d · 14 m | 500 gp | — | Constrói e repara embarcações |
| Farol | 15.000 gp | 100 d · 4 m | 150 gp | — | Reduz riscos de navegação e naufrágio |
| Alfândega | 5.000 gp | 60 d · 2 m | 50 gp | — | +5 pp de eficiência de arrecadação (não acumula com Casa de câmbio) |

#### Administração e justiça · área: Administração e justiça

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Prefeitura | 5.000 gp | 60 d · 2 m | 50 gp | — | +1 Estab; +10 pp de eficiência de arrecadação |
| Tribunal | 15.000 gp | 100 d · 4 m | 150 gp | — | +1 Estab |
| Arquivo público | 5.000 gp | 60 d · 2 m | 50 gp | — | Vantagem para localizar registros e documentos |
| Secretaria especializada | 15.000 gp | 100 d · 4 m | 150 gp | — | +1 PA (no máximo uma por cidade) |
| Casa de conselho | 25.000 gp | 150 d · 5 m | 250 gp | — | +1 PA (no máximo uma por cidade) |
| Embaixada ou delegação diplomática | 25.000 gp | 150 d · 5 m | 250 gp | — | Vantagem nas negociações com um reino ou potência específica (§11) |
| Solar nobre | 25.000 gp | 150 d · 5 m | 250 gp | — | Sede de uma casa nobre; vantagem em testes de negociação com essa facção |
| Palácio ou grande castelo | 500.000 gp | 1.200 d · 40 m | 5.000 gp | — | +1 Estab e +1 Conf; sede do governo; vantagem em diplomacia no local. Exige uma cidade com orçamento para sustentá-lo |

#### Segurança e defesa · área: Guarda e policiamento (muralha, arsenal, quartel-general e fortaleza: Defesa militar)

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Posto de guarda | 15.000 gp | 100 d · 4 m | 150 gp | Distrital | Melhora a segurança de um distrito |
| Quartel | 15.000 gp | 100 d · 4 m | 150 gp | 30 | +1 Seg |
| Prisão | 15.000 gp | 100 d · 4 m | 150 gp | — | Capacidade de contenção de criminosos |
| Torre de vigia | 15.000 gp | 100 d · 4 m | 150 gp | — | Vantagem para detectar ameaças externas |
| Muralha simples (trecho padrão) | 50.000 gp | 400 d · 14 m | 500 gp | — | Defesa contra ataques terrestres |
| Arsenal | 15.000 gp | 100 d · 4 m | 150 gp | — | −10% no custo de equipar forças locais |
| Quartel-general | 50.000 gp | 400 d · 14 m | 500 gp | — | Vantagem em testes de mobilização militar |
| Fortaleza | 50.000 gp | 400 d · 14 m | 500 gp | 100 | +1 Seg e defesa militar avançada |

#### Saúde e assistência · área: Saúde e assistência

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Enfermaria | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1 Saúde. Linha de atendimento médico |
| Hospital | 25.000 gp | 150 d · 5 m | 250 gp | 50 | +1 Saúde; **epidemias têm a intensidade reduzida em um nível** (§13). Linha de atendimento médico |
| Banhos públicos | 15.000 gp | 100 d · 4 m | 150 gp | 30 | +1 Saúde após um trimestre |
| Aqueduto (unidade distrital) | 50.000 gp | 400 d · 14 m | 500 gp | Distrital | +1 Saúde; **inclui os efeitos do Reservatório de água** no distrito |
| Casa de caridade | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1 Conf após um trimestre |
| Cemitério estruturado | 5.000 gp | 60 d · 2 m | 50 gp | — | Reduz riscos sanitários ligados a cadáveres |

#### Educação e conhecimento · área: Serviços públicos

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Escola | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1 Prosp após um trimestre |
| Biblioteca | 15.000 gp | 100 d · 4 m | 150 gp | — | Vantagem em pesquisas de conhecimento |
| Academia | 25.000 gp | 150 d · 5 m | 250 gp | 50 | +1 Prosp; forma especialistas; **1×/trimestre, repita um Teste de Administração de INT** |
| Academia arcana | 50.000 gp | 400 d · 14 m | 500 gp | — | Pesquisa e formação mágica supervisionada |
| Universidade | 100.000 gp | 600 d · 20 m | 1.000 gp | — | +1 Prosp e +1 PA (no máximo uma por cidade) |

#### Religião e cultura · área: Serviços públicos

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Santuário | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1 Conf após um trimestre |
| Templo | 50.000 gp | 400 d · 14 m | 500 gp | 100 | +1 Conf; **1×/trimestre, repita um Teste de Administração de apoio popular** |
| Abadia | 50.000 gp | 400 d · 14 m | 500 gp | 100 | +1 Conf; sede de uma ordem religiosa, que pode se tornar facção |
| Grande templo | 100.000 gp | 600 d · 20 m | 1.000 gp | 200 | +1 Conf; assistência religiosa: **2×/trimestre, repita um teste de apoio popular ou de saúde** (substitui o efeito do Templo) |
| Teatro | 25.000 gp | 150 d · 5 m | 250 gp | 50 | +1 Prosp após um trimestre; **vantagem no teste da ação Festival** (§8) |
| Praça pública | 5.000 gp | 60 d · 2 m | 50 gp | — | Facilita festivais e reuniões públicas |
| Monumento | 5.000 gp | 60 d · 2 m | 50 gp | — | +1 Conf após um trimestre, se representar um valor reconhecido pela população |
| Museu | 25.000 gp | 150 d · 5 m | 250 gp | — | Preserva a memória da cidade; vantagem em testes de história e de apoio popular ligados à identidade local |
| Colégio de bardos | 15.000 gp | 100 d · 4 m | 150 gp | 30 | Vantagem no teste da ação Festival (§8); não acumula com o Teatro |

#### Infraestrutura urbana · área: Infraestrutura

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Estrada pavimentada (trecho padrão) | 5.000 gp | 60 d · 2 m | 50 gp | — | Melhora deslocamento e transporte |
| Ponte simples | 15.000 gp | 100 d · 4 m | 150 gp | — | Conecta regiões |
| Ponte reforçada | 50.000 gp | 400 d · 14 m | 500 gp | — | Conecta regiões e suporta tráfego pesado |
| Rede de esgoto (unidade distrital) | 25.000 gp | 150 d · 5 m | 250 gp | Distrital | +1 Saúde |
| Sistema de drenagem (unidade distrital) | 15.000 gp | 100 d · 4 m | 150 gp | Distrital | Reduz riscos de alagamento |
| Iluminação pública (setor padrão) | 5.000 gp | 60 d · 2 m | 50 gp | — | Melhora a segurança noturna |
| Reservatório de água | 15.000 gp | 100 d · 4 m | 150 gp | — | Reduz riscos de falta de água |

#### Indústria e produção · área: Infraestrutura

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Oficina de artesãos | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1% de receita |
| Serraria | 5.000 gp | 60 d · 2 m | 50 gp | — | Vantagem em testes de obras e reparos |
| Forja | 15.000 gp | 100 d · 4 m | 150 gp | 30 | +2% de receita; fornece armas e ferramentas à cidade |
| Mina (exige jazida) | 25.000 gp | 150 d · 5 m | 250 gp | 50 | +3% de receita; matéria-prima para oficinas e forjas |

#### Agricultura e abastecimento · área: Infraestrutura

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Fazenda ou campos cultivados | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1% de receita |
| Celeiro | 5.000 gp | 60 d · 2 m | 50 gp | — | Reserva de grãos: vantagem em testes de resposta a crises de abastecimento |
| Moinho | 5.000 gp | 60 d · 2 m | 50 gp | 10 | +1% de receita; processa os grãos locais |
| Sistema de irrigação (unidade distrital) | 15.000 gp | 100 d · 4 m | 150 gp | Distrital | Reduz riscos de seca e de perda de colheita |

#### Magia e pesquisa arcana · área: Serviços públicos

| **Construção** | **Custo** | **Prazo** | **Manutenção/mês** | **Cobertura (milheiros)** | **Benefício** |
|---|---|---|---|---|---|
| Torre arcana | 25.000 gp | 150 d · 5 m | 250 gp | — | Residência e laboratório de magos; vantagem em testes de pesquisa mágica |
| Laboratório alquímico | 15.000 gp | 100 d · 4 m | 150 gp | — | Produz reagentes e poções comuns; vantagem em testes de serviços mágicos |
| Círculo de proteção arcana | 15.000 gp | 100 d · 4 m | 150 gp | — | Reduz riscos de desastre mágico (evento 5) |

Para criar capacidade populacional nova, veja a Expansão urbana (§6.4).

**Como interpretar os valores.** São referências diretas do DMG 2014: Templo e Abadia (50.000 gp/400 dias), Fortaleza (Keep ou pequeno castelo), Posto de guarda e Torre de vigia (Outpost e Torre fortificada, 15.000 gp/100 dias), Mercado local e Guilda mercantil (Trading Post e Guildhall, 5.000 gp/60 dias), Solar nobre (25.000 gp/150 dias) e Palácio (500.000 gp/1.200 dias). As demais estruturas, as coberturas e os efeitos exclusivos de Hospital, Aqueduto, Academia, Templo, Grande templo e Teatro são estimativas homebrew. Os grupos Indústria e produção, Agricultura e abastecimento e Magia e pesquisa arcana, além do Museu e do Colégio de bardos, também são estimativas homebrew, criadas para que todas as especializações (§15.1) possam ser obtidas.

### 6.4. Reconstrução e expansão de distritos

Reconstruir um distrito é diferente de construir um edifício: trata-se de recuperar uma extensão de território e sua infraestrutura urbana. O custo é calculado por **1.000 de capacidade nominal** a recuperar e cobre escombros, recuperação estrutural, vias de acesso, serviços mínimos e preparação do terreno. Edifícios específicos são construídos ou recuperados à parte, pelo custo fixo do catálogo.

| **Transição** | **Custo por 1.000 de capacidade** | **Prazo** | **Efeito ao alcançar a condição** |
|---|---|---|---|
| Destruído → Arruinado | 2.000 gp | 2 meses | Remove o risco de colapso estrutural generalizado |
| Arruinado → Precário | 3.000 gp | 3 meses | Permite ocupação limitada e serviços básicos |
| Precário → Funcional | 4.000 gp | 4 meses | Permite ocupação normal e construções comuns |
| Funcional → Desenvolvido | 6.000 gp | 6 meses | +1 Infra |
| Desenvolvido → Próspero | 10.000 gp | 8 meses | +1 Prosp |

**Expansão urbana.** Cria um distrito novo ou amplia um existente. Custa **10.000 gp por 1.000 de capacidade nominal**, leva 9 meses e entrega o distrito (ou a parte nova) na condição Funcional. A expansão só aumenta a população se houver gente para ocupá-la (§9).

**Equipes.** Reconstrução e expansão usam a capacidade do trecho como medida: a **equipe ideal é de 30 trabalhadores por milheiro de capacidade nominal** do trecho em obra e a **mínima é 25% disso (8 por milheiro)**. O prazo ajustado segue a fórmula do §6.2.

As regras de suspensão, retomada, cancelamento e aceleração de §6.2 também se aplicam às etapas de reconstrução e expansão. Para a aceleração, os trabalhadores temporários correspondem a 25% da equipe ideal calculada para o trecho em obra.

> **Exemplo.** Um distrito destruído com capacidade nominal de 5.000 custa 5 × 2.000 = 10.000 gp para chegar a Arruinado (2 meses, equipe ideal de 150). Até Funcional, custa 5 × (2.000 + 3.000 + 4.000) = 45.000 gp e leva 9 meses. Um distrito novo de 5.000 de capacidade custa 5 × 10.000 = 50.000 gp, leva 9 meses e tem equipe ideal de 150.

Projetos grandes podem ser divididos em fases (escombros, vias, armazéns, mercado, reabertura do comércio). Cada fase pode gerar consequências e aventuras.

<h2 id="secao-7">7. Políticas públicas</h2>

Uma política direciona recursos para um objetivo sem exigir uma construção. Tem objetivo, público, custo inicial, custo mensal, prazo, responsável e indicador afetado. O benefício dura enquanto o financiamento continuar. Iniciar uma política custa 1 PA.

Os custos são dados **em gp por milheiro** (§2.1). O **custo inicial** sai do Tesouro (é um investimento, §5.4). O **custo mensal** sai da área indicada na tabela (§5.3).

| **Política** | **Custo inicial** | **Mensal** | **Área** | **Benefício** |
|---|---|---|---|---|
| Distribuição de alimentos | 100 gp | 50 gp | Serviços públicos | +1 Conf após um trimestre; mitiga fome |
| Programa de saneamento | 200 gp | 30 gp | Saúde e assistência | +1 Saúde após um trimestre |
| Reintegração social | 150 gp | 30 gp | Guarda e policiamento | +1 Seg após um trimestre |
| Treinamento da guarda | 100 gp | 20 gp | Guarda e policiamento | +1 Seg após um trimestre |
| Educação básica | 200 gp | 50 gp | Serviços públicos | +1 Prosp após um ano |

> **Exemplo.** Distribuição de alimentos custa 100 gp inicial e 50 gp por mês por milheiro. Em uma aldeia de 500 habitantes (0,5 milheiro), são 50 gp e 25 gp. Em 10 milheiros, 1.000 gp e 500 gp. Em 50 milheiros, 5.000 gp e 2.500 gp.

Os benefícios de indicador respeitam o limite passivo e o teto de 15 (§3.4). Outras políticas (incentivo à imigração, programa de habitação, regulação da magia, proteção de minorias, subsídio ao comércio) seguem o mesmo molde: o Mestre define o custo por milheiro, a área, o prazo e o efeito. O nível de imposto está em §5.7.

<h2 id="secao-8">8. Ações administrativas</h2>

As ações do catálogo são decisões pontuais do governo para ganhar algo, remediar um problema ou trocar um recurso por outro. Diferem das políticas (§7), que são programas contínuos, e das construções, que levam meses.

### 8.1. Regras gerais

- Cada ação custa **1 PA** (estratégica, §4.4), mais o custo em gp indicado, que sai do Tesouro e conta como gasto emergencial (§5.4).

- Cada ação pode ser usada **1 vez por trimestre**. O limite zera na revisão trimestral.

- Toda ação tem uma **contrapartida visível**: ganha-se algo e perde-se algo.

- Os valores em gp são **por milheiro** (§2.1).

- Ganhos de indicador respeitam o teto de 15 (§3.4). Efeitos temporários não entram no limite de melhorias passivas.

- O Mestre pode criar novas ações no mesmo molde.

### 8.2. Catálogo de ações

| **Ação** | **Custo** | **Teste** | **Sucesso** | **Falha** | **Contrapartida** |
|---|---|---|---|---|---|
| **Festival** | 1 PA · 30 gp | CAR (Persuasão ou Atuação) CD 12 | Conf +1. Sucesso por 10 ou mais: +25 gp de visitantes | Dinheiro gasto, sem benefício | Troca dinheiro por legitimidade |
| **Campanha de atração** | 1 PA · aplica o imposto Baixo (−15% de receita) por até 3 meses | Sem teste | População +1% por mês enquanto durar, se houver capacidade livre. Ao final, Prosp +1 se a ocupação estiver em até 100% | — | Perde receita para ganhar gente; risco de sobrecarga |
| **Feira comercial** | 1 PA · 40 gp | INT (Persuasão) CD 15 | +50 gp no mês e Prosp +1 (entra no limite passivo) | Apenas +10 gp | Aposta que se paga em 1 a 2 meses |
| **Campanha anticorrupção** | 1 PA · 20 gp | SAB (Investigação) CD 15 | Corr −1. Sucesso por 10 ou mais: revela um agente infiltrado, uma rede de favorecimento ou uma conspiração | Estab −1 | Reduz Corr, mas gera atrito político |
| **Mobilização de trabalhadores** | 1 PA · 0 gp | CAR (Persuasão ou Intimidação) CD 15 | A mão de obra sobe 50% por 2 meses (obras andam mais rápido) | Conf −1 | Acelera obras à custa da confiança |
| **Venda de concessões** | 1 PA · 0 gp | INT CD 12 | +100 gp imediatos | Mesmo ganho, mas uma facção hostil ganha +1 de influência | Sempre Corr +1 e Conf −1 |
| **Quarentena** | 1 PA · 30 gp por mês (até 3 meses) | SAB (Medicina) CD 15 | Epidemia em andamento perde um nível de intensidade | Epidemia mantida; o mês é pago | Prosp −1 enquanto durar |
| **Toque de recolher** | 1 PA · 0 gp | CAR (Intimidação) CD 12 | Seg +1 por até 3 meses | Nenhum efeito e Conf −1 | Conf −1 enquanto durar |
| **Importação de alimentos** | 1 PA · 50 gp | INT CD 12 | Cancela os efeitos de um evento de abastecimento do mês | O preço dobra (100 gp) | Remédio caro, não resolve a causa |
| **Patrocinar expedição** | 1 PA · 50 gp | Aventura (§16) | Os personagens saem em missão; recompensa em materiais, gp ou aliança | — | Depende dos personagens |

**Festival e evento de Festival.** O evento 9 (§13) é um festival organizado por outros. A ação Festival é o governo promovendo um por conta própria.

**Campanha de atração, passo a passo.** Gaste 1 PA. O imposto fica em Baixo (e não pode ser alterado) por até 3 meses. A cada mês, a população cresce 1% se a ocupação for 100% ou menos, ou se sobrar capacidade. Se a campanha parar antes de 3 meses, o imposto volta ao nível anterior e não há bônus final. Se a ocupação passar de 100%, o crescimento causa sobrecarga (§3.1).

**Ações de relações externas** (negociar tratado, aliança, comércio, declarar guerra) estão na §11.

<h2 id="secao-9">9. População</h2>

A população muda por nascimentos, imigração, retorno de refugiados e expansão de um lado; mortes, doenças, guerra, fome, emigração e perda de moradias de outro. Aplique a variação anual dividida por 12 a cada ciclo, ou revise uma vez por trimestre.

> **Regra. Variação anual** = +1% (base)
>
> +1% se Prosp e Saúde estiverem ambos em 11 ou mais
>
> +1% se Conf estiver em 11 ou mais
>
> −2% por **indicador crítico** (Estab, Prosp, Infra, Conf, Seg ou Saúde em 0–5; Corr em 16–20)
>
> +1% com imposto Muito baixo, ou −1% com imposto Muito alto (§5.7)

Com todos os indicadores em 10, a variação é +1% ao ano. O resultado cai em uma das faixas abaixo, que descrevem a condição geral da cidade:

| **Condição geral** | **Variação anual** |
|---|---|
| Crise | −5% a −10% |
| Estagnada | −1% a +1% |
| Estável | +1% a +2% |
| Próspera | +2% a +4% |
| Expansão extraordinária | +5% ou mais |

Eventos, guerra, fome, epidemia, campanhas de atração e migrações em massa somam ou subtraem de 1% a 5% ao ano, a critério do Mestre. Considere sempre capacidade populacional (§3.1) e moradia: o crescimento natural cessa quando a ocupação passa de 100%, e só imigração forçada (refugiados, eventos) ultrapassa esse limite, gerando sobrecarga, ocupações irregulares, problemas sanitários e tensão social. A imigração traz mão de obra e comércio, mas também disputas por emprego e conflitos culturais; o governo decide como integrar os recém-chegados.

<h2 id="secao-10">10. Facções</h2>

Facção é qualquer organização com interesses próprios na cidade: guildas, casas nobres, templos, organizações criminosas, ordens militares, círculos arcanos, companhias mercenárias, comunidades estrangeiras. Ela pode apoiar, negociar, competir ou combater o governo sem ser subordinada a ele. Reinos e potências estrangeiras funcionam de forma parecida e têm regras próprias na §11.

Cada facção tem dois valores independentes.

| **Relacionamento** | **Efeito** |
|---|---|
| −2 Hostil | Pode sabotar, financiar opositores ou tomar territórios |
| −1 Desconfiada | Evita compromissos e exige garantias |
| 0 Neutra | Atua sem compromisso especial |
| +1 Cooperativa | Aceita negociações e projetos de interesse mútuo |
| +2 Aliada | Oferece apoio político, econômico, militar ou de informação |

| **Influência territorial** | **Situação** |
|---|---|
| 0 | Sem presença relevante |
| 1 | Presença discreta |
| 2 | Influência localizada |
| 3 | Influência significativa |
| 4 | Controle de áreas importantes |
| 5 | Domínio territorial efetivo |

Uma facção aliada pode ter muita influência; uma hostil pode ter pouca, ou o bastante para barrar políticas do governo.

**Negociação.** Pode envolver dinheiro, direitos comerciais, território, proteção, informação, cargos, concessões, tratados ou participação política. O Mestre define a CD conforme o interesse da facção e o risco. Uma facção nunca aceita automaticamente algo contrário aos seus objetivos, por mais alto que seja o resultado do dado. Uma negociação bem-sucedida pode alterar relacionamento, influência ou ambos.

**Conflitos.** Quando duas facções disputam influência, use testes opostos (Persuasão, Intimidação, Enganação, Investigação ou Administração) ou resolva por aventura. A vencedora ganha influência, concessões ou enfraquece o rival. Os conflitos têm consequências: uma guerra entre guildas prejudica o comércio, uma disputa entre templos reduz a confiança, o crime organizado sabota obras.

**Autonomia.** Governar uma cidade não significa controlar todas as organizações nela. O governo negocia, regula e firma tratados, mas respeita direitos e acordos já estabelecidos.

<h2 id="secao-11">11. Relações externas</h2>

Este módulo cobre as relações da cidade com reinos, impérios, cidades-estado e outras potências fora dos seus muros. Ele reaproveita as regras de facções (§10): uma potência externa tem Relacionamento (−2 a +2) com a cidade e interesses próprios. Se a campanha não usa diplomacia, ignore este módulo.

### 11.1. Potências externas

Além do Relacionamento (mesma escala da §10), cada potência tem um **Poder** de 1 a 5, que mede seu peso militar e econômico, e uma lista de interesses.

| **Poder** | **Descrição** | **Exemplo** |
|---|---|---|
| 1 | Pequeno | Cidade-estado, baronia, clã |
| 2 | Regional | Ducado, liga de cidades |
| 3 | Relevante | Reino médio |
| 4 | Grande | Reino poderoso, república marítima |
| 5 | Potência | Império, hegemonia |

O Poder define a escala de ajuda militar, tributos e riscos. Uma potência de Poder maior que o da cidade (a critério do Mestre) tende a impor condições nas negociações.

### 11.2. Negociação diplomática

Negociar com uma potência custa **1 PA** e exige um Teste de Administração (CAR, geralmente Persuasão ou História). A CD base depende do Relacionamento:

| **Relacionamento** | **CD base** |
|---|---|
| −2 Hostil | 22 |
| −1 Desconfiada | 18 |
| 0 Neutra | 15 |
| +1 Cooperativa | 12 |
| +2 Aliada | 10 |

**Ajustes à CD:**

- Interesse contrário aos objetivos da potência: +2 a +5.

- Benefício claro para a potência: −2 a −5.

- Tratado quebrado no passado: +3.

- Presente diplomático (a partir de 500 gp): +2 no teste.

- Embaixada na potência (§6.3): vantagem no teste.

- Administração e justiça: aplica o bônus do nível de financiamento (§5.3), de −2 a +3.

Uma potência nunca aceita automaticamente algo contrário aos seus objetivos. Com sucesso, o Mestre pode alterar o Relacionamento em +1; falha por 5 ou mais pode reduzi-lo em 1. Personagens podem atuar pessoalmente como emissários, o que pode conceder vantagem ao teste (§4.3).

### 11.3. Tratados

Tratados são **matérias protegidas** (§4.1): exigem consentimento das partes e, se houver conselho, a votação definida no estatuto. Cada tipo tem exigência de Relacionamento, benefícios e obrigações.

| **Tratado** | **Relacionamento mínimo** | **Benefício** | **Obrigação ou custo** |
|---|---|---|---|
| Não agressão | −1 | Elimina eventos de invasão e ataque dessa potência | Não atacar nem apoiar inimigos dela |
| Comercial | 0 | +3% de receita (entra no teto da §3.1); abre rotas e mercadores | Sem embargo à potência; se o tratado cair, o bônus se perde |
| Aliança militar | +1 | Ajuda em crises militares: vantagem em testes de defesa e tropas aliadas à disposição | Auxílio quando o aliado for atacado (1 PA, ou Relacionamento −2); risco de ser arrastado para a guerra dele |
| Proteção ou vassalagem | +1 (ou imposição) | A potência protege a cidade (vantagem em defesa; sem custos de defesa contra ameaças dela) | Tributo de 10% da receita efetiva, descontado antes da distribuição do orçamento (§5.2); política externa depende do suserano |
| Paz | Qualquer | Encerra uma guerra; termos definidos na negociação | Concessões, território, tributos ou reparações |

**Duração.** Tratados duram 1 ano. Renovam-se na revisão anual se o Relacionamento for 0 ou mais e as obrigações estiverem em dia; caso contrário, é preciso negociar de novo.

**Quebra de tratado.** Estab −1, Relacionamento −2 com a parte traída e −1 com outras potências e facções que valorizam a palavra dada.

### 11.4. Guerra e embargo

**Declarar guerra** custa 2 PA, é matéria protegida (§4.1) e, com conselho, exige maioria qualificada.

A guerra é tratada como uma **crise** (§14), em geral de nível 3 (urbana) ou 4 (existencial), e pode ser resolvida por batalhas, cerco, aventuras ou paz negociada.

**Guerra prolongada** (mais de 3 meses) reduz a receita em 20% (§5.2).

Defesa militar fraca tem custo adicional (§12).

O Mestre define os custos extras de mobilização e equipamentos. As regras de subfinanciamento (§5.3) continuam valendo.

**Embargo ou bloqueio comercial.** Declarar um embargo custa **2 PA**. Quem o sofre perde 25% da receita (§5.2). Ele cai com um tratado comercial, com a vitória sobre quem o impõe ou com o fim da disputa.

### 11.5. Relacionamento ao longo do tempo

O Relacionamento muda por eventos, ajuda mútua, afrontas e tratados. Os eventos 3, 10 e 12 (§13) frequentemente envolvem uma potência externa: piratas e saqueadores a mando de um reino, espiões infiltrados e pedidos de favor. O Mestre pode usar essas ocasiões para mover o Relacionamento em +1 ou −1.

**Ganchos de aventura:** escoltar um emissário, descobrir espiões, recuperar um refém, negociar pessoalmente com um monarca, firmar uma aliança contra uma ameaça comum.

<h2 id="secao-12">12. Segurança e defesa</h2>

**Guarda.** Cuida da segurança cotidiana: patrulha, prevenção, investigação inicial, prisões e controle de distúrbios. Não é preciso contar guardas individualmente; o indicador Seg é o que gera efeitos. Como referência narrativa, uma cidade funcional mantém de 1 a 3 guardas por 100 habitantes. Um Quartel melhora a organização, mas não substitui o financiamento de pessoal. O nível de financiamento da Guarda bonifica os testes de segurança e crime e a resolução dos eventos 2 (motim) e 10 (espionagem).

**Forças militares.** Defendem contra ameaças externas: milícia, infantaria, cavalaria, arqueiros, mercenários, frota, magos de batalha, ordens religiosas. O tamanho depende de riqueza, população e ameaças. Uma cidade sem fortificações pode compensar com tropas, magia, alianças ou defesa natural. O nível de financiamento da Defesa militar bonifica mobilização, defesa, o evento 3 (piratas), invasões e guerra.

**Áreas fracas têm custo.** Guarda ou Defesa em nível **Reduzido ou pior** impõe desvantagem no teste de resolução dos eventos ligados a elas (Guarda: eventos 2 e 10; Defesa: evento 3, invasões e guerra). A desvantagem se soma ao bônus negativo do nível (§4.3).

**Criminalidade.** Cresce com pobreza, desemprego, corrupção, baixa segurança, desigualdade e presença de organizações criminosas. Repressão isolada raramente resolve as causas: combine segurança, justiça, oportunidades econômicas e políticas sociais.

<h2 id="secao-13">13. Eventos mensais</h2>

Todo mês acontece um evento, rolado no passo 2 do ciclo, **antes** das decisões do governo. A intensidade depende do orçamento já em vigor, definido no mês anterior.

### 13.1. Intensidade

Role **1d12** para o evento e depois **1d20** para a intensidade. O d20 depende de dois fatores: o estado do indicador relacionado e o financiamento da área.

1.  **Indicador relacionado.** Cada evento tem um indicador. Se ele estiver em 0–5, role o d20 com desvantagem; em 15–20, com vantagem.

2.  **Financiamento da área.** Some ao resultado o **modificador de intensidade** do nível de financiamento em vigor da **área ligada** ao evento (tabela do §5.3): −4 (Subfinanciado), −2 (Reduzido), 0 (Padrão), +2 (Reforçado), +4 (Intenso) ou +6 (Máximo). O total pode passar de 20 ou ficar abaixo de 1.

Depois, leia o resultado:

| **d20 (com modificador)** | **Eventos negativos (1–7 e 10)** | **Eventos positivos (8, 9, 11 e 12)** |
|---|---|---|
| 5 ou menos | Grave | Pequeno |
| 6–14 | Moderado | Moderado |
| 15 ou mais | Pequeno | Grande |

Dinheiro bem aplicado protege a cidade: uma área Intensa reduz a chance de um evento Grave de 25% para 5%, e uma área Subfinanciada a eleva a 45%.

O Mestre pode definir a intensidade diretamente quando a narrativa pedir e pode trocar um evento incompatível com o cenário.

### 13.2. Tabela de eventos

Os valores em gp são **por milheiro** (§2.1). Custos e ganhos entram na variação operacional (§5.4).

| **d12** | **Evento** | **Indicador** | **Área ligada** | **Pequeno** | **Moderado** | **Grave / Grande** |
|---|---|---|---|---|---|---|
| 1 | Incêndio | Infra | Infraestrutura | 25 gp | 50 gp · Infra −1 | 100 gp · Infra −2 |
| 2 | Motim popular | Conf | Guarda | 25 gp · Conf −1 | 50 gp · Conf −1, Estab −1 | 100 gp · Conf −2, Estab −1 |
| 3 | Piratas ou saqueadores | Seg | Defesa | 25 gp · Prosp −1 | 75 gp · Seg −1, Prosp −1 | 150 gp · Seg −2, Prosp −1 |
| 4 | Conspiração política | Estab | Administração | 25 gp · Estab −1 | 50 gp · Estab −1, Conf −1 | 100 gp · Estab −2, Corr +1 |
| 5 | Desastre mágico | Infra | Infraestrutura | 25 gp · Infra −1 | 75 gp · Infra −1, Saúde −1 | 150 gp · Infra −2, Saúde −1 |
| 6 | Epidemia | Saúde | Saúde | 25 gp · Saúde −1 | 75 gp · Saúde −1, Prosp −1 | 150 gp · Saúde −2, Conf −1 |
| 7 | Desastre natural | Infra | Infraestrutura | 25 gp · Infra −1 | 75 gp · Infra −1, Prosp −1 | 150 gp · Infra −2, Saúde −1 |
| 8 | Contrato mercantil | Prosp | Administração | +25 gp | +50 gp | +100 gp · Prosp +1 |
| 9 | Festival | Conf | Serviços públicos | Custo 10 gp · Conf +1 | Custo 25 gp · Conf +1, +25 gp | Custo 50 gp · Conf +1, Prosp +1 |
| 10 | Espionagem ou infiltração | Seg | Guarda | 25 gp | 50 gp · Seg −1 | 100 gp · Seg −1, Estab −1 |
| 11 | Imigração inesperada | Prosp | Administração | População +1% | 25 gp · População +2% | 50 gp · População +3%, Prosp +1 |
| 12 | Pedido de favor ou oportunidade política | Estab | Administração | Recompensa de 25 gp | 50 gp ou +1 de relacionamento | 100 gp, tratado ou concessão |

A imigração só ocorre sem sobrecarga se houver capacidade disponível (§3.1). Uma epidemia não controlada reduz Saúde em mais 1 no mês seguinte.

**Hospital.** Se a cidade tem a cobertura de Hospital completa (§6.2), a intensidade do evento 6 (Epidemia) cai um nível: Grave vira Moderado e Moderado vira Pequeno.

### 13.3. Resolução

**Eventos positivos (8, 9, 11 e 12)** acontecem sozinhos: seus ganhos e custos se aplicam conforme a intensidade, sem teste e sem PA. Nos eventos 11 e 12, o governo decide como aproveitar a oportunidade.

**Eventos negativos (1 a 7 e 10)** podem ser enfrentados no passo 3 do ciclo (Decisões):

| **Intensidade** | **Custo em PA** | **CD do Teste de Administração** |
|---|---|---|
| Pequeno | 0 PA | 10 |
| Moderado | 1 PA | 15 |
| Grave | 1 PA | 18 |

As CDs recebem o ajuste por nível do grupo (§4.3). O teste usa o bônus do nível de financiamento em vigor da área ligada.

- **Sucesso:** o governo evita os efeitos nos indicadores e paga metade do custo.

- **Falha:** o governo sofre o evento por completo.

- **Sem tentar** (sem gastar o PA): o governo sofre o evento por completo e economiza o PA para outra decisão.

- **Sucesso por 10 ou mais** (resolução extraordinária): além do sucesso, concede +1 no indicador relacionado, sem sofrer o teto de 15 (§3.4).

É aqui que o governo escolhe: usar um PA para conter um evento ou investir esse PA em outra coisa. Aportes pessoais feitos depois da rolagem (§5.6) podem aumentar o bônus do teste, mas não mudam a intensidade já rolada.

### 13.4. Ganchos de aventura

| **Evento** | **Ganchos** |
|---|---|
| Incêndio | Negligência, sabotagem, magia ou disputa entre facções |
| Motim | Reivindicações legítimas, manipulação ou conspiração |
| Piratas ou saqueadores | Mercenários, piratas, monstros ou agentes de uma facção rival |
| Conspiração | Documentos falsos, chantagem, sabotagem por agentes do governo, vazamento de informações, assassinato político ou golpe |
| Desastre mágico | Anomalia a investigar, artefato a localizar ou criatura extraplanar a conter |
| Epidemia | Encontrar a origem, obter medicamentos raros ou investigar contaminação deliberada |
| Desastre natural | Resgate, reparos ou investigação de uma causa sobrenatural |
| Contrato | Escoltar uma caravana, negociar uma concessão ou garantir uma rota |
| Festival | Disputas entre organizadores, sabotagem ou significado religioso |
| Espionagem | Descobrir infiltrados, recuperar documentos ou impedir um roubo de informação |
| Imigração | Refugiados, trabalhadores especializados, criminosos ou fugitivos de uma ameaça |
| Favor | Missão diplomática, acordo, disputa territorial ou exigência política |

### 13.5. Eventos próprios de cada cidade

A tabela do §13.2 é a **tabela padrão**, usada por qualquer cidade que ainda não tenha a sua. Cada cidade pode ter uma **tabela própria de eventos**, escrita pelo Mestre a partir da sua história, dos seus vizinhos e das suas facções. A mecânica não muda: a rolagem, a intensidade (§13.1), a resolução (§13.3) e os ganchos (§13.4) funcionam como sempre. Mudam os eventos possíveis, o dado usado e o peso dos eventos positivos.

> **Regra.** Uma cidade com tabela própria rola o dado da tabela dela (por exemplo, 1d20) em vez do 1d12 padrão. Cada evento continua tendo um indicador relacionado e uma área ligada, e os valores em gp continuam sendo por milheiro.

- **Eventos locais.** Piratas dão lugar a gangues, uma conspiração ganha o rosto de uma casa nobre, um desastre mágico vem de uma torre ou de um sepulcro. O evento nasce da cidade, não de uma lista genérica.
- **Mais eventos negativos ou positivos.** Uma cidade turbulenta pode ter mais linhas negativas; uma cidade em paz, mais oportunidades.
- **Histórico da cidade.** Cada evento sorteado, com a intensidade e a forma como foi resolvido, entra no histórico da cidade e passa a fazer parte da sua história. Eventos não resolvidos podem virar crises (§14).
- **Substituição e intensidade.** O Mestre pode trocar um evento incompatível com o cenário ou definir a intensidade diretamente, como no §13.1.

Cada cidade também tem **seus próprios distritos, construções, facções, potências externas, tratados, orçamento e imposto**. Duas cidades com o mesmo tamanho jogam de formas diferentes porque as pessoas e os problemas são diferentes.

#### Exemplo: tabela de eventos de Luskan

Luskan usa um **d20**: os eventos **1 a 16 são negativos** e os eventos **17 a 20 são positivos**. Os valores em gp são por milheiro.

| d20 | Evento | Tipo | Indicador | Pequeno | Moderado | Grave / Grande |
|---|---|---|---|---|---|---|
| 1 | Incêndio | Negativo | Infra | 25 gp | 50 gp · Infra −1 | 100 gp · Infra −2 |
| 2 | Motim popular | Negativo | Conf | 25 gp · Conf −1 | 50 gp · Conf −1, Estab −1 | 100 gp · Conf −2, Estab −1 |
| 3 | Piratas ou saqueadores | Negativo | Seg | 25 gp · Prosp −1 | 75 gp · Seg −1, Prosp −1 | 150 gp · Seg −2, Prosp −1 |
| 4 | Conspiração política | Negativo | Estab | 25 gp · Estab −1 | 50 gp · Estab −1, Conf −1 | 100 gp · Estab −2, Corr +1 |
| 5 | Desastre mágico | Negativo | Infra | 25 gp · Infra −1 | 75 gp · Infra −1, Saúde −1 | 150 gp · Infra −2, Saúde −1 |
| 6 | Epidemia | Negativo | Saúde | 25 gp · Saúde −1 | 75 gp · Saúde −1, Prosp −1 | 150 gp · Saúde −2, Conf −1 |
| 7 | Desastre natural | Negativo | Infra | 25 gp · Infra −1 | 75 gp · Infra −1, Prosp −1 | 150 gp · Infra −2, Saúde −1 |
| 8 | Rumores de assassinato vampírico | Negativo | Conf | 25 gp · Conf −1 | 50 gp · Conf −1, Seg −1 | 100 gp · Conf −2, Estab −1 |
| 9 | Irregularidade em encaminhamento | Negativo | Corr | 25 gp | 50 gp · Corr +1 | 100 gp · Corr +1, Estab −1 |
| 10 | Tentativa de invasão à Hosttower | Negativo | Seg | 25 gp · Seg −1 | 75 gp · Seg −1, Estab −1 | 150 gp · Seg −2, Infra −1 |
| 11 | Assassinato suspeito | Negativo | Seg | 25 gp · Seg −1 | 50 gp · Seg −1, Conf −1 | 100 gp · Seg −2, Estab −1 |
| 12 | Conflito de jurisdição | Negativo | Estab | 25 gp · Estab −1 | 50 gp · Estab −1, Conf −1 | 100 gp · Estab −2, Corr +1 |
| 13 | Espionagem ou infiltração | Negativo | Seg | 25 gp | 50 gp · Seg −1 | 100 gp · Seg −1, Estab −1 |
| 14 | Disputa territorial entre gangues | Negativo | Seg | 25 gp · Seg −1 | 75 gp · Seg −1, Prosp −1 | 150 gp · Seg −2, Prosp −1 |
| 15 | Extorsão portuária | Negativo | Prosp | 25 gp · Prosp −1 | 75 gp · Prosp −1, Seg −1 | 150 gp · Prosp −2, Seg −1 |
| 16 | Incidente no Sepulcro | Negativo | Seg | 25 gp · Seg −1 | 75 gp · Seg −1, Estab −1 | 150 gp · Seg −2, Estab −1 |
| 17 | Contrato mercantil | Positivo | Prosp | +25 gp | +50 gp | +100 gp · Prosp +1 |
| 18 | Festival ou celebração pública | Positivo | Conf | Custo 10 gp · Conf +1 | Custo 25 gp · Conf +1, +25 gp | Custo 50 gp · Conf +1, Prosp +1 |
| 19 | Imigração inesperada | Positivo | Prosp | População +1% | 25 gp · População +2% | 50 gp · População +3%, Prosp +1 |
| 20 | Pedido de favor ou oportunidade política | Positivo | Estab | Recompensa de 25 gp | 50 gp ou +1 de relacionamento | 100 gp, tratado ou concessão |

**Particularidades de Luskan.**

- **Conclave Belladonna.** A condição vampírica, isoladamente, não prova vínculo institucional com o Conclave: apure identidade, vínculo, circunstâncias e evidências. A responsabilidade depende de vínculo institucional ou de pessoa sob sua autoridade, nos termos do Acordo de Cooperação.
- **Consentimento e alimentação.** Concordância sob encantamento, dominação ou controle mágico não torna o doador voluntário; havendo suspeita, investigue e trate como possível violação. Recusar verificação mágica não é, por si só, prova de culpa.
- **Captura e encaminhamento.** O regime transitório não autoriza entregar qualquer suspeito: valem só as hipóteses taxativas do Acordo, com Registro Individual de Captura e Destinação que acompanha a pessoa e é atualizado.
- **Competência e instalações.** Conflitos entre Administração e Conclave seguem as áreas de atuação, as instalações de acesso restrito e os procedimentos de ingresso do Acordo. Mudanças em áreas, autonomia, Conselho, garantias, obrigações essenciais, protocolo de alimentação ou extensão a novos estabelecimentos exigem concordância expressa de ambas as Partes.
- **Crises derivadas.** Um evento não resolvido pode virar crise se a ameaça persistir ou crescer.

<h2 id="secao-14">14. Crises</h2>

Crise é um problema que ameaça a cidade por mais de um mês (guerra, epidemia, fome, revolta, colapso econômico, invasão, desastre mágico, ruptura institucional, conflito entre facções).

| **Nível** | **Alcance** | **CD de resolução** |
|---|---|---|
| 1 Localizada | Um distrito ou grupo | 12 |
| 2 Regional | Vários distritos | 15 |
| 3 Urbana | Grande parte da cidade | 18 |
| 4 Existencial | Ameaça o governo ou a própria cidade | 22 |

As CDs recebem o ajuste por nível do grupo (§4.3). Resolver uma crise custa 1 PA por tentativa e pode exigir recursos extraordinários, especialistas, negociação ou aventura. A cada mês sem resolução, os indicadores relacionados caem 1; após 3 meses, a crise sobe um nível.

**Estado de emergência.** Custa 2 PA e permite realocar recursos, suspender políticas, mobilizar forças, contratar serviços extraordinários e restringir atividades. Dura no máximo 3 meses; a renovação exige maioria qualificada ou consentimento equivalente. Não serve para ignorar instituições ou direitos reconhecidos, e abusos custam Conf.

<h2 id="secao-15">15. Especialização, declínio e colapso</h2>

### 15.1. Especialização

Uma cidade desenvolve uma identidade a partir de construções, políticas e investimentos. Para adquirir uma especialização, mantenha em funcionamento pelo menos 3 construções do tema, de tipos diferentes, por um trimestre. A especialização é avaliada na revisão anual. Pode haver mais de uma, desde que a infraestrutura sustente.

**Quais construções contam.** Cada construção pertence a um único tema, conforme a tabela abaixo. Unidades repetidas do mesmo tipo contam uma só vez, e as construções de uma mesma linha (por exemplo, a linha portuária) contam como uma. Políticas e ações do catálogo não contam para a exigência.

**Em funcionamento.** A construção precisa estar concluída, com a manutenção paga, e não pode estar destruída, abandonada ou deteriorada por falta de verba.

**Perda da especialização.** O benefício só continua enquanto a especialização estiver ativa. Na revisão anual, confira se a cidade ainda tem pelo menos 3 construções do tema em funcionamento. Se não tiver, a especialização é perdida e o benefício cessa, inclusive o +1 de indicador que ela concedia. Vale a situação no momento da revisão: construções reerguidas antes dela salvam a especialização. Para recuperá-la, cumpra de novo a exigência de um trimestre e aguarde a revisão anual seguinte.

| **Especialização** | **Construções do tema** | **Benefício** |
|---|---|---|
| Comercial | Mercado local, Grande mercado, Guilda mercantil, Armazém público, Feira permanente, Casa de câmbio, Banco municipal | +3% de receita |
| Portuária | Cais simples, Docas comerciais e Porto comercial (linha portuária: contam como uma), Estaleiro, Farol, Alfândega. Exige cidade portuária | +3% de receita em comércio marítimo |
| Militar | Quartel, Torre de vigia, Muralha simples, Arsenal, Quartel-general, Fortaleza | Vantagem em testes de defesa |
| Acadêmica | Escola, Biblioteca, Academia, Universidade | +1 Prosp após um ano |
| Religiosa | Santuário, Templo, Abadia, Grande templo, Casa de caridade | +1 Conf após um ano |
| Arcana | Academia arcana, Torre arcana, Laboratório alquímico, Círculo de proteção arcana | Melhora pesquisas e serviços mágicos: vantagem em testes de pesquisa mágica e de resposta a Desastre mágico (evento 5) |
| Industrial | Oficina de artesãos, Serraria, Forja, Mina | −10% nos custos de produção local: vale para reconstruções e expansão urbana (§6.4) e para equipar forças locais (não acumula com o Arsenal) |
| Agrícola | Fazenda ou campos cultivados, Celeiro, Moinho, Sistema de irrigação | Reduz riscos de abastecimento: vantagem em testes de resposta a crises e eventos de abastecimento |
| Cultural | Teatro, Praça pública, Monumento, Museu, Colégio de bardos | Atrai visitantes e melhora festivais |

Bônus percentuais respeitam o teto da §3.1.

### 15.2. Declínio

A cidade entra em declínio quando vários indicadores ficam críticos por muito tempo: migração, queda de arrecadação, abandono de construções, perda de controle territorial, criminalidade e conflitos políticos que se alimentam entre si. Uma cidade pode ser bem-sucedida sem virar metrópole: o crescimento não precisa ser infinito.

### 15.3. Colapso

A cidade perde a capacidade de governar quando:

- Estab ou Conf chegam a 0.

- Seg chega a 0 e o governo perde o controle territorial.

- O Tesouro fica insolvente (§5.4) e os serviços essenciais param.

- Uma crise existencial não é resolvida.

Colapso não significa destruição física: pode ser perda de autoridade, fragmentação ou ascensão de uma nova autoridade.

<h2 id="secao-16">16. Aventuras administrativas e modos de jogo</h2>

A administração deve dar motivos para os personagens saírem da cidade. Quando resolvem pessoalmente um problema, podem reduzir custos, acelerar obras, melhorar indicadores, firmar alianças ou conquistar recursos raros.

| **Problema** | **Aventura possível** |
|---|---|
| Falta de materiais | Recuperar uma mina antiga |
| Criminalidade ou corrupção | Investigar uma organização clandestina ou funcionários desonestos |
| Falta de trabalhadores | Negociar com uma comunidade estrangeira |
| Falta de alimentos | Reabrir rotas de abastecimento |

Ganchos específicos de eventos estão em §13.4 e os de diplomacia em §11.5.

### 16.1. Modos de jogo

- **Modo simplificado.** Use os sete indicadores, um cálculo de receita por mês, um dos perfis de orçamento prontos (§5.3, sem ajustar porcentagens), imposto Padrão, 2 PA por ciclo, um evento por mês (enfrente só os Moderados e Graves, 1 PA cada) e acompanhe só as construções importantes. Ignore distritos, agentes individuais, facções e relações externas. A cobertura (§6.2) pode ser resumida: uma construção "conta" quando a cidade tem unidades suficientes para a população.

- **Modo padrão.** Use tudo o que está neste documento, exceto o que a campanha não pedir (por exemplo, o módulo de relações externas, §11).

- **Modo avançado.** Acompanhe distritos individualmente (população e capacidade), facções e influência, dívidas, projetos, prazos, orçamento por área e patronatos. Se quiser mais profundidade, adicione indicadores como abastecimento de alimentos, desemprego, educação ou comércio exterior. Use só os que importam para a campanha.

<h2 id="secao-17">17. Exemplo de ciclo mensal</h2>

Cidade de **10 milheiros** (10.000 habitantes) com Prosp 12, Conf 12, Saúde 10 e Corr 10, com Prefeitura e imposto Padrão. Tem 3 PA por ciclo e 200 trabalhadores disponíveis (20 por milheiro). O orçamento em vigor foi definido no mês anterior: perfil Equilibrado com a Guarda reforçada para 22,5%.

### 17.1. Passo 1: Receita

> **Exemplo. Base:** 5.000 gp × 10 = 50.000 gp.
>
> **Prosp 12:** +5%, então a receita ajustada é 52.500 gp.
>
> **Eficiência:** 70% + 10 (Prefeitura) = 80%. Administração em Padrão não dá bônus e Corr 10 não altera.
>
> **Receita efetiva:** 52.500 × 0,80 = 42.000 gp.
>
> Não há juros nem tributo: a receita distribuível é de **42.000 gp**.

Orçamento em vigor:

| **Área** | **Percentual** | **Valor** | **Nível** |
|---|---|---|---|
| Guarda e policiamento | 22,5% | 9.450 gp | Reforçado (125%) |
| Defesa militar | 12% | 5.040 gp | Padrão |
| Infraestrutura | 16% | 6.720 gp | Padrão |
| Serviços públicos | 14% | 5.880 gp | Padrão |
| Saúde e assistência | 10% | 4.200 gp | Padrão |
| Administração e justiça | 10% | 4.200 gp | Padrão |
| Saldo livre | 15,5% | 6.510 gp | — |

O reforço da Guarda custou 1.890 gp a mais que a referência (7.560 gp), que saíram do Saldo livre (de 8.400 para 6.510 gp).

### 17.2. Passo 2: Evento

1d12 = 6 (Epidemia, indicador Saúde). Saúde 10, então o d20 é normal. Saúde e assistência está em Padrão (modificador de intensidade 0). O d20 resulta em 8: intensidade **Moderada**, com custo de 75 gp por milheiro (750 gp), Saúde −1 e Prosp −1.

### 17.3. Passo 3: Decisões (3 PA)

- **1º PA, resolver a epidemia.** Teste de Administração (SAB, Medicina, CD 15) com o bônus de Saúde e assistência (Padrão, +0). Com sucesso, evita os efeitos nos indicadores e paga só 375 gp. Se o governo não gastasse o PA, sofreria os 750 gp, Saúde −1 e Prosp −1, e teria um PA a mais para outra decisão.

- **2º PA, obra.** Começa um Mercado local: 5.000 gp do Tesouro (investimento) e 60 dias (2 meses). Cobertura de 10 milheiros, o que atende a cidade inteira. Equipe ideal de 80 trabalhadores (8 por milheiro) e mínima de 20, dos 200 disponíveis. Manutenção de 50 gp por mês, paga pela verba de Serviços públicos. Teste de INT, CD 15, com o bônus de Serviços públicos (Padrão, +0).

- **3º PA, ação do catálogo.** Festival por 30 gp por milheiro (300 gp), com teste de CAR (Persuasão, CD 12). Com sucesso, Conf passa de 12 para 13.

### 17.4. Passos 4 e 5: Andamento e Fechamento

No Andamento, as verbas pagam a manutenção, a obra avança um mês e a população cresce cerca de 8 habitantes (1% ao ano ÷ 12). No Fechamento:

| **Item** | **Valor** |
|---|---|
| Saldo livre | \+ 6.510 gp |
| Festival (gasto emergencial) | − 300 gp |
| Epidemia resolvida (gasto emergencial) | − 375 gp |
| **Variação operacional** | **+ 5.835 gp (superávit)** |
| Mercado local (investimento) | − 5.000 gp |
| **Variação do Tesouro** | **+ 835 gp** |

O mês conta como **superávit operacional** (§3.4, §5.4). A obra é um investimento e não causa déficit, mesmo que seu custo supere o Saldo livre do mês.

### 17.5. Passo 6: Planejamento

Depois da epidemia, os jogadores definem o orçamento do **mês seguinte**: a Guarda volta ao Padrão (18%) e Saúde e assistência sobe para Reforçado (12,5%). O Saldo livre cai para 17,5% (7.350 gp). O imposto continua Padrão.

### 17.6. Retorno da obra

Após a conclusão, o Mercado local concede +2% sobre a base: +1.000 gp na receita potencial. Com Prosp +5% e eficiência de 80%, isso são +840 gp efetivos. Descontada a manutenção de 50 gp, o retorno líquido é de cerca de 790 gp por mês, e o prazo de retorno é 5.000 ÷ 790 ≈ **6,3 meses**.

### 17.7. A mesma obra em uma cidade grande

Cidade de **50 milheiros**, com os mesmos indicadores e Prefeitura. Base de 250.000 gp, receita ajustada de 262.500 gp, receita efetiva (e distribuível) de 210.000 gp. O Saldo livre de referência é de 42.000 gp por mês, ou 504.000 gp por ano.

O Mercado local custa os mesmos 5.000 gp e cobre 10 milheiros. Sozinho, cobre 20% da cidade e rende 2% × 0,2 = +0,4% de receita. Para o bônus cheio de +2%, a cidade precisa de **5 Mercados** (25.000 gp, manutenção de 250 gp por mês), cada um com equipe ideal de 400 trabalhadores (8 por milheiro) dos 1.000 disponíveis. O retorno líquido é 5.000 × 1,05 × 0,8 − 250 = 3.950 gp por mês, e o prazo de retorno é 25.000 ÷ 3.950 ≈ **6,3 meses**, igual ao da cidade pequena.

<h2 id="secao-18">18. Adaptação e escala</h2>

- **Milheiro.** Receita, mão de obra, equipes, cobertura, políticas, ações e eventos são dados por milheiro (§2.1). Para outra cidade, multiplique pela população ÷ 1.000.

- **Preço fixo, alcance proporcional.** O preço de uma construção não muda com o tamanho da cidade; muda o **número de unidades** de que ela precisa (§6.2). Cidades grandes gastam mais em obras e em manutenção, na mesma proporção. Uma metrópole de 100 milheiros precisa de dez Mercados locais, e não de um.

- **Equipes proporcionais.** Uma aldeia e uma metrópole levam o mesmo tempo para construir a mesma coisa; o que muda é quantas pessoas trabalham nela (§6.2).

- **Retorno econômico.** Com a cobertura completa, o prazo de retorno de uma construção econômica é parecido em qualquer cidade. Em cidades pequenas, a estrutura atende mais gente do que a população precisa e o retorno em gp é mais lento: ali ela vale pelo indicador e pelo alcance futuro. Uma aldeia pode compensar com patronos (§5.3), expedições (§8), contratos (§13) e aportes dos personagens (§5.6).

- **Reconstrução e expansão.** São calculadas pelo milheiro de capacidade territorial (§6.4).

- **Reinos.** Trate cada província como um distrito (§6.1) ou, se preferir mais detalhe, como uma cidade própria com seu ciclo. A cobertura se aplica a cada província separadamente. Os rendimentos da coroa podem vir de tributos sobre as províncias, tratados e conquistas.

- **Ritmo de crescimento.** Para crescimento mais rápido, reduza custos de projetos locais, ofereça contratos e concessões, deixe os personagens financiarem obras ou use perfis com Saldo livre maior. Para um ritmo mais lento, aumente a manutenção, crie despesas emergenciais justificadas ou reduza a eficiência da arrecadação. Evite reduzir o Saldo livre sem uma causa econômica ou política explícita.

- **Adaptação.** Ajuste indicadores, construções e eventos ao tipo de cidade: um porto, uma capital agrícola, uma cidade mágica e uma teocracia têm necessidades e riscos diferentes.

- **Participação dos personagens.** Eles podem governar, delegar, negociar, investigar, reformar instituições e investir recursos próprios. Os dados determinam resultados administrativos, mas as decisões são dos jogadores, e a cidade deve reagir a elas.

> **Regra. Regra de ouro.** Quando uma regra não estiver definida, priorize coerência, simplicidade e boas consequências narrativas.

<h2 id="secao-19">19. Ficha de administração</h2>

### Identificação

| **Campo** | **Valor** |
|---|---|
| Nome | |
| Região | |
| Governo e governante | |
| População (milheiros) / capacidade | |
| Categoria | |
| Especialização | |
| Tesouro (definido pela mesa) | |
| Reserva mínima do Tesouro (40% da receita distribuível) | |
| Nível de imposto em vigor / meses seguidos | |
| Dívidas | |
| PA por ciclo | |
| Mão de obra disponível (20 por milheiro) | |
| Nível médio do grupo (ajuste de CD) | |
| Rodízio de testes (quem já rolou neste ciclo) | |

### Indicadores

| **Indicador** | **Valor** |
|---|---|
| Estabilidade | 10 |
| Prosperidade | 10 |
| Infraestrutura | 10 |
| Confiança Popular | 10 |
| Corrupção | 10 |
| Segurança | 10 |
| Saúde Pública | 10 |

### Economia

| **Economia** | **Valor** |
|---|---|
| Receita base (5.000 gp × milheiros) | |
| Receita potencial | |
| Receita ajustada | |
| Eficiência de arrecadação | |
| Receita efetiva | |
| Juros e tributo de vassalagem | |
| Receita distribuível | |
| Saldo livre | |
| Ganhos extraordinários | |
| Gastos emergenciais | |
| Variação operacional (déficit ou superávit) | |
| Investimentos do mês | |
| Variação do Tesouro | |
| Meses seguidos de déficit / superávit operacional | |

### Orçamento

| **Área** | **%** | **Valor** | **Nível** | **Meses seguidos em Reduzido / Subfinanciado / Intenso** |
|---|---|---|---|---|
| Guarda e policiamento | | | | |
| Defesa militar | | | | |
| Infraestrutura | | | | |
| Serviços públicos | | | | |
| Saúde e assistência | | | | |
| Administração e justiça | | | | |
| Saldo livre | | | — | — |

### Distritos

| **Distrito** | **População** | **Capacidade nominal** | **Condição** | **Facções** |
|---|---|---|---|---|

### Construções e projetos

| **Construção ou projeto** | **Distrito** | **Custo** | **Cobertura** | **Prazo restante** | **Equipe alocada** | **Manutenção** | **Benefício** |
|---|---|---|---|---|---|---|---|

### Cobertura por tipo

| **Tipo de construção** | **Unidades** | **Cobertura total** | **% da população** | **+1 ativo?** |
|---|---|---|---|---|

### Patronos e aportes pessoais

| **Personagem** | **Área patrocinada** | **Aporte no trimestre** | **Patronato ativo até** |
|---|---|---|---|

### Facções

| **Facção** | **Relacionamento** | **Influência** | **Interesses** |
|---|---|---|---|

### Potências externas e tratados

| **Potência** | **Poder** | **Relacionamento** | **Tratados** | **Vencimento** |
|---|---|---|---|---|

### Ações do trimestre

| **Ação do catálogo** | **Usada neste trimestre?** | **Resultado** |
|---|---|---|
| Festival | | |
| Campanha de atração | | |
| Feira comercial | | |
| Campanha anticorrupção | | |
| Mobilização de trabalhadores | | |
| Venda de concessões | | |
| Quarentena | | |
| Toque de recolher | | |
| Importação de alimentos | | |
| Patrocinar expedição | | |

### Crises e políticas ativas

| **Item** | **Custo** | **Prazo** | **Responsável** | **Situação** |
|---|---|---|---|---|

</article>
</main>
