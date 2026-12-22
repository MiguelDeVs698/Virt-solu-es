// Serviço do formulário de contato do site da Virt.
// Roda dentro do container, ao lado do nginx, e só escuta em 127.0.0.1:3000.
// O nginx repassa para cá apenas POST /api/contato (com limite de tentativas).
// Todas as configurações de e-mail vêm de variáveis de ambiente (veja .env.example).

"use strict";

const http = require("node:http");
const nodemailer = require("nodemailer");

const HOST = "127.0.0.1";
const PORTA = 3000;
const CORPO_MAXIMO = 16 * 1024; // 16 KB

const LIMITES = { nome: 100, empresa: 100, email: 254, telefone: 30, mensagem: 3000 };

const VARIAVEIS = ["SMTP_HOST", "SMTP_PORT", "SMTP_SECURE", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "MAIL_TO"];

// ---------- Configuração do e-mail ----------

const faltando = VARIAVEIS.filter((v) => !process.env[v] || !process.env[v].trim());
let transporte = null;

if (faltando.length > 0) {
  console.warn(
    `[contato] AVISO: faltam variáveis de ambiente: ${faltando.join(", ")}. ` +
      "O site funciona, mas o formulário vai responder com erro até elas serem configuradas " +
      "(arquivo .env usado no docker run --env-file .env).",
  );
} else {
  transporte = nodemailer.createTransport({
    host: process.env.SMTP_HOST.trim(),
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE.trim().toLowerCase() === "true",
    auth: { user: process.env.SMTP_USER.trim(), pass: process.env.SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
  // Confere a conexão ao iniciar, só para avisar no log (não impede o serviço de subir)
  transporte
    .verify()
    .then(() => console.log("[contato] Conexão com o servidor SMTP conferida."))
    .catch((erro) =>
      console.warn(`[contato] AVISO: não foi possível conectar ao SMTP agora (${erro.code || "erro"}: ${erro.message}).`),
    );
}

// ---------- Validação ----------

const EMAIL_VALIDO = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** Tira caracteres de controle. Quebras de linha só são mantidas onde fazem sentido (mensagem). */
function limpar(valor, permitirQuebras) {
  const semControle = valor.replace(permitirQuebras ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, permitirQuebras ? "" : " ");
  return semControle.replace(/\r\n?/g, "\n").trim();
}

function texto(dados, campo, { obrigatorio, quebras = false }) {
  const bruto = dados[campo];
  if (bruto === undefined || bruto === null || bruto === "") {
    return obrigatorio ? { erro: "Preencha todos os campos obrigatórios." } : { valor: "" };
  }
  if (typeof bruto !== "string") return { erro: "Dados inválidos." };
  const valor = limpar(bruto, quebras);
  if (obrigatorio && !valor) return { erro: "Preencha todos os campos obrigatórios." };
  if (valor.length > LIMITES[campo]) return { erro: "Algum campo passou do tamanho máximo." };
  return { valor };
}

function validar(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return { erro: "Dados inválidos." };

  const nome = texto(dados, "nome", { obrigatorio: true });
  const empresa = texto(dados, "empresa", { obrigatorio: false });
  const email = texto(dados, "email", { obrigatorio: true });
  const telefone = texto(dados, "telefone", { obrigatorio: false });
  const mensagem = texto(dados, "mensagem", { obrigatorio: true, quebras: true });

  for (const r of [nome, empresa, email, telefone, mensagem]) if (r.erro) return { erro: r.erro };
  if (!EMAIL_VALIDO.test(email.valor)) return { erro: "Informe um e-mail válido." };
  if (dados.consentimento !== true) return { erro: "É preciso concordar com a Política de privacidade." };

  return {
    contato: {
      nome: nome.valor,
      empresa: empresa.valor,
      email: email.valor,
      telefone: telefone.valor,
      mensagem: mensagem.valor,
    },
  };
}

// ---------- Envio ----------

async function enviarEmail(c) {
  const corpo = [
    "Novo contato pelo site da Virt.",
    "",
    `Nome: ${c.nome}`,
    `Empresa: ${c.empresa || "(não informada)"}`,
    `E-mail: ${c.email}`,
    `Telefone ou WhatsApp: ${c.telefone || "(não informado)"}`,
    "",
    "Mensagem:",
    c.mensagem,
    "",
    "--",
    "A pessoa concordou com a Política de privacidade do site.",
    "Para responder, use o botão Responder do seu e-mail.",
  ].join("\n");

  await transporte.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.MAIL_TO,
    replyTo: c.email,
    subject: `Novo contato pelo site: ${c.nome}`,
    text: corpo, // só texto simples: nada de HTML vindo do visitante
  });
}

// ---------- Servidor HTTP ----------

function responder(res, status, json) {
  const corpo = JSON.stringify(json);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(corpo),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(corpo);
}

function lerCorpo(req) {
  return new Promise((resolve, reject) => {
    const declarado = Number(req.headers["content-length"]);
    if (declarado > CORPO_MAXIMO) return reject(Object.assign(new Error("grande"), { status: 413 }));

    const partes = [];
    let tamanho = 0;
    req.on("data", (parte) => {
      tamanho += parte.length;
      if (tamanho > CORPO_MAXIMO) {
        reject(Object.assign(new Error("grande"), { status: 413 }));
        req.destroy();
        return;
      }
      partes.push(parte);
    });
    req.on("end", () => resolve(Buffer.concat(partes).toString("utf8")));
    req.on("error", reject);
  });
}

async function tratar(req, res) {
  const caminho = (req.url || "").split("?")[0];
  if (caminho !== "/api/contato") return responder(res, 404, { ok: false, erro: "Não encontrado." });
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return responder(res, 405, { ok: false, erro: "Método não permitido." });
  }
  if (!/^application\/json\b/i.test(req.headers["content-type"] || "")) {
    return responder(res, 415, { ok: false, erro: "Envie os dados em JSON." });
  }

  let dados;
  try {
    dados = JSON.parse(await lerCorpo(req));
  } catch (erro) {
    if (erro.status === 413) return responder(res, 413, { ok: false, erro: "Mensagem grande demais." });
    return responder(res, 400, { ok: false, erro: "Dados inválidos." });
  }

  // Anti-spam: o campo "site" é invisível para pessoas. Se veio preenchido, finge sucesso e não envia.
  if (dados && typeof dados === "object" && typeof dados.site === "string" && dados.site.trim() !== "") {
    return responder(res, 200, { ok: true });
  }

  const { erro, contato } = validar(dados);
  if (erro) return responder(res, 400, { ok: false, erro });

  if (!transporte) {
    console.error("[contato] Envio recusado: e-mail não configurado (faltam variáveis de ambiente).");
    return responder(res, 503, { ok: false, erro: "Envio indisponível no momento." });
  }

  try {
    await enviarEmail(contato);
    console.log("[contato] Mensagem enviada.");
    return responder(res, 200, { ok: true });
  } catch (falha) {
    // Registra só o motivo técnico, nunca os dados do visitante
    console.error(`[contato] Falha ao enviar e-mail: ${falha.code || "erro"} ${falha.responseCode || ""}`.trim());
    return responder(res, 502, { ok: false, erro: "Não foi possível enviar agora." });
  }
}

const servidor = http.createServer((req, res) => {
  tratar(req, res).catch(() => {
    if (!res.headersSent) responder(res, 500, { ok: false, erro: "Erro interno." });
  });
});

servidor.requestTimeout = 15000;
servidor.headersTimeout = 10000;

servidor.listen(PORTA, HOST, () => {
  console.log(`[contato] Serviço do formulário ouvindo em http://${HOST}:${PORTA}`);
});
