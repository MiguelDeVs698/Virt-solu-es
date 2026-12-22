# Site da Virt Soluções

Site institucional da Virt Soluções (gestão de TI, João Pessoa), feito pela Nofer.
Next.js com export estático + um serviço Node pequeno para o formulário de contato,
entregue ao cliente como `virt-site.zip` para rodar com Docker (nginx:alpine).

Regras do projeto, marca e decisões do cliente: veja o `CLAUDE.md`.

## Desenvolvimento

```sh
npm install
npm run dev          # http://localhost:3000 (o formulário não envia: não há API no dev)
npm run lint
npm run build        # gera a pasta out/
npx serve out        # confere a pasta out/ como ela vai ao ar
```

Estrutura:

- `app/page.tsx` monta a página; cada seção está em `app/components/`.
- `app/lib/site.ts` reúne contatos, links e o endereço do site (`SITE_URL`).
- `app/privacidade/` é a Política de privacidade (texto-modelo, revisar antes de publicar).
- `api/server.js` é o serviço do formulário (Node + nodemailer, sem framework).
- `public/images/og.png` é a imagem de prévia do link (1200×630).

## Testar o formulário sem o servidor do cliente

Rode a API com uma conta SMTP de testes (nunca use a senha real no seu computador):

```sh
cd api && npm install && cd ..
SMTP_HOST=... SMTP_PORT=587 SMTP_SECURE=false SMTP_USER=... SMTP_PASS=... \
MAIL_FROM="Site Virt <...>" MAIL_TO=... node api/server.js

curl -X POST http://127.0.0.1:3000/api/contato -H "Content-Type: application/json" \
  -d '{"nome":"Teste","email":"teste@exemplo.com","mensagem":"Oi","consentimento":true}'
```

Com Docker instalado: `docker build -t virt-site .` e
`docker run -p 80:80 --env-file .env virt-site`, depois abra http://localhost.

## Entrega

```sh
npm run empacotar    # build + virt-site.zip na raiz do projeto
```

O zip leva `out/`, `api/` (sem `node_modules`), `Dockerfile`, `nginx.conf`, `.dockerignore`,
`40-start-api.sh`, `.env.example` e `LEIAME.md` (instruções para o cliente). Nunca leva `.env`.

## Ajustes e suporte

O cliente (Rodrigo, da Virt) pede ajustes e suporte à Nofer pelo Instagram
[@nofertech](https://www.instagram.com/nofertech). A Nofer altera aqui, gera um novo
`virt-site.zip` e envia; o cliente publica seguindo o `LEIAME.md` ("Para atualizar o site").
