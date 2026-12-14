# Kit de Provas

[Repositório acervosia/kit-provas](https://github.com/acervosia/kit-provas) · [Capturas das cinco telas](entrega/prints/)

## O que funciona

Crie um caso, anexe e classifique as provas, confira a linha do tempo e copie a reclamação. A área de andamento registra respostas e prazos de outros canais. Há calendário, backup JSON, importação, impressão e compartilhamento.

Os dados ficam no navegador. Use Exportar backup antes de limpar o armazenamento. O arquivo contém documentos privados em formato legível.

## Teste rápido

1. Na pasta do projeto com Node 24, rode `npm ci` e `npm run dev`. Abra o endereço local mostrado.
2. Selecione Vivo, internet e cancelamento sem atendente. Informe o período cobrado e a data da contestação.
3. Para experimentar a parte paga sem transferir dinheiro, escolha Procon e use `KITDEMO`. O canal Anatel requer protocolo.
4. Para reproduzir o cenário de 13/12/2026, rode `npm test`, `npm run build` e `npm run prints`. O teste abre e fecha uma prévia local no Edge.

## Conferência

- TypeScript estrito, build e 24 testes passaram. A versão de produção tem cache offline após a primeira visita.
- Cenário fictício Vivo com três provas. Pedido sem atendente na sexta, 23/10/2026, com efeito em 27/10/2026. Cobrança paga de R$ 129,90. Contestação em 08/11 sem resposta até 13/12.
- Prazo vencido em 08/12 e devolução automática estimada em R$ 259,80, sem juros nem correção. Se escolhida a via bancária, prazo estimado em 07/01/2027.
- Doze capturas em 390 e 1280 px, incluindo o caso de duas cobranças com um recibo. Conferidos a lista, o cadastro, as provas, a linha do tempo e o texto. Testados também backup, arquivo .ics, código inválido e válido, R11, modo offline, impressão e cópia.
- Revisão visual e de acessibilidade com Impeccable, Playwright e axe. Sem cortes, rolagem horizontal, erros no console ou violações automáticas nos estados capturados. O teste em navegador não substitui ensaio em celulares físicos.
- Auditoria interna de 19/20. Acessibilidade 4, responsividade 4, tema 4 e implementação 4. Desempenho 3 pela leitura integral das provas na memória durante o backup. Evite arquivos grandes em aparelhos com pouco espaço.
- Ajustes finais de alcance no celular e prioridade de agenda. As decisões e fontes estão em [DECISOES.md](DECISOES.md).

## Simulações e limites

O modelo de texto local funciona sem chave. A IA opcional revisa apenas a abertura e o encerramento. A função foi testada com provedor simulado. Feriados fixos de 2026–2027. Códigos de liberação de teste, sem confirmação de pagamento real.

Pix e WhatsApp dependem das variáveis comerciais. Não há envio automático ao órgão. O dossiê impresso lista PDFs para juntar em separado. Compartilhamento nativo depende do navegador.

## Importar na Vercel

1. Acesse Add New → Project e importe acervosia/kit-provas na branch main.
2. Selecione Vite, raiz do repositório e saída dist.
3. Em Environment Variables, cadastre IA_API_KEY, IA_URL_BASE e IA_MODELO apenas para a função. Cadastre VITE_LINK_PIX e VITE_WHATSAPP somente com informações comerciais públicas. Consulte .env.example.
4. Selecione Deploy quando desejar publicar. A execução do MVP não fez deploy.

## Próxima validação

Antes de cobrar, substitua a lista de códigos por validação no servidor. Teste câmera, instalação, compartilhamento, IA e canais comerciais em aparelho real. Em duas semanas, acompanhe 15 a 20 pessoas, com meta de 10 casos, 5 reclamações copiadas ou compartilhadas e 2 pagamentos.
