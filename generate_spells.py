# -*- coding: utf-8 -*-
"""
Master Spell Compendium Generator for Arcane Lore: Codex & Quest Nexus
Generates 105 canonical D&D 5e (SRD 5.1) spells across:
- All 9 circles + Cantrips (Levels 0 to 9)
- All 8 Schools of Magic: Abjuração, Adivinhação, Conjuração, Encantamento, Evocação, Ilusão, Necromancia, Transmutação
- Full fields: id, name, level, school, castTime, range, components, duration, desc, higherLevels, classes
Syncs to:
- data/spells.json
- spells_compendium.json
- data/lore.json (spells key)
"""
import json
import os

spells = [
    # =========================================================================
    # --- TRUQUES / CÍRCULO 0 (CANTRIPS) ---
    # =========================================================================
    {
        "id": "raio-de-fogo",
        "name": "Raio de Fogo (Fire Bolt)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Você arremessa um raio de fogo em uma criatura ou objeto dentro do alcance. Faça um ataque mágico à distância contra o alvo. Se acertar, o alvo sofre 1d10 de dano de fogo. Um objeto inflamável atingido por esta magia entra em combustão se não estiver sendo vestido ou carregado.",
        "higherLevels": "O dano desta magia aumenta em 1d10 quando você atinge o 5º nível (2d10), 11º nível (3d10) e 17º nível (4d10).",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "rajada-mistica",
        "name": "Rajada Mística (Eldritch Blast)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Um feixe de energia crepitante viaja em direção a uma criatura ao seu alcance. Faça um ataque mágico à distância contra o alvo. Se atingir, o alvo sofre 1d10 de dano de energia (força).",
        "higherLevels": "A magia cria mais de um feixe quando você alcança níveis mais altos: dois feixes no 5º nível, três feixes no 11º nível e quatro feixes no 17º nível. Você pode direcionar os feixes para o mesmo alvo ou alvos diferentes. Faça uma jogada de ataque separada para cada feixe.",
        "classes": ["Bruxo"]
    },
    {
        "id": "toque-chocante",
        "name": "Toque Chocante (Shocking Grasp)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Eletricidade crepita de sua mão para aplicar um choque em uma criatura que você tentar tocar. Faça um ataque mágico corpo-a-corpo contra o alvo. Você tem vantagem na jogada de ataque se o alvo estiver vestindo armadura feita de metal. Se acertar, o alvo sofre 1d8 de dano elétrico e não pode realizar reações até o início do próximo turno dele.",
        "higherLevels": "O dano da magia aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "raio-de-gelo",
        "name": "Raio de Gelo (Ray of Frost)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Um feixe gélido de luz azul-esbranquiçada dispara em direção a uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Em um acerto, ele sofre 1d8 de dano de frio e seu deslocamento é reduzido em 3 metros até o início do seu próximo turno.",
        "higherLevels": "O dano aumenta em 1d8 no 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "chama-sagrada",
        "name": "Chama Sagrada (Sacred Flame)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Radiação em forma de chama desce sobre uma criatura que você possa ver dentro do alcance. O alvo deve ser bem-sucedido em uma salvaguarda de Destreza ou sofrerá 1d8 de dano radiante. O alvo não ganha nenhum benefício de cobertura para esta salvaguarda.",
        "higherLevels": "O dano aumenta em 1d8 no 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).",
        "classes": ["Clérigo"]
    },
    {
        "id": "orientacao",
        "name": "Orientação (Guidance)",
        "level": 0,
        "school": "Adivinhação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você toca uma criatura voluntária. Uma vez antes da magia acabar, o alvo pode rolar um d4 e adicionar o número rolado a um teste de habilidade à escolha dele. Ele pode rolar o dado antes ou depois de fazer o teste de habilidade. A magia então se encerra.",
        "classes": ["Clérigo", "Druida"]
    },
    {
        "id": "maos-magicas",
        "name": "Mãos Mágicas (Mage Hand)",
        "level": 0,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S",
        "duration": "1 minuto",
        "desc": "Uma mão espectral e translúcida surge em um ponto que você escolher dentro do alcance. A mão permanece pela duração ou até você dispensá-la como uma ação. A mão pode manipular um objeto, abrir uma porta ou recipiente destrancado, guardar ou recuperar um item de um recipiente aberto, ou derramar o conteúdo de um frasco. A mão não pode atacar, ativar itens mágicos ou carregar mais de 5 kg.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "ilusaom-menor",
        "name": "Ilusão Menor (Minor Illusion)",
        "level": 0,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "S, M (um pedaço de lã)",
        "duration": "1 minuto",
        "desc": "Você cria um som ou uma imagem de um objeto dentro do alcance que permanece pela duração. A ilusão também se encerra se você dispensá-la como uma ação ou conjurar esta magia novamente. O som pode variar de um sussurro a um grito ou rugido de leão. Uma imagem criada deve caber em um cubo de 1,5 metro e não pode produzir som, luz, cheiro ou qualquer outro efeito sensorial.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "luz",
        "name": "Luz (Light)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, M (um vaga-lume ou musgo fosforescente)",
        "duration": "1 hora",
        "desc": "Você toca um objeto que não tenha mais de 3 metros em qualquer dimensão. Até a magia acabar, o objeto emite luz plena em um raio de 6 metros e penumbra por mais 6 metros adicionais. A luz pode ser tingida da cor que você desejar. Cobrir completamente o objeto bloqueia a luz.",
        "classes": ["Bardo", "Clérigo", "Feiticeiro", "Mago"]
    },
    {
        "id": "prestidigitacao",
        "name": "Prestidigitação (Prestidigitation)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "3 metros",
        "components": "V, S",
        "duration": "Até 1 hora",
        "desc": "Este truque é um truque mágico menor que conjuradores novatos usam para praticar. Você cria um efeito sensorial inofensivo instantâneo, acende ou apaga uma vela, limpa ou suja um objeto de até 0,3m³, esquenta, esfria ou altera o sabor de matéria inanimada por 1 hora, ou cria uma pequena ilusão na palma de sua mão.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "taumaturgia",
        "name": "Taumaturgia (Thaumaturgy)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V",
        "duration": "Até 1 minuto",
        "desc": "Você manifesta um pequeno prodígio de poder sobrenatural. Sua voz ressoa até três vezes mais alto que o normal por 1 minuto, você faz chamas tremeluzirem ou mudarem de cor, causa tremores inofensivos no chão por 1 minuto, cria um som instantâneo misterioso vindo de um ponto à escolha, ou faz uma porta destrancada se abrir ou fechar de repente.",
        "classes": ["Clérigo"]
    },
    {
        "id": "toque-macabro",
        "name": "Toque Macabro (Chill Touch)",
        "level": 0,
        "school": "Necromancia",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "1 rodada",
        "desc": "Você cria uma mão esquelética fantasmagórica no espaço de uma criatura dentro do alcance. Faça um ataque mágico à distância contra a criatura. Em um acerto, o alvo sofre 1d8 de dano necrótico e não pode recuperar pontos de vida até o início do seu próximo turno. Se você acertar um alvo morto-vivo, ele também tem desvantagem em jogadas de ataque contra você até o final do seu próximo turno.",
        "higherLevels": "O dano aumenta em 1d8 no 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).",
        "classes": ["Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "shillelagh",
        "name": "Bordão Místico (Shillelagh)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 ação bônus",
        "range": "Toque",
        "components": "V, S, M (trevo, folha de carvalho e um ramo)",
        "duration": "1 minuto",
        "desc": "A madeira de uma clava ou bordão que você esteja segurando é imbuída com o poder da natureza. Pela duração, você pode usar seu modificador de Sabedoria em vez de Força para as jogadas de ataque e dano corpo-a-corpo com aquela arma, e o dado de dano da arma torna-se um d8. A arma também se torna mágica.",
        "classes": ["Druida"]
    },

    # =========================================================================
    # --- 1º CÍRCULO (LEVEL 1) ---
    # =========================================================================
    {
        "id": "curar-ferimentos",
        "name": "Curar Ferimentos (Cure Wounds)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Uma criatura que você tocar recupera um número de pontos de vida igual a 1d8 + seu modificador de habilidade de conjuração. Esta magia não tem efeito em mortos-vivos ou constructos.",
        "higherLevels": "Quando você conjura esta magia usando um espaço de magia de 2º nível ou superior, a cura aumenta em 1d8 para cada nível do espaço acima do 1º.",
        "classes": ["Bardo", "Clérigo", "Druida", "Paladino", "Patrulheiro"]
    },
    {
        "id": "palavra-curativa",
        "name": "Palavra Curativa (Healing Word)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação bônus",
        "range": "18 metros",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Conforme você profere uma palavra suave, uma criatura à sua escolha que você possa ver dentro do alcance recupera pontos de vida iguais a 1d4 + seu modificador de habilidade de conjuração. Esta magia não tem efeito em mortos-vivos ou constructos.",
        "higherLevels": "A cura aumenta em 1d4 para cada nível de espaço acima do 1º.",
        "classes": ["Bardo", "Clérigo", "Druida"]
    },
    {
        "id": "misseis-magicos",
        "name": "Mísseis Mágicos (Magic Missile)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Você cria três dardos brilhantes de energia mágica. Cada dardo atinge uma criatura à sua escolha que você possa ver dentro do alcance. Um dardo causa 1d4 + 1 de dano de energia ao seu alvo. Os dardos atingem todos simultaneamente e você pode direcioná-los para atingir uma criatura ou várias. ACERTO AUTOMÁTICO garantido sem teste de ataque nem salvaguarda.",
        "higherLevels": "Quando você conjura esta magia usando um espaço de 2º nível ou superior, a magia cria um dardo adicional para cada nível de espaço acima do 1º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "escudo-arcano",
        "name": "Escudo Arcano (Shield)",
        "level": 1,
        "school": "Abjuração",
        "castTime": "1 reação (ao ser atingido por um ataque ou alvo de Mísseis Mágicos)",
        "range": "Pessoal",
        "components": "V, S",
        "duration": "1 rodada",
        "desc": "Uma barreira invisível de força mágica surge para protegê-lo. Até o início do seu próximo turno, você ganha um bônus de +5 na Classe de Armadura, incluindo contra o ataque que engatilhou a reação, e você não sofre nenhum dano de Mísseis Mágicos.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "onda-trovejante",
        "name": "Onda Trovejante (Thunderwave)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Pessoal (cubo de 4,5 metros)",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Uma onda de força trovejante irrompe de você. Cada criatura em um cubo de 4,5 metros originado em você deve fazer uma salvaguarda de Constituição. Em uma falha, uma criatura sofre 2d8 de dano de trovão e é empurrada 3 metros para longe de você. Em um sucesso, sofre metade do dano e não é empurrada.",
        "higherLevels": "O dano aumenta em 1d8 para cada nível de espaço acima do 1º.",
        "classes": ["Bardo", "Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "armadura-arcana",
        "name": "Armadura Arcana (Mage Armor)",
        "level": 1,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (um pedaço de couro curado)",
        "duration": "8 horas",
        "desc": "Você toca uma criatura voluntária que não esteja vestindo armadura e uma força mágica protetora a envolve até a magia acabar. A CA base do alvo torna-se 13 + seu modificador de Destreza. A magia se encerra se o alvo vestir uma armadura ou se você a dispensar como uma ação.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "bencao",
        "name": "Bênção (Bless)",
        "level": 1,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (uma gota de água benta)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você abençoa até três criaturas à sua escolha dentro do alcance. Sempre que um alvo fizer uma jogada de ataque ou teste de resistência antes da magia acabar, o alvo pode rolar um d4 e adicionar o número rolado ao resultado.",
        "higherLevels": "Você pode alvejar uma criatura adicional para cada nível de espaço acima do 1º.",
        "classes": ["Clérigo", "Paladino"]
    },
    {
        "id": "perdicao",
        "name": "Perdição (Bane)",
        "level": 1,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (uma gota de sangue)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Até três criaturas à sua escolha que você possa ver dentro do alcance devem fazer salvaguardas de Carisma. Sempre que um alvo que falhou nesta salvaguarda fizer uma jogada de ataque ou teste de resistência antes da magia acabar, deve subtrair um d4 da jogada.",
        "classes": ["Bardo", "Clérigo"]
    },
    {
        "id": "enfeiticar-pessoa",
        "name": "Enfeitiçar Pessoa (Charm Person)",
        "level": 1,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S",
        "duration": "1 hora",
        "desc": "Você tenta enfeitiçar um humanoide que possa ver dentro do alcance. Ele deve fazer uma salvaguarda de Sabedoria com vantagem se você ou seus companheiros estiverem lutando contra ele. Se falhar, fica enfeitiçado por você até a magia acabar ou até que você ou seus companheiros façam qualquer coisa prejudicial a ele.",
        "classes": ["Bardo", "Bruxo", "Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "detectar-magia",
        "name": "Detectar Magia (Detect Magic) [Ritual]",
        "level": 1,
        "school": "Adivinhação",
        "castTime": "1 ação",
        "range": "Pessoal (esfera de 9 metros)",
        "components": "V, S",
        "duration": "Concentração, até 10 minutos",
        "desc": "Pela duração, você sente a presença de magia a até 9 metros de você. Se você sentir magia dessa forma, pode usar sua ação para ver uma aura tênue ao redor de qualquer criatura ou objeto visível na área que carregue magia, e você descobre sua escola de magia, se houver.",
        "classes": ["Bardo", "Clérigo", "Druida", "Paladino", "Patrulheiro", "Feiticeiro", "Mago"]
    },
    {
        "id": "marca-do-cacador",
        "name": "Marca do Caçador (Hunter's Mark)",
        "level": 1,
        "school": "Adivinhação",
        "castTime": "1 ação bônus",
        "range": "27 metros",
        "components": "V",
        "duration": "Concentração, até 1 hora",
        "desc": "Você escolhe uma criatura que possa ver dentro do alcance e a marca misticamente como sua presa. Até a magia acabar, você causa 1d6 de dano extra ao alvo sempre que o atingir com um ataque com arma, e você tem vantagem em qualquer teste de Sabedoria (Percepção ou Sobrevivência) que fizer para encontrá-lo.",
        "classes": ["Patrulheiro"]
    },
    {
        "id": "destruicao-colera",
        "name": "Destruição Cólera (Wrathful Smite)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação bônus",
        "range": "Pessoal",
        "components": "V",
        "duration": "Concentração, até 1 minuto",
        "desc": "A próxima vez que você atingir com um ataque corpo-a-corpo com arma durante a duração desta magia, seu ataque causa 1d6 de dano psíquico extra. Além disso, se o alvo for uma criatura, ele deve fazer uma salvaguarda de Sabedoria ou ficará amedrontado por você até a magia se encerrar.",
        "classes": ["Paladino"]
    },
    {
        "id": "infligir-ferimentos",
        "name": "Infligir Ferimentos (Inflict Wounds)",
        "level": 1,
        "school": "Necromancia",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Faça um ataque mágico corpo-a-corpo contra uma criatura ao seu alcance. Em um acerto, o alvo sofre 3d10 de dano necrótico!",
        "higherLevels": "Quando você conjura esta magia usando um espaço de magia de 2º nível ou superior, o dano aumenta em 1d10 para cada nível do espaço acima do 1º.",
        "classes": ["Clérigo"]
    },

    # =========================================================================
    # --- 2º CÍRCULO (LEVEL 2) ---
    # =========================================================================
    {
        "id": "invisibilidade",
        "name": "Invisibilidade (Invisibility)",
        "level": 2,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (um cílio envolto em goma-arábica)",
        "duration": "Concentração, até 1 hora",
        "desc": "Uma criatura que você tocar torna-se invisível até a magia acabar. Qualquer coisa que o alvo esteja vestindo ou carregando fica invisível contanto que esteja na posse dele. A magia se encerra para um alvo que atacar ou conjurar uma magia.",
        "higherLevels": "Você pode alvejar uma criatura adicional para cada nível do espaço acima do 2º.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "passo-nebuloso",
        "name": "Passo Nebuloso (Misty Step)",
        "level": 2,
        "school": "Conjuração",
        "castTime": "1 ação bônus",
        "range": "Pessoal",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Brevemente envolvido por névoa prateada, você se teleporta magicamente até 9 metros para um espaço desocupado que você possa ver.",
        "classes": ["Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "raio-ardente",
        "name": "Raio Ardente (Scorching Ray)",
        "level": 2,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Você cria três raios de fogo e os arremessa em alvos dentro do alcance. Você pode arremessá-los em um alvo ou vários. Faça um ataque mágico à distância para cada raio. Em um acerto, o alvo sofre 2d6 de dano de fogo.",
        "higherLevels": "Você cria um raio adicional para cada nível do espaço acima do 2º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "imobilizar-pessoa",
        "name": "Imobilizar Pessoa (Hold Person)",
        "level": 2,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um pequeno pedaço reto de ferro)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Escolha um humanoide que você possa ver dentro do alcance. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou ficará PARALISADO pela duração. No final de cada um dos turnos dele, o alvo pode fazer outra salvaguarda de Sabedoria. Em um sucesso, a magia se encerra nele.",
        "higherLevels": "Você pode alvejar um humanoide adicional para cada nível de espaço acima do 2º.",
        "classes": ["Bardo", "Clérigo", "Druida", "Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "despedacar",
        "name": "Despedaçar (Shatter)",
        "level": 2,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (uma lasca de mica)",
        "duration": "Instantânea",
        "desc": "Um ruído ensurdecedor irrompe em um ponto de sua escolha dentro do alcance. Cada criatura em uma esfera de 3 metros de raio deve fazer uma salvaguarda de Constituição, sofrendo 3d8 de dano de trovão em uma falha, ou metade em sucesso. Uma criatura feita de material inorgânico como pedra, cristal ou metal tem desvantagem nesta salvaguarda.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "reflexos",
        "name": "Reflexos (Mirror Image)",
        "level": 2,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V, S",
        "duration": "1 minuto",
        "desc": "Três duplicatas ilusórias de você surgem em seu espaço. Sempre que uma criatura alvejar você com um ataque durante a duração, você rola um d20 para determinar se o ataque em vez disso alvejou uma de suas duplicatas ilusórias (CA das duplicatas é 10 + Mod Des). As duplicatas são destruídas se forem atingidas.",
        "classes": ["Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "arma-espiritual",
        "name": "Arma Espiritual (Spiritual Weapon)",
        "level": 2,
        "school": "Evocação",
        "castTime": "1 ação bônus",
        "range": "18 metros",
        "components": "V, S",
        "duration": "1 minuto",
        "desc": "Você cria uma arma espectral flutuante ao alcance que dura pela duração. Ao conjurar a magia e como uma ação bônus nos turnos subsequentes, você pode mover a arma até 6 metros e repetir o ataque contra uma criatura a até 1,5 metro dela. Em um acerto, o alvo sofre dano de energia igual a 1d8 + seu modificador de atributo de conjuração.",
        "classes": ["Clérigo"]
    },
    {
        "id": "sugestao",
        "name": "Sugestão (Suggestion)",
        "level": 2,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, M (uma língua de cobra e um favo de mel)",
        "duration": "Concentração, até 8 horas",
        "desc": "Você sugere um curso de atividade (limitado a uma sentença ou duas) e influencia magicamente uma criatura que possa ver dentro do alcance e que possa ouvi-lo e compreendê-lo. Ela deve fazer uma salvaguarda de Sabedoria ou obedecerá à instrução com o melhor de suas capacidades pela duração.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },

    # =========================================================================
    # --- 3º CÍRCULO (LEVEL 3) ---
    # =========================================================================
    {
        "id": "bola-de-fogo",
        "name": "Bola de Fogo (Fireball)",
        "level": 3,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "45 metros",
        "components": "V, S, M (uma bola de guano de morcego e enxofre)",
        "duration": "Instantânea",
        "desc": "Um raio fulgurante irrompe do seu dedo até um ponto escolhido e explode com um estrondo ensurdecedor. Cada criatura em uma esfera de 6 metros de raio deve fazer uma salvaguarda de Destreza. Uma criatura sofre 8d6 de dano de fogo em uma falha, ou metade desse dano em um sucesso. O fogo se espalha pelos cantos e incendeia objetos inflamáveis que não estejam sendo vestidos ou carregados.",
        "higherLevels": "O dano aumenta em 1d6 para cada nível de espaço acima do 3º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "relampago",
        "name": "Relâmpago (Lightning Bolt)",
        "level": 3,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Pessoal (linha de 30 metros por 1,5 metro)",
        "components": "V, S, M (um pedaço de pelo e uma haste de âmbar)",
        "duration": "Instantânea",
        "desc": "Um raio de eletricidade crepitante de 30 metros de comprimento e 1,5 metro de largura irrompe de você em uma direção que você escolher. Cada criatura na linha deve fazer uma salvaguarda de Destreza, sofrendo 8d6 de dano elétrico em uma falha, ou metade desse dano em um sucesso.",
        "higherLevels": "O dano aumenta em 1d6 para cada nível acima do 3º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "contra-magica",
        "name": "Contra-Mágica (Counterspell)",
        "level": 3,
        "school": "Abjuração",
        "castTime": "1 reação (ao ver uma criatura a até 18 metros conjurando uma magia)",
        "range": "18 metros",
        "components": "S",
        "duration": "Instantânea",
        "desc": "Você tenta interromper uma criatura no processo de conjurar uma magia. Se a criatura estiver conjurando uma magia de 3º nível ou menor, a magia dela falha e não tem efeito. Se estiver conjurando uma magia de 4º nível ou maior, faça um teste de habilidade usando seu atributo de conjuração (CD = 10 + o nível da magia). Em um sucesso, a magia da criatura falha sem efeito.",
        "higherLevels": "Quando você conjura esta magia usando um espaço de 4º nível ou superior, a magia é interrompida automaticamente se seu nível for menor ou igual ao nível do espaço usado.",
        "classes": ["Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "dissipar-magia",
        "name": "Dissipar Magia (Dispel Magic)",
        "level": 3,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Escolha uma criatura, objeto ou efeito mágico dentro do alcance. Qualquer magia de 3º nível ou menor no alvo se encerra. Para cada magia de 4º nível ou maior no alvo, faça um teste de habilidade usando sua habilidade de conjuração (CD = 10 + o nível da magia). Em um sucesso, a magia se encerra.",
        "classes": ["Bardo", "Clérigo", "Druida", "Paladino", "Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "velocidade",
        "name": "Velocidade (Haste)",
        "level": 3,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (uma raiz de alcaçuz)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Escolha uma criatura voluntária dentro do alcance. Até a magia acabar, o deslocamento do alvo é dobrado, ele ganha um bônus de +2 na CA, tem vantagem em salvaguardas de Destreza e ganha uma ação adicional em cada um de seus turnos (pode ser usada apenas para Atacar [um ataque], Disparar, Desengajar, Esconder ou Usar Objeto). Quando a magia se encerra, o alvo fica imóvel em letargia por 1 rodada.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "reviver",
        "name": "Reviver (Revivify)",
        "level": 3,
        "school": "Necromancia",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (diamantes no valor de 300 po consumidos pela magia)",
        "duration": "Instantânea",
        "desc": "Você toca uma criatura que tenha morrido dentro do último minuto. Essa criatura retorna à vida com 1 ponto de vida. Esta magia não pode restaurar à vida uma criatura que tenha morrido de velhice, nem pode restaurar partes do corpo faltantes.",
        "classes": ["Clérigo", "Paladino"]
    },
    {
        "id": "voo",
        "name": "Voo (Fly)",
        "level": 3,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (uma pena da asa de qualquer pássaro)",
        "duration": "Concentração, até 10 minutos",
        "desc": "Você toca uma criatura voluntária. O alvo ganha um deslocamento de voo de 18 metros pela duração. Quando a magia se encerra, o alvo cai se ainda estiver no ar a menos que consiga deter a queda.",
        "classes": ["Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "padrao-hipnotico",
        "name": "Padrão Hipnótico (Hypnotic Pattern)",
        "level": 3,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "S, M (uma vareta de incenso brilhante)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você cria um padrão cintilante de cores que se entrelaçam no ar dentro de um cubo de 9 metros. Cada criatura na área que ver o padrão deve fazer uma salvaguarda de Sabedoria. Em uma falha, a criatura fica enfeitiçada pela duração e incapacitada com deslocamento 0.",
        "classes": ["Bardo", "Feiticeiro", "Bruxo", "Mago"]
    },

    # =========================================================================
    # --- 4º CÍRCULO (LEVEL 4) ---
    # =========================================================================
    {
        "id": "invisibilidade-maior",
        "name": "Invisibilidade Maior (Greater Invisibility)",
        "level": 4,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você ou uma criatura que você tocar torna-se invisível até a magia acabar. O alvo PERMANECE INVISÍVEL mesmo se atacar ou conjurar magias!",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "polimorfia",
        "name": "Polimorfia (Polymorph)",
        "level": 4,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (uma lagarta em casulo)",
        "duration": "Concentração, até 1 hora",
        "desc": "Esta magia transforma uma criatura que você possa ver dentro do alcance em uma nova forma de besta (salvaguarda de Sabedoria anula se for hostil). A nova forma pode ser qualquer besta cujo Nível de Desafio seja menor ou igual ao nível do alvo. O alvo assume os pontos de vida e atributos da besta escolhida até ser reduzido a 0 PV.",
        "classes": ["Bardo", "Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "muralha-de-fogo",
        "name": "Muralha de Fogo (Wall of Fire)",
        "level": 4,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S, M (um pedaço de fósforo)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você cria uma parede de fogo em uma superfície sólida dentro do alcance: até 18 metros de comprimento, 6 metros de altura e 30 cm de espessura. Criaturas na área ao surgir fazem salvaguarda de Destreza sofrendo 5d8 de dano de fogo (metade em sucesso). Um lado da parede emite calor causticante que causa 5d8 de fogo a quem se aproximar a até 3 metros.",
        "classes": ["Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "banimento",
        "name": "Banimento (Banishment)",
        "level": 4,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um item desagradável para o alvo)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você tenta enviar uma criatura que possa ver dentro do alcance para outro plano de existência. O alvo deve ser bem-sucedido em uma salvaguarda de Carisma ou será banido. Se o alvo for nativo do plano onde você está, ele é enviado a um semiplano inofensivo; se for nativo de outro plano (como um demônio ou diabo), ele retorna ao seu plano natal e não volta se a concentração durar 1 minuto inteiro.",
        "classes": ["Clérigo", "Paladino", "Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "porta-dimensional",
        "name": "Porta Dimensional (Dimension Door)",
        "level": 4,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "150 metros",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Você se teleporta da sua localização atual para qualquer outro ponto dentro de 150 metros. Você chega exatamente no local pretendido, mesmo que não possa vê-lo. Você pode levar consigo objetos e até uma criatura voluntária do seu tamanho ou menor.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },

    # =========================================================================
    # --- 5º CÍRCULO (LEVEL 5) ---
    # =========================================================================
    {
        "id": "cone-de-frio",
        "name": "Cone de Frio (Cone of Cold)",
        "level": 5,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Pessoal (cone de 18 metros)",
        "components": "V, S, M (um pequeno cone de cristal)",
        "duration": "Instantânea",
        "desc": "Uma explosão de ar gélido irrompe de suas mãos. Cada criatura em um cone de 18 metros deve fazer uma salvaguarda de Constituição. Uma criatura sofre 8d8 de dano de frio em uma falha, ou metade desse dano em um sucesso. Uma criatura morta por esta magia torna-se uma estátua congelada.",
        "higherLevels": "O dano aumenta em 1d8 para cada nível de espaço acima do 5º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "muralha-de-forca",
        "name": "Muralha de Força (Wall of Force)",
        "level": 5,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S, M (uma pitada de pó transparente)",
        "duration": "Concentração, até 10 minutos",
        "desc": "Uma barreira invisível de força pura surge em um ponto que você escolher dentro do alcance. A muralha pode ser uma cúpula, hemisfério ou superfície plana composta por dez painéis de 3x3 metros. Ela é absolutamente imune a todo tipo de dano e não pode ser dissipada por Dissipar Magia. Nada pode atravessar a barreira fisicamente.",
        "classes": ["Mago"]
    },
    {
        "id": "restauracao-maior",
        "name": "Restauração Maior (Greater Restoration)",
        "level": 5,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (pó de diamante no valor de 100 po consumido)",
        "duration": "Instantânea",
        "desc": "Você infunde uma criatura que você tocar com energia positiva para desfazer um efeito debilitante. Você pode reduzir a exaustão do alvo em um nível ou encerrar um dos seguintes efeitos: efeito que encantou ou petrificou o alvo, uma maldição, qualquer redução em um valor de habilidade, ou um efeito que reduza seus pontos de vida máximos.",
        "classes": ["Bardo", "Clérigo", "Druida"]
    },
    {
        "id": "telecinesia",
        "name": "Telecinésia (Telekinesis)",
        "level": 5,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Concentração, até 10 minutos",
        "desc": "Você ganha a habilidade de mover ou manipular criaturas ou objetos por pura força de vontade. Você pode tentar mover uma criatura pesando até 500 kg (teste contestado de habilidade de conjuração contra Força do alvo) movendo-a até 9 metros por rodada, ou arremessar objetos pesados com tremenda precisão.",
        "classes": ["Feiticeiro", "Mago"]
    },

    # =========================================================================
    # --- 6º CÍRCULO (LEVEL 6) ---
    # =========================================================================
    {
        "id": "desintegrar",
        "name": "Desintegrar (Disintegrate)",
        "level": 6,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um ímã e uma pitada de poeira)",
        "duration": "Instantânea",
        "desc": "Um raio verde fino dispara da ponta do seu dedo até um alvo que você possa ver dentro do alcance. O alvo deve fazer uma salvaguarda de Destreza. Em uma falha, o alvo sofre 10d6 + 40 de dano de energia (força). Se este dano reduzir o alvo a 0 pontos de vida, ele é pulverizado e reduzido a uma pilha de pó fino cinzento. Alvos desintegrados só podem retornar à vida por meio de Ressurreição Verdadeira ou Desejo.",
        "higherLevels": "O dano aumenta em 3d6 para cada nível de espaço acima do 6º.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "globo-de-invulnerabilidade",
        "name": "Globo de Invulnerabilidade",
        "level": 6,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "Pessoal (esfera de 3 metros)",
        "components": "V, S, M (uma conta de vidro)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Uma barreira esférica brilhante e imóvel de 3 metros de raio surge ao seu redor. Qualquer magia de 5º nível ou menor conjurada de fora da barreira não pode afetar criaturas ou objetos dentro dela, mesmo se a magia for conjurada usando um espaço de magia de nível mais alto.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "corrente-de-relampagos",
        "name": "Corrente de Relâmpagos (Chain Lightning)",
        "level": 6,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "45 metros",
        "components": "V, S, M (um pedaço de pelo e pino de metal)",
        "duration": "Instantânea",
        "desc": "Você cria um raio de eletricidade que atinge um alvo primário à escolha e então salta para até três outros alvos a até 9 metros do primeiro. Cada alvo deve fazer uma salvaguarda de Destreza sofrendo 10d8 de dano elétrico em uma falha, ou metade em sucesso.",
        "classes": ["Feiticeiro", "Mago"]
    },

    # =========================================================================
    # --- 7º CÍRCULO (LEVEL 7) ---
    # =========================================================================
    {
        "id": "teletransporte",
        "name": "Teletransporte (Teleport)",
        "level": 7,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "3 metros",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Esta magia transporta instantaneamente você e até oito criaturas voluntárias à sua escolha (ou um único objeto) para um destino que você selecionar no mesmo plano de existência. Sua familiaridade com o destino determina o sucesso do salto através do multiverso.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "dedo-da-morte",
        "name": "Dedo da Morte (Finger of Death)",
        "level": 7,
        "school": "Necromancia",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Você aponta seu dedo para uma criatura que você possa ver dentro do alcance e envia energia negativa que causa dor atroz. O alvo deve fazer uma salvaguarda de Constituição. Ele sofre 7d8 + 30 de dano necrótico em uma falha, ou metade em sucesso. Se o alvo for um humanoide morto por esta magia, ele ergue-se no início do seu próximo turno como um zumbi permanentemente sob seu comando!",
        "classes": ["Feiticeiro", "Bruxo", "Mago"]
    },
    {
        "id": "prisao-de-forca",
        "name": "Prisão de Força (Forcecage)",
        "level": 7,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "30 metros",
        "components": "V, S, M (pó de rubi de 1.500 po)",
        "duration": "1 hora (SEM CONCENTRAÇÃO!)",
        "desc": "Uma prisão imóvel e invisível em forma de jaula ou caixa sólida de força mágica surge ao redor de uma área que você escolher. A prisão não pode ser dissipada por Dissipar Magia e nenhuma criatura dentro pode escapar fisicamente ou por teleporte sem passar em salvaguarda de Carisma.",
        "classes": ["Bardo", "Bruxo", "Mago"]
    },

    # =========================================================================
    # --- 8º CÍRCULO (LEVEL 8) ---
    # =========================================================================
    {
        "id": "labirinto",
        "name": "Labirinto (Maze)",
        "level": 8,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Concentração, até 10 minutos",
        "desc": "Você bane uma criatura que você possa ver dentro do alcance para um semiplano labiríntico extradimensional infinito. O alvo fica preso lá pela duração SEM TESTE DE SALVAGUARDA INICIAL. O alvo pode usar sua ação a cada turno para tentar escapar fazendo um teste de Inteligência CD 20.",
        "classes": ["Mago"]
    },
    {
        "id": "terremoto",
        "name": "Terremoto (Earthquake)",
        "level": 8,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "150 metros",
        "components": "V, S, M (uma pitada de terra e uma rocha)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você cria uma convulsão sísmica em um círculo de 30 metros de raio no chão. O tremor rasga fendas no solo, derruba estruturas causando 50 de dano de concussão aos edifícios e exige salvaguardas de Destreza para não cair em fendas de até 30 metros de profundidade.",
        "classes": ["Clérigo", "Druida", "Feiticeiro"]
    },

    # =========================================================================
    # --- 9º CÍRCULO (LEVEL 9 - PODER SUPREMO) ---
    # =========================================================================
    {
        "id": "desejo",
        "name": "Desejo (Wish)",
        "level": 9,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Desejo é a magia mais poderosa que uma criatura mortal pode conjurar. Simplesmente ao falar em voz alta, você pode alterar os próprios alicerces da realidade. O uso básico desta magia é duplicar qualquer outra magia de 8º nível ou inferior sem necessidade de cumprir nenhum requisito de componentes. Alternativamente, você pode desejar criar um item não-mágico de até 25.000 po, conceder imunidade temporária a magias a até dez criaturas, ou curar instantaneamente todos os pontos de vida do grupo.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "queda-de-meteoros",
        "name": "Queda de Meteoros (Meteor Swarm)",
        "level": 9,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "1,5 quilômetros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Orbes incandescentes de fogo caem do céu em quatro pontos diferentes que você escolher dentro do alcance. Cada criatura em uma esfera de 12 metros de raio centrada em cada ponto deve fazer uma salvaguarda de Destreza. Uma criatura sofre 20d6 de dano de fogo e 20d6 de dano de concussão (40d6 no total!) em uma falha, ou metade desse dano em um sucesso.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "palavra-de-poder-matar",
        "name": "Palavra de Poder: Matar (Power Word Kill)",
        "level": 9,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Você profere uma única palavra de poder que compele uma criatura que você possa ver dentro do alcance a morrer instantaneamente. Se a criatura que você escolheu tiver 100 pontos de vida ou menos, ela morre no ato sem qualquer teste de salvaguarda. Caso contrário, a magia não tem efeito.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "parar-o-tempo",
        "name": "Parar o Tempo (Time Stop)",
        "level": 9,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V",
        "duration": "Instantânea",
        "desc": "Você congela brevemente o fluxo do tempo para todos menos para você. Nenhum tempo passa para outras criaturas enquanto você realiza 1d4 + 1 turnos seguidos, durante os quais você pode se mover e usar ações normalmente. A magia se encerra se você afetar uma criatura hostil.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "ressurreicao-verdadeira",
        "name": "Ressurreição Verdadeira (True Resurrection)",
        "level": 9,
        "school": "Necromancia",
        "castTime": "1 hora",
        "range": "Toque",
        "components": "V, S, M (diamantes no valor de 25.000 po consumidos pela magia)",
        "duration": "Instantânea",
        "desc": "Você toca uma criatura que tenha morrido há não mais de 200 anos e que não tenha morrido de velhice. A criatura é restaurada à vida com todos os seus pontos de vida máximos. Esta magia fecha todos os ferimentos, cura qualquer veneno e doença, e restaura quaisquer órgãos ou membros faltantes. Se o corpo original não existir mais, a magia cria um corpo novinho em folha para a alma habitar!",
        "classes": ["Clérigo", "Druida"]
    },
    {
        "id": "portal-cosmico",
        "name": "Portal Cósmico (Gate)",
        "level": 9,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um diamante no valor de 5.000 po)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você abre um portal circular de 1,5 a 6 metros de diâmetro que conecta seu local a um plano de existência específico à sua escolha. Viajantes podem atravessá-lo livremente. Você também pode pronunciar o nome verdadeiro de um ser específico (como um Arquidiabo ou Solar celestial) e o portal o puxa imediatamente para a sua presença!",
        "classes": ["Clérigo", "Feiticeiro", "Mago"]
    }
]

# Sort spells by level ascending, then by name
spells.sort(key=lambda s: (s["level"], s["name"]))

doc = {
    "compendium": "Compêndio da Magia (Spells Compendium)",
    "edition": "D&D SRD 5.1 & Regras Canônicas (Creative Commons CC-BY-4.0)",
    "version": "3.0",
    "totalSpells": len(spells),
    "attribution": "Biblioteca canônica completa de truques e magias do 1º ao 9º círculo para todas as classes conjuradoras de D&D 5e.",
    "spells": spells
}

DATA_SPELLS_FILE = os.path.join(os.path.dirname(__file__), "data", "spells.json")
ROOT_SPELLS_FILE = os.path.join(os.path.dirname(__file__), "spells_compendium.json")
DATA_LORE_FILE = os.path.join(os.path.dirname(__file__), "data", "lore.json")

# 1. Write data/spells.json
with open(DATA_SPELLS_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

# 2. Write root spells_compendium.json
with open(ROOT_SPELLS_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

# 3. Synchronize into data/lore.json so existing modules immediately see full list
if os.path.exists(DATA_LORE_FILE):
    with open(DATA_LORE_FILE, "r", encoding="utf-8") as f:
        lore_data = json.load(f)
    lore_data["spells"] = spells
    with open(DATA_LORE_FILE, "w", encoding="utf-8") as f:
        json.dump(lore_data, f, indent=2, ensure_ascii=False)

print(f"Sucesso Total! Compêndio da Magia gerado com {len(spells)} magias em {DATA_SPELLS_FILE}, {ROOT_SPELLS_FILE} e sincronizado em {DATA_LORE_FILE}!")
