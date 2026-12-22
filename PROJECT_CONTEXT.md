# Contexto do projeto

Resumo para retomar o trabalho entre sessões. As regras de marca, de conteúdo e de entrega ficam no [CLAUDE.md](CLAUDE.md) e não são repetidas aqui.

**Ao fim de cada sessão:** atualize "Estado atual" e acrescente uma entrada no topo do "Registro de sessões".

## Objetivo
Site institucional da **Virt Soluções** (gestão de TI, João Pessoa, PB), cliente da **Nofer** (Miguel Lira e Adrian Anderson). O cliente é o **Rodrigo**, da Virt. Ele publica o site sozinho no servidor dele: a Nofer entrega só o `virt-site.zip`, que roda com Docker (nginx:alpine + um serviço Node para o formulário de contato).

Página única com: menu, topo, clientes, serviços, como cuidamos (painel "ao vivo" ilustrativo), etapas, sobre, contato com formulário e rodapé. Mais as páginas `/privacidade` e 404.

## Onde está cada coisa
- Regras do projeto, marca, conteúdo, formulário e arquivos Docker (texto exato): [CLAUDE.md](CLAUDE.md)
- Avisos do Next.js instalado (versão nova, ler a documentação em `node_modules/next/dist/docs/`): [AGENTS.md](AGENTS.md)
- Como desenvolver, testar o formulário, gerar o zip e como o cliente pede suporte: [README.md](README.md)
- Instruções que vão **para o cliente** dentro do zip (comandos Docker, variáveis): [LEIAME.md](LEIAME.md)
- Design aprovado (Versão 2, com animações): `referencias/Site Virt Soluções — Redesign - Versão 2 (nova).html`. É um pacote exportado: o HTML de verdade está no `<script type="__bundler/template">` (JSON com o HTML) e as imagens/fontes no `<script type="__bundler/manifest">` (base64, às vezes gzip). Para ler, extraia com Node (`JSON.parse` do template).
- Skill `padrao-nofer` (4 regras + checklist): `%USERPROFILE%\.claude\skills\padrao-nofer\SKILL.md`. Fica fora do repositório.
- Contatos, WhatsApp, redes, links do menu e `SITE_URL`: `app/lib/site.ts`
- Seções: `app/components/` — `Menu`, `Topo`, `Clientes`, `Servicos`, `ComoCuidamos`, `Etapas`, `Sobre`, `Contato`, `FormularioContato`, `Rodape`, `Revelar` (revelar ao rolar), `Ano` (ano do rodapé)
- Animações e cores da marca: `app/globals.css` (classes iguais às do design: `.rot`, `.float`, `.dash`, `.pulse`, `.mq`, `.tab`, `.bar`, `.pin`, `.feed`, `.rv`, `.line` etc.)
- Hook de movimento reduzido: `app/lib/useSemAnimacao.ts`
- Serviço do formulário: `api/server.js` (+ `api/package.json` e `api/package-lock.json`)
- Entrega: `Dockerfile`, `nginx.conf`, `40-start-api.sh`, `.dockerignore`, `.env.example`, `LEIAME.md`; zip gerado por `scripts/empacotar.mjs` (`npm run empacotar`)
- Imagem de prévia: `public/images/og.png` (1200×630), modelo em `scripts/og-imagem.html`
- Repositório: https://github.com/MiguelDeVs698/Virt-solu-es (branch `main`; o `master` local acompanha `origin/main`)

## Decisões de implementação
Decisões que não estão no design nem no CLAUDE.md, ou que o completam.

| Data | Decisão | Motivo |
|---|---|---|
| 22/12/2026 | `cacheComponents: false` e `partialPrefetching: false` no `next.config.ts` | O modelo do create-next-app vinha com os dois ligados e o build falha com `output: 'export'` (a documentação manda desligar) |
| 22/12/2026 | Menu hambúrguer abaixo de 901px (mesmo ponto de quebra do design, 900px); "Fale conosco" continua visível no celular; painel do menu com fundo sólido | O design esconde o menu ≤900px. Com fundo translúcido, o texto de trás aparecia (desfoque não funciona dentro de um cabeçalho que já tem desfoque) |
| 22/12/2026 | Título do topo com 30px abaixo de 400px (design: 32px ≤560px) | "com backup na nuvem." estourava em 360px |
| 22/12/2026 | Balões da rede animada escondidos abaixo de 901px | Igual ao design |
| 22/12/2026 | Frase que alterna no título: leitores de tela ouvem a frase inteira (`sr-only`), a animação fica `aria-hidden` | Acessibilidade |
| 22/12/2026 | Linhas da rede com `vector-effect: non-scaling-stroke` | O SVG usa `preserveAspectRatio="none"`; sem isso o traço deformava no celular |
| 22/12/2026 | Faixa de clientes: lista duplicada (cópia `aria-hidden`), rolagem sem emenda (`-50% - 10px`), pausa com o mouse. Com movimento reduzido: todos os logos parados em grade (2 colunas no celular) | Fidelidade ao design + "tudo parado e visível" |
| 22/12/2026 | Abas de Serviços no padrão ARIA de abas (setas, Home/End). Trocam sozinhas a cada 6 s; pausam com mouse/foco na seção e param de vez ao clicar; com movimento reduzido não trocam | Design + WCAG 2.2.2 (conteúdo que se move precisa poder parar) |
| 22/12/2026 | Painel "ao vivo": cópia da lista `aria-hidden`; com movimento reduzido, altura livre e sem máscara | Sem isso a última linha ficava cortada |
| 22/12/2026 | Revelar ao rolar com IntersectionObserver; a classe `.js` é colocada no `<html>` por um script inline antes de a página aparecer (`suppressHydrationWarning` no `<html>`) | Exigência do CLAUDE.md (Safari); sem JavaScript tudo fica visível |
| 22/12/2026 | Formulário: Nome, E-mail, Mensagem e consentimento obrigatórios; Empresa e Telefone opcionais, com "(opcional)" no rótulo | O CLAUDE.md não dizia quais eram obrigatórios |
| 22/12/2026 | Honeypot = campo escondido `site` | Anti-spam pedido no CLAUDE.md |
| 22/12/2026 | Erros da API mostrados ao visitante com link do WhatsApp; 429 vira "Muitas tentativas seguidas" | Pedido do CLAUDE.md (no erro, oferecer WhatsApp) |
| 22/12/2026 | API: 400 para dados inválidos, 413 corpo > 16 KB, 415 sem JSON, 405 método, 503 sem variáveis de ambiente, 502 falha no SMTP. Log só com o motivo técnico, nunca dados do visitante. Remove caracteres de controle (impede injeção de cabeçalho pelo nome) | Segurança e privacidade |
| 22/12/2026 | nodemailer **fixado em 11.1.0** (sem `^`) | Todas as versões 11 saíram em 22/12/2026; a 11 só deixou a leitura de endereços mais rígida. Foi a versão testada de ponta a ponta. Alternativa madura: 10.6.x |
| 22/12/2026 | Rodapé: "© [ano] Virt Soluções · Site por Nofer · Privacidade", links sublinhados. **Sem** o selo "Feito com cuidado pela Nofer" da skill | O CLAUDE.md define o rodapé; o contato de suporte da Nofer ficou no LEIAME/README (regra 4 da skill). Sublinhado: o axe acusou link só por cor |
| 22/12/2026 | Ano do rodapé vem do build e é atualizado no navegador (`Ano.tsx`) | Não ficar velho se o cliente não refizer o build |
| 22/12/2026 | Links entre páginas são `<a>` normais, não `next/link` (regra `no-html-link-for-pages` desligada no `eslint.config.mjs`) | Com `Link`, o export estático pede `privacidade/__next.privacidade.__PAGE__.txt`, mas gera `privacidade/__next.privacidade/__PAGE__.txt` → 404 a cada navegação. Relatado ao Next (formulário de feedback aberto em 22/12/2026) |
| 22/12/2026 | Links do menu com `/` na frente (`/#servicos`) | Funcionam também na página de privacidade e na 404 |
| 22/12/2026 | `SITE_URL = https://www.virtsolucoes.com.br` (com www) | Em 22/12/2026, `https://virtsolucoes.com.br` (sem www) dava erro de certificado; com www respondia 200. A prévia no WhatsApp precisa de uma URL https válida |
| 22/12/2026 | `robots.ts` e `sitemap.ts` com `export const dynamic = "force-static"` | Exigido pelo build com `output: 'export'` |
| 22/12/2026 | Favicon = `app/icon.svg` (cópia de `marca.svg`); `favicon.ico` do Next removido; SVGs de exemplo do Next removidos de `public/` | SEO básico do CLAUDE.md |
| 22/12/2026 | `.gitattributes` força LF em `.sh`, `Dockerfile`, `nginx.conf`, `.dockerignore`, `.env.example`, `api/*.js`; `empacotar.mjs` também converte para LF ao montar o zip | Com CRLF, o `40-start-api.sh` quebraria no Alpine (mesmo problema que deu na Nofer/Square Cloud) |
| 22/12/2026 | `.gitignore`: `.env` e `.env.*` ignorados, `!.env.example` liberado; ignora `virt-site.zip`, `entrega/` e `api/node_modules/` | O padrão `.env*` do Next escondia o `.env.example` |
| 22/12/2026 | LEIAME com o comando `docker run` **exato** do CLAUDE.md; `--restart unless-stopped` só como dica | Não mudar o comando combinado com o cliente |
| 22/12/2026 | `push.default = upstream` na config local do git | O branch local é `master` e o remoto é `main`; sem isso o `git push` sozinho falha |
| 22/12/2026 | Commits com o e-mail anônimo do GitHub (`253543538+MiguelDeVs698@users.noreply.github.com`, `user.email` só neste repositório) | O GitHub bloqueia push que expõe o e-mail pessoal (GH007) |

## Estado atual (22/12/2026, fim da sessão)

O site está **completo e pronto para entrega**. O `virt-site.zip` (835 KB) é gerado por `npm run empacotar` e **ainda não foi enviado ao Rodrigo**. O código está no GitHub.

### Verificado pelo Claude Code
- `npm run build`, `npm run lint` e `tsc --noEmit` sem erros. Rotas geradas: `/`, `/privacidade`, `/_not-found` (404.html), `/icon.svg`, `/robots.txt`, `/sitemap.xml`.
- Sem rolagem lateral em 360, 375, 768 e 1440px (Chrome por script, puppeteer-core), na página inicial e na de privacidade.
- Movimento reduzido: nenhuma animação rodando, todos os blocos visíveis, abas de Serviços paradas, pontinhos da rede escondidos.
- Sem JavaScript: todos os blocos visíveis.
- Menu do celular: abre, fecha com Esc e ao tocar num link; da página de privacidade, o link leva a `/#etapas` com a seção a 88px do topo (abaixo do menu fixo).
- Abas de Serviços: trocam sozinhas, param ao clicar, funcionam com as setas.
- Formulário de ponta a ponta (servidor de teste que imita o nginx + API + SMTP falso local): envio vazio bloqueado pelo navegador; envio válido chega com assunto "Novo contato pelo site: <nome>", `Reply-To` do visitante e texto simples; erro 502 mostra a mensagem e o link do WhatsApp.
- API com `curl`: 16 casos (válido, honeypot, sem consentimento, e-mail inválido, campos vazios, tamanhos 101/31/3001, corpo 17 KB, JSON quebrado, tipo errado, sem Content-Type JSON, GET, outra rota, injeção de cabeçalho no nome, dois e-mails no campo de e-mail). Sem variáveis de ambiente: aviso claro no log e 503, sem derrubar o processo.
- `npm ci --omit=dev` numa pasta vazia com o `package.json` e o lock da API (como no Dockerfile): instala e carrega o nodemailer; 0 vulnerabilidades.
- Acessibilidade (axe-core, WCAG 2.2 AA + boas práticas) em `/`, `/privacidade/` e 404, em 360 e 1440px: **nenhum problema**.
- Zip: 81 arquivos; sem `.env`, `node_modules` ou `.git`; arquivos do Linux com LF; contém `robots.txt`, `sitemap.xml` e `og.png`.
- Meta `og:image` = `https://www.virtsolucoes.com.br/images/og.png`.
- Push no GitHub (último: `4e3c743` em `origin/main`); no repositório não há nenhum `.env`, só o `.env.example`.

### Não verificado
- **`docker build` / `docker run`: nunca testados** — não há Docker na máquina do Miguel. O `nginx.conf` e o `Dockerfile` são os do CLAUDE.md, sem alteração.
- Envio por um SMTP real (só testado com SMTP falso local).
- Safari/iPhone e Firefox não testados; celular de verdade não testado nesta sessão.
- Prévia do link no WhatsApp só funciona depois de o site estar no ar no domínio.
- Visibilidade do repositório no GitHub (recomendado: privado) não conferida — sem `gh` instalado.

### Pendente
1. **Revisar o texto da `/privacidade`** e depois tirar a marca "Texto-modelo: revisar antes de publicar" (ela aparece para os visitantes).
2. Testar `docker build` + `docker run --env-file .env` numa máquina com Docker e abrir http://localhost.
3. Enviar o `virt-site.zip` ao Rodrigo (rodar `npm run empacotar` antes, a partir do último commit).
4. Rodrigo precisa criar o `.env` com os dados do SMTP dele (tabela no LEIAME).
5. Avisar o Rodrigo que `https://virtsolucoes.com.br` (sem www) está com certificado inválido. Se o site for publicado em outro endereço, trocar `SITE_URL` em `app/lib/site.ts` e refazer o zip.
6. Conferir se o repositório no GitHub está privado.

## Ambiente (máquina do Miguel)
- Windows 11, Git Bash e PowerShell; Node 26; Chrome e Edge instalados (usados para os testes por script com puppeteer-core, instalado só numa pasta temporária, fora do projeto).
- **Sem Docker e sem `gh`.**
- Porta 3000: a API escuta em `127.0.0.1:3000` e o `npx serve out` também usa 3000 por padrão. Para testar os dois juntos, mude a porta do `serve` (`-l 4173`).
- O `npx serve out` não tem a API: o formulário sempre mostra erro nele. No container, o nginx repassa `/api/contato` para a API.
- Para testar o formulário localmente sem SMTP real, foi usado um servidor SMTP falso (pacote `smtp-server`, porta 2525, aceita qualquer login, `allowInsecureAuth`) e um servidor Node que imita o `nginx.conf` (arquivos de `out/`, `try_files`, `404.html`, proxy de `/api/contato`). Esses scripts ficaram na pasta temporária da sessão e não estão no projeto.
- Rede local do Miguel: o computador estava em `192.168.18.47` (para abrir pelo celular).

## Próximos passos sugeridos
1. Itens 1 a 3 do "Pendente" (privacidade, teste com Docker, envio do zip).
2. Depois de publicado: conferir a prévia do link no WhatsApp, o formulário com o SMTP real e o site num iPhone.

Para gerar uma nova entrega: commit, `npm run empacotar`, enviar o `virt-site.zip`. O cliente atualiza seguindo o LEIAME ("Para atualizar o site").

## Registro de sessões

### 21–22/12/2026: site completo, entrega Docker e GitHub (uma sessão com o Claude Code)
- **Início:** projeto criado com create-next-app (21/12). Leitura do CLAUDE.md e do design. `next.config.ts` com `output: 'export'`, `images.unoptimized`, `trailingSlash`; o build falhou por `cacheComponents`/`partialPrefetching` (vinham ligados no modelo) e os dois foram desligados. Commit "Início do projeto Virt".
- **Parte 1** (conferida pelo Miguel): menu fixo com hambúrguer, topo com a palavra que alterna e a rede animada, faixa de clientes. Testes em 360/375/768/1440px e com movimento reduzido; ajustes: painel do menu com fundo sólido e logos em 2 colunas sem animação. Commit "Menu, topo e clientes". O Miguel abriu o site em `localhost:3000` (e `192.168.18.47:3000` no celular) com `npx serve out`.
- **Resto do site** (Miguel pediu "faça logo tudo de uma vez"): Serviços, Como cuidamos, Etapas, Sobre, Contato com formulário, rodapé, `/privacidade`, 404, favicon, `og.png`, `api/server.js`, arquivos Docker, `.env.example`, LEIAME, `npm run empacotar`. Testes completos (ver "Verificado"). Problema do Next encontrado: `next/link` gera 404 nos arquivos de pré-carregamento do export estático → links normais. Commit "Site completo: seções, formulário, privacidade e entrega Docker".
- **Preparação da entrega** (Miguel: "faça o que achar melhor"): domínio com www (sem www o certificado falha), `robots.txt` e `sitemap.xml`, axe sem problemas (links do rodapé sublinhados), `npm ci` da API testado, README da equipe. Commit "Prepara a entrega…".
- **GitHub:** repositório `MiguelDeVs698/Virt-solu-es` criado pelo Miguel. O primeiro push foi recusado (GH007, e-mail pessoal nos commits). Os 5 commits foram reescritos com o e-mail anônimo do GitHub (`git filter-branch`) e enviados como `main`. Os códigos dos commits mudaram:
  - `84398cc` → `a26644e` Initial commit from Create Next App
  - `1a4c059` → `90b9fda` Início do projeto Virt
  - `3203070` → `a699bc5` Menu, topo e clientes
  - `de2ae41` → `dbc6114` Site completo: seções, formulário, privacidade e entrega Docker
  - `6aa4bdf` → `fe55fa6` Prepara a entrega: domínio com www, robots, sitemap e README
- **Feedback ao Next.js** (pedido pelo AGENTS.md): aberto um formulário de relato sobre o 404 do pré-carregamento no export estático. Só é enviado se o Miguel confirmar no navegador.
- **Este arquivo** (`PROJECT_CONTEXT.md`) foi criado no fim da sessão, no mesmo formato do `nofer-site`, a pedido do Miguel. O modelo da `og.png` foi salvo em `scripts/og-imagem.html`.
- Próximo passo sugerido: revisar a privacidade, testar com Docker e enviar o zip ao Rodrigo.
