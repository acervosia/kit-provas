# BRIEF — Kit de Provas

## Nome
**Kit de Provas** (nome de trabalho; subtítulo: "Cobrança depois do cancelamento").

## Problema
O consumidor cancela internet, celular, TV ou telefone fixo e a operadora continua cobrando. Ele liga várias vezes, recebe protocolos diferentes, perde prints e não sabe quais prazos a operadora já estourou. Sem provas organizadas e sem saber a regra, desiste ou paga.

Por que este caso no MVP (e não os outros três):
- **Mais dor:** telecom é o setor campeão de reclamação por cobrança indevida/contestação no Procon e no Consumidor.gov.br.
- **Regra mais clara e contável em dias:** o RGC da Anatel (Res. 765/2023, em vigor desde 01/09/2025) dá datas objetivas — efeito do cancelamento, 30 dias para responder contestação, devolução em dobro automática se não responder.
- **Prova simples:** protocolo + fatura + print. Não depende de vistoria (Aneel) nem de documentos da apólice (Susep).
- **Canal fechado:** operadora → Anatel Consumidor (exige o protocolo da operadora) → Consumidor.gov.br/Procon.

## Quem usa (e quem paga)
- **Usa:** pessoa física, celular na mão, que cancelou um serviço de telecom e foi cobrada depois.
- **Paga:** o mesmo usuário, uma vez por caso. Texto para a operadora é grátis; o **Kit completo** (textos para Anatel, Consumidor.gov.br e Procon + dossiê para imprimir/compartilhar) custa **R$ 9,90 por caso**, pago por link de Pix ou pelo WhatsApp. Sem cartão, sem assinatura.

## Regras legais que o app usa (fonte de verdade do motor de prazos)
Todas em dias **corridos**, salvo quando diz "úteis".

| # | Regra | Base legal | Como o app usa |
|---|---|---|---|
| R1 | Cancelamento feito **com atendente** produz efeito imediato; é vedado cobrar serviço prestado depois do pedido | RGC (Res. Anatel 765/2023), art. 83 e parágrafo único | Data de efeito = data do pedido |
| R2 | Cancelamento **sem atendente** (app, site, menu automático) produz efeito em **2 dias úteis**; consumidor paga só o que usou nesse período | RGC, art. 84 | Data de efeito = pedido + 2 dias úteis (pular sáb/dom e feriados nacionais) |
| R3 | Cobrança pós-paga é proporcional ao uso até a rescisão | RGC, art. 58 | Tudo que for período após a data de efeito é indevido |
| R4 | Comprovante do pedido de rescisão: envio em até **7 dias** (pós-pago), por e-mail ou correspondência, à escolha do consumidor | RGC, arts. 76 e 85 | Prazo "comprovante de cancelamento" |
| R5 | Protocolo de todo atendimento, enviado em até **1 dia** pelo meio escolhido | RGC, art. 9º | Lembrete para pedir/registrar protocolo |
| R6 | Prazo para **contestar** cobrança: **3 anos** da data da cobrança. Valor contestado e não pago fica suspenso; operadora emite nova fatura sem ele | RGC, art. 60 | Aviso se a cobrança passar de 3 anos; orientação "não pague o valor contestado" |
| R7 | Operadora tem **30 dias** da contestação para responder; contestação suspende prazos de corte do serviço | RGC, art. 61, § 1º | Prazo principal da linha do tempo |
| R8 | Se procedente **ou se não responder em 30 dias**: cancela a cobrança (não pago) ou devolve automaticamente (pago) | RGC, art. 62 | Quando R7 vence sem resposta → status "Prazo vencido: devolução automática devida" |
| R9 | Valor pago indevidamente volta **em dobro**, com correção e juros de 1% ao mês | RGC, art. 64; CDC (Lei 8.078/1990), art. 42, parágrafo único | Calculadora: "você pode ter direito a cerca de R$ X" (estimativa, sem correção) |
| R10 | Forma da devolução: abatimento na próxima fatura (pós-pago) ou em até **30 dias** se for por banco | RGC, art. 65, I e III | Prazo "devolução" depois de R8 |
| R11 | Anatel só aceita reclamação com **protocolo da operadora**; operadora tem **10 dias corridos** para responder lá | Anatel Consumidor (gov.br/anatel) | Destino "Anatel" fica bloqueado sem protocolo; prazo de 10 dias |
| R12 | Consumidor.gov.br: empresa tem **10 dias** para responder; consumidor tem **20 dias** para avaliar | Senacon/MJSP (boletins oficiais) | Prazos quando o usuário marca "registrei no Consumidor.gov.br" |

Texto padrão de rodapé (curto, sem assustar): "Prazos calculados pelo RGC da Anatel (Res. 765/2023) e pelo CDC. Confira as datas dos seus documentos."

## Fluxo principal
1. **Meus casos** → toca em "Novo caso".
2. **Novo caso** (uma pergunta por tela, respostas em botões): operadora → serviço → data do pedido de cancelamento → como cancelou (com atendente / sem atendente) → protocolo do cancelamento → cobranças depois do cancelamento (mês, valor, já pagou?) → já contestou? (data + protocolo).
3. **Provas**: anexa foto/print/PDF (fatura, comprovante de pagamento, e-mail de cancelamento, print do app da operadora) e marca o tipo de cada uma.
4. **Linha do tempo**: o app monta os eventos com datas e os prazos legais (R1–R12), mostra o que está "no prazo", "vence em X dias" ou "venceu", e um cartão **Próximo passo**.
5. **Reclamação pronta**: escolhe o destino (Operadora/Ouvidoria, Anatel, Consumidor.gov.br, Procon), a IA escreve o texto com fatos, datas, protocolos e artigos; o usuário copia, compartilha ou abre o site do órgão. Destinos além da operadora exigem o Kit completo (Pix/WhatsApp).

## Telas (máx. 5)
1. **Meus casos** — lista de cards (operadora + serviço, valor em disputa, selo de prazo). Estado vazio com uma frase e o botão "Novo caso". Ref.: `referencias/07-lista-casos-alan.jpg`.
2. **Novo caso** — perguntas uma por vez, opções em lista de botões grandes, barra de progresso fina, voltar sem perder resposta. Ref.: `referencias/01-registrar-lemonade-o-que-aconteceu.jpg`.
3. **Provas** — lista de anexos com miniatura, tipo e data; botão "Adicionar prova" abre folha com Câmera / Galeria / Arquivo; remover com confirmação. Ref.: `referencias/02-provas-alan-adicionar.jpg` e `03-provas-alan-lista-documentos.jpg`.
4. **Linha do tempo do caso** — linha vertical com eventos (feitos, em curso, futuros/estimados), cada um com data e artigo em texto pequeno; provas aparecem dentro do evento a que pertencem; cartão "Próximo passo" no topo; botão "Adicionar ao calendário" (.ics) nos prazos. Ref.: `referencias/04-linha-do-tempo-alan.jpg` (principal) e `05-linha-do-tempo-toogoodtogo-prazo.jpg` (data estimada com ícone de informação).
5. **Reclamação pronta** — seletor de destino no topo, texto limpo em "folha", barra inferior com Copiar / Compartilhar / Abrir site; lista "Anexe estas provas"; bloqueio do Kit completo com botão Pix e botão WhatsApp. Ref.: `referencias/06-reclamacao-amie-texto.jpg`.

## Direção visual (proposta — Fernando refina)
- Sensação de "pasta de documentos bem organizada", não de app de IA. Nada de gradiente, roxo, brilho, emoji ou ilustração genérica.
- Fundo papel (#F7F5F0), texto tinta (#1A1A1A), cinza de apoio (#6B6B6B), linhas finas (#E4E1D9).
- Uma cor de estado por vez: verde-escuro (#2F6B4F) = no prazo/cumprido; âmbar (#B7791F) = vence em até 5 dias; vermelho-tijolo (#B23A2E) = venceu.
- Títulos em serif (Source Serif 4), texto em sans do sistema. Números e datas com `font-variant-numeric: tabular-nums`.
- Cantos 12px, sem sombra pesada (no máximo 1px de borda). Botão principal tinta preenchida; secundário com borda.
- Toque mínimo 44px; tudo cabe em 390px sem corte.

## O que a IA faz
- **Só uma coisa:** escrever a reclamação a partir dos dados estruturados do caso (operadora, datas, protocolos, valores, prazos vencidos, lista de provas) no tom certo para cada destino. Tem que citar datas e protocolos exatos e os artigos que o motor de prazos marcou — nunca inventar fato, artigo ou número.
- **Quem calcula prazo não é a IA:** é código puro e testado (`src/regras/`).
- Chamada só por função no servidor (`/api/gerar-reclamacao`, função da Vercel). Chave nunca no front.
- Provedor compatível com a API da OpenAI (padrão sugerido: Groq, que tem plano grátis), configurado por `IA_API_KEY`, `IA_URL_BASE`, `IA_MODELO`.
- **Sem chave configurada:** o app usa um modelo de texto pronto preenchido com os dados (// MOCK) e continua funcionando.
- Envia só texto; fotos e PDFs nunca saem do aparelho.

## Dados/integrações
- **Casos e provas:** no próprio aparelho, IndexedDB (fotos não cabem no localStorage). Sem login, sem banco.
- **Exportar/importar backup:** um arquivo `.json` (com as provas em base64) para não perder ao trocar de celular.
- **IA:** função `/api/gerar-reclamacao` (real se houver chave; // MOCK sem chave).
- **Pagamento:** link de Pix (`VITE_LINK_PIX`) e WhatsApp (`VITE_WHATSAPP`, com mensagem pronta contendo o código do caso). Desbloqueio por código digitado — // MOCK: códigos válidos em lista fixa no código, até existir back-end.
- **Avisos de prazo:** dentro do app ao abrir + arquivo `.ics` para o calendário do celular. Push real fica para depois.
- **Feriados nacionais** para R2: lista fixa 2026–2027 no código (// MOCK até ter fonte oficial automatizada).
- **Lista de operadoras:** Vivo, Claro, TIM, Oi, "Outra (digitar)". Links oficiais: gov.br/anatel/pt-br/consumidor/reclamacao, consumidor.gov.br, procon do estado (campo livre).

## Fora do escopo
- Os outros três casos (dano elétrico/Aneel, entrega não recebida, sinistro/Susep) → `PROXIMOS-PASSOS.md`.
- Guardar nota fiscal e avisar garantia (Novoto, VERIFICA, Rulo já fazem).
- Login, perfil, configurações, conta na nuvem, sincronização.
- Enviar a reclamação automaticamente para o órgão (o usuário cola e envia).
- Notificação push, leitura automática de fatura por foto (OCR).
- Cartão de crédito, assinatura, gateway.

## Referências
Prints em `referencias/` (detalhes em `referencias/LEIAME.md`). Um app principal por fluxo:
- Registrar caso → **Lemonade** (uma pergunta por tela).
- Anexar provas → **Alan** (folha Câmera/Galeria/Arquivo + lista de documentos com tipo).
- Linha do tempo → **Alan** (principal) + **Too Good To Go** (data estimada de prazo).
- Reclamação pronta → **Amie** (texto limpo + barra de ações embaixo).
- Lista de casos → **Alan** (itens com selo de status).
Pegar a **estrutura**, não as cores nem a marca de nenhum deles.

## Como vamos validar
- Publicar na Vercel e mandar o link para 15–20 pessoas que tiveram cobrança após cancelar (grupos de WhatsApp de bairro, comentários de reclamação de operadora).
- Sucesso em 2 semanas: **10 casos criados**, **5 reclamações copiadas/compartilhadas** e **pelo menos 2 Kits pagos** no Pix.
- Contar sem rastreador de terceiros: cada caso gera um código curto; quem paga manda o código no WhatsApp.
- Perguntar a quem usou: "a operadora devolveu?" e "em quantos dias?".

## Próximos casos (copiar para PROXIMOS-PASSOS.md)
1. **Aparelho queimado por queda de luz (Aneel, REN 1.000/2021, arts. 599 e seguintes):** pedido em até 5 anos do dano (art. 602); se pedir em até 90 dias, a distribuidora não pode exigir nota fiscal; vistoria em até 10 dias (1 dia útil para geladeira/freezer/remédio); resposta em 15 dias (pedido em até 90 dias) ou 30 dias (depois disso); pagamento/conserto em até 20 dias após a resposta. Canal: distribuidora → ouvidoria → Aneel.
2. **Seguradora estourando os 30 dias (Susep, Circular 621/2021):** 30 dias para regular o sinistro contados da entrega de toda a documentação; pedir documento extra suspende, mas não reinicia o prazo; liquidação pode somar mais 30 dias. Canal: seguradora → ouvidoria → Consumidor.gov.br/Susep.
3. **Pedido "entregue" que não chegou (CDC arts. 18, 30, 35; Decreto 7.962/2013):** não há prazo fixo em lei — vale o prazo prometido na oferta; consumidor escolhe cumprimento forçado, outro produto ou dinheiro de volta (art. 35). Provas: rastreio, print do "entregue", conversa com a loja. Canal: loja/marketplace → Consumidor.gov.br → Procon.
4. Push de prazos, OCR de fatura, backup na nuvem, outros setores (bancos, aéreas).
