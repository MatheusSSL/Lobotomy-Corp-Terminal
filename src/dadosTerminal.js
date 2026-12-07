export const ABNORMALITIES_DATA = [
  {
    id: 'O-03-03',
    nome: 'One Sin and Hundreds of Good Deeds',
    risco: 'ZAYIN',
    danoTrabalho: 'WHITE (1 - 2)',
    qliphoth: 'X (Não escapa)',
    peBoxes: 10,
    preferencia: 'Instinto / Insight / Afeição',
    resumo: 'Um crânio flutuante preso a uma cruz por uma coroa de espinhos. Alimenta-se do "mal" que vaza durante conversas humanas.',
    diretriz: 'Ao concluir o trabalho com resultado Bom, recupera a sanidade (SP) do Agente. Se gerar todas as 10 PE-Boxes, cura a mente de todos no departamento.'
  },
  {
    id: 'O-02-56',
    nome: 'Punishing Bird',
    risco: 'TETH',
    danoTrabalho: 'RED (1 - 2)',
    qliphoth: '2',
    peBoxes: 12,
    preferencia: 'Afeição / Insight',
    resumo: 'Um pequeno pássaro branco com uma marca vermelha no peito que acredita ter a missão de punir pecadores.',
    diretriz: 'ATENÇÃO: Quando escapar, NÃO ordene supressão. Se atacado, entra em fúria e devora o Agente instantaneamente. Ignore-o até retornar à cela.'
  },
  {
    id: 'T-01-31',
    nome: 'The Silent Orchestra',
    risco: 'ALEPH',
    danoTrabalho: 'WHITE (7 - 9)',
    qliphoth: '2',
    peBoxes: 30,
    preferencia: 'Apenas Resultado Neutro',
    resumo: 'Um maestro sem rosto acompanhado por uma orquestra que executa uma sinfonia capaz de destruir a sanidade de toda a instalação.',
    diretriz: 'PERIGO EXTREMO: O Contador Qliphoth cai tanto em resultados Ruins quanto em resultados Bons. Mantenha sempre no resultado Neutro.'
  },
  {
    id: 'O-06-20',
    nome: 'Nothing There',
    risco: 'ALEPH',
    danoTrabalho: 'RED (8 - 10)',
    qliphoth: '1',
    peBoxes: 32,
    preferencia: 'Instinto (Agentes Nível V)',
    resumo: 'Uma criatura grotesca feita de carne e órgãos humanos que tenta imitar a fala e a aparência de funcionários mortos.',
    diretriz: 'Nunca envie Agentes com Fortitude ou Justiça abaixo do Nível IV. Em caso de breach, suprima antes que atinja sua terceira forma.'
  }
];

export const EGO_DATA = [
  {
    nome: 'Penitence',
    origem: 'O-03-03 (One Sin)',
    risco: 'ZAYIN',
    arma: 'Maça — Dano WHITE (5 - 7) | Velocidade Normal',
    traje: 'Defesas: RED 0.9 | WHITE 0.8 | BLACK 1.2 | PALE 2.0',
    requisito: 'Nenhum',
    efeito: '5% de chance ao atacar de recuperar 10 de SP do portador.'
  },
  {
    nome: 'Beak',
    origem: 'O-02-56 (Punishing Bird)',
    risco: 'TETH',
    arma: 'Pistola — Dano RED (3 - 4) | Velocidade Muito Rápida',
    traje: 'Defesas: RED 0.8 | WHITE 1.0 | BLACK 1.2 | PALE 2.0',
    requisito: 'Prudência Nível II',
    efeito: 'Alta cadência de disparos de curto alcance.'
  },
  {
    nome: 'Da Capo',
    origem: 'T-01-31 (The Silent Orchestra)',
    risco: 'ALEPH',
    arma: 'Foice — Dano WHITE (12 - 18) | Velocidade Rápida',
    traje: 'Defesas: RED 0.5 | WHITE 0.2 (Imune/Absorve) | BLACK 0.8 | PALE 1.5',
    requisito: 'Agente Nível V // Prudência V // Temperança V',
    efeito: 'Aumenta a velocidade de ataque conforme o combo continua.'
  },
  {
    nome: 'Mimicry',
    origem: 'O-06-20 (Nothing There)',
    risco: 'ALEPH',
    arma: 'Espada Orgânica — Dano RED (20 - 30) | Velocidade Normal',
    traje: 'Defesas: RED 0.2 | WHITE 0.5 | BLACK 0.5 | PALE 1.0',
    requisito: 'Agente Nível V // Fortitude V // Justiça V',
    efeito: 'Ataque especial recupera 25% do dano causado como HP.'
  }
];