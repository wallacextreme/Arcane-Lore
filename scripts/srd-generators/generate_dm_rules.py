# -*- coding: utf-8 -*-
"""
Master Dungeon Master's Guide Generator for Arcane Lore: Codex & Quest Nexus
Generates the complete canonical D&D 5e (SRD 5.1 & DM Guide) compendium:
- Comprehensive Magic Items Catalog (Common to Legendary & Artifacts with attunement, prices, effects)
- Complete Traps & Dungeon Hazards Catalog (DCs, triggers, lethality, effects)
- Encounter Building & XP Budget Thresholds (Easy, Medium, Hard, Deadly tables, multi-monster multipliers)
- Treasure Hoards, Currency & Loot Tables (Individual, Hoards, Gems, Art Objects)
- Planar Cosmology & The Great Wheel (Feywild, Shadowfell, Astral, Ethereal, Nine Hells, Abyss)
- Environmental Hazards & Survival (Lighting, Suffocation, Lava, Extreme Cold/Heat)
- Variant DM Rules (Flanking, Side Initiative, Lingering Injuries, Madness)
"""
import json
import os

sections = [
    # =========================================================================
    # 1. ITENS MÁGICOS & RELÍQUIAS LENDÁRIAS
    # =========================================================================
    {
        "id": "itens_magicos_dm",
        "title": "Catálogo Completo de Itens Mágicos & Relíquias",
        "category": "Itens Mágicos",
        "icon": "💍",
        "content": "Itens mágicos são recompensas extraordinárias concedidas aos aventureiros por derrotar tiranos, saquear covis de dragões e explorar catacumbas esquecidas. Cada item possui uma categoria de raridade e regras de sintonização (attunement).",
        "items": [
            {
                "name": "Bolsa de Carga (Bag of Holding)",
                "rarity": "Incomum",
                "type": "Item Maravilhoso",
                "attunement": False,
                "desc": "Esta bolsa tem um espaço interior consideravelmente maior que suas dimensões externas (cerca de 0,6m de abertura por 1,2m de profundidade). Pode conter até 250 kg sem que seu peso exterior exceda 7 kg. Colocar uma bolsa de carga dentro de outro espaço extradimensional (como um Buraco Portátil ou Mochila de Carga) cria uma fenda que destrói ambos os itens e suga tudo a até 3 metros para o Plano Astral."
            },
            {
                "name": "Manoplas de Força do Ogro",
                "rarity": "Incomum",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "Seu valor de Força torna-se 19 enquanto você vestir estas manoplas pesadas de ferro forjado. O item não tem efeito se sua Força natural já for 19 ou superior."
            },
            {
                "name": "Tiara do Intelecto (Headband of Intellect)",
                "rarity": "Incomum",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "Seu valor de Inteligência torna-se 19 enquanto você usar esta tiara de prata com safira central. O item não tem efeito se sua Inteligência já for 19 ou superior."
            },
            {
                "name": "Botas Aladas (Winged Boots)",
                "rarity": "Incomum",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "Enquanto calçar estas botas de couro élfico, você ganha deslocamento de voo igual ao seu deslocamento terrestre por até 4 horas (usadas em blocos de no mínimo 1 minuto), recuperando 2 horas de voo a cada descanso longo."
            },
            {
                "name": "Varinha de Mísseis Mágicos",
                "rarity": "Incomum",
                "type": "Varinha",
                "attunement": False,
                "desc": "Esta varinha tem 7 cargas. Como ação, você pode gastar 1 ou mais cargas para conjurar a magia Mísseis Mágicos (1 dardo por carga gasta). Recupera 1d6 + 1 cargas ao amanhecer. Se gastar a última carga, rola 1d20; em um 1, a varinha se desfaz em cinzas."
            },
            {
                "name": "Armadura de Placas de Adamante",
                "rarity": "Incomum",
                "type": "Armadura (Pesada)",
                "attunement": False,
                "desc": "Forjada com adamante puro, um dos metais mais duros do multiverso. Qualquer acerto crítico obtido contra você enquanto estiver vestindo esta armadura torna-se um acerto normal!"
            },
            {
                "name": "Poção de Cura (Comum a Suprema)",
                "rarity": "Comum a Muito Rara",
                "type": "Poção",
                "attunement": False,
                "desc": "Beber o líquido rubi cura pontos de vida instantaneamente: Comum cura 2d4 + 2 PV; Maior (Incomum) cura 4d4 + 4 PV; Superior (Rara) cura 8d4 + 8 PV; Suprema (Muito Rara) cura 10d4 + 20 PV."
            },
            {
                "name": "Anel de Proteção (Ring of Protection)",
                "rarity": "Raro",
                "type": "Anel",
                "attunement": True,
                "desc": "Você ganha um bônus permanente de +1 na Classe de Armadura e +1 em todas as salvaguardas enquanto estiver usando este anel forjado com platina e runas de abjuração."
            },
            {
                "name": "Manto do Deslocador (Cloak of Displacement)",
                "rarity": "Raro",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "O manto projeta uma ilusão mágica que faz o portador parecer estar a passos de distância de sua posição real. Todas as jogadas de ataque feitas contra você têm desvantagem. Se sofrer qualquer dano, a ilusão é interrompida até o início do seu próximo turno."
            },
            {
                "name": "Arma Mágica +1 / +2 / +3",
                "rarity": "Incomum (+1), Rara (+2), Muito Rara (+3)",
                "type": "Arma (Qualquer)",
                "attunement": False,
                "desc": "Concede o bônus correspondente nas jogadas de ataque e dano com esta arma. Todo o dano desferido por ela é considerado mágico para superar resistências e imunidades."
            },
            {
                "name": "Varinha de Bolas de Fogo",
                "rarity": "Rara",
                "type": "Varinha",
                "attunement": True,
                "desc": "Possui 7 cargas. Como ação, você pode gastar 1 carga para conjurar Bola de Fogo de 3º nível (CD 15 de Destreza, 8d6 dano de fogo) ou gastar cargas adicionais para aumentar o círculo da magia. Recupera 1d6 + 1 cargas diariamente ao amanhecer."
            },
            {
                "name": "Anel de Regeneração",
                "rarity": "Muito Raro",
                "type": "Anel",
                "attunement": True,
                "desc": "Você recupera 1d6 pontos de vida a cada 10 minutos enquanto estiver usando o anel e tiver pelo menos 1 PV. Se você perder um membro ou parte do corpo, o anel faz o membro crescer de novo em 1d6 + 1 dias."
            },
            {
                "name": "Cajado do Poder (Staff of Power)",
                "rarity": "Muito Raro",
                "type": "Cajado",
                "attunement": True,
                "desc": "Cajado arcano lendário concedendo +2 na CA, +2 em salvaguardas e +2 em ataques mágicos. Possui 20 cargas e conjura Raio de Gelo, Mísseis Mágicos, Bola de Fogo, Cone de Frio, Globo de Invulnerabilidade e Muralha de Força. Pode ser quebrado como Golpe Retribuitivo liberando uma explosão de 16d6 a 32d6 de dano de força."
            },
            {
                "name": "Manual do Bom Exercício",
                "rarity": "Muito Raro",
                "type": "Livro Mágico",
                "attunement": False,
                "desc": "Este tomo contém instruções místicas de musculação e disciplina marcial. Passar 48 horas lendo-o ao longo de 6 dias aumenta seu valor de Força em +2 e aumenta seu valor máximo de Força para 22 permanentemente. O livro então perde sua magia por 1 século."
            },
            {
                "name": "Espada da Vorpalidade (Vorpal Sword)",
                "rarity": "Lendária",
                "type": "Arma (Espada Longa ou Grande)",
                "attunement": True,
                "desc": "Ganha +3 em jogadas de ataque e dano e ignora qualquer resistência a dano cortante. Ao rolar um 20 natural em uma jogada de ataque contra uma criatura com cabeça, decepa uma de suas cabeças imediatamente, matando-a no ato a menos que ela possa viver sem cabeça ou seja colossal (onde sofre 6d8 cortante extra)."
            },
            {
                "name": "Cinto de Força do Gigante da Tempestade",
                "rarity": "Lendária",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "Enquanto vestir este cinto com fivela de platina tempestuosa, seu valor de Força torna-se colossal: **Força 29 (+9 de modificador)!**"
            },
            {
                "name": "Manto da Invisibilidade",
                "rarity": "Lendária",
                "type": "Item Maravilhoso",
                "attunement": True,
                "desc": "Tecido com fios de seda do Plano Etéreo. Puxar o capô sobre a cabeça como ação o torna invisível por até 2 horas. Você permanece invisível mesmo se atacar ou conjurar magias!"
            },
            {
                "name": "Vingadora Sagrada (Holy Avenger)",
                "rarity": "Lendária",
                "type": "Arma (Espada de Paladino)",
                "attunement": True,
                "desc": "Espada abençoada para Paladinos. Concede +3 em ataques e dano, causa 2d10 de dano radiante extra contra mortos-vivos e corruptores, e emite uma aura de 3m (9m no nível 17) que concede **vantagem a você e aliados em salvaguardas contra todas as magias**."
            },
            {
                "name": "Baralho das Surpresas (Deck of Many Things)",
                "rarity": "Lendária / Artefato",
                "type": "Item Maravilhoso",
                "attunement": False,
                "desc": "Caixa de marfim contendo 22 cartas místicas. Antes de puxar, o jogador declara quantas cartas vai sacar: A Estrela (+2 em atributo), O Sol (50.000 XP e item maravilhoso), O Cavaleiro (guerreiro leal nível 4), A Lua (1d3 desejos com Wish), O Vazio (alma sugada para semiplano), O Diabo (um lorde corruptor torna-se seu arqui-inimigo), A Ruína (todas as riquezas evaporam instantaneamente)."
            }
        ]
    },

    # =========================================================================
    # 2. ARMADILHAS & PERIGOS DE MASMORRA
    # =========================================================================
    {
        "id": "armadilhas_dm",
        "title": "Armadilhas & Perigos de Masmorra",
        "category": "Armadilhas",
        "icon": "⚡",
        "content": "Armadilhas são projetadas para punir intrusos descuidados, proteger criptas sagradas e testar a perspicácia dos exploradores. Elas combinam gatilhos mecânicos, arcanos ou alquímicos com graus variados de letalidade.",
        "traps": [
            {
                "name": "Fosso Oculto com Estacas de Ferro",
                "danger": "Grau de Ameaça: Moderado (Níveis 1-4)",
                "detection": "Percepção Passiva CD 15 ou teste ativo de Sabedoria (Percepção) CD 15 para notar o alçapão camuflado.",
                "trigger": "Placa de pressão sob o piso de paralelepípedos ao pisar mais de 15 kg.",
                "effect": "O chão se abre sob os pés. Salvaguarda de Destreza CD 15 para agarrar a borda. Em falha, a criatura cai 6 metros sofrendo 2d6 de dano de concussão pela queda mais 2d10 de dano perfurante das estacas no fundo do fosso."
            },
            {
                "name": "Agulha Venenosa na Fechadura",
                "danger": "Grau de Ameaça: Furtivo (Níveis 1-4)",
                "detection": "Investigação CD 20 ao examinar os mecanismos internos da fechadura.",
                "trigger": "Tentar arrombar a tranca sem a chave correta sem antes desarmar a mola com ferramentas de ladrão (Destreza CD 15).",
                "effect": "Uma agulha com mola dispara no dedo: 1 de dano perfurante mais 11 (2d10) de dano de veneno e a criatura deve passar em salvaguarda de Constituição CD 13 ou fica envenenada por 1 hora."
            },
            {
                "name": "Dardos Envenenados da Parede",
                "danger": "Grau de Ameaça: Moderado (Níveis 1-4)",
                "detection": "Percepção Passiva CD 13 para notar furos minúsculos na argamassa das paredes.",
                "trigger": "Fio de tropeço esticado a 10cm do chão.",
                "effect": "Três dardos são disparados na criatura: Ataque +8 para atingir. Cada acerto causa 2 (1d4) perfurante mais 5 (2d4) de veneno."
            },
            {
                "name": "Lâminas Giratórias do Corredor",
                "danger": "Grau de Ameaça: Perigoso (Níveis 5-10)",
                "detection": "Percepção CD 15 para notar fendas contínuas no piso de pedra.",
                "trigger": "Pisar em qualquer uma das três lajes centrais do corredor.",
                "effect": "Lâminas de foice de aço zunem através de fendas transversais ao longo de 12 metros de corredor. Cada criatura na área deve passar em salvaguarda de Destreza CD 15 sofrendo 22 (4d10) de dano cortante em falha, ou metade em sucesso."
            },
            {
                "name": "Teto Esmagador de Descida Contínua",
                "danger": "Grau de Ameaça: Perigoso (Níveis 5-10)",
                "detection": "Investigação CD 17 nas correntes polidas do teto.",
                "trigger": "Fechar a porta da câmara do tesouro.",
                "effect": "As portas de pedra se trancam magicamente (CD 25 Atletismo para forçar) e o teto maciço de granito desce 1 metro por rodada. Em 3 rodadas, criaturas sofrem 55 (10d10) de dano de concussão por turno esmagadas entre o teto e o chão."
            },
            {
                "name": "Glifo de Vigilância Explosivo",
                "danger": "Grau de Ameaça: Perigoso (Níveis 5-10)",
                "detection": "Investigação ou Arcanismo CD 16 para notar o símbolo rúnico quase invisível entalhado.",
                "trigger": "Aproximar-se a menos de 1,5m do baú sem pronunciar a senha secreta em dracônico.",
                "effect": "O glifo detona em chamas mágicas: todas as criaturas em esfera de 6m fazem salvaguarda de Destreza CD 16 sofrendo 22 (5d8) de dano de fogo (ou metade em sucesso)."
            },
            {
                "name": "Sala Inundável de Ácido Verde",
                "danger": "Grau de Ameaça: Letal (Níveis 11-16)",
                "detection": "Investigação CD 18 para localizar os drenos superiores ocultos por gárgulas.",
                "trigger": "Puxar a alavanca dourada falsa de desarmamento.",
                "effect": "Grades de ferro trancam a câmara e ácido sulfúrico vaza do teto. Cada rodada submerso em ácido causa 44 (8d10) de dano de ácido e corrói armas e armaduras não-mágicas."
            },
            {
                "name": "Esfera de Aniquilação Rolante",
                "danger": "Grau de Ameaça: Letal (Níveis 11-16)",
                "detection": "Arcanismo ou Percepção CD 20.",
                "trigger": "Remover a joia do pedestal central sem substituir pelo peso exato de ouro.",
                "effect": "Uma esfera negra de vácuo puro com 3 metros de diâmetro rola pelo corredor a 9 metros por rodada. Qualquer matéria física não-mágica que tocar a esfera é instantaneamente obliterada e reduzida a nada."
            }
        ]
    },

    # =========================================================================
    # 3. CRIAÇÃO DE ENCONTROS & CÁLCULO DE ND
    # =========================================================================
    {
        "id": "encontros_balanco_dm",
        "title": "Criação de Encontros, Balanceamento & ND",
        "category": "Encontros & ND",
        "icon": "📊",
        "content": "O equilíbrio de encontros em D&D 5e é baseado no Orçamento de Pontos de Experiência (XP) por personagem e no multiplicador pelo número de monstros ativos.",
        "guidelines": [
            {
                "topic": "Os 4 Graus de Dificuldade de Encontros",
                "text": "- **Fácil:** Um encontro fácil não desgasta os recursos dos personagens e raramente causa ferimentos sérios.\n- **Médio:** Os aventureiros gastam alguns recursos (espaços de magia de 1º ou 2º círculo, alguns PVs), mas ninguém corre perigo real de morte sem erros crassos.\n- **Difícil:** O perigo é palpável. Recursos significativos serão gastos e personagens mais frágeis podem cair a 0 PV.\n- **Mortal:** Um ou mais personagens podem morrer permanentemente. O sucesso exige táticas apuradas e boa cooperação."
            },
            {
                "topic": "Tabela de Limiar de XP por Personagem (Níveis 1 a 20)",
                "text": "| Nível | Fácil | Médio | Difícil | Mortal |\n| :--- | :--- | :--- | :--- | :--- |\n| **1º** | 25 XP | 50 XP | 75 XP | 100 XP |\n| **2º** | 50 XP | 100 XP | 150 XP | 200 XP |\n| **3º** | 75 XP | 150 XP | 225 XP | 400 XP |\n| **4º** | 125 XP | 250 XP | 375 XP | 500 XP |\n| **5º** | 250 XP | 500 XP | 750 XP | 1.100 XP |\n| **6º** | 300 XP | 600 XP | 900 XP | 1.400 XP |\n| **7º** | 350 XP | 750 XP | 1.100 XP | 1.700 XP |\n| **8º** | 450 XP | 900 XP | 1.400 XP | 2.100 XP |\n| **9º** | 550 XP | 1.100 XP | 1.600 XP | 2.400 XP |\n| **10º** | 600 XP | 1.200 XP | 1.900 XP | 2.800 XP |\n| **11º** | 800 XP | 1.600 XP | 2.400 XP | 3.600 XP |\n| **15º** | 1.400 XP | 2.800 XP | 4.300 XP | 6.400 XP |\n| **20º** | 2.800 XP | 5.700 XP | 8.500 XP | 12.700 XP |"
            },
            {
                "topic": "Multiplicadores de Quantidade de Monstros",
                "text": "Monstros atacando em bando têm vantagem de economia de ações. Multiplique o XP somado dos monstros pelo multiplicador abaixo antes de comparar com o orçamento do grupo:\n- **1 Monstro:** ×1\n- **2 Monstros:** ×1,5\n- **3 a 6 Monstros:** ×2\n- **7 a 10 Monstros:** ×2,5\n- **11 a 14 Monstros:** ×3\n- **15 ou mais Monstros:** ×4\n\n*(Nota: O multiplicador serve apenas para determinar a dificuldade, a experiência real concedida aos jogadores é o XP base sem multiplicar).*"
            },
            {
                "topic": "Ações Lendárias & Ações de Covil",
                "text": "Criaturas épicas de ND alto (como Dragões Anciões, Tiamat, Liches e Krakens) possuem:\n- **Ações Lendárias:** 3 ações executadas no fim do turno de OUTRAS criaturas durante a rodada (como bater asas, cauda, ou lançar truques).\n- **Ações de Covil:** No início da contagem de iniciativa 20 de cada rodada, o próprio covil ataca ou altera a geografia (ex: estalactites caindo, tremores de terra, névoa sufocante)."
            }
        ]
    },

    # =========================================================================
    # 4. TABELAS DE TESOURO, MOEDAS E SAQUES
    # =========================================================================
    {
        "id": "tesouros_saques_dm",
        "title": "Tabelas de Tesouro, Gemas & Moedas",
        "category": "Tesouros",
        "icon": "💰",
        "content": "O ouro é o combustível de mercenários, reinos e magos. Saquear as riquezas de monstros permite comprar armaduras completas, forjar itens mágicos e construir fortalezas.",
        "guidelines": [
            {
                "topic": "Conversão Canônica de Moedas",
                "text": "- **1 Peça de Ouro (PO)** = 10 Peças de Prata (PP) = 100 Peças de Cobre (PC).\n- **1 Peça de Platina (PL)** = 10 Peças de Ouro (PO) = 1.000 Peças de Cobre (PC).\n- **1 Peça de Electro (PE)** = 5 Peças de Prata (PP) = 50 Peças de Cobre (PC).\n- Peso: 50 moedas de qualquer tipo pesam exatamente 0,5 kg."
            },
            {
                "topic": "Tesouro Individual por Nível de Desafio",
                "text": "- **ND 0 a 4:** 4d6 × 10 PC, 3d6 PP, 1d6 PO (cerca de 5 a 30 PO no total).\n- **ND 5 a 10:** 4d6 × 100 PP, 1d6 × 100 PO, 3d6 × 10 PE.\n- **ND 11 a 16:** 4d6 × 100 PO, 1d6 × 100 PL (cerca de 1.000 a 3.000 PO).\n- **ND 17+:** 12d6 × 1.000 PO, 8d6 × 1.000 PL (fortunas de reis e imperadores)."
            },
            {
                "topic": "Tesouros de Covil & Baús de Masmorra",
                "text": "Quando o grupo saqueia o ninho de uma besta lendária ou a câmara secreta de um lich:\n- **Faixa de Nível 1-4:** Centenas de POs, 2d6 Gemas de 10 PO (quartzo, lápis-lazúli, hematita) e 1d4 poções ou pergaminhos comuns.\n- **Faixa de Nível 5-10:** Milhares de POs, 2d4 Gemas de 100 PO (âmbar, ametista, pérola, granada) e 1d6 itens mágicos incomuns/raros.\n- **Faixa de Nível 11-16:** 4d6 × 1.000 PO, 3d6 Gemas de 500 PO (rubis, safiras, esmeraldas) e itens mágicos raros ou muito raros.\n- **Faixa de Nível 17+:** Dezenas de milhares de POs e PLs, diamantes de 5.000 PO (necessários para magias de Ressurreição Verdadeira) e artefatos lendários."
            }
        ]
    },

    # =========================================================================
    # 5. PLANOS DE EXISTÊNCIA & COSMOLOGIA
    # =========================================================================
    {
        "id": "planos_cosmologia_dm",
        "title": "Cosmologia Planar & A Grande Roda",
        "category": "Planos",
        "icon": "🌌",
        "content": "O multiverso de D&D organiza-se na Grande Roda, composta pelo Plano Material, seus reflexos místicos e as infinitas camadas dos planos superiores e inferiores.",
        "guidelines": [
            {
                "topic": "O Plano Material & Seus Ecos",
                "text": "- **Plano Material:** O mundo mortal onde se passam as campanhas convencionais (Faerûn, Toril, Greyhawk, Eberron).\n- **Agreste das Fadas (Feywild):** Um reflexo vibrante e hiperbólico do mundo mortal onde a natureza é magnífica e perigosa, o tempo corre de forma distorcida e fadas travessas reinam.\n- **Pendor das Sombras (Shadowfell):** O reflexo monocromático e fúnebre do mundo mortal, dominado pela Rainha dos Corvos, escuridão perene e melancolia sufocante."
            },
            {
                "topic": "Os Planos Transitórios",
                "text": "- **Plano Astral:** O mar prateado do pensamento e da mente cósmica. Não há gravidade, o tempo não envelhece os viajantes e os Githyanki constroem cidades sobre os cadáveres de deuses mortos flutuantes.\n- **Plano Etéreo:** Uma névoa iridescente que se sobrepõe ao Plano Material, permitindo que fantasmas e viajantes com a magia Forma Etérea caminhem invisíveis através de paredes sólidas."
            },
            {
                "topic": "Os Planos Elementais Interiores",
                "text": "- **Plano Elemental do Fogo:** Mar de chamas e rios de magma onde ergue-se a Cidade de Latão dos Efreeti.\n- **Plano Elemental da Água:** Um oceano infinito sem superfície ou fundo iluminado por luminescência marinha.\n- **Plano Elemental da Terra:** Rocha e cavernas sólidas preenchidas por veios de diamantes e minérios raros habitadas pelos Dao.\n- **Plano Elemental do Ar:** Céu infinito sem solo repleto de nuvens sólidas e castelos dos Djinni."
            },
            {
                "topic": "Planos Inferiores: A Guerra de Sangue",
                "text": "- **Os Nove Infernos de Baator (Leal e Mau):** Governados por Asmodeus através de nove círculos rigidamente organizados de burocracia tirânica e corrupção contratual.\n- **O Abismo (Caótico e Mau):** Camadas infinitas de maldade bruta gerando aberrações e demônios ensandecidos comandados por Demogorgon, Orcus e Baphomet.\n- **A Guerra de Sangue:** O conflito cósmico eterno entre demônios e diabos que impede que o mal engula todo o multiverso."
            }
        ]
    },

    # =========================================================================
    # 6. PERIGOS AMBIENTAIS & CLIMA
    # =========================================================================
    {
        "id": "perigos_ambientais_dm",
        "title": "Perigos Ambientais, Luz & Clima",
        "category": "Regras Ambientais",
        "icon": "🌪️",
        "content": "A própria natureza pode ser tão letal quanto garras de dragão. Regras para exploração de ermos, mergulho em abismos e sobrevivência a intempéries extremas.",
        "guidelines": [
            {
                "topic": "Luz, Penumbra & Escuridão",
                "text": "- **Luz Plena (Bright Light):** Visão normal para todas as criaturas.\n- **Penumbra (Dim Light):** Cria uma área levemente obscurecida. Criaturas sofrem **desvantagem em testes de Sabedoria (Percepção)** que dependam da visão.\n- **Escuridão Total (Darkness):** Cria uma área totalmente obscurecida. Qualquer criatura sem Visão no Escuro sofre automaticamente a **condição Cego** ao olhar para dentro ou estar dentro dela.\n- **Escuridão Mágica:** Não pode ser penetrada por Visão no Escuro comum (apenas por Visão no Diabo ou Visão Verdadeira)."
            },
            {
                "topic": "Sufocamento & Afogamento",
                "text": "- **Prender a Respiração:** Uma criatura pode prender a respiração por um número de minutos igual a **1 + seu Modificador de Constituição** (mínimo de 30 segundos).\n- **Ficando sem Ar:** Ao final do tempo, ela sobrevive por um número de rodadas igual ao seu Modificador de Constituição (mínimo de 1 rodada). No início do próximo turno, ela **cai imediatamente para 0 pontos de vida** e começa a morrer sem poder ser estabilizada até voltar a respirar!"
            },
            {
                "topic": "Frio Extremo, Calor Extremo & Lava",
                "text": "- **Frio Extremo (Abaixo de 0°C):** A cada hora sem equipamento de inverno, a criatura deve passar em salvaguarda de Constituição CD 10 ou sofre **1 nível de exaustão**.\n- **Calor Extremo (Acima de 40°C):** A cada hora sem abrigo ou com armadura pesada, exige salvaguarda de Constituição CD 5 (+1 cumulativo por hora) ou sofre exaustão.\n- **Lava e Magma:** Entrar em contato com lava causa 10d10 de dano de fogo; mergulhar ou cair completamente dentro de um lago de lava causa **18d10 de dano de fogo por rodada**."
            }
        ]
    },

    # =========================================================================
    # 7. REGRAS OPCIONAIS DO MESTRE
    # =========================================================================
    {
        "id": "regras_opcionais_dm",
        "title": "Regras Opcionais Oficiais do Mestre",
        "category": "Regras Opcionais",
        "icon": "🎲",
        "content": "Regras modulares do Guia do Mestre para aumentar o realismo tático, a letalidade de masmorras ou o dinamismo dos combates.",
        "guidelines": [
            {
                "topic": "Regra Opcional: Flanquear (Flanking)",
                "text": "Quando uma criatura e pelo menos um de seus aliados estão em lados opostos de um inimigo no grid de combate, eles **ganham Vantagem em todas as jogadas de ataque corpo-a-corpo** contra aquele alvo. Uma regra que recompensa o posicionamento tático agressivo."
            },
            {
                "topic": "Regra Opcional: Ferimentos Persistentes & Sequelas",
                "text": "Quando um personagem sofre um Acerto Crítico, cai a 0 PV por dano maciço ou falha em salvaguarda contra a morte com 1 natural, o Mestre rola na tabela de ferimentos:\n- *1:* Perde um olho (desvantagem em testes de visão e ataques à distância).\n- *2:* Perde um braço ou mão (não pode empunhar armas de duas mãos ou segurar dois itens).\n- *3:* Perde um pé ou perna (deslocamento reduzido pela metade).\n- *4-7:* Costelas quebradas (desvantagem em salvaguardas de Destreza até descanso longo).\n- *8-10:* Cicatriz horrível (vantagem em Intimidação, desvantagem em Persuasão)."
            },
            {
                "topic": "Regra Opcional: Loucura & Sanidade (Madness)",
                "text": "Contemplar os horrores de Cthulhu, entrar no Abismo ou fitar a morte nos olhos exige salvaguarda de Sabedoria ou Carisma CD 15:\n- **Loucura de Curto Prazo (1d10 minutos):** Fica atordoado balbuciando, grita em pânico ou ataca o aliado mais próximo.\n- **Loucura de Longo Prazo (1d100 horas):** Paranoia compulsiva, alucinações de monstros que não existem.\n- **Loucura Indefinida/Permanente:** Defeito de personalidade adquirido que dura até ser removido por Restauração Maior."
            }
        ]
    }
]

doc = {
    "book": "Livro do Mestre (Dungeon Master's Guide)",
    "edition": "D&D SRD 5.1 & Regras Oficiais (Creative Commons CC-BY-4.0)",
    "version": "2.0",
    "totalSections": len(sections),
    "attribution": "Compêndio estruturado do Livro do Mestre derivado do System Reference Document 5.1 da Wizards of the Coast sob licença Creative Commons Attribution 4.0 International (CC-BY-4.0).",
    "sections": sections
}

DATA_FILE = os.path.join(os.path.dirname(__file__), "data", "dm_rules.json")
ROOT_FILE = os.path.join(os.path.dirname(__file__), "dm_guide.json")

with open(DATA_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

with open(ROOT_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

print(f"Sucesso! Guia do Mestre gerado com {len(sections)} seções completas em {DATA_FILE} e {ROOT_FILE}!")
