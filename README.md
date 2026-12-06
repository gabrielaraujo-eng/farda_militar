# FARDA — versão 3.3

> Simulador de vida militar no Brasil, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/farda_militar)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/farda_militar)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/farda_militar)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/farda_militar)
![Link Checker](https://github.com/gabrielaraujo-eng/farda_militar/actions/workflows/link-checker.yml/badge.svg)

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/farda_militar/">
    <img src="./assets/farda-banner.png" alt="Banner original do FARDA: cena noturna do quartel com recrutas e indicadores de saúde, fadiga e moral do jogo" width="100%" />
  </a>
</p>
<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/farda_militar/">▶ Jogar FARDA 3.3</a></strong></p>

**FARDA 3.3** é a versão narrativa baseada na experiência da 2.2. O jogador atravessa semanas no quartel, encontra situações ilustradas, escolhe como agir e acompanha as consequências nas relações, nos atributos e na trajetória. A 3.3 amplia o conteúdo com novas situações e minigames sem transformar a experiência em uma agenda ou checklist.

## Jogar

- **[Abrir FARDA 3.3 no GitHub Pages](https://gabrielaraujo-eng.github.io/farda_militar/)**

## Conteúdo atual

A FARDA 3.3 preserva as **86 situações originais** da 2.2 e incorpora aproximadamente **160 acontecimentos narrativos** no conjunto:

- situações originais de treino, rotina, folga, cartas, missões e carreira;
- situações novas de rotina militar;
- acontecimentos específicos dos estados brasileiros e do Distrito Federal;
- situações pessoais, familiares e de modo;
- continuidades preparadas para histórias futuras;
- cenas SVG, relações recorrentes e consequências que podem voltar depois.

Os acontecimentos estaduais só aparecem quando o jogador está servindo no estado correspondente. Eles envolvem logística, chuva, calor, fronteira, áreas ribeirinhas, deslocamento, atendimento, trânsito, abrigo e organização local.

## Sistemas de jogo

- Fluxo narrativo direto: cena, situação, escolha e consequência.
- 86 situações originais preservadas da 2.2.
- Situações novas para ampliar a variedade sem mudar a identidade do jogo.
- Minigame de memorização com sequência de números.
- Minigame de logística com seleção e priorização de equipamentos.
- Cinco pessoas fixas no pelotão e relações que evoluem.
- Relatório mensal com resumo e gráfico dos atributos.
- Mapa do Brasil com as missões e deslocamentos registrados na trajetória.
- Tela do pelotão, tutorial, diário, conquistas e finais especiais.
- Responsividade para celular e controles adequados ao toque.

Os minigames aparecem ocasionalmente como momentos especiais. Eles não substituem a narrativa principal e não transformam cada semana em uma lista de tarefas.

## Modos de jogo

| Modo | Proposta |
| --- | --- |
| **Serviço Obrigatório** | Você é incorporado como conscrito, do alistamento ao desligamento, e decide se fica ou vai embora. |
| **Carreira** | Anos de farda: cursos, promoções, transferências e a vida que corre lá fora enquanto você serve. |
| **Realidade** | Monte o personagem com a sua situação familiar e financeira. O que acontece fica. |
| **Vida Difícil** | Sem pai, sem mãe, sem ninguém. O quartel é a única casa disponível, não por escolha, mas por falta de opção. |

## Salvamento e compatibilidade

Os três slots existentes continuam usando as mesmas chaves de `localStorage`. Saves anteriores continuam compatíveis com a base narrativa e recebem os campos necessários para os minigames e os acontecimentos novos sem apagar a trajetória existente.

A versão 3.2.1 foi arquivada em [`versoes-antigas/farda3.2.1/`](./versoes-antigas/farda3.2.1/). A pasta [`versoes-antigas/`](./versoes-antigas/) também possui um README com o histórico de cada versão do FARDA.

## Histórico de versões

- **2.2:** base narrativa com 86 situações, cenas SVG, relações, mapa, relatório, diário, conquistas e finais.
- **3.0 e 3.2.1:** expansões com mais acontecimentos e sistemas experimentais, arquivadas para referência.
- **3.3:** retorno à experiência narrativa da 2.2, com aproximadamente 160 situações e minigames ocasionais.

## Estrutura

```text
.
├── index.html
├── style.css
├── js/
│   ├── data.js
│   ├── game.js
│   └── expansion.js
├── assets/
└── versoes-antigas/
    ├── README.md
    ├── farda1.0/
    ├── farda2.1/
    ├── farda2.2/
    ├── farda3.0/
    └── farda3.2.1/
```

## Créditos

Idealização, design e desenvolvimento:

**Gabriel Lúcio de Araújo**

[GitHub: gabrielaraujo-eng](https://github.com/gabrielaraujo-eng)

## Aviso

Obra de ficção inspirada na realidade do serviço militar brasileiro. Não glorifica a guerra e não representa posição oficial de instituição alguma.
