@AGENTS.md

# Site da Virt Soluções (cliente da Nofer)

Site institucional da Virt Soluções, empresa de gestão de TI. Feito pela Nofer (Miguel e Adrian).
O cliente (Rodrigo, da Virt) publica o site sozinho no servidor dele. Nós entregamos só os arquivos prontos.

Contexto, decisões, estado e histórico das sessões: [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md). Leia-o no início de cada sessão. Ao fim de cada sessão, atualize o "Estado atual" e acrescente uma entrada no topo do "Registro de sessões".

## Stack e entrega

- Next.js com TypeScript e Tailwind, código em `app/`, componentes em `app/components/`.
- **Site 100% estático.** No `next.config`, use `output: 'export'`, `images: { unoptimized: true }` e `trailingSlash: true`.
- `npm run build` gera a pasta `out/`.
- **Entrega (pedido do cliente): um `virt-site.zip` pronto para rodar com Docker em nginx:alpine.** O zip contém:
  - `out/` (o site gerado);
  - `Dockerfile`;
  - `nginx.conf`;
  - `.dockerignore`;
  - `api/` (o serviço do formulário), `40-start-api.sh` e `.env.example`;
  - `LEIAME.md` curto com os comandos para rodar e a lista de variáveis de ambiente.
- O cliente roda `docker build -t virt-site .` e `docker run -d -p 80:80 --env-file .env --name virt-site virt-site`.
- **Proibido:** banco de dados, login, blog, loja, API routes do Next, server actions, cookies, rastreadores.
- **Exceção: o formulário de contato.** Ele envia para um serviço pequeno em Node (pasta `api/`), que roda dentro do mesmo container e manda o e-mail por SMTP. Detalhes na seção "Formulário de contato".
- Teste a pasta `out/` aberta por um servidor simples antes de entregar (ex.: `npx serve out`).

## Referência visual

- O design aprovado fica em `referencias/` (HTML exportado do quadro de design). Siga ele fielmente.
- Versão escolhida pelo cliente: **Versão 2** (a com animações). Use só ela como referência.

## Marca da Virt (não usar as cores da Nofer aqui)

- Fundo escuro: `#050D1C` e `#061124`. Cartões escuros: `#0B1C38`.
- Azul: `#138CFF` (escuro para texto em fundo claro: `#0A6FD6`).
- Turquesa (destaque): `#31EBD2` (para texto em fundo claro: `#007B76`).
- Fundo claro: `#F2F6FB` e `#FFFFFF`. Texto em fundo claro: `#0A1B36`; texto secundário: `#4A5D78`.
- Texto secundário em fundo escuro: `#AFC0D8`.
- Fontes (Google Fonts via `next/font`): **Space Grotesk** nos títulos, **Inter** nos textos, **JetBrains Mono** nos painéis de status.
- Logos em `public/images/logo/` (`virt.svg` completo e `marca.svg` só o símbolo). Logos de clientes em `public/images/clientes/`.

## Conteúdo (decidido pelo cliente)

- Serviços (exatamente 4): Gestão de TI, Segurança da Informação, Backup em Nuvem, Monitoramento.
- Etiqueta do topo: só "Gestão de TI" (sem "João Pessoa").
- **Sem** foto da equipe e **sem** número de clientes atendidos.
- **Sem** anos de mercado e **sem** história da Virt (o cliente não quer). A seção Sobre fica só com o parágrafo.
- O painel "ao vivo" é ilustrativo e precisa mostrar "Exemplo ilustrativo".
- Contato: Av. Expedicionários, 481, Sala 003, Expedicionários, João Pessoa – PB, CEP 58.041-010 · +55 83 99817-6828 · rodrigo@virtsolucoes.com.br
- WhatsApp: `https://wa.me/5583998176828?text=` + "Olá! Vim pelo site da Virt e gostaria de falar sobre a TI da minha empresa." (codificado na URL).
- Redes: instagram.com/virtsolucoes e linkedin.com/company/virtsolucoes
- Rodapé: "© [ano] Virt Soluções · Site por Nofer" (link para instagram.com/nofertech).

## Regras de qualidade

- Siga a skill **padrao-nofer**.
- Funciona perfeito no celular (a partir de 360px) e no computador.
- Animações: respeitar `prefers-reduced-motion` (tudo parado e visível). Revelar ao rolar com IntersectionObserver, para funcionar também no Safari.
- Acessibilidade: botões e links de verdade, `alt` nas imagens, contraste bom, textos de leitura com 16px ou mais.
- SEO básico: `<title>`, descrição, `lang="pt-BR"`, favicon com o símbolo da Virt e imagem de prévia (Open Graph) para o link no WhatsApp.
- Antes de cada commit, rode `npm run build` e confirme que não há erros.

## Imagens (incluídas no contrato)

- A imagem de compartilhamento (Open Graph) fica em `public/images/og.png`, com 1200×630.
- As imagens das redes sociais (perfil e capas para LinkedIn, Instagram, X e WhatsApp) são feitas à parte, no quadro de design, e não entram no código do site.

## Formulário de contato (decidido pelo cliente)

- Campos: Nome, Empresa, E-mail, Telefone ou WhatsApp, Mensagem e a caixinha de consentimento com link para a Política de privacidade (obrigatória). Siga o design da Versão 2.
- O formulário é um componente de cliente que faz `fetch('/api/contato', { method: 'POST' })` com JSON. Mostre estados de "enviando", sucesso e erro. No erro, ofereça o WhatsApp.
- Campo escondido anti-spam (honeypot): se vier preenchido, responda sucesso e não envie nada.
- Crie a página `/privacidade` com uma Política de privacidade simples: quais dados o formulário coleta, para quê (responder o contato), que vão para o e-mail da Virt e não são vendidos nem compartilhados, e o contato para pedir a exclusão (rodrigo@virtsolucoes.com.br). Marque no topo: "Texto-modelo: revisar antes de publicar".

### Serviço `api/` (Node, sem framework)

- `api/server.js` usando o módulo `http` do Node e **nodemailer**. Escuta só em `127.0.0.1:3000`.
- Rota única `POST /api/contato`. Valide tudo no servidor: campos obrigatórios, e-mail válido, tamanhos máximos (nome e empresa 100, telefone 30, mensagem 3000), consentimento `true`, corpo máximo de 16 KB.
- Envia para `MAIL_TO`, de `MAIL_FROM`, com `replyTo` = e-mail do visitante. Assunto: "Novo contato pelo site: <nome>". Texto simples, sem HTML vindo do visitante.
- **Nunca** coloque senha, usuário ou servidor SMTP no código, no zip ou no git. Tudo vem de variáveis de ambiente:

| Variável | Exemplo |
| --- | --- |
| `SMTP_HOST` | smtp.exemplo.com.br |
| `SMTP_PORT` | 587 |
| `SMTP_SECURE` | false (true para a porta 465) |
| `SMTP_USER` | usuario@virtsolucoes.com.br |
| `SMTP_PASS` | (senha, só no servidor) |
| `MAIL_FROM` | Site Virt <usuario@virtsolucoes.com.br> |
| `MAIL_TO` | rodrigo@virtsolucoes.com.br |

- Se faltar alguma variável ao iniciar, escreva um aviso claro no log, mas não derrube o nginx.
- Não registre no log os dados dos visitantes. Responda só `{ ok: true }` ou `{ ok: false, erro: "mensagem curta" }`.
- `.env.example` com as variáveis acima e valores de exemplo. Adicione `.env` ao `.gitignore`.

## Arquivos de entrega (Docker)

`Dockerfile`:
```dockerfile
FROM node:22-alpine AS api
WORKDIR /app
COPY api/package.json api/package-lock.json ./
RUN npm ci --omit=dev
COPY api/server.js ./

FROM nginx:alpine
RUN apk add --no-cache nodejs
COPY --from=api /app /app
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY 40-start-api.sh /docker-entrypoint.d/40-start-api.sh
RUN chmod +x /docker-entrypoint.d/40-start-api.sh
COPY out/ /usr/share/nginx/html/
EXPOSE 80
```

`40-start-api.sh` (a imagem do nginx roda esse script antes de iniciar):
```sh
#!/bin/sh
node /app/server.js &
```

`nginx.conf`:
```nginx
limit_req_zone $binary_remote_addr zone=contato:10m rate=5r/m;

server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/json;

    location = /api/contato {
        limit_req zone=contato burst=3 nodelay;
        client_max_body_size 16k;
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    error_page 404 /404.html;
}
```

`.dockerignore`: ignore tudo menos `out/`, `api/` (sem `node_modules`), `nginx.conf`, `40-start-api.sh` e `Dockerfile`. Nunca inclua `.env`.

Para testar o envio sem o servidor do cliente, rode `node api/server.js` com variáveis de uma conta de teste (por exemplo, uma conta SMTP de testes) e use `curl` para enviar um POST. Se o Docker estiver instalado, teste também com `docker build` e `docker run --env-file .env` e abra http://localhost.
