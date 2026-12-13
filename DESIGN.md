---
name: "Kit de Provas"
description: "Organização de cobranças, documentos e prazos de telecomunicações."
colors:
  tinta: "#1a1a1a"
  verde: "#2f6b4f"
  ambar: "#b7791f"
  ocre: "#80500c"
  tijolo: "#b23a2e"
  fundo-verde: "#e6f1e9"
  fundo-amarelo: "#fff2d5"
  fundo-vermelho: "#fbece8"
  papel: "#f7f5f0"
  folha: "#fff"
  apoio: "#62615d"
  linha: "#e4e1d9"
  borda-botao: "#aaa79f"
  borda-campo: "#89877f"
  tinta-hover: "#343732"
  papel-hover: "#ebe8e0"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.125rem, 5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  apoio:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  selo:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
  botao:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.35
rounded:
  padrao: "12px"
  selo: "20px"
  marco: "50%"
spacing:
  icone: "8px"
  campo: "12px"
  grupo: "16px"
  margem: "20px"
  bloco: "24px"
  folha: "28px"
components:
  principal:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.folha}"
    typography: "{typography.botao}"
    rounded: "{rounded.padrao}"
    padding: "11px 16px"
  principal-hover:
    backgroundColor: "{colors.tinta-hover}"
  secundario:
    textColor: "{colors.tinta}"
    typography: "{typography.botao}"
    rounded: "{rounded.padrao}"
    padding: "11px 16px"
  secundario-hover:
    backgroundColor: "{colors.papel-hover}"
  livre:
    padding: "8px"
    rounded: "{rounded.padrao}"
  campo:
    backgroundColor: "{colors.folha}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.padrao}"
    padding: "10px 12px"
    typography: "{typography.body}"
  folha:
    backgroundColor: "{colors.folha}"
    rounded: "{rounded.padrao}"
    padding: "{spacing.margem}"
  selo-verde:
    backgroundColor: "{colors.fundo-verde}"
    textColor: "{colors.verde}"
    padding: "4px 10px"
    rounded: "{rounded.selo}"
    typography: "{typography.selo}"
  selo-amarelo:
    backgroundColor: "{colors.fundo-amarelo}"
    textColor: "{colors.ocre}"
    padding: "4px 10px"
    rounded: "{rounded.selo}"
    typography: "{typography.selo}"
  selo-vermelho:
    backgroundColor: "{colors.fundo-vermelho}"
    textColor: "{colors.tijolo}"
    padding: "4px 10px"
    rounded: "{rounded.selo}"
    typography: "{typography.selo}"
  aviso:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.folha}"
    rounded: "{rounded.padrao}"
    padding: "8px 8px 8px 16px"
---

# Kit de Provas

## Overview

**Direção visual** — “Pasta de documentos bem organizada”

O fundo de papel e as folhas brancas separam os registros do caso. A tinta escura destaca a próxima ação. A pessoa consegue conferir o que já reuniu e o que ainda precisa fazer.

As cinco telas mantêm a mesma ordem de leitura no celular e no computador. Títulos com serifa identificam cada assunto. Datas, valores e instruções usam a fonte do aparelho.

- Uma coluna central com margens livres.
- Prazos com texto e cor.
- Controles ao alcance do polegar.

## Colors

### Primary

A tinta preenche a ação principal. O verde identifica o foco, o progresso e os prazos em dia ou cumpridos. Para prazos que vencem em até cinco dias, o selo amarelo usa ocre escuro no texto para preservar o contraste. O vermelho tijolo indica vencimento.

**Leitura do prazo.** Indique a situação por escrito mesmo quando houver uma cor de destaque.

### Neutral

O papel delimita a página. A folha branca agrupa documentos e campos. O cinza de apoio distingue informações complementares. As bordas dos controles são mais escuras que as divisórias.

## Typography

Source Serif 4 em peso 600 identifica a marca, o assunto da tela e as seções. Georgia é a alternativa. A fonte do sistema atende ao texto, aos campos e às ações. Use números tabulares para comparar datas e valores. O texto da reclamação preserva parágrafos, com entrelinha de 1,65 e largura máxima de 70 caracteres (70ch).

## Layout

A coluna central chega a 736 px. Em 390 px, as duas margens de 20 px deixam 350 px úteis. Reserve 16 px entre campos e 24 px entre blocos.

A partir de 640 px, as ações agrupadas passam a mostrar ícone e texto lado a lado. A partir de 700 px, o cabeçalho passa de 72 para 80 px de altura mínima, a folha ganha 28 px de espaço interno e o diálogo fica centralizado.

## Elevation & Depth

Linhas de 1 px e fundos lisos separam as folhas, sem sombras. A barra inferior acompanha a rolagem e respeita a área segura. O aviso aparece sobre a página. Ao abrir um diálogo, o fundo escurece em 40%.

## Shapes

Campos, folhas e botões têm cantos iguais. Selos e diálogos usam curvas maiores (20 px). No celular, o diálogo encosta na base e arredonda apenas os cantos superiores. Os marcos circulares da linha do tempo medem 28 px.

## Components

- **Ações.** O botão principal tem pelo menos 52 px de altura. O secundário tem contorno. A navegação de volta combina seta e texto sem borda.
- **Campos.** O rótulo fica 6 px acima do campo de pelo menos 48 px de altura. O foco usa contorno verde de 3 px afastado 3 px. No aviso escuro, o foco é branco.
- **Estados.** O botão desabilitado usa texto de apoio sobre papel. Ao passar o cursor, a cor de fundo muda em 160 ms. A preferência por movimento reduzido elimina a transição.
- **Linha do tempo.** Cada evento combina um marco, uma data e uma descrição. Uma linha fina conecta os marcos até o último evento.
- **Impressão.** Apenas o dossiê aparece em fundo branco. Cada imagem começa em uma página.

## Do's and Don'ts

### Faça

- Mantenha alvos de toque de pelo menos 44 × 44 px.
- Confira as cinco telas em 390 e 1280 px, inclusive com nomes de arquivo longos.
- Use texto em português brasileiro e deixe o foco de teclado visível.

### Evite

- Evite gradientes, brilho, sombras pesadas e ilustrações genéricas.
- Não substitua ícones por emojis.
- Não apresente uma estimativa como valor garantido.
