# Kit de Provas

Organize cobranças de telecom depois do cancelamento, guarde as provas e prepare a reclamação no celular.

## Rodar no computador

Use Node 22.12+ ou 24 e npm. Na pasta do projeto, rode `npm ci` e depois `npm run dev`. Abra o endereço local indicado pelo Vite.

- `npm test` confere regras, simulações do servidor e validações.
- `npm run build` verifica TypeScript e gera a PWA em `dist/`.
- `npm run prints` usa o build pronto e o Edge instalado. Para usar Chrome, defina NAVEGADOR=chrome. Reserva a porta local 4179 e fecha a própria prévia.
- `npx vite preview` permite instalar e testar offline depois do primeiro acesso. Desenvolvimento e prévia estática usam o texto local.

## Configurar

Copie `.env.example` para `.env` se precisar de configuração local. Não envie esse arquivo ao Git.

- IA_API_KEY, IA_URL_BASE e IA_MODELO ficam na função da Vercel. A chave é opcional. Use um servidor compatível com chat completions.
- VITE_LINK_PIX é um link público HTTPS. VITE_WHATSAPP é o número comercial público com 55 e DDD. Sem esses valores, o app informa a indisponibilidade.
- Para testar o kit sem cobrança, selecione Procon e digite `KITDEMO`. A liberação é simulada.

## Importar na Vercel

Add New → Project → acervosia/kit-provas → Vite. Cadastre as cinco variáveis acima e selecione Deploy quando quiser publicar. Mantenha a raiz do repositório, a pasta `api/` e a saída `dist/`.

## Dados

Os casos ficam no IndexedDB do navegador e domínio atuais. Exporte o backup antes de limpar dados ou trocar de aparelho. O JSON contém os anexos sem criptografia. Para restaurar, use Importar backup em Meus casos.

O texto pronto funciona sem internet. O ajuste opcional envia o texto com protocolos ao provedor. Só compartilhe documentos com destinatários de confiança.
