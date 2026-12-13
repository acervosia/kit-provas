$mvp

Continue apenas no projeto Kit de Provas (acervosia/kit-provas), na Worktree deste repositório. Leia MAPA.md e ESTADO.md antes do BRIEF.md. Preserve o briefing e as referências. PLAN.md, MAPA.md, ESTADO.md e DECISOES.md já existem. Atualize-os ao avançar, sem recomeçar o planejamento.

Tarefa: construir o MVP "Kit de Provas" (cobrança depois do cancelamento de telecom) do zero, publicar no GitHub e deixar pronto para importar na Vercel.

LEIA PRIMEIRO (fonte de verdade, nesta ordem):
1. BRIEF.md — escopo, regras legais R1–R12, telas, direção visual, o que é MOCK.
2. referencias/LEIAME.md e os 7 prints em referencias/ — siga a ESTRUTURA das telas; não copie cores, textos nem marca.
Plano já aprovado pelo arquiteto; não refaça brainstorm. Nunca pare para perguntar: em dúvida, escolha a opção mais simples, registre em DECISOES.md e siga.

STACK (obrigatório)
- Vite + React + TypeScript (strict) + Tailwind. PWA mobile-first com vite-plugin-pwa (manifest pt-BR, ícone simples, funciona offline).
- Dados só no aparelho: IndexedDB (use idb ou idb-keyval) para casos e provas (fotos/PDF). Sem login, sem banco, sem Supabase.
- IA só por função no servidor da Vercel: api/gerar-reclamacao.ts. Provedor compatível com a API da OpenAI via fetch, configurado por IA_API_KEY, IA_URL_BASE, IA_MODELO (padrão sugerido: Groq). NUNCA chave no front nem prefixo VITE_ em chave. Sem chave → texto por modelo pronto preenchido com os dados do caso, marcado // MOCK. Envie só texto; fotos nunca saem do aparelho.
- .env.example documentando: IA_API_KEY, IA_URL_BASE, IA_MODELO, VITE_LINK_PIX, VITE_WHATSAPP. .env no .gitignore.
- vercel.json com rewrite de SPA que não pegue /api.
- use context7 para vite-plugin-pwa, idb e funções da Vercel com Vite.

REGRAS DE CÓDIGO
- Todo arquivo com menos de 200 linhas. Nomes de arquivos, pastas, componentes e funções em português (ex.: src/telas/LinhaDoTempo.tsx, src/regras/calcularPrazos.ts).
- Tudo que for simulado leva comentário // MOCK: <o que falta para ser real> (códigos de desbloqueio, feriados fixos, texto sem chave).
- Motor de prazos em src/regras/: funções puras, sem React, uma regra por função, citando o artigo em comentário. Implemente R1–R12 exatamente como no BRIEF (dias corridos; "2 dias úteis" pula sáb/dom e feriados nacionais 2026–2027). Escreva testes com Vitest cobrindo cada regra, incluindo: cancelamento com atendente vs. sem atendente numa sexta-feira e véspera de feriado; contestação vencida sem resposta → devolução devida; cálculo do dobro.
- A IA nunca calcula prazo nem inventa artigo: o prompt dela recebe os fatos e os artigos já marcados pelo motor e é instruído a não acrescentar nada.

TELAS (exatamente 5, conforme o BRIEF)
1. Meus casos  2. Novo caso (uma pergunta por tela)  3. Provas  4. Linha do tempo do caso  5. Reclamação pronta.
- Reclamação: destino "Operadora/Ouvidoria" grátis; Anatel, Consumidor.gov.br e Procon pedem o "Kit completo R$ 9,90" → botões Pix (VITE_LINK_PIX) e WhatsApp (VITE_WHATSAPP com mensagem pronta e código curto do caso) + campo para digitar código de desbloqueio (// MOCK lista fixa). Anatel bloqueado sem protocolo da operadora (R11).
- Linha do tempo: botão "Adicionar ao calendário" gera .ics por prazo. Exportar/importar backup .json no rodapé de Meus casos (não é tela nova).
- Visual: siga "Direção visual" do BRIEF (paleta, serif nos títulos, tabular-nums, toque ≥ 44px, sem gradiente/roxo/emoji/sombra pesada). Ao fim de cada tela rode $impeccable polish; no fim do projeto rode $impeccable audit e corrija o que for alto.

DOCUMENTOS DO PROJETO (criar e manter)
- PLAN.md: tarefas pequenas na ordem; marque [x] ao concluir cada uma.
- MAPA.md: na raiz, cada pasta e arquivo com uma linha do que faz (para a próxima IA ir direto ao ponto).
- DECISOES.md: toda escolha que não estava no BRIEF, com o motivo.
- PROXIMOS-PASSOS.md: copie a seção "Próximos casos" do BRIEF e acrescente o que ficou de fora.
- README.md curto: rodar local, variáveis, deploy.

CONFERÊNCIA (antes de dizer que terminou)
- npm run build e npm test passando sem erro nem aviso de TypeScript.
- Crie um caso de exemplo completo (Vivo, internet, cancelado sem atendente, R$ 129,90 cobrado depois, contestado há 35 dias sem resposta, 3 provas) e confira as 5 telas em 390px e 1280px. Pode usar Playwright só para isso (script npm run prints). Salve os prints em entrega/prints/ com nome <tela>-<largura>.png. Nada pode ficar cortado, sobreposto ou com rolagem lateral; corrija e tire de novo.
- Confira que a linha do tempo do exemplo mostra: efeito do cancelamento em 2 dias úteis, prazo de 30 dias da contestação VENCIDO e devolução em dobro devida (R$ 259,80 estimado).

GITHUB E VERCEL (último passo)
- Faça commits pequenos com mensagens em português.
- O repositório acervosia/kit-provas já existe. Confira o origin, preserve a visibilidade e use o histórico atual. Não crie repositório, remoto ou projeto paralelo.
- Ao concluir o MVP e os testes, confira que não há .env, segredos ou dados pessoais no envio. Para a publicação autorizada, use git push origin HEAD:main sem forçar. Se houver divergência ou faltar acesso, mantenha os commits locais e registre a pendência e os próximos passos em ENTREGA.md.
- No fim, escreva ENTREGA.md e me responda com: o que foi feito, link do repositório, o que é MOCK, e o passo a passo para importar na Vercel (Add New → Project → importar acervosia/kit-provas → Framework Vite → cadastrar IA_API_KEY, IA_URL_BASE, IA_MODELO, VITE_LINK_PIX, VITE_WHATSAPP → Deploy).

Pronto quando: build e testes passando, 10 prints em entrega/prints/ sem nada cortado, caso de exemplo com prazos certos, repositório acervosia/kit-provas com o código na main e ENTREGA.md com o passo da Vercel.
