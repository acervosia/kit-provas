---
name: "Kit de Provas"
description: "Arquivo de cobranças, prazos e provas de telecomunicações."
colors:
  tinta: "#191917"
  vermelhao: "#b2281b"
  vermelhao-escuro: "#892013"
  fundo-vermelho: "#f9e7e2"
  papel: "#f3f3f1"
  folha: "#ffffff"
  apoio: "#565650"
  linha: "#d2d2cc"
  fundo: "#e8e8e3"
  verde: "#34594a"
  ocre: "#76520f"
typography:
  display:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "clamp(2.65rem, 6.4vw, 5.2rem)"
    fontWeight: 580
    lineHeight: 1.03
    letterSpacing: "-0.047em"
  corpo:
    fontFamily: "system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  carta:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.025rem"
    fontWeight: 400
    lineHeight: 1.72
rounded:
  campo: "4px"
components:
  botao-principal:
    backgroundColor: "{colors.vermelhao}"
    textColor: "{colors.folha}"
    rounded: "{rounded.campo}"
    height: "50px"
---

# Identidade visual

## Overview
A interface organiza cobranças como fichas de um arquivo. Abas identificam o conteúdo, linhas separam os campos e a pasta original marca o estado vazio. Cada tela oferece uma ação principal compatível com a etapa do caso.

## Colors
Tinta e papel formam a base. Vermelhão identifica ações principais, alertas e etapas vencidas. Verde e ocre têm função de estado e aparecem com texto explicativo. As folhas brancas ajudam a separar o histórico, os anexos e a carta do fundo cinza.

## Typography
Newsreader acentua títulos e valores. A carta usa serifa com entrelinha aberta. A fonte do sistema mantém legíveis os formulários e as ações. Códigos e datas discretas usam fonte de largura fixa.

## Layout
A criação de caso aparece antes do índice de fichas. O cadastro põe a pergunta e as respostas lado a lado no computador. As provas têm um índice próprio. Na linha do tempo, a pendência e o histórico ganham colunas em telas largas. Na reclamação, o texto tem uma coluna de leitura ao lado dos canais e anexos. Em telas estreitas, esses elementos voltam a uma coluna.

## Shapes
Bordas finas e cantos curtos nas fichas. Os selos usam barra lateral e texto. O histórico tem uma linha contínua e pontos circulares.

## Components
Botões principais em vermelhão. Ações secundárias em tinta. Cada campo tem rótulo. Os controles têm foco visível e ao menos 44 px para o toque. As ações de conclusão ficam disponíveis no rodapé de Provas, Linha do tempo e Reclamação.
