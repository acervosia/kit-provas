# Kit de Provas — mapa

- [ESTADO.md](ESTADO.md) — ponto de retomada do projeto.
- [PROMPT-CODEX.md](PROMPT-CODEX.md) — instruções de construção, verificação e entrega.
- [PLAN.md](PLAN.md) — etapas do MVP e meta de validação.
- [DECISOES.md](DECISOES.md) — origem do plano e ajustes de preparação.
- [BRIEF.md](BRIEF.md) — escopo aprovado, telas e critérios de validação.
- [MAPA.md](MAPA.md) — índice da pasta.
- `.gitignore` — arquivos excluídos do Git.
- [referencias/](referencias/) — material visual do projeto.

## Referências

- [01-registrar-lemonade-o-que-aconteceu.jpg](referencias/01-registrar-lemonade-o-que-aconteceu.jpg) — Registro por perguntas.
- [02-provas-alan-adicionar.jpg](referencias/02-provas-alan-adicionar.jpg) — Adicionar provas.
- [03-provas-alan-lista-documentos.jpg](referencias/03-provas-alan-lista-documentos.jpg) — Listar documentos.
- [04-linha-do-tempo-alan.jpg](referencias/04-linha-do-tempo-alan.jpg) — Linha do tempo.
- [05-linha-do-tempo-toogoodtogo-prazo.jpg](referencias/05-linha-do-tempo-toogoodtogo-prazo.jpg) — Indicação do prazo.
- [06-reclamacao-amie-texto.jpg](referencias/06-reclamacao-amie-texto.jpg) — Texto da reclamação.
- [07-lista-casos-alan.jpg](referencias/07-lista-casos-alan.jpg) — Lista de casos.
- [LEIAME.md](referencias/LEIAME.md) — Guia de uso das referências.
- referencias/visual-mobbin.webp — referência visual Shop, mantida localmente.

## Uso e decisões

- README.md — instalação, variáveis, testes e importação.
- ENTREGA.md — resultado, conferência e publicação.
- PROXIMOS-PASSOS.md — próximos setores e ideias adiadas.
- PRODUCT.md — público, uso e princípios do produto.
- DESIGN.md — tipografia, cores e convenções da interface.
- .impeccable/ — documentação do sistema visual.
- .impeccable/design.json — componentes e limites de tela.
- referencias/ADAPTACAO.md — decisões de cada tela com base nos prints.

## Aplicativo

- package.json — dependências e comandos npm.
- package-lock.json — versões fixadas pelo npm.
- tsconfig.json — checagem estrita de tipos.
- vite.config.ts — React, Tailwind, instalação e cache offline.
- vercel.json — redirecionamento da aplicação fora da API.
- .env.example — configuração privada e variáveis públicas vazias.
- index.html — entrada em português.
- public/ — recursos da instalação.
- public/pasta-192.png — ícone pequeno.
- public/pasta-512.png — ícone grande.
- public/pasta-arquivo.svg — ilustração original para o arquivo vazio.
- api/ — código exclusivo do servidor.
- api/gerar-reclamacao.ts — valida o texto e chama a IA quando configurada.
- src/ — interface e regras usadas no aparelho.
- src/inicio.tsx — navegação, abertura e gravação.
- src/dados/ — modelos e arquivos locais.
- src/dados/caso.ts — tipos, validação dos registros e valores iniciais.
- src/dados/banco.ts — IndexedDB, backup, downloads e calendário.
- src/regras/ — motor independente da interface.
- src/regras/datas.ts — datas, moeda, estados e feriados.
- src/regras/prazos.ts — R1 a R12 com referências legais.
- src/regras/analisar.ts — eventos, provas agrupadas, cálculo por parcela e próximo passo.
- src/ia/ — montagem do texto.
- src/ia/texto.ts — fatos, modelo local e destinos.
- src/ia/prompts/ — instruções do provedor.
- src/ia/prompts/reclamacao.ts — limites da redação no servidor.
- src/estilo/ — apresentação.
- src/estilo/tokens.css — paleta, fontes, foco e controles.
- src/estilo/base.css — estrutura, cabeçalho, botões e folhas.
- src/estilo/detalhes.css — progresso, eventos e impressão.
- src/estilo/fichas.css — composição das cinco telas, lista, cadastro, provas, rastreio e carta.
- src/componentes/ — controles reutilizáveis e blocos internos.
- src/componentes/Base.tsx — campos, botões, aviso, navegação e modal.
- src/componentes/Cobrancas.tsx — datas, valores e pagamentos.
- src/componentes/Andamento.tsx — protocolos, respostas, canais e encerramento.
- src/componentes/Kit.tsx — Pix, WhatsApp e liberação de teste.
- src/componentes/Dossie.tsx — impressão e compartilhamento autorizado.
- src/telas/ — as cinco telas.
- src/telas/MeusCasos.tsx — lista, estado vazio e backup.
- src/telas/NovoCaso.tsx — cadastro e edição por perguntas.
- src/telas/Provas.tsx — câmera, galeria, arquivos e classificação.
- src/telas/LinhaDoTempo.tsx — orientação, eventos, documentos e prazos.
- src/telas/Reclamacao.tsx — destino, texto local ou ajustado e ações.

## Verificação

- testes/ — testes automatizados do Vitest.
- testes/prazos.test.ts — regras e cores dos prazos.
- testes/fluxo.test.ts — exemplo, provas com várias cobranças, segurança do texto, API e validação de dados.
- scripts/ — verificação no navegador.
- scripts/conferir.mjs — cenário Vivo, capturas, dimensões, acessibilidade e console.
- scripts/estados.mjs — backup, exportação, kit, canais e uso offline.
- entrega/ — evidências do teste com dados fictícios.
- entrega/prints/ — capturas finais das cinco telas e registro do estado vazio.
- entrega/prints/meus-casos-vazio-320.png — arquivo vazio em 320 px.
- entrega/prints/meus-casos-vazio-390.png — arquivo vazio em 390 px.
- entrega/prints/meus-casos-vazio-1280.png — arquivo vazio em 1280 px.
- entrega/prints/meus-casos-320.png — lista em 320 px.
- entrega/prints/novo-caso-320.png — pergunta de serviço em 320 px.
- entrega/prints/provas-320.png — três documentos em 320 px.
- entrega/prints/linha-do-tempo-320.png — prazos e estimativa em 320 px.
- entrega/prints/reclamacao-320.png — texto para a operadora em 320 px.
- entrega/prints/meus-casos-390.png — lista em 390 px.
- entrega/prints/meus-casos-1280.png — lista em 1280 px.
- entrega/prints/novo-caso-390.png — pergunta de serviço em 390 px.
- entrega/prints/novo-caso-1280.png — pergunta de serviço em 1280 px.
- entrega/prints/provas-390.png — três documentos em 390 px.
- entrega/prints/provas-1280.png — três documentos em 1280 px.
- entrega/prints/linha-do-tempo-390.png — prazos e estimativa em 390 px.
- entrega/prints/linha-do-tempo-1280.png — prazos e estimativa em 1280 px.
- entrega/prints/linha-do-tempo-provas-agrupadas-390.png — recibo agrupado no caso em 390 px.
- entrega/prints/linha-do-tempo-provas-agrupadas-1280.png — recibo agrupado no caso em 1280 px.
- entrega/prints/reclamacao-390.png — texto para a operadora em 390 px.
- entrega/prints/reclamacao-1280.png — texto para a operadora em 1280 px.

- entrega/prints/vercel-390.png e vercel-1280.png — entrada publicada no celular e no computador.
