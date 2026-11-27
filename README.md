# FARDA

> Simulador de vida militar no Brasil, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/farda_militar/">
    <img src="./assets/farda-banner.png" alt="Banner original do FARDA: cena noturna do quartel com recrutas e indicadores de saúde, fadiga e moral do jogo" width="100%" />
  </a>
</p>
<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/farda_militar/">▶ Jogar FARDA</a></strong></p>

**FARDA** é um jogo de escolhas em que cada semana de serviço cobra uma decisão. Saúde, fadiga, moral, estresse, pelotão, disciplina, família e dinheiro mudam conforme o que você responde, e a história vai sendo escrita no diário do personagem.

## Jogar

- **[Abrir FARDA no GitHub Pages](https://gabrielaraujo-eng.github.io/farda_militar/)**

## Modos

| Modo | Proposta |
| --- | --- |
| **Serviço Obrigatório** | Você é incorporado como conscrito, do alistamento ao desligamento, e decide se fica ou vai embora. |
| **Carreira** | Anos de farda: cursos, promoções, transferências e a vida que corre lá fora enquanto você serve. |
| **Realidade** | Monte o personagem com a sua situação (renda, família, dívidas). O que acontece, fica. |
| **Vida Difícil** | Sem pai, sem mãe, sem ninguém. O quartel é a única casa, não por gosto, mas por falta de escolha. |

## Como funciona

- Cada semana apresenta uma situação com duas ou três escolhas, e cada escolha altera os atributos do personagem.
- A versão expandida oferece 56 situações com cenas SVG próprias, incluindo operações de apoio e missões de fronteira, além de oito rotas especiais de finais condicionadas à trajetória.
- O soldo cai a cada quatro semanas, com descontos conforme dívidas e família.
- Fadiga acumulada cobra a saúde, e estresse no limite encerra a história.
- A cada ano de serviço aparece a decisão de continuar servindo ou dar baixa.
- Há conquistas, três espaços de salvamento e um diário com tudo o que aconteceu.
- O progresso fica no `localStorage` do navegador; a tela **Salvar e importar** gera um código para levar o personagem a outro aparelho.

## Rodar localmente

O projeto é estático, sem build e sem dependências:

```bash
python3 -m http.server 8000
```

Depois abra <http://localhost:8000>.

## Estrutura

```text
.
├── index.html      # página do jogo
├── style.css       # estilos da interface
├── js/data.js      # eventos, escolhas e efeitos
├── js/game.js      # telas, regras e salvamento
└── README.md
```

## Aviso

Obra de ficção inspirada na realidade do serviço militar brasileiro. Não glorifica a guerra e não representa posição oficial de instituição alguma.
