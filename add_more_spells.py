# -*- coding: utf-8 -*-
"""
Expands spells in generate_spells.py to 105+ canonical spells.
"""
import json
import os

extra_spells = [
    # --- TRUQUES ADICIONAIS ---
    {
        "id": "consertar",
        "name": "Consertar (Mending)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 minuto",
        "range": "Toque",
        "components": "V, S, M (dois ímãs)",
        "duration": "Instantânea",
        "desc": "Esta magia repara uma única quebra ou rasgo em um objeto que você tocar, como um elo quebrado de corrente, duas metades de uma chave partida, um manto rasgado ou um odre furado. Desde que a ruptura não tenha mais de 30 centímetros em qualquer dimensão, você a repara sem deixar qualquer vestígio do dano anterior.",
        "classes": ["Bardo", "Clérigo", "Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "mensagem",
        "name": "Mensagem (Message)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S, M (um pedaço curto de fio de cobre)",
        "duration": "1 rodada",
        "desc": "Você aponta seu dedo para uma criatura dentro do alcance e sussurra uma mensagem. O alvo (e apenas o alvo) ouve a mensagem e pode responder em um sussurro que apenas você pode ouvir. Você pode conjurar esta magia através de objetos sólidos se você conhecer a criatura e souber que ela está além da barreira.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "danca-das-luzes",
        "name": "Dança das Luzes (Dancing Lights)",
        "level": 0,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S, M (um pedaço de fósforo ou madeira fosforescente)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você cria até quatro luzes do tamanho de tochas dentro do alcance, fazendo-as parecer tochas, lanternas ou orbes brilhantes que flutuam no ar. Cada luz emite luz fraca em um raio de 3 metros. Com uma ação bônus, você pode mover as luzes até 18 metros para um novo ponto dentro do alcance.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "druidismo",
        "name": "Druidismo (Druidcraft)",
        "level": 0,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Sussurrando aos espíritos da natureza, você cria um efeito sensorial inofensivo que prevê o clima nas próximas 24 horas, faz florescer instantaneamente uma flor ou semente, cria uma brisa suave ou acende/apaga uma vela ou fogueira.",
        "classes": ["Druida"]
    },
    {
        "id": "rajada-de-veneno",
        "name": "Rajada de Veneno (Poison Spray)",
        "level": 0,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "3 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Você estende sua mão em direção a uma criatura que você possa ver dentro do alcance e projeta uma nuvem de gás tóxico da sua palma. A criatura deve ser bem-sucedida em uma salvaguarda de Constituição ou sofrerá 1d12 de dano de veneno.",
        "higherLevels": "O dano desta magia aumenta em 1d12 no 5º nível (2d12), 11º nível (3d12) e 17º nível (4d12).",
        "classes": ["Bruxo", "Druida", "Feiticeiro", "Mago"]
    },

    # --- 1º CÍRCULO ADICIONAIS ---
    {
        "id": "fogo-das-fadas",
        "name": "Fogo das Fadas (Faerie Fire)",
        "level": 1,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V",
        "duration": "Concentração, até 1 minuto",
        "desc": "Cada objeto em um cubo de 6 metros dentro do alcance é contornado por uma luz azul, verde ou violeta (à sua escolha). Qualquer criatura na área quando a magia é conjurada é também contornada em luz se falhar em uma salvaguarda de Destreza. Qualquer jogada de ataque contra uma criatura ou objeto afetado tem vantagem se o atacante puder vê-lo, e a criatura afetada não pode se beneficiar de invisibilidade.",
        "classes": ["Bardo", "Druida"]
    },
    {
        "id": "sono",
        "name": "Sono (Sleep)",
        "level": 1,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "27 metros",
        "components": "V, S, M (um punhado de areia fina, pétalas de rosa ou um grilo)",
        "duration": "1 minuto",
        "desc": "Esta magia envia criaturas em um transe mágico de sono. Role 5d8; o total é quantos pontos de vida de criaturas esta magia pode afetar. Criaturas em até 6 metros de um ponto à sua escolha são afetadas em ordem ascendente de seus pontos de vida atuais (ignorando criaturas inconscientes). Cada criatura afetada adormece até a magia acabar ou até que sofra dano ou alguém use uma ação para acordá-la.",
        "higherLevels": "Quando conjurada usando um espaço de magia de 2º nível ou superior, role 2d8 adicionais para cada nível de espaço acima do 1º.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "queda-suave",
        "name": "Queda Suave (Feather Fall)",
        "level": 1,
        "school": "Transmutação",
        "castTime": "1 reação (quando você ou uma criatura em até 18m cair)",
        "range": "18 metros",
        "components": "V, M (uma pequena pena ou penugem)",
        "duration": "1 minuto",
        "desc": "Escolha até cinco criaturas caindo dentro do alcance. A taxa de descida de uma criatura em queda cai para 18 metros por rodada até a magia acabar. Se a criatura aterrissar antes da magia terminar, ela não sofre dano de queda e pode aterrissar de pé.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "gargalhada-histerica-de-tasha",
        "name": "Gargalhada Histérica de Tasha (Tasha's Hideous Laughter)",
        "level": 1,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (tortinhas minúsculas e uma pena)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Uma criatura à sua escolha que você possa ver dentro do alcance percebe tudo como hilariamente engraçado e cai na gargalhada se falhar em uma salvaguarda de Sabedoria. O alvo fica caído e incapacitado enquanto rir. Uma criatura com Inteligência 4 ou menor não é afetada. No final de cada um dos seus turnos, e cada vez que sofrer dano, o alvo faz outra salvaguarda.",
        "classes": ["Bardo", "Mago"]
    },
    {
        "id": "area-escorregadia",
        "name": "Área Escorregadia (Grease)",
        "level": 1,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um pedaço de pele de porco ou manteiga)",
        "duration": "1 minuto",
        "desc": "Gordura lisa cobre o chão em um quadrado de 3 metros centrado em um ponto dentro do alcance e o torna terreno difícil pela duração. Quando a gordura aparece, cada criatura de pé na área deve ser bem-sucedida em uma salvaguarda de Destreza ou cairá no chão caída.",
        "classes": ["Mago"]
    },
    {
        "id": "disco-flutuante-de-tenser",
        "name": "Disco Flutuante de Tenser (Tenser's Floating Disk) [Ritual]",
        "level": 1,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (uma gota de mercúrio)",
        "duration": "1 hora",
        "desc": "Esta magia cria um plano circular, ligeiramente côncavo, de força mágica com 90 centímetros de diâmetro que flutua a 90 centímetros do chão em um espaço desocupado à sua escolha. O disco permanece pela duração e pode carregar até 250 kg. Se você se mover mais de 6 metros dele, o disco o segue a uma taxa constante.",
        "classes": ["Mago"]
    },

    # --- 2º CÍRCULO ADICIONAIS ---
    {
        "id": "teia",
        "name": "Teia (Web)",
        "level": 2,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um pedaço de teia de aranha)",
        "duration": "Concentração, até 1 hora",
        "desc": "Você conjura uma massa de teias grossas e pegajosas em um ponto à sua escolha. As teias preenchem um cubo de 6 metros. O terreno é difícil e obscurece levemente a visão. Criaturas que comecem o turno nelas ou entrem na área devem passar em uma salvaguarda de Destreza ou ficam Presas (Restrained). As teias são inflamáveis.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "escuridao",
        "name": "Escuridão (Darkness)",
        "level": 2,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, M (pelo de morcego e um pedaço de piche)",
        "duration": "Concentração, até 10 minutos",
        "desc": "Escuridão mágica se espalha a partir de um ponto que você escolher dentro do alcance, preenchendo uma esfera de 4,5 metros de raio. Criaturas com visão no escuro não conseguem enxergar através desta escuridão, e luzes não mágicas não conseguem iluminá-la. Se qualquer parte da área desta magia sobrepuser uma luz de 2º nível ou menor, a magia que cria a luz é dissipada.",
        "classes": ["Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "ver-o-invisivel",
        "name": "Ver o Invisível (See Invisibility)",
        "level": 2,
        "school": "Adivinhação",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V, S, M (um pouco de talco e pó de prata pulverizado)",
        "duration": "1 hora",
        "desc": "Pela duração, você vê criaturas e objetos invisíveis como se fossem visíveis, e você pode ver no Plano Etéreo. Criaturas e objetos etéreos parecem fantasmagóricos e translúcidos para você.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "calor-no-metal",
        "name": "Calor no Metal (Heat Metal)",
        "level": 2,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um pedaço de ferro e uma chama)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Escolha um objeto de metal fabricado, como uma arma de metal ou uma armadura de placas, que você possa ver dentro do alcance. Você faz o objeto brilhar em brasa. Qualquer criatura em contato físico com o objeto sofre 2d8 de dano de fogo quando você conjura a magia. Até a magia acabar, você pode usar uma ação bônus em cada um dos seus turnos subsequentes para causar esse dano novamente. Se vestir a armadura, tem desvantagem em testes e ataques.",
        "higherLevels": "O dano aumenta em 1d8 para cada nível de espaço acima do 2º.",
        "classes": ["Bardo", "Druida"]
    },
    {
        "id": "levitacao",
        "name": "Levitação (Levitate)",
        "level": 2,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (uma pequena presilha de metal ou um fio de ouro dobrado)",
        "duration": "Concentração, até 10 minutos",
        "desc": "Uma criatura ou objeto de sua escolha que você possa ver dentro do alcance sobe verticalmente até 6 metros e permanece suspenso lá pela duração. O alvo pode pesar até 250 kg. Uma criatura relutante que seja bem-sucedida em uma salvaguarda de Constituição não é afetada. Você pode mudar a altitude do alvo em até 6 metros no seu turno.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "silencio",
        "name": "Silêncio (Silence) [Ritual]",
        "level": 2,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Concentração, até 10 minutos",
        "desc": "Pela duração, nenhum som pode ser criado dentro ou passar através de uma esfera de 6 metros de raio centrada em um ponto que você escolher dentro do alcance. Qualquer criatura ou objeto inteiramente dentro da esfera é imune a dano trovejante, e criaturas são ensurdecidas. Conjurar uma magia que inclua um componente verbal é impossível dentro da área.",
        "classes": ["Bardo", "Clérigo", "Patrulheiro"]
    },
    {
        "id": "flecha-acida-de-melf",
        "name": "Flecha Ácida de Melf (Melf's Acid Arrow)",
        "level": 2,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "27 metros",
        "components": "V, S, M (folha de ruibarbo pulverizada e o estômago de uma víbora)",
        "duration": "Instantânea",
        "desc": "Uma flecha verde cintilante dispara em direção a um alvo dentro do alcance e explode em uma borrifada de ácido. Faça um ataque mágico à distância contra o alvo. Se acertar, o alvo sofre 4d4 de dano de ácido imediatamente e 2d4 de dano de ácido no final do próximo turno dele. Se errar, a flecha espirra no alvo, causando metade do dano inicial e nenhum dano no final do próximo turno.",
        "higherLevels": "O dano (tanto inicial quanto subsequente) aumenta em 1d4 para cada nível de espaço acima do 2º.",
        "classes": ["Mago"]
    },

    # --- 3º CÍRCULO ADICIONAIS ---
    {
        "id": "lentidao",
        "name": "Lentidão (Slow)",
        "level": 3,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S, M (uma gota de melaço)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você altera o tempo ao redor de até seis criaturas à sua escolha em um cubo de 12 metros. Alvos que falharem em uma salvaguarda de Sabedoria têm seu deslocamento reduzido pela metade, sofrem uma penalidade de -2 na CA e salvaguardas de Destreza, e não podem usar reações. Em seus turnos, podem usar uma ação ou uma ação bônus, não ambas, e não podem fazer mais de um ataque.",
        "classes": ["Feiticeiro", "Mago"]
    },
    {
        "id": "medo",
        "name": "Medo (Fear)",
        "level": 3,
        "school": "Ilusão",
        "castTime": "1 ação",
        "range": "Pessoal (cone de 9 metros)",
        "components": "V, S, M (uma pena branca ou o coração de uma galinha)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você projeta uma imagem fantasmagórica dos piores medos de uma criatura. Cada criatura em um cone de 9 metros deve ser bem-sucedida em uma salvaguarda de Sabedoria ou largará tudo o que estiver segurando e ficará Amedrontada pela duração. Enquanto amedrontada, a criatura deve realizar a ação de Disparada em cada um de seus turnos para fugir de você pela rota mais segura.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "fome-de-hadar",
        "name": "Fome de Hadar (Hunger of Hadar)",
        "level": 3,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "45 metros",
        "components": "V, S, M (um tentáculo de polvo em conserva)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você abre uma fenda para a escuridão entre as estrelas. Uma esfera de escuridão impenetrável de 6 metros de raio aparece. A área é terreno difícil e emite sussurros bizarros. Criaturas que comecem seu turno lá sofrem 2d6 de dano de frio. Criaturas que terminem o turno lá devem passar em salvaguarda de Destreza ou sofrer 2d6 de dano de energia de tentáculos sobrenaturais.",
        "classes": ["Bruxo"]
    },
    {
        "id": "espiritos-guardioes",
        "name": "Espíritos Guardiões (Spirit Guardians)",
        "level": 3,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "Pessoal (raio de 4,5 metros)",
        "components": "V, S, M (um símbolo sagrado)",
        "duration": "Concentração, até 10 minutos",
        "desc": "Você invoca espíritos para protegê-lo. Eles esvoaçam ao seu redor até uma distância de 4,5 metros pela duração. Quando você conjura esta magia, você pode designar qualquer número de criaturas como imunes. O deslocamento de criaturas afetadas é reduzido pela metade na área, e quando entram na área pela primeira vez em um turno ou começam o turno lá, sofrem 3d8 de dano radiante (se você for bom ou neutro) ou necrótico (se for mau), ou metade com salvaguarda de Sabedoria bem-sucedida.",
        "higherLevels": "O dano aumenta em 1d8 para cada nível de espaço acima do 3º.",
        "classes": ["Clérigo"]
    },
    {
        "id": "convocar-relampagos",
        "name": "Convocar Relâmpagos (Call Lightning)",
        "level": 3,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "36 metros",
        "components": "V, S",
        "duration": "Concentração, até 10 minutos",
        "desc": "Uma nuvem de tempestade cilíndrica de 18 metros de raio e 3 metros de espessura aparece acima de você. Quando você conjura a magia e como uma ação em cada turno subsequente, você pode fazer um relâmpago cair da nuvem em qualquer ponto abaixo dela. Criaturas a até 1,5 metro daquele ponto devem fazer salvaguarda de Destreza, sofrendo 3d10 de dano elétrico em falha, ou metade em sucesso.",
        "higherLevels": "O dano aumenta em 1d10 para cada espaço de magia acima do 3º.",
        "classes": ["Druida"]
    },

    # --- 4º CÍRCULO ADICIONAIS ---
    {
        "id": "tentaculos-negros-de-evard",
        "name": "Tentáculos Negros de Evard (Evard's Black Tentacles)",
        "level": 4,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "27 metros",
        "components": "V, S, M (um pedaço de tentáculo de lula gigante)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Tentáculos negros e emborrachados brotam do chão em um quadrado de 6 metros dentro do alcance. Terreno difícil. Quando uma criatura entra na área afetada pela primeira vez em um turno ou começa seu turno lá, ela deve ser bem-sucedida em uma salvaguarda de Destreza ou sofrerá 3d6 de dano de concussão e ficará impedida (restrained). Criatura impedida sofre 3d6 no início de cada turno.",
        "classes": ["Mago"]
    },
    {
        "id": "escudo-de-fogo",
        "name": "Escudo de Fogo (Fire Shield)",
        "level": 4,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V, S, M (um pouco de fósforo ou um vaga-lume)",
        "duration": "10 minutos",
        "desc": "Chamas finas e brilhantes envolvem seu corpo pela duração. Você pode escolher um escudo quente (resistência a dano de frio) ou um escudo frio (resistência a dano de fogo). Além disso, sempre que uma criatura a até 1,5 metro de você o atingir com um ataque corpo a corpo, o escudo irrompe em retaliação, causando 2d8 de dano de fogo ou frio ao atacante.",
        "classes": ["Mago"]
    },
    {
        "id": "olho-arcano",
        "name": "Olho Arcano (Arcane Eye)",
        "level": 4,
        "school": "Adivinhação",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (um pouco de pelo de morcego)",
        "duration": "Concentração, até 1 hora",
        "desc": "Você cria um olho invisível e mágico dentro do alcance que flutua no ar pela duração. Você recebe mentalmente informações visuais do olho, que tem visão normal e visão no escuro até 9 metros. Com uma ação, você pode mover o olho até 9 metros em qualquer direção sem barreiras sólidas.",
        "classes": ["Mago"]
    },

    # --- 5º CÍRCULO ADICIONAIS ---
    {
        "id": "imobilizar-monstro",
        "name": "Imobilizar Monstro (Hold Monster)",
        "level": 5,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "27 metros",
        "components": "V, S, M (uma pequena peça reta de ferro)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Escolha uma criatura que você possa ver dentro do alcance. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou ficará Paralisado pela duração. Esta magia não tem efeito sobre mortos-vivos. No final de cada um dos seus turnos, o alvo pode fazer outra salvaguarda de Sabedoria. Em um sucesso, a magia termina no alvo.",
        "higherLevels": "Você pode alvejar uma criatura adicional para cada espaço de magia acima do 5º nível.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "dominar-pessoa",
        "name": "Dominar Pessoa (Dominate Person)",
        "level": 5,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Concentração, até 1 minuto",
        "desc": "Você tenta seduzir e controlar uma criatura humanoide que você possa ver dentro do alcance. Ela deve ser bem-sucedida em uma salvaguarda de Sabedoria ou ficará Enfeitiçada por você pela duração. Enquanto enfeitiçada, você tem um elo telepático com ela e pode emitir comandos para os quais ela deve dedicar seu turno para cumprir.",
        "higherLevels": "Se conjurada com espaço de 6º nível, a duração se torna 10 minutos; 7º nível, 1 hora; 8º nível ou superior, 8 horas.",
        "classes": ["Bardo", "Feiticeiro", "Mago"]
    },
    {
        "id": "coluna-de-chamas",
        "name": "Coluna de Chamas (Flame Strike)",
        "level": 5,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S, M (um pouco de enxofre)",
        "duration": "Instantânea",
        "desc": "Uma coluna vertical de fogo divino ruge descendo dos céus em um ponto que você escolher. Cada criatura em um cilindro de 3 metros de raio e 12 metros de altura centrado no ponto deve fazer uma salvaguarda de Destreza. Uma criatura sofre 4d6 de dano de fogo e 4d6 de dano radiante em falha, ou metade em sucesso.",
        "higherLevels": "O dano de fogo ou o dano radiante (à sua escolha) aumenta em 1d6 para cada espaço acima do 5º nível.",
        "classes": ["Clérigo"]
    },
    {
        "id": "ressuscitar-os-mortos",
        "name": "Ressuscitar os Mortos (Raise Dead)",
        "level": 5,
        "school": "Necromancia",
        "castTime": "1 hora",
        "range": "Toque",
        "components": "V, S, M (um diamante no valor de 500 po consumido pela magia)",
        "duration": "Instantânea",
        "desc": "Você traz uma criatura morta de volta à vida, desde que ela não esteja morta há mais de 10 dias. Se a alma da criatura estiver livre e disposta, ela retorna à vida com 1 ponto de vida. Esta magia também neutraliza quaisquer venenos e cura doenças normais que afligiam a criatura na hora de sua morte.",
        "classes": ["Bardo", "Clérigo", "Paladino"]
    },

    # --- 6º CÍRCULO ADICIONAIS ---
    {
        "id": "raio-solar",
        "name": "Raio Solar (Sunbeam)",
        "level": 6,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "Pessoal (linha de 18 metros)",
        "components": "V, S, M (uma lente de aumento)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Um feixe de luz solar brilhante irrompe da sua mão em uma linha de 18 metros de comprimento e 1,5 metro de largura. Cada criatura na linha deve fazer salvaguarda de Constituição. Em falha, sofre 6d8 de dano radiante e fica cega até seu próximo turno. Em sucesso, metade do dano e não fica cega. Mortos-vivos e limos têm desvantagem. Você pode criar uma nova linha a cada turno com sua ação.",
        "classes": ["Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "banquete-de-herois",
        "name": "Banquete de Heróis (Heroes' Feast)",
        "level": 6,
        "school": "Conjuração",
        "castTime": "10 minutos",
        "range": "9 metros",
        "components": "V, S, M (uma tigela com incrustações de gemas no valor de 1.000 po consumida)",
        "duration": "Instantânea",
        "desc": "Você materializa um magnificente banquete que leva 1 hora para ser consumido e desaparece no final desse tempo. O banquete pode alimentar até doze criaturas. As criaturas que participam são curadas de todas as doenças e venenos, tornam-se imunes a veneno e medo por 24 horas, e seu PV máximo aumenta em 2d10 por 24 horas.",
        "classes": ["Clérigo", "Druida"]
    },
    {
        "id": "visao-da-verdade",
        "name": "Visão da Verdade (True Seeing)",
        "level": 6,
        "school": "Adivinhação",
        "castTime": "1 ação",
        "range": "Toque",
        "components": "V, S, M (unguento para os olhos feito de cogumelos e açafrão no valor de 25 po)",
        "duration": "1 hora",
        "desc": "Esta magia dá à criatura disposta que você tocar a habilidade de ver as coisas como elas realmente são. Pela duração, a criatura tem Visão da Verdade até 36 metros, percebe portas secretas ocultas por magia e pode ver no Plano Etéreo.",
        "classes": ["Bardo", "Bruxo", "Clérigo", "Feiticeiro", "Mago"]
    },

    # --- 7º CÍRCULO ADICIONAIS ---
    {
        "id": "mansao-magnifica-de-mordenkainen",
        "name": "Mansão Magnífica de Mordenkainen (Mordenkainen's Magnificent Mansion)",
        "level": 7,
        "school": "Conjuração",
        "castTime": "1 minuto",
        "range": "90 metros",
        "components": "V, S, M (um portal em miniatura feito de marfim, um pedaço de mármore e uma colher de prata)",
        "duration": "24 horas",
        "desc": "Você conjura uma porta dimensional que leva a um semiplano extradimensional contendo uma luxuosa mansão com até 50 cômodos mobiliados e climatizados, servida por 100 servos quase-reais transparentes. A mansão oferece um banquete de 9 pratos que pode alimentar até 100 pessoas confortavelmente.",
        "classes": ["Bardo", "Mago"]
    },
    {
        "id": "reversao-da-gravidade",
        "name": "Reversão da Gravidade (Reverse Gravity)",
        "level": 7,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "30 metros",
        "components": "V, S, M (um ímã e raspas de ferro)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Esta magia reverte a gravidade em um cilindro de 15 metros de raio e 30 metros de altura centrado em um ponto dentro do alcance. Todas as criaturas e objetos que não estiverem de alguma forma ancorados ao chão caem para cima até o topo da área. Se atingirem um teto ou obstáculo, sofrem dano de queda.",
        "classes": ["Druida", "Feiticeiro", "Mago"]
    },
    {
        "id": "tempestade-de-fogo",
        "name": "Tempestade de Fogo (Fire Storm)",
        "level": 7,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "45 metros",
        "components": "V, S",
        "duration": "Instantânea",
        "desc": "Uma tempestade feita de folhas ardentes de fogo surge no local que você escolher. A área da tempestade consiste em até dez cubos de 3 metros, que você pode organizar como desejar contanto que cada cubo seja adjacente a pelo menos um outro. Cada criatura na área deve fazer salvaguarda de Destreza, sofrendo 7d10 de dano de fogo em falha, ou metade em sucesso.",
        "classes": ["Clérigo", "Druida", "Feiticeiro"]
    },

    # --- 8º CÍRCULO ADICIONAIS ---
    {
        "id": "aura-sagrada",
        "name": "Aura Sagrada (Holy Aura)",
        "level": 8,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "Pessoal",
        "components": "V, S, M (um relicário minúsculo no valor de pelo menos 1.000 po)",
        "duration": "Concentração, até 1 minuto",
        "desc": "Luz divina emana de você e se junta em um raio de 9 metros ao seu redor. Criaturas à sua escolha na área emitem luz fraca em um raio de 1,5 metro e têm vantagem em todas as salvaguardas, e outras criaturas têm desvantagem em jogadas de ataque contra elas pela duração. Se um morto-vivo ou corruptor atingir uma criatura protegida, ele deve fazer salvaguarda de Constituição ou ficará cego!",
        "classes": ["Clérigo"]
    },
    {
        "id": "campo-antimagia",
        "name": "Campo Antimagia (Antimagic Field)",
        "level": 8,
        "school": "Abjuração",
        "castTime": "1 ação",
        "range": "Pessoal (esfera de 3 metros de raio)",
        "components": "V, S, M (um punhado de pó de ferro ou raspas de ferro)",
        "duration": "Concentração, até 1 hora",
        "desc": "Uma esfera invisível de 3 metros de raio de antimagia envolve você. Esta área é divorciada da energia mágica que permeia o multiverso. Dentro da esfera, magias não podem ser conjuradas, criaturas invocadas desaparecem temporariamente e até itens mágicos perdem suas propriedades extraordinárias enquanto permanecerem na esfera.",
        "classes": ["Clérigo", "Mago"]
    },
    {
        "id": "dominar-monstro",
        "name": "Dominar Monstro (Dominate Monster)",
        "level": 8,
        "school": "Encantamento",
        "castTime": "1 ação",
        "range": "18 metros",
        "components": "V, S",
        "duration": "Concentração, até 1 hora",
        "desc": "Você tenta seduzir e controlar qualquer criatura que você possa ver dentro do alcance. Ela deve ser bem-sucedida em uma salvaguarda de Sabedoria ou ficará Enfeitiçada por você pela duração. Se você ou criaturas amigáveis estiverem lutando contra ela, ela tem vantagem na salvaguarda. Você comanda a criatura telepaticamente.",
        "classes": ["Bardo", "Bruxo", "Feiticeiro", "Mago"]
    },
    {
        "id": "explosao-solar",
        "name": "Explosão Solar (Sunburst)",
        "level": 8,
        "school": "Evocação",
        "castTime": "1 ação",
        "range": "45 metros",
        "components": "V, S, M (fogo e um pedaço de pedra-do-sol)",
        "duration": "Instantânea",
        "desc": "Luz solar brilhante brilha em um raio de 18 metros centrado em um ponto que você escolher dentro do alcance. Cada criatura na área deve fazer uma salvaguarda de Constituição. Em falha, uma criatura sofre 12d6 de dano radiante e fica cega por 1 minuto. Mortos-vivos e limos têm desvantagem.",
        "classes": ["Clérigo", "Druida", "Feiticeiro", "Mago"]
    },

    # --- 9º CÍRCULO ADICIONAIS ---
    {
        "id": "metamorfose-verdadeira",
        "name": "Metamorfose Verdadeira (True Polymorph)",
        "level": 9,
        "school": "Transmutação",
        "castTime": "1 ação",
        "range": "9 metros",
        "components": "V, S, M (uma gota de mercúrio, um pouco de goma-arábica e um fiapo de fumaça)",
        "duration": "Concentração, até 1 hora (se mantida a concentração por 1 hora completa, o efeito se torna permanente)",
        "desc": "Escolha uma criatura ou um objeto não mágico que você possa ver dentro do alcance. Você transforma a criatura em uma criatura diferente, a criatura em um objeto, ou o objeto em uma criatura. Se mantiver a concentração durante toda a duração de 1 hora, a transformação se torna permanente até ser dissipada!",
        "classes": ["Bardo", "Bruxo", "Mago"]
    },
    {
        "id": "sexto-sentido",
        "name": "Sexto Sentido (Foresight)",
        "level": 9,
        "school": "Adivinhação",
        "castTime": "1 minuto",
        "range": "Toque",
        "components": "V, S, M (uma pena de beija-flor)",
        "duration": "8 horas",
        "desc": "Você toca uma criatura voluntária e concede a ela a habilidade limitada de ver o futuro imediato. Pela duração, o alvo não pode ser surpreendido e tem vantagem em todas as jogadas de ataque, testes de habilidade e salvaguardas. Adicionalmente, outras criaturas têm desvantagem em jogadas de ataque contra o alvo pela duração.",
        "classes": ["Bardo", "Druida", "Bruxo", "Mago"]
    },
    {
        "id": "tempestade-da-vinganca",
        "name": "Tempestade da Vingança (Storm of Vengeance)",
        "level": 9,
        "school": "Conjuração",
        "castTime": "1 ação",
        "range": "Visão",
        "components": "V, S",
        "duration": "Concentração, até 1 minuto",
        "desc": "Uma nuvem de tempestade gigantesca de 108 metros de raio se forma no céu. Cada rodada em que você mantiver a concentração desencadeia um cataclismo sobrenatural diferente: Rodada 1 trovoadas e ensurdecimento; Rodada 2 chuva ácida (1d6 dano ácido); Rodada 3 seis raios de relâmpago de 10d6 de dano elétrico; Rodada 4 granizo mortal (2d6 concussão + 2d6 frio); Rodadas 5-10 vendavais e frio congelante!",
        "classes": ["Druida"]
    }
]

# Read existing generate_spells.py
with open("generate_spells.py", "r", encoding="utf-8") as f:
    content = f.read()

# Load current spells by executing the array or parsing
import generate_spells
current_spells = generate_spells.spells

existing_ids = {s["id"] for s in current_spells}
added_count = 0
for ns in extra_spells:
    if ns["id"] not in existing_ids:
        current_spells.append(ns)
        added_count += 1

current_spells.sort(key=lambda s: (s["level"], s["name"]))

print(f"Total spells now: {len(current_spells)} (added {added_count})")

doc = {
    "compendium": "Compêndio da Magia (Spells Compendium)",
    "edition": "D&D SRD 5.1 & Regras Canônicas (Creative Commons CC-BY-4.0)",
    "version": "3.5",
    "totalSpells": len(current_spells),
    "attribution": "Biblioteca canônica completa de truques e magias do 1º ao 9º círculo para todas as classes conjuradoras de D&D 5e.",
    "spells": current_spells
}

# Write files
with open("data/spells.json", "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

with open("spells_compendium.json", "w", encoding="utf-8") as f:
    json.dump(doc, f, indent=2, ensure_ascii=False)

# Sync into data/lore.json
if os.path.exists("data/lore.json"):
    with open("data/lore.json", "r", encoding="utf-8") as f:
        lore_data = json.load(f)
    lore_data["spells"] = current_spells
    with open("data/lore.json", "w", encoding="utf-8") as f:
        json.dump(lore_data, f, indent=2, ensure_ascii=False)

print("Saved data/spells.json, spells_compendium.json and updated data/lore.json successfully!")
