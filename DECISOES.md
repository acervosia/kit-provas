# Kit de Provas — decisões de preparação

## 13 de dezembro de 2026

- O [briefing](BRIEF.md) e as referências da versão `e76ab36` permanecem como base aprovada. O plano organiza o trabalho pendente em uma lista de tarefas.
- O [prompt](PROMPT-CODEX.md) veio da conversa “MVP Kit de Provas do Consumidor” no Claude. A conversa “Ideias de apps com IA” atualizou a etapa de publicação depois que o repositório foi criado.
- Usar somente [acervosia/kit-provas](https://github.com/acervosia/kit-provas). O Git local já acessa a branch `main` pelo remoto `origin`. O repositório já é público.
- Iniciar pelo Codex em Worktree a partir da `main` local para incluir a preparação sem alterar a pasta original durante a construção. Executar um MVP por vez para poupar memória.
- A construção, os testes e a publicação estão previstos para a execução do prompt. Nenhuma integração foi ativada nesta etapa.

## Implementação

- Aplicamos o briefing aprovado diretamente, sem novo questionário. As sete referências já cobriam todas as interações. A análise por tela está em referencias/ADAPTACAO.md.
- O contexto do Context7 foi consultado pela API para vite-plugin-pwa, idb e funções da Vercel em Vite.
- Um caso reúne até 24 cobranças da mesma contestação. A data completa da cobrança define mês e limite de 3 anos. A data de início da parcela em disputa separa consumo anterior. Informe só o valor posterior à rescisão.
- Usamos centavos inteiros. O dobro inclui apenas valores pagos, posteriores e dentro do prazo. A estimativa não soma juros nem correção. A cobrança não paga segue pedido de cancelamento.
- Os sete dias do comprovante pós-pago contam do efeito da rescisão. O protocolo conta de cada contato. Prazos contam a partir do dia seguinte, vencidos após a data limite. Em 29/02 o aniversário sem dia equivalente usa 28/02.
- O prazo bancário começa com o aceite ou fim dos 30 dias sem resposta. Na avaliação do Consumidor.gov.br usamos a resposta efetiva. Sem data, o contador de avaliação aguarda.
- Atualizar andamento reúne protocolos, respostas, registros e encerramento, sem nova tela. A lista prioriza a resposta à contestação. Fotos e PDFs são gravados em base64 para simplificar o backup. Restauração valida tudo e pede confirmação para substituir códigos repetidos.
- Padrão local por privacidade. A pedido do usuário, a IA redige a abertura e o fechamento. O app intercala o corpo imutável com fatos, números, artigos e pedidos para preservar o cálculo. Os nomes de arquivo não são enviados.
- O código do caso identifica o pagamento manual. O código de liberação é de demonstração. Sem variáveis públicas, os canais comerciais informam indisponibilidade. O dossiê impresso inclui fotos e lista PDFs. Sem compartilhamento nativo, baixa o texto e orienta anexar os arquivos.
- O âmbar de texto foi escurecido para legibilidade. A coluna de leitura tem até 736 px. A família Source Serif 4 é local. Abaixo de 640 px os ícones ficam acima das ações de texto.
- Testes usam uma janela por vez, dados fictícios e relógio em 13/12/2026. A captura de página inteira coloca a barra no fim para reproduzir a leitura sem esconder conteúdo. O lock do npm é JSON compacto.
- Nenhuma implantação ou mensagem automática. Commits novos usam o endereço noreply do projeto.

- A agenda oferece primeiro prazos ativos. Para incluir anteriores, use o botão no final da linha do tempo.
- A validação usa Zod 4.6.7. O build filtra dois avisos de comentários explicativos dessa biblioteca.
- As verificações automatizadas usam o Edge em modo invisível, aberto pelo próprio script e encerrado ao concluir.

- Com várias cobranças no mesmo caso, a linha do tempo agrupa faturas e recibos. A ordem de envio não indica a cobrança a que cada arquivo pertence. Os backups mantêm o formato existente.

## Redesign de 14/12/2026

- Usamos somente Shop como referência visual do redesign. A linha de rastreio conecta os eventos e dá destaque às pendências. A ordem dos eventos e as regras do caso seguem o funcionamento existente.
- A pasta e o ícone foram desenhados para o Kit de Provas. Newsreader é servida pelo próprio app e incluída no cache offline. O corpo da carta mantém Source Serif 4.
- A lista usa fichas em sequência, com o botão Novo caso visível mesmo quando vazia. As provas têm índice de arquivos. Em telas largas, a linha do tempo separa próximos passos e histórico, e a carta separa texto e anexos.
- As capturas `vercel-*.png` registram a interface já publicada. As demais capturas novas documentam a revisão local.

## Fontes consultadas

- [RGC da Anatel, anexo à Resolução 765](https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765)
- [CDC, art. 42, inclusive a ressalva de engano justificável](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)
- [Anatel Consumidor](https://www.gov.br/pt-br/servicos/atendimento-ao-consumidor)
- [Consumidor.gov.br](https://consumidor.gov.br/pages/conteudo/publico/1)
- [Feriados de 2026](https://www.gov.br/gestao/pt-br/assuntos/noticias/2025/dezembro/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026/)

## Publicação de 14/12/2026

A prévia usa o domínio público da Vercel com pedido de não indexação. Envio manual do app, sem referências locais, documentos de teste ou segredos. Os campos têm contraste reforçado e espaço para o foco do teclado. Não houve configuração de IA paga ou cobrança.
