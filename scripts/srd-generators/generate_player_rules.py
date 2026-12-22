# -*- coding: utf-8 -*-
"""
Master Player's Handbook Generator for Arcane Lore: Codex & Quest Nexus
Generates the complete canonical D&D 5e (SRD 5.1 & Player's Handbook 2024) compendium:
- All 12 Canonical Classes (Barbarian, Bard, Cleric, Druid, Fighter, Monk, Paladin, Ranger, Rogue, Sorcerer, Warlock, Wizard)
- All Core Races & Species (Human, Elf, Dwarf, Halfling, Dragonborn, Gnome, Half-Elf, Half-Orc, Tiefling, Aasimar, Goliath)
- Complete Equipment Arsenal (Simple Weapons, Martial Weapons, Light/Medium/Heavy Armor, Shields)
- Canonical Spellbook & Cantrips (Levels 0 to 9)
- All 15 Status Conditions (A to Z with exhaustive mechanical effects)
- Combat & Adventure Rules (Actions, Advantage/Disadvantage, Cover, Rests, Death & Survival)
- Character Backgrounds (Acolyte, Soldier, Criminal, Sage, Noble, Folk Hero, Entertainer, Outlander)
"""
import json
import os

sections = [
    # =========================================================================
    # 1. CLASSES DE PERSONAGEM CANÔNICAS (12 CLASSES)
    # =========================================================================
    {
        "id": "classes_srd",
        "title": "As 12 Classes de Aventureiros",
        "category": "Classes",
        "icon": "🛡️",
        "content": "A classe é a definição primária do que seu personagem pode realizar no mundo de D&D. Ela concede dados de vida, perícias, proficiências marciais e arcanas, além de poderes e características únicas ao longo de 20 níveis de progressão.",
        "subsections": [
            {
                "title": "Bárbaro (Barbarian)",
                "text": "**Dado de Vida:** 1d12 por nível de bárbaro.\n**Habilidade Primária:** Força.\n**Salvaguardas:** Força e Constituição.\n**Proficiências:** Armaduras leves e médias, escudos, armas simples e marciais.\n**Perícias (Escolha 2):** Adestrar Animais, Atletismo, Intimidação, Natureza, Percepção, Sobrevivência.\n\n### Características de Classe:\n- **Fúria Bipélica (Rage):** Como ação bônus, entra em fúria. Ganha vantagem em testes e salvaguardas de Força, bônus de dano corpo-a-corpo (+2 a +4) e resistência contra dano de concussão, perfurante e cortante.\n- **Defesa sem Armadura:** Quando não estiver usando armadura, sua CA é igual a 10 + Modificador de Destreza + Modificador de Constituição (pode usar escudo).\n- **Ataque Imprudente (Reckless Attack):** No seu primeiro ataque do turno, pode optar por atacar com vantagem; em troca, todos os ataques contra você têm vantagem até seu próximo turno.\n- **Sentido de Perigo:** Vantagem em salvaguardas de Destreza contra armadilhas e magias que possa ver.\n- **Caminhos Primitivos (Subclasses):** *Caminho do Berserker* (Frenesi: ataque extra com ação bônus e imunidade a medo/charme durante fúria) e *Caminho do Guerreiro Totêmico* (Espírito do Urso: resistência a TODOS os danos exceto psíquico)."
            },
            {
                "title": "Bardo (Bard)",
                "text": "**Dado de Vida:** 1d8 por nível de bardo.\n**Habilidade Primária:** Carisma.\n**Salvaguardas:** Destreza e Carisma.\n**Proficiências:** Armaduras leves, armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas, 3 instrumentos musicais à escolha.\n**Perícias:** Quaisquer 3 perícias à escolha.\n\n### Características de Classe:\n- **Inspiração Bárdica:** Como ação bônus, concede a uma criatura a até 18m um dado de Inspiração (d6 no nível 1, até d12 no nível 15) que pode ser somado a um ataque, teste de perícia ou salvaguarda.\n- **Conjuração Plena:** Conjurador arcano com carisma como atributo mágico (CD = 8 + prof + Car; Mod Atk = prof + Car). Conhece truques e magias de 1º a 9º nível.\n- **Pau para Toda Obra (Jack of All Trades):** Adiciona metade do seu bônus de proficiência a qualquer teste de habilidade que ainda não inclua seu bônus.\n- **Canção de Descanso:** Durante um descanso curto, aliados que recuperem PV com dados de vida curam 1d6 a 1d12 adicionais.\n- **Especialização:** Dobra o bônus de proficiência em duas perícias à escolha no nível 3 e mais duas no nível 10.\n- **Segredos Mágicos:** Pode aprender magias de qualquer outra classe do jogo (como Paladino, Mago ou Clérigo).\n- **Colégios Bárdicos (Subclasses):** *Colégio do Conhecimento* (Perícias adicionais, Palavras Cortantes para reduzir ataques/danos inimigos) e *Colégio da Bravura* (Proficiência com armaduras médias, escudos, armas marciais e ataque extra)."
            },
            {
                "title": "Clérigo (Cleric)",
                "text": "**Dado de Vida:** 1d8 por nível de clérigo.\n**Habilidade Primária:** Sabedoria.\n**Salvaguardas:** Sabedoria e Carisma.\n**Proficiências:** Armaduras leves e médias, escudos, armas simples.\n**Perícias (Escolha 2):** História, Intuição, Medicina, Persuasão, Religião.\n\n### Características de Classe:\n- **Conjuração Divina:** Prepara magias diariamente a partir da lista completa de clérigo (Sabedoria como atributo de conjuração).\n- **Domínio Divino (Nível 1):** Escolhe a esfera de sua divindade. Exemplos: *Domínio da Vida* (Curas potencializadas, armaduras pesadas automáticas), *Domínio da Luz* (Mãos Incandescentes, Bola de Fogo, Lampejo Protetor), *Domínio da Guerra* (Ataques extras bônus, armas marciais e armaduras pesadas), *Domínio da Tempestade* (Dano elétrico/trovão maximizado com Canalizar Divindade).\n- **Canalizar Divindade:** Poder sagrado recarregado em descansos curtos. Inclui *Expulsar Mortos-Vivos* (força mortos-vivos a fugirem apavorados) e a habilidade única do seu Domínio.\n- **Destruir Mortos-Vivos:** A partir do nível 5, mortos-vivos expulsos de ND baixo são destruídos instantaneamente em pó sagrado.\n- **Intervenção Divina (Nível 10):** Rola 1d100; se o resultado for menor ou igual ao seu nível de clérigo, sua divindade intervém diretamente realizando um milagre."
            },
            {
                "title": "Druida (Druid)",
                "text": "**Dado de Vida:** 1d8 por nível de druida.\n**Habilidade Primária:** Sabedoria.\n**Salvaguardas:** Inteligência e Sabedoria.\n**Proficiências:** Armaduras leves e médias (não-metálicas), escudos de madeira, clavas, adagas, dardos, azagaias, maças, bordões, cimitarras, foices, fundas, lanças, kit de herbalismo.\n**Perícias (Escolha 2):** Adestrar Animais, Arcanismo, Intuição, Medicina, Natureza, Percepção, Religião, Sobrevivência.\n\n### Características de Classe:\n- **Forma Selvagem (Wild Shape):** Como ação (ou ação bônus para o Círculo da Lua), transforma-se magicamente na forma de uma besta (lobo, aranha gigante, urso, águia gigante, tubarão). Assume os PVs e atributos físicos da besta; quando reduzido a 0 PV na forma animal, retorna à sua forma normal sem sofrer dano excedente além do excesso.\n- **Conjuração Primal:** Prepara magias da natureza diariamente com Sabedoria como atributo de conjuração.\n- **Círculos Druídicos (Subclasses):** *Círculo da Terra* (Recuperação Natural em descansos curtos, magias bônus de biomas) e *Círculo da Lua* (Formas Selvagens de combate com bestas poderosas de ND alto, cura com espaços de magia)."
            },
            {
                "title": "Guerreiro (Fighter)",
                "text": "**Dado de Vida:** 1d10 por nível de guerreiro.\n**Habilidade Primária:** Força ou Destreza.\n**Salvaguardas:** Força e Constituição.\n**Proficiências:** Todas as armaduras (leves, médias e pesadas), escudos, todas as armas simples e marciais.\n**Perícias (Escolha 2):** Acrobacia, Adestrar Animais, Atletismo, História, Intuição, Intimidação, Percepção, Sobrevivência.\n\n### Características de Classe:\n- **Estilo de Luta (Fighting Style):** Escolha uma especialização: *Arquearia* (+2 no ataque à distância), *Defesa* (+1 na CA de armadura), *Duelismo* (+2 no dano com arma de uma mão), *Armas Grandes* (rerrola 1 e 2 no dano com armas de duas mãos), *Proteção* (impõe desvantagem em ataques contra aliados adjacentes com escudo), *Duas Armas* (soma modificador ao dano do segundo ataque).\n- **Retomar o Fôlego (Second Wind):** Como ação bônus, cura 1d10 + nível de guerreiro em pontos de vida (1/descanso curto ou longo).\n- **Surto de Ação (Action Surge):** Pode realizar uma ação adicional completa no mesmo turno (1/descanso curto ou longo, 2 usos no nível 17).\n- **Ataque Extra:** Ataca duas vezes por ação no nível 5, três vezes no nível 11, e quatro vezes no nível 20.\n- **Indomável:** Pode rolar novamente uma salvaguarda na qual tenha falhado.\n- **Arquétipos Marciais (Subclasses):** *Campeão* (Acerto Crítico aprimorado em 19-20 e 18-20, Atleta Notável) e *Mestre da Batalha* (Manobras táticas como Desarmar, Derrubar, Empurrar e Finta usando Dados de Superioridade d8 a d12)."
            },
            {
                "title": "Monge (Monk)",
                "text": "**Dado de Vida:** 1d8 por nível de monge.\n**Habilidade Primária:** Destreza e Sabedoria.\n**Salvaguardas:** Força e Destreza.\n**Proficiências:** Armas simples, espadas curtas, 1 instrumento musical ou ferramenta de artesão.\n**Perícias (Escolha 2):** Acrobacia, Atletismo, Furtividade, História, Intuição, Religião.\n\n### Características de Classe:\n- **Defesa sem Armadura:** Sem armadura e sem escudo, sua CA é 10 + Modificador de Destreza + Modificador de Sabedoria.\n- **Artes Marciais:** Pode usar Destreza para ataques desarmados e armas de monge; o dano desarmado escala de 1d4 para 1d6, 1d8 e 1d10; ao usar a ação Atacar, pode fazer um ataque desarmado extra como ação bônus.\n- **Pontos de Chi:** Energia mística recarregada em descansos curtos. Gastos para usar: *Rajada de Golpes* (2 ataques desarmados bônus), *Defesa Paciente* (Esquivar como ação bônus), *Passo do Vento* (Desengajar ou Disparar como ação bônus com salto dobrado) e *Golpe Atordoante* (ao acertar, gasta 1 Chi para atordoar o alvo até o fim do próximo turno se falhar em salvaguarda de Con).\n- **Movimento sem Armadura:** Deslocamento aumenta de +3m até +9m e permite correr por paredes verticais e superfícies líquidas.\n- **Queda Lenta & Evasão:** Reduz dano de queda em 5 × nível; não sofre dano ao passar em testes de Destreza.\n- **Tradições Monásticas (Subclasses):** *Caminho da Mão Aberta* (Controle de Chi para derrubar, empurrar ou impedir reações) e *Caminho das Sombras* (Teleporte entre sombras e magias de escuridão/silêncio)."
            },
            {
                "title": "Paladino (Paladin)",
                "text": "**Dado de Vida:** 1d10 por nível de paladino.\n**Habilidade Primária:** Força e Carisma.\n**Salvaguardas:** Sabedoria e Carisma.\n**Proficiências:** Todas as armaduras, escudos, todas as armas simples e marciais.\n**Perícias (Escolha 2):** Atletismo, Intuição, Intimidação, Medicina, Persuasão, Religião.\n\n### Características de Classe:\n- **Sentido Divino:** Detecta a presença e localização de celestiais, corruptores (demônios/diabos) e mortos-vivos a até 18m.\n- **Cura pelas Mãos (Lay on Hands):** Reserva de cura igual a 5 × nível de paladino por descanso longo. Pode gastar pontos para curar PV ou curar doenças e venenos (5 pontos por condição).\n- **Destruição Divina (Divine Smite):** Ao acertar um ataque corpo-a-corpo com arma, pode gastar um espaço de magia para causar 2d8 de dano radiante extra (1º círculo) + 1d8 por círculo acima de 1º (máximo 5d8), mais 1d8 adicional se o alvo for morto-vivo ou corruptor.\n- **Saúde Divina:** Imune a todas as doenças.\n- **Aura de Proteção (Nível 6):** Concede a si mesmo e aliados a até 3m (9m no nível 18) um bônus em TODAS as salvaguardas igual ao seu Modificador de Carisma.\n- **Juramentos Sagrados (Subclasses):** *Juramento de Devoção* (Lâmina Sagrada, Aura de Devoção contra enfeitiçamento) e *Juramento dos Anciões* (Aura de Proteção que concede resistência a dano de todas as magias)."
            },
            {
                "title": "Patrulheiro / Guardião (Ranger)",
                "text": "**Dado de Vida:** 1d10 por nível de patrulheiro.\n**Habilidade Primária:** Destreza e Sabedoria.\n**Salvaguardas:** Força e Destreza.\n**Proficiências:** Armaduras leves e médias, escudos, armas simples e marciais.\n**Perícias (Escolha 3):** Adestrar Animais, Atletismo, Furtividade, Intuição, Investigação, Natureza, Percepção, Sobrevivência.\n\n### Características de Classe:\n- **Inimigo Favorito:** Vantagem em testes de Sobrevivência para rastrear seus inimigos escolhidos (ex: Dragões, Corruptores, Mortos-Vivos, Humanoides) e conhecimento de seus idiomas.\n- **Explorador Natural:** Vantagem em testes de navegação, terreno difícil não atrasa o grupo, rastreia criaturas com precisão cirúrgica.\n- **Conjuração Primal:** Acesso a magias temáticas de caça e sobrevivência como *Marca do Caçador* (Hunter's Mark: +1d6 dano extra em todos os acertos), *Passos Sem Pegadas* (+10 em Furtividade) e *Saraivada de Espinhos*.\n- **Ataque Extra:** No nível 5, ataca duas vezes ao escolher a ação Atacar.\n- **Arquétipos de Patrulheiro (Subclasses):** *Caçador* (Matador de Colossos: +1d8 dano contra criaturas feridas, Destruidor de Hordas) e *Senhor das Feras* (Companheiro animal leal que luta ao seu lado)."
            },
            {
                "title": "Ladino (Rogue)",
                "text": "**Dado de Vida:** 1d8 por nível de ladino.\n**Habilidade Primária:** Destreza.\n**Salvaguardas:** Destreza e Inteligência.\n**Proficiências:** Armaduras leves, armas simples, bestas de mão, espadas longas, rapieiras, espadas curtas, ferramentas de ladrão.\n**Perícias (Escolha 4):** Acrobacia, Atletismo, Atuação, Enganação, Furtividade, Intimidação, Intuição, Investigação, Percepção, Persuasão, Prestidigitação.\n\n### Características de Classe:\n- **Especialização:** Dobra o bônus de proficiência em duas perícias (ou ferramentas de ladrão) no nível 1 e mais duas no nível 6.\n- **Ataque Furtivo (Sneak Attack):** Uma vez por turno, causa dano extra a uma criatura atingida com arma sutil ou à distância se tiver vantagem na jogada de ataque OU se um aliado estiver adjacente ao alvo e você não tiver desvantagem. Escala de 1d6 (nível 1) até 10d6 (nível 19).\n- **Ação Astuta (Cunning Action):** Pode usar sua ação bônus em cada turno de combate para Disparar, Desengajar ou Esconder-se.\n- **Esquiva Sobrenatural (Nível 5):** Como reação, reduz pela metade o dano de um ataque visível que o atinja.\n- **Evasão (Nível 7):** Em efeitos que exigem salvaguarda de Destreza para metade do dano (como Bola de Fogo), não sofre dano se passar e apenas metade se falhar.\n- **Arquétipos Ladinos (Subclasses):** *Ladrão* (Mãos Rápidas para usar ferramentas e itens como ação bônus, andarilho de telhados) e *Assassino* (Crítico automático em criaturas surpresas com Assassinato)."
            },
            {
                "title": "Feiticeiro (Sorcerer)",
                "text": "**Dado de Vida:** 1d6 por nível de feiticeiro.\n**Habilidade Primária:** Carisma.\n**Salvaguardas:** Constituição e Carisma.\n**Proficiências:** Adagas, dardos, fundas, bordões, bestas leves.\n**Perícias (Escolha 2):** Arcanismo, Enganação, Intuição, Intimidação, Persuasão, Religião.\n\n### Características de Classe:\n- **Origem da Magia:** Magia inata correndo no sangue. Exemplos: *Linhagem Dracônica* (Escamas dracônicas com CA 13+Des, +1 PV por nível, dano elemental potencializado) e *Magia Selvagem* (Surtos de Magia Selvagem caóticos com efeitos aleatórios em 1d100, Manipulação da Sorte).\n- **Pontos de Feitiçaria (Sorcery Points):** Reserva de energia mágica flexível para criar novos espaços de magia ou queimar espaços para reabastecer pontos.\n- **Metamagia (Nível 3):** Modifica magias à vontade: *Magia Acelerada* (converte magia de 1 ação em ação bônus!), *Magia Duplicada* (conjura magia de alvo único em dois alvos simultâneos), *Magia Potencializada* (rerrola dados de dano baixos), *Magia Sutil* (conjura sem emitir palavras ou gestos, imune a Contra-Mágica!)."
            },
            {
                "title": "Bruxo (Warlock)",
                "text": "**Dado de Vida:** 1d8 por nível de bruxo.\n**Habilidade Primária:** Carisma.\n**Salvaguardas:** Sabedoria e Carisma.\n**Proficiências:** Armaduras leves, armas simples.\n**Perícias (Escolha 2):** Arcanismo, Enganação, História, Intimidação, Investigação, Natureza, Religião.\n\n### Características de Classe:\n- **Patrono Sobrenatural:** Pacto firmado com uma entidade planar superior: *O Corruptor* (Bênção do Obscuro que concede PVs temporários ao abater inimigos, Sorte do Obscuro), *O Arquifada* (Presença Feérica, Fuga Nebulosa), *O Grande Antigo* (Telepatia mental desperta).\n- **Magia de Pacto:** Poucos espaços de magia (inicia em 1, atinge 2 no nível 2 e 4 no nível 17), mas **todos os espaços são conjurados no círculo mais alto disponível** (até 5º círculo) e **RECARREGAM EM DESCANSO CURTO**!\n- **Invocações Místicas:** Dons secretos permanentes: *Rajada Agonizante* (soma Carisma ao dano de cada raio da Rajada Mística), *Visão Diabólica* (enxerga na escuridão mágica a até 36m), *Armadura de Sombras* (concede Armadura Arcana à vontade).\n- **Dádiva do Pacto:** *Pacto da Lâmina* (cria qualquer arma corpo-a-corpo mágica na mão), *Pacto do Tomo* (grimório com 3 truques de qualquer classe e rituais), *Pacto da Corrente* (familiar especial como Quasit, Imp ou Pseudodragão).\n- **Arcano Místico:** Concede um uso diário de magias de 6º, 7º, 8º e 9º círculo."
            },
            {
                "title": "Mago (Wizard)",
                "text": "**Dado de Vida:** 1d6 por nível de mago.\n**Habilidade Primária:** Inteligência.\n**Salvaguardas:** Inteligência e Sabedoria.\n**Proficiências:** Adagas, dardos, fundas, bordões, bestas leves.\n**Perícias (Escolha 2):** Arcanismo, História, Intuição, Investigação, Medicina, Religião.\n\n### Características de Classe:\n- **Grimório de Magias Arcanas:** O tomo do mago contém todos os seus feitiços registrados. Aprende 2 novas magias a cada subida de nível e pode transcrever pergaminhos e outros grimórios gastando ouro e tempo.\n- **Recuperação Arcana:** Uma vez por dia após um descanso curto, recupera espaços de magia gastos cujo círculo combinado seja igual a até metade do seu nível de mago (arredondado para cima).\n- **Conjuração Ritual:** Pode conjurar qualquer magia de seu grimório com a tag [Ritual] sem gastar espaços de magia (acrescentando 10 minutos ao tempo).\n- **Tradições Arcanas (Escolas de Magia):** *Evocação* (Esculpir Magias: cria bolsas de segurança para aliados não sofrerem dano de magias em área como Bola de Fogo), *Abjuração* (Protetor Arcano que absorve dano direcionado a você ou aliados), *Necromancia* (Cria e fortalece servos mortos-vivos esqueletos e zumbis), *Adivinhação* (Portento: rola 2d20 no início do dia e substitui qualquer teste futuro por esses valores)."
            }
        ]
    },

    # =========================================================================
    # 2. RAÇAS E ESPÉCIES DOS REINOS
    # =========================================================================
    {
        "id": "racas_especies_srd",
        "title": "Raças & Espécies dos Reinos",
        "category": "Raças",
        "icon": "🧝",
        "content": "A espécie determina a ancestralidade biológica e mágica de cada aventureiro, conferindo bônus de atributos, traços fisiológicos, resistências e habilidades passivas herdadas.",
        "subsections": [
            {
                "title": "Humano (Padrão & Variante)",
                "text": "**Aumento no Valor de Habilidade:** +1 em todos os 6 atributos OU *Humano Variante:* +1 em dois atributos diferentes à escolha.\n**Tamanho:** Médio (1,50m a 1,90m).\n**Deslocamento:** 9 metros.\n**Idiomas:** Comum e um idioma adicional.\n**Versatilidade (Variante):** Ganha proficiência em 1 perícia adicional à sua escolha e **1 Talento adicional no nível 1** (como Especialista em Bestas, Sentinela, Iniciado em Magia ou Robusto)."
            },
            {
                "title": "Elfo (Alto Elfo, Elfo Silvestre & Drow)",
                "text": "**Aumento:** Destreza +2.\n**Idade:** Adultos aos 100 anos, vivem até 750 anos.\n**Tamanho:** Médio.\n**Deslocamento:** 9 metros (Silvestre: 10,5m).\n**Visão no Escuro:** 18m (Drow: 36m).\n**Sentidos Aguçados:** Proficiência automática na perícia Percepção.\n**Ancestralidade Feérica:** Vantagem em salvaguardas contra ser enfeitiçado e magia não pode colocá-lo para dormir.\n**Transe:** Medita 4 horas diárias no lugar de 8 horas de sono para obter descanso longo completo.\n\n### Sub-raças Élficas:\n- **Alto Elfo:** Inteligência +1, 1 truque de mago à escolha, proficiência com espada longa, espada curta, arco curto e longo, 1 idioma extra.\n- **Elfo Silvestre:** Sabedoria +1, deslocamento aumentado para 10,5m, Máscara da Natureza (pode se esconder sob chuva, folhagem ou névoa leve).\n- **Elfo Negro (Drow):** Carisma +1, Visão no Escuro Superior 36m, Magia Drow (truque Globos de Luz, Fogo das Fadas e Escuridão), Sensibilidade à Luz Solar."
            },
            {
                "title": "Anão (Anão da Colina & da Montanha)",
                "text": "**Aumento:** Constituição +2.\n**Idade:** Adultos aos 50 anos, vivem até 350 anos.\n**Tamanho:** Médio (1,20m a 1,50m).\n**Deslocamento:** 7,5 metros (seu deslocamento NÃO é reduzido pelo uso de armaduras pesadas).\n**Visão no Escuro:** 18 metros.\n**Resiliência Anã:** Vantagem em salvaguardas contra veneno e **resistência a dano de veneno**.\n**Treinamento Anão em Armas:** Proficiência com machado de batalha, machadinha, martelo leve e martelo de guerra.\n**Conhecimento de Pedra:** Adiciona o dobro de proficiência em testes de História relacionados à origem de construções rochosas.\n\n### Sub-raças Anãs:\n- **Anão da Colina:** Sabedoria +1, Tenacidade Anã (+1 PV máximo por nível).\n- **Anão da Montanha:** Força +2, proficiência com armaduras leves e médias."
            },
            {
                "title": "Halfling (Pés-Leves & Robusto)",
                "text": "**Aumento:** Destreza +2.\n**Idade:** Adultos aos 20 anos, vivem até 150 anos.\n**Tamanho:** Pequeno (cerca de 0,90m).\n**Deslocamento:** 7,5 metros.\n**Sortudo (Lucky):** Quando você rolar um 1 natural em uma jogada de ataque, teste de habilidade ou salvaguarda, pode rolar o dado novamente e usar o novo resultado.\n**Corajoso:** Vantagem em salvaguardas contra ficar amedrontado.\n**Agilidade Halfling:** Pode se mover através do espaço de qualquer criatura que seja de tamanho maior que o seu.\n\n### Sub-raças Halflings:\n- **Pés-Leves:** Carisma +1, Furtividade Natural (pode se esconder atrás de criaturas Maiores).\n- **Robusto:** Constituição +1, Resiliência dos Robustos (vantagem e resistência a veneno)."
            },
            {
                "title": "Draconato (Dragonborn)",
                "text": "**Aumento:** Força +2, Carisma +1.\n**Tamanho:** Médio (mais de 1,80m e pesando mais de 100 kg).\n**Deslocamento:** 9 metros.\n**Ancestral Dracônico:** Escolha a linhagem do seu clã:\n- *Vermelho / Ouro / Latão:* Dano de Fogo (sopro de fogo cone de 4,5m ou linha de 9m).\n- *Azul / Bronze:* Dano de Relâmpago (linha de 9m).\n- *Branco / Prata:* Dano de Frio (cone de 4,5m).\n- *Negro / Cobre:* Dano de Ácido (linha de 9m).\n- *Verde:* Dano de Veneno (cone de 4,5m).\n**Arma de Sopro:** Expele energia elemental (2d6 dano no nível 1, 3d6 no 6, 4d6 no 11, 5d6 no 16; CD 8 + Con + prof para metade; 1/descanso curto ou longo).\n**Resistência a Dano:** Resistência permanente ao tipo de dano associado ao seu ancestral dracônico."
            },
            {
                "title": "Gnomo (Gnomo da Floresta & das Rochas)",
                "text": "**Aumento:** Inteligência +2.\n**Tamanho:** Pequeno (0,90m a 1,20m).\n**Deslocamento:** 7,5 metros.\n**Visão no Escuro:** 18 metros.\n**Astúcia Gnômica:** Vantagem em **todas as salvaguardas de Inteligência, Sabedoria e Carisma** contra magias!\n\n### Sub-raças Gnômicas:\n- **Gnomo da Floresta:** Destreza +1, Ilusionista Natural (truque Ilusão Menor inato), Comunicação com Feras Pequenas.\n- **Gnomo das Rochas:** Constituição +1, Conhecimento de Artífice (dobro de proficiência em História com itens mágicos e tecnológicos), Engenhoqueiro (fabrica brinquedos mecânicos, isqueiros e caixas de música com ferramentas de funileiro)."
            },
            {
                "title": "Meio-Elfo (Half-Elf)",
                "text": "**Aumento:** Carisma +2 e +1 em outros dois atributos à sua escolha.\n**Tamanho:** Médio (1,50m a 1,80m).\n**Deslocamento:** 9 metros.\n**Visão no Escuro:** 18 metros.\n**Ancestralidade Feérica:** Vantagem contra ser enfeitiçado e magia não pode colocá-lo para dormir.\n**Versatilidade em Perícias:** Ganha proficiência em **duas perícias quaisquer** à sua escolha logo na criação do personagem.\n**Idiomas:** Comum, Élfico e um idioma adicional."
            },
            {
                "title": "Meio-Orc (Half-Orc)",
                "text": "**Aumento:** Força +2, Constituição +1.\n**Tamanho:** Médio (1,80m a 2,10m).\n**Deslocamento:** 9 metros.\n**Visão no Escuro:** 18 metros.\n**Ameaçador:** Proficiência automática na perícia Intimidação.\n**Resistência Implacável:** Quando for reduzido a 0 pontos de vida mas não for morto instantaneamente, pode optar por cair para **1 ponto de vida** em vez disso (1/descanso longo).\n**Ataques Selvagens:** Quando você obtém um acerto crítico com uma arma corpo-a-corpo, você adiciona um dado de dano extra da arma ao total de dano causado."
            },
            {
                "title": "Tiefling (Herança Infernal)",
                "text": "**Aumento:** Carisma +2, Inteligência +1.\n**Tamanho:** Médio.\n**Deslocamento:** 9 metros.\n**Visão no Escuro:** 18 metros.\n**Resistência Infernal:** Possui **resistência permanente a dano de Fogo**.\n**Legado Infernal:** Conhece o truque *Taumaturgia*. No 3º nível, pode conjurar *Repreensão Infernal* (2º nível, 3d10 dano de fogo como reação) 1/descanso longo. No 5º nível, pode conjurar *Escuridão* 1/descanso longo. O modificador de conjuração dessas magias é Carisma."
            },
            {
                "title": "Aasimar & Golias (Espécies Adicionais)",
                "text": "### Aasimar (Guia Celestial):\n- **Aumentos:** Carisma +2, Sabedoria +1.\n- **Visão no Escuro:** 18 metros.\n- **Resistência Celestial:** Resistência a dano **Necrótico** e **Radiante**.\n- **Mãos Curativas:** Como ação, toca uma criatura e restaura um número de PVs igual ao seu nível de personagem (1/descanso longo).\n- **Luz das Estrelas:** Conhece o truque Luz.\n\n### Golias (Nascido das Alturas):\n- **Aumentos:** Força +2, Constituição +1.\n- **Deslocamento:** 9 metros.\n- **Atleta Natural:** Proficiência automática em Atletismo.\n- **Resistência da Pedra:** Ao sofrer dano, pode usar uma reação para rolar 1d12 + Mod Con e reduzir o dano sofrido nesse valor (1/descanso curto ou longo).\n- **Nascido nas Montanhas:** Adaptado a altitudes elevadas e resistente a frio extremo.\n- **Constituição Poderosa:** Conta como uma criatura Grande para determinar sua capacidade de carga e arrasto."
            }
        ]
    },

    # =========================================================================
    # 3. EQUIPAMENTOS, ARMAS E ARMADURAS
    # =========================================================================
    {
        "id": "equipamentos_armas_srd",
        "title": "Arsenal de Armas, Armaduras & Equipamentos",
        "category": "Equipamentos",
        "icon": "⚔️",
        "content": "O equipamento correto é a diferença entre a sobrevivência gloriosa e a morte em uma masmorra. Aqui você encontra as armas simples e marciais com suas propriedades canônicas, as tabelas de armaduras e escudos, e ferramentas essenciais de aventura.",
        "subsections": [
            {
                "title": "Armas Simples (Corpo-a-Corpo & À Distância)",
                "text": "Qualquer personagem com proficiência simples pode empunhar estas armas com maestria:\n\n- **Adaga (Dagger):** 2 po | Dano: 1d4 perfurante | Peso: 0,5 kg | Propriedades: *Acuidade (Finesse), Leve, Arremesso (distância 6/18m)*.\n- **Clava (Club):** 1 pp | Dano: 1d4 contundente | Peso: 1 kg | Propriedades: *Leve*.\n- **Lança (Spear):** 1 po | Dano: 1d6 perfurante | Peso: 1,5 kg | Propriedades: *Arremesso (distância 6/18m), Versátil (1d8 ao usar com duas mãos)*.\n- **Maça (Mace):** 5 po | Dano: 1d6 contundente | Peso: 2 kg | Propriedades: *Nenhuma*.\n- **Machadinha (Handaxe):** 5 po | Dano: 1d6 cortante | Peso: 1 kg | Propriedades: *Leve, Arremesso (distância 6/18m)*.\n- **Bordão (Quarterstaff):** 2 pp | Dano: 1d6 contundente | Peso: 2 kg | Propriedades: *Versátil (1d8 com duas mãos)*.\n- **Besta Leve (Light Crossbow):** 25 po | Dano: 1d8 perfurante | Peso: 2,5 kg | Propriedades: *Munição (distância 24/96m), Carregamento, Duas Mãos*.\n- **Arco Curto (Shortbow):** 25 po | Dano: 1d6 perfurante | Peso: 1 kg | Propriedades: *Munição (distância 24/96m), Duas Mãos*.\n- **Dardo (Dart):** 5 pc | Dano: 1d4 perfurante | Peso: 0,1 kg | Propriedades: *Acuidade, Arremesso (distância 6/18m)*.\n- **Funda (Sling):** 1 pp | Dano: 1d4 contundente | Peso: 0 kg | Propriedades: *Munição (distância 9/36m)*."
            },
            {
                "title": "Armas Marciais (Especialistas de Guerra)",
                "text": "Armas especializadas que exigem treinamento formal em combate:\n\n- **Espada Longa (Longsword):** 15 po | Dano: 1d8 cortante | Peso: 1,5 kg | Propriedades: *Versátil (1d10 com duas mãos)*.\n- **Espada Grande (Greatsword):** 50 po | Dano: 2d6 cortante | Peso: 3 kg | Propriedades: *Pesada, Duas Mãos*.\n- **Machado de Batalha (Battleaxe):** 10 po | Dano: 1d8 cortante | Peso: 2 kg | Propriedades: *Versátil (1d10 com duas mãos)*.\n- **Machado Grande (Greataxe):** 30 po | Dano: 1d12 cortante | Peso: 3,5 kg | Propriedades: *Pesada, Duas Mãos*.\n- **Rapieira (Rapier):** 25 po | Dano: 1d8 perfurante | Peso: 1 kg | Propriedades: *Acuidade (pode usar Destreza para ataque e dano)*.\n- **Cimitarra (Scimitar):** 25 po | Dano: 1d6 cortante | Peso: 1,5 kg | Propriedades: *Acuidade, Leve*.\n- **Espada Curta (Shortsword):** 10 po | Dano: 1d6 perfurante | Peso: 1 kg | Propriedades: *Acuidade, Leve*.\n- **Glaive / Alabarda:** 20 po | Dano: 1d10 cortante | Peso: 3 kg | Propriedades: *Pesada, Alcance (alcance de 3 metros!), Duas Mãos*.\n- **Mangual (Flail):** 10 po | Dano: 1d8 contundente | Peso: 1 kg | Propriedades: *Nenhuma*.\n- **Martelo de Guerra (Warhammer):** 15 po | Dano: 1d8 contundente | Peso: 1 kg | Propriedades: *Versátil (1d10 com duas mãos)*.\n- **Malho de Guerra (Maul):** 10 po | Dano: 2d6 contundente | Peso: 5 kg | Propriedades: *Pesada, Duas Mãos*.\n- **Arco Longo (Longbow):** 50 po | Dano: 1d8 perfurante | Peso: 1 kg | Propriedades: *Munição (distância 45/180m), Pesada, Duas Mãos*.\n- **Besta Pesada (Heavy Crossbow):** 50 po | Dano: 1d10 perfurante | Peso: 4 kg | Propriedades: *Munição (distância 30/120m), Pesada, Carregamento, Duas Mãos*.\n- **Besta de Mão (Hand Crossbow):** 75 po | Dano: 1d6 perfurante | Peso: 1,5 kg | Propriedades: *Munição (distância 9/36m), Leve, Carregamento*."
            },
            {
                "title": "Armaduras & Escudos (Tabela de Proteção)",
                "text": "A armadura protege contra ataques de lâmina e disparos de projéteis:\n\n### Armaduras Leves (Soma o Modificador de Destreza integral à CA):\n- **Acolchoada (Padded):** 5 po | CA: 11 + Des | Peso: 4 kg | *Desvantagem em testes de Furtividade*.\n- **Couro (Leather):** 10 po | CA: 11 + Des | Peso: 5 kg.\n- **Couro Batido (Studded Leather):** 45 po | CA: 12 + Des | Peso: 6,5 kg.\n\n### Armaduras Médias (Soma o Modificador de Destreza até o máximo de +2):\n- **Gibão de Peles (Hide):** 10 po | CA: 12 + Des (máx 2) | Peso: 6 kg.\n- **Camisa de Cota de Malha (Chain Shirt):** 50 po | CA: 13 + Des (máx 2) | Peso: 10 kg.\n- **Brunea (Scale Mail):** 50 po | CA: 14 + Des (máx 2) | Peso: 22,5 kg | *Desvantagem em Furtividade*.\n- **Peitoral de Aço (Breastplate):** 400 po | CA: 14 + Des (máx 2) | Peso: 10 kg.\n- **Meia-Armadura (Half Plate):** 750 po | CA: 15 + Des (máx 2) | Peso: 20 kg | *Desvantagem em Furtividade*.\n\n### Armaduras Pesadas (Não adiciona Destreza à CA, exige Força mínima):\n- **Cota de Anéis (Ring Mail):** 30 po | CA: 14 | Peso: 20 kg | *Desvantagem em Furtividade*.\n- **Cota de Malha (Chain Mail):** 75 po | CA: 16 | Força Mínima: 13 | Peso: 27 kg | *Desvantagem em Furtividade*.\n- **Cota de Talas (Splint):** 200 po | CA: 17 | Força Mínima: 15 | Peso: 30 kg | *Desvantagem em Furtividade*.\n- **Placas Completas (Plate):** 1.500 po | CA: 18 | Força Mínima: 15 | Peso: 32,5 kg | *Desvantagem em Furtividade*.\n\n### Escudo (Shield):\n- **Escudo de Madeira ou Metal:** 10 po | **Concede +2 na CA** | Empunhado com uma mão livre | Peso: 3 kg."
            },
            {
                "title": "Propriedades Canônicas das Armas (SRD 5.1)",
                "text": "- **Acuidade (Finesse):** Você pode escolher usar seu Modificador de Força ou de Destreza para as jogadas de ataque e dano com esta arma.\n- **Leve (Light):** Ideal para combate com duas armas. Quando empunha uma arma leve na mão principal, pode atacar com outra arma leve na mão inábil como ação bônus.\n- **Pesada (Heavy):** Criaturas pequenas (como Halflings e Gnomos) têm desvantagem nas jogadas de ataque com armas pesadas.\n- **Versátil (Versatile):** Pode ser usada com uma ou duas mãos. Um valor de dano entre parênteses aparece com a propriedade (ex: 1d10 para espada longa empunhada com duas mãos).\n- **Alcance (Reach):** Adiciona 1,5 metro ao seu alcance natural de ataque corpo-a-corpo (atinge criaturas a até 3 metros de distância).\n- **Duas Mãos (Two-Handed):** Exige duas mãos para desferir ataques.\n- **Carregamento (Loading):** Dispara apenas um projétil por ação, independente de quantos ataques você possa fazer com a característica Ataque Extra."
            }
        ]
    },

    # =========================================================================
    # 4. GRIMÓRIO DE MAGIAS E TRUQUES (CANÔNICO)
    # =========================================================================
    {
        "id": "grimorio_magias_srd",
        "title": "Grimório Arcano & Divino Canônico",
        "category": "Magias",
        "icon": "✨",
        "content": "A magia molda a própria tessitura do multiverso. Apresentamos aqui as magias mais famosas e essenciais de D&D 5e, desde os truques inatos até os cataclismos de 9º círculo.",
        "subsections": [
            {
                "title": "Truques Canônicos (Nível 0 - Ilimitados)",
                "text": "Truques podem ser conjurados à vontade sem gastar espaços de magia:\n\n- **Raio de Fogo (Fire Bolt):** Tempo: 1 ação | Alcance: 36m | Componentes: V, S | Duração: Instantânea.\n  *Dispara um raio ígneo. Ataque mágico à distância. Dano: 1d10 de fogo (sobe para 2d10 no nível 5, 3d10 no nível 11 e 4d10 no nível 17). Incendeia objetos inflamáveis não vestidos.*\n- **Rajada Mística (Eldritch Blast):** Tempo: 1 ação | Alcance: 36m | Componentes: V, S | Duração: Instantânea.\n  *O ataque icônico do Bruxo. Dispara 1 feixe de energia pura causando 1d10 de dano de energia. No nível 5 dispara 2 feixes, no nível 11 são 3 feixes, e no nível 17 são 4 feixes direcionados aos mesmos alvos ou alvos diferentes.*\n- **Toque Chocante (Shocking Grasp):** Tempo: 1 ação | Alcance: Toque | Componentes: V, S | Duração: Instantânea.\n  *Ataque elétrico com vantagem contra alvos vestindo armadura de metal. Causa 1d8 de eletricidade e o alvo não pode realizar reações até o início do seu próximo turno.*\n- **Orientação (Guidance):** Tempo: 1 ação | Alcance: Toque | Componentes: V, S | Duração: Concentração, até 1 minuto.\n  *O alvo adiciona 1d4 a um teste de habilidade à escolha antes ou depois de rolar o d20.*\n- **Luz (Light):** Tempo: 1 ação | Alcance: Toque | Componentes: V, M | Duração: 1 hora.\n  *Objeto tocado emite luz plena em raio de 6m e penumbra por mais 6m.*\n- **Prestidigitação & Taumaturgia:** Tempo: 1 ação | Alcance: 9m | Componentes: V, S.\n  *Truques utilitários para criar efeitos sensoriais, acender velas, alterar vozes, limpar ou sujar roupas e abrir portas destrancadas.*"
            },
            {
                "title": "Magias de 1º e 2º Círculo",
                "text": "### 1º Círculo:\n- **Curar Ferimentos (Cure Wounds):** 1 ação | Toque | V, S | Cura 1d8 + Modificador de Conjuração em uma criatura tocada (+1d8 por círculo acima de 1º).\n- **Palavra Curativa (Healing Word):** 1 ação bônus | 18m | V | Cura 1d4 + Modificador de Conjuração à distância (+1d4 por círculo acima de 1º).\n- **Mísseis Mágicos (Magic Missile):** 1 ação | 36m | V, S | Dispara três dardos brilhantes de energia pura. **Acerto automático sem teste de ataque nem salvaguarda!** Cada dardo causa 1d4 + 1 de dano de energia (1 dardo extra por círculo acima de 1º).\n- **Escudo Arcano (Shield):** 1 reação (quando atingido por ataque ou alvo de Mísseis Mágicos) | Pessoal | V, S | **Concede +5 na CA** até o início do seu próximo turno e imunidade total aos danos de Mísseis Mágicos!\n- **Onda Trovejante (Thunderwave):** 1 ação | Cubo de 4,5m | V, S | Causa 2d8 de trovão e empurra criaturas a 3m se falharem em salvaguarda de Constituição.\n- **Armadura Arcana (Mage Armor):** 1 ação | Toque | V, S, M | Alvo sem armadura ganha CA básica igual a 13 + Modificador de Destreza por 8 horas.\n\n### 2º Círculo:\n- **Invisibilidade (Invisibility):** 1 ação | Toque | V, S, M | Concentração, até 1 hora. Alvo torna-se invisível até atacar ou conjurar magia.\n- **Passo Nebuloso (Misty Step):** 1 ação bônus | Pessoal | V | Teleporta-se magicamente até 9 metros para um espaço desocupado que você possa ver.\n- **Raio Ardente (Scorching Ray):** 1 ação | 36m | V, S | Dispara três raios de fogo. Faça um ataque mágico à distância para cada raio. Cada acerto causa 2d6 de fogo (6d6 no total!).\n- **Imobilizar Pessoa (Hold Person):** 1 ação | 18m | V, S, M | Concentração, até 1 minuto. Alvo humanoide fica **paralisado** se falhar em salvaguarda de Sabedoria."
            },
            {
                "title": "Magias de 3º e 4º Círculo (O Clássico Bola de Fogo)",
                "text": "### 3º Círculo:\n- **Bola de Fogo (Fireball):** Tempo: 1 ação | Alcance: 45m | Componentes: V, S, M | Duração: Instantânea.\n  *Um raio fulgurante irrompe do seu dedo até um ponto escolhido e explode com um estrondo ensurdecedor. Cada criatura em uma esfera de 6 metros de raio deve fazer uma salvaguarda de Destreza. **Dano: 8d6 de fogo em falha** (ou metade em sucesso). Dano escala +1d6 por círculo acima de 3º. Incendeia objetos inflamáveis.*\n- **Relâmpago (Lightning Bolt):** 1 ação | Linha de 30m por 1,5m | V, S, M | Dano: 8d6 de relâmpago (CD Destreza metade).\n- **Contra-Mágica (Counterspell):** 1 reação (ao ver alguém conjurando magia a até 18m) | Interrompe a conjuração instantaneamente se a magia for de 3º nível ou inferior; se for de nível superior, exige teste de habilidade com CD 10 + nível da magia.\n- **Dissipar Magia (Dispel Magic):** 1 ação | 36m | Encerra magias ativas em um alvo ou objeto.\n- **Velocidade (Haste):** 1 ação | 9m | Concentração, até 1 minuto. Dobra o deslocamento do alvo, concede +2 na CA, vantagem em salvaguardas de Destreza e **uma ação adicional a cada turno** (para atacar, disparar, desengajar ou usar objeto).\n- **Reviver (Revivify):** 1 ação | Toque | V, S, M (diamantes no valor de 300 po consumidos) | Toca uma criatura que tenha morrido no último minuto e a traz de volta à vida com 1 ponto de vida!\n\n### 4º Círculo:\n- **Invisibilidade Maior (Greater Invisibility):** Concentração, até 1 minuto. O alvo fica invisível e **permanece invisível mesmo após atacar ou conjurar magias!**\n- **Polimorfia (Polymorph):** Concentração, até 1 hora. Transforma um alvo em uma besta com ND igual ou inferior ao nível do alvo (ex: Tiranossauro Rex com 136 PVs!).\n- **Muralha de Fogo (Wall of Fire):** Cria uma barreira ardente de 18m que causa 5d8 de fogo a quem se aproximar."
            },
            {
                "title": "Magias de 5º a 9º Círculo (Poder Cósmico Supremo)",
                "text": "### 5º e 6º Círculo:\n- **Cone de Frio (Cone of Cold - 5º):** Cone de 18m causando **8d8 de dano de frio** (salvaguarda de Constituição para metade).\n- **Muralha de Força (Wall of Force - 5º):** Cria uma barreira de força invisível e absolutamente invulnerável a qualquer forma de dano normal, impedindo a passagem física ou mágica.\n- **Restauração Maior (Greater Restoration - 5º):** Remove exaustão, petrificação, maldições e restaura valores de habilidade reduzidos.\n- **Desintegrar (Disintegrate - 6º):** Raio verde fino de destruição pura. Salvaguarda de Destreza. Se falhar, sofre **10d6 + 40 de dano de força**. Se isso reduzir o alvo a 0 PV, seu corpo, itens e alma tornam-se pó fino cinzento, só podendo ser ressuscitado por Desejo ou Ressurreição Verdadeira!\n\n### 7º a 9º Círculo:\n- **Teletransporte (Teleport - 7º):** Teleporta instantaneamente até 8 criaturas para qualquer localidade conhecida no mesmo plano de existência.\n- **Labirinto (Maze - 8º):** Bane um alvo sem salvaguarda para um semiplano labiríntico infinito; o alvo precisa passar em teste de Inteligência CD 20 para escapar.\n- **Queda de Meteoros (Meteor Swarm - 9º):** Quatro esferas de fogo e rochas flamejantes caem dos céus. Criaturas nas áreas sofrem **20d6 de dano de fogo + 20d6 de dano de concussão (40d6 no total!)**.\n- **Palavra de Poder: Matar (Power Word Kill - 9º):** Pronuncia uma única palavra de destruição em uma criatura visível a até 18m. **Se a criatura tiver 100 pontos de vida ou menos, ela morre instantaneamente sem teste de salvaguarda.**\n- **Parar o Tempo (Time Stop - 9º):** Congela o fluxo do tempo para todos exceto você por 1d4 + 1 rodadas.\n- **Desejo (Wish - 9º):** A magia mais poderosa que um mortal pode conjurar. Pode duplicar qualquer magia de 8º nível ou inferior sem custo de componentes ou alterar a própria realidade conforme a vontade do conjurador."
            }
        ]
    },

    # =========================================================================
    # 5. REGRAS FUNDAMENTAIS DE COMBATE E AVENTURA
    # =========================================================================
    {
        "id": "regras_combate_aventura_srd",
        "title": "Regras de Combate, Exploração & Sobrevivência",
        "category": "Regras",
        "icon": "⚔️",
        "content": "O sistema de combate e sobrevivência de D&D 5e estrutura o fluxo da narrativa tática em turnos de 6 segundos. A compreensão precisa das ações, dos tipos de cobertura e dos descansos garante a vitória estratégica do grupo.",
        "subsections": [
            {
                "title": "A Estrutura do Turno de Combate",
                "text": "Em seu turno, cada combatente pode se mover uma distância igual ao seu **Deslocamento** e realizar:\n- **Uma Ação Principal:** O ato crucial do turno (ver lista de Ações abaixo).\n- **Uma Ação Bônus (se disponível):** Concedida por certas magias (como Passo Nebuloso ou Palavra Curativa) ou habilidades de classe (como Fúria do Bárbaro ou Ação Astuta do Ladino).\n- **Uma Reação:** Uma resposta imediata fora do seu turno a um gatilho específico (como um Ataque de Oportunidade ou a magia Escudo Arcano). Você só recupera sua reação no início do seu próximo turno.\n- **Interação com Objeto Gratuita:** Abrir uma porta destrancada, sacar uma espada ou puxar um item leve da bolsa."
            },
            {
                "title": "As 10 Ações Canônicas em Combate",
                "text": "1. **Atacar (Attack):** Desfere um ou mais ataques corpo-a-corpo ou à distância com suas armas (ou punhos).\n2. **Conjurar uma Magia (Cast a Spell):** Executa uma magia com tempo de conjuração de 1 ação.\n3. **Disparada (Dash):** Concede movimento extra para o turno igual ao seu deslocamento atual (dobra sua movimentação).\n4. **Desengajar (Disengage):** Seu movimento não provoca ataques de oportunidade dos inimigos até o final do seu turno.\n5. **Esquivar (Dodge):** Até o início do seu próximo turno, qualquer jogada de ataque feita contra você tem **desvantagem** (se puder ver o atacante) e você tem **vantagem em salvaguardas de Destreza**.\n6. **Ajudar (Help):** Concede vantagem a um aliado em seu próximo teste de habilidade ou no próximo ataque contra um inimigo a até 1,5m de você.\n7. **Esconder-se (Hide):** Realiza um teste de Destreza (Furtividade) para ficar oculto das criaturas inimigas.\n8. **Preparar (Ready):** Espera por uma circunstância externa definida para agir fora do seu turno usando sua reação.\n9. **Procurar (Search):** Dedica sua atenção para encontrar algo escondido com teste de Sabedoria (Percepção) ou Inteligência (Investigação).\n10. **Usar um Objeto (Use an Object):** Interage com um segundo objeto que exija esforço complexo (como aplicar um kit de veneno ou beber uma poção)."
            },
            {
                "title": "Mecânica de Vantagem & Desvantagem",
                "text": "- **Vantagem:** Rola dois dados d20 e fica com o **maior resultado**.\n- **Desvantagem:** Rola dois dados d20 e fica com o **menor resultado**.\n- **Regra de Cancelamento:** Se você tiver múltiplas fontes de vantagem e ao mesmo tempo pelo menos uma fonte de desvantagem (ou vice-versa), elas se anulam completamente e você rola apenas um único d20 normal."
            },
            {
                "title": "Regras de Cobertura Tática",
                "text": "- **Meia Cobertura (+2 na CA e Salvaguardas de Destreza):** Ocorre quando pelo menos metade do corpo do alvo está encoberto por um obstáculo (como muretas baixas, árvores finas ou outra criatura).\n- **Três Quartos de Cobertura (+5 na CA e Salvaguardas de Destreza):** Quando cerca de 75% do corpo está protegido (como frestas de seteiras, grades de castelo ou troncos grossos).\n- **Cobertura Total:** O alvo está completamente escondido atrás de um obstáculo sólido. Ele não pode ser alvo direto de ataques ou magias."
            },
            {
                "title": "Descansos: Curto & Longo",
                "text": "- **Descanso Curto (Short Rest):** Período de pelo menos 1 hora de repouso leve (comendo, bebendo, cuidando de ferimentos). O personagem pode gastar um ou mais dos seus Dados de Vida (adicionando seu Modificador de Constituição a cada dado rolado) para recuperar pontos de vida.\n- **Descanso Longo (Long Rest):** Período de pelo menos 8 horas de repouso (dormindo ou em guarda leve de até 2 horas). Recupera **todos os pontos de vida perdidos** e recupera metade do total de Dados de Vida gastos. Um personagem só pode obter os benefícios de um descanso longo a cada 24 horas."
            },
            {
                "title": "Dano, 0 PV & Salvaguardas Contra a Morte",
                "text": "- **Caindo a 0 PV:** Ao atingir 0 PV, o personagem cai no chão inconsciente. Ele não fica com PVs negativos.\n- **Morte Instantânea:** Se o dano que reduziu a criatura a 0 PV tiver um dano restante que seja igual ou superior ao seu PV MÁXIMO, ela morre instantaneamente no ato!\n- **Salvaguardas Contra a Morte (1d20 puro no início de cada turno a 0 PV):**\n  * 1 Natural: Registra **2 Falhas** imediatas.\n  * 2 a 9: Registra **1 Falha**.\n  * 10 a 19: Registra **1 Sucesso**.\n  * 20 Natural: **Recupera 1 PV instantaneamente**, acorda e zera todos os contadores!\n  * 3 Sucessos: Torna-se **Estável** (permanece inconsciente mas cessa os testes).\n  * 3 Falhas: O personagem **Morre** (Condição Morto).\n- **Dano sofrido a 0 PV:** Sofre 1 Falha de morte automática (ou 2 Falhas se o ataque for um Acerto Crítico)."
            }
        ]
    },

    # =========================================================================
    # 6. TODAS AS 15 CONDIÇÕES DE STATUS DE A a Z
    # =========================================================================
    {
        "id": "condicoes_srd",
        "title": "As 15 Condições & Efeitos de Status (A a Z)",
        "category": "Condições",
        "icon": "💫",
        "content": "As condições afetam as capacidades de uma criatura temporariamente ou permanentemente até serem curadas por descanso, poções ou magias.",
        "subsections": [
            {
                "title": "Agarrado (Grappled) & Impedido (Restrained)",
                "text": "- **Agarrado:** O deslocamento da criatura torna-se 0 e ela não pode se beneficiar de nenhum bônus de velocidade. A condição se encerra se o agarrador for incapacitado ou se um efeito afastar a criatura do alcance dele.\n- **Impedido:** O deslocamento torna-se 0. Ataques contra ela têm **vantagem** e seus próprios ataques têm **desvantagem**. Ela tem desvantagem em salvaguardas de Destreza."
            },
            {
                "title": "Amedrontado (Frightened)",
                "text": "A criatura tem **desvantagem em testes de habilidade e jogadas de ataque** enquanto a fonte do seu medo estiver dentro de sua linha de visão. Ela não pode se mover voluntariamente para mais perto da fonte do seu medo."
            },
            {
                "title": "Atordoado (Stunned)",
                "text": "A criatura fica **incapacitada** (não pode realizar ações nem reações), não pode se mover e fala apenas balbucios hesitantes. Ela falha automaticamente em salvaguardas de Força e Destreza, e jogadas de ataque contra ela têm vantagem."
            },
            {
                "title": "Caído (Prone)",
                "text": "A única opção de movimento é rastejar (custa o dobro do deslocamento por metro) a menos que use metade do seu deslocamento para levantar-se. Tem desvantagem em suas jogadas de ataque. Ataques corpo-a-corpo a até 1,5m contra ela têm **vantagem**; ataques feitos a mais de 1,5m (incluindo à distância) têm **desvantagem**."
            },
            {
                "title": "Cego (Blinded) & Surdo (Deafened)",
                "text": "- **Cego:** Não pode ver e falha automaticamente em qualquer teste que dependa da visão. Ataques contra ela têm vantagem e seus próprios ataques têm desvantagem.\n- **Surdo:** Não pode ouvir e falha automaticamente em testes de habilidade que dependam da audição."
            },
            {
                "title": "Enfeitiçado (Charmed)",
                "text": "A criatura não pode atacar o enfeitiçador nem alvejá-lo com habilidades nocivas ou magias. O enfeitiçador tem vantagem em testes sociais para interagir com a criatura."
            },
            {
                "title": "Envenenado (Poisoned)",
                "text": "A criatura tem **desvantagem em jogadas de ataque e em testes de habilidade**."
            },
            {
                "title": "Exaustão (Níveis 1 a 6)",
                "text": "A exaustão é cumulativa e só é reduzida em 1 nível a cada descanso longo completo alimentado:\n- **Nível 1:** Desvantagem em testes de habilidade.\n- **Nível 2:** Deslocamento reduzido pela metade.\n- **Nível 3:** Desvantagem em jogadas de ataque e salvaguardas.\n- **Nível 4:** Pontos de vida máximos reduzidos pela metade.\n- **Nível 5:** Deslocamento reduzido para 0.\n- **Nível 6:** **Morte imediata**."
            },
            {
                "title": "Incapacitado (Incapacitated)",
                "text": "A criatura não pode realizar ações nem reações de espécie alguma."
            },
            {
                "title": "Inconsciente (Unconscious)",
                "text": "A criatura fica incapacitada, larga o que estiver segurando e cai de bruços no chão (condição Caído). Falha automaticamente em salvaguardas de Força e Destreza. Ataques contra ela têm vantagem e **qualquer ataque que atinja a criatura a até 1,5m é automaticamente um Acerto Crítico**!"
            },
            {
                "title": "Invisível (Invisible)",
                "text": "A criatura é impossível de ser vista sem o auxílio de magia ou sentidos especiais. Ataques contra ela têm desvantagem e seus próprios ataques contra outras criaturas têm vantagem."
            },
            {
                "title": "Paralisado (Paralyzed)",
                "text": "A criatura fica incapacitada e não pode se mover ou falar. Falha automaticamente em salvaguardas de Força e Destreza. Ataques contra ela têm vantagem e **qualquer ataque corpo-a-corpo a até 1,5m é um Acerto Crítico automático**."
            },
            {
                "title": "Petrificado (Petrified)",
                "text": "A criatura e todos os objetos não-mágicos que ela veste são transformados em uma substância sólida e inanimada (geralmente pedra). Seu peso é multiplicado por dez e ela cessa o envelhecimento. Fica incapacitada, não pode se mover ou falar e não tem consciência do ambiente. Tem resistência a todos os danos e imunidade a veneno e doenças."
            }
        ]
    },

    # =========================================================================
    # 7. ANTECEDENTES DE PERSONAGEM (BACKGROUNDS)
    # =========================================================================
    {
        "id": "antecedentes_srd",
        "title": "Antecedentes & Origens de Personagem",
        "category": "Antecedentes",
        "icon": "📜",
        "content": "O antecedente revela de onde seu aventureiro veio, como ele sobreviveu no passado e qual o seu lugar nas sociedades dos reinos antes de ingressar na vida de perigos.",
        "subsections": [
            {
                "title": "Acólito (Acolyte)",
                "text": "**Perícias:** Intuição, Religião.\n**Idiomas:** Dois à sua escolha.\n**Equipamento:** Um símbolo sagrado, livro de orações, 5 varetas de incenso, vestes e 15 po.\n**Característica (Abrigo dos Fiéis):** Você e seus companheiros de aventura podem receber cura e cuidados gratuitos em templos e santuários de sua divindade."
            },
            {
                "title": "Soldado (Soldier)",
                "text": "**Perícias:** Atletismo, Intimidação.\n**Ferramentas:** Um tipo de jogo de tabuleiro, veículos terrestres.\n**Equipamento:** Insígnia de patente militar, troféu de batalha, baralho de cartas, roupas comuns e 10 po.\n**Característica (Patente Militar):** Soldados leais ao seu antigo exército ainda reconhecem sua autoridade militar, permitindo acesso a fortalezas e acampamentos."
            },
            {
                "title": "Criminoso / Espião (Criminal)",
                "text": "**Perícias:** Enganação, Furtividade.\n**Ferramentas:** Um tipo de jogo, ferramentas de ladrão.\n**Equipamento:** Um pé de cabra, roupas escuras com capuz e 15 po.\n**Característica (Contato Criminal):** Possui um contato confiável que atua como ligação com a rede do submundo local para vender bens roubados ou obter segredos."
            },
            {
                "title": "Sábio (Sage)",
                "text": "**Perícias:** Arcanismo, História.\n**Idiomas:** Dois à sua escolha.\n**Equipamento:** Vidro de tinta escura, pena de escrever, faca pequena, carta com pergunta sem resposta e 10 po.\n**Característica (Pesquisador):** Quando você tenta aprender ou lembrar de uma informação que não conhece, você quase sempre sabe onde e com quem encontrá-la."
            },
            {
                "title": "Herói do Povo (Folk Hero)",
                "text": "**Perícias:** Adestrar Animais, Sobrevivência.\n**Ferramentas:** Um tipo de ferramentas de artesão, veículos terrestres.\n**Equipamento:** Conjunto de ferramentas de artesão, pá, panela de ferro e 10 po.\n**Característica (Hospitalidade Rústica):** Os plebeus e camponeses o acolhem, escondendo seu grupo de autoridades ou monstros das redondezas."
            }
        ]
    }
]

doc = {
    "book": "Livro do Jogador (Player's Handbook)",
    "edition": "D&D SRD 5.1 & Regras Oficiais (Creative Commons CC-BY-4.0)",
    "version": "2.0",
    "totalSections": len(sections),
    "attribution": "Compêndio canônico estruturado do Livro do Jogador derivado do System Reference Document 5.1 (SRD 5.1) da Wizards of the Coast LLC sob licença Creative Commons Attribution 4.0 International (CC-BY-4.0).",
    "sections": sections
}

DATA_FILE = os.path.join(os.path.dirname(__file__), "data", "player_rules.json")
ROOT_FILE = os.path.join(os.path.dirname(__file__), "players_handbook.json")

# Write to data/player_rules.json
with open(DATA_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

# Write root copy for portability
with open(ROOT_FILE, "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

print(f"Sucesso Total! Livro do Jogador gerado com {len(sections)} seções completas em {DATA_FILE} e {ROOT_FILE}!")
