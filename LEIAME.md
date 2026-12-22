# Site da Virt Soluções

Site estático (nginx) com o serviço do formulário de contato (Node), tudo em um container.

## Como rodar

1. Copie `.env.example` para `.env` e preencha com os dados do servidor de e-mail (tabela abaixo).
2. Na pasta deste arquivo, rode:

```sh
docker build -t virt-site .
docker run -d -p 80:80 --env-file .env --name virt-site virt-site
```

3. Abra `http://IP-DO-SERVIDOR` no navegador.

Dica: acrescente `--restart unless-stopped` ao `docker run` para o site voltar sozinho se o servidor reiniciar.

**Para atualizar o site** com um pacote novo:

```sh
docker stop virt-site && docker rm virt-site
docker build -t virt-site .
docker run -d -p 80:80 --env-file .env --name virt-site virt-site
```

**Para ver o log do formulário:** `docker logs virt-site`. Se faltar alguma variável, aparece um aviso
lá. Nesse caso o site continua no ar, mas o formulário responde com erro (e oferece o WhatsApp).

## Variáveis de ambiente (arquivo `.env`)

Escreva os valores sem aspas. O `.env` fica só no servidor.

| Variável | Exemplo | Para quê |
| --- | --- | --- |
| `SMTP_HOST` | smtp.exemplo.com.br | Servidor de envio de e-mail |
| `SMTP_PORT` | 587 | Porta do servidor |
| `SMTP_SECURE` | false | `false` para a porta 587, `true` para a porta 465 |
| `SMTP_USER` | usuario@virtsolucoes.com.br | Usuário da conta de e-mail |
| `SMTP_PASS` | (senha) | Senha da conta de e-mail |
| `MAIL_FROM` | Site Virt <usuario@virtsolucoes.com.br> | Remetente das mensagens do site |
| `MAIL_TO` | rodrigo@virtsolucoes.com.br | Quem recebe as mensagens do formulário |

As mensagens chegam com "Responder" apontando para o e-mail de quem preencheu o formulário.

## Antes de publicar

- Revise o texto da página `/privacidade` (é um texto-modelo e está marcado assim no topo).
- O formulário aceita até 5 envios por minuto de cada visitante.

## Ajustes e suporte

Site feito pela Nofer. Para pedir ajustes ou suporte, fale com a gente pelo Instagram
[@nofertech](https://www.instagram.com/nofertech).
