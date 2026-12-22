// Gera o virt-site.zip de entrega (rode depois de `npm run build`, ou use `npm run empacotar`).
// Conteúdo: out/, api/ (sem node_modules), Dockerfile, nginx.conf, .dockerignore,
// 40-start-api.sh, .env.example e LEIAME.md. O .env nunca entra.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const pasta = path.join(raiz, "entrega");
const zip = path.join(raiz, "virt-site.zip");

const ARQUIVOS = ["Dockerfile", "nginx.conf", ".dockerignore", "40-start-api.sh", ".env.example", "LEIAME.md"];
const API = ["server.js", "package.json", "package-lock.json"];
// Arquivos que rodam no Linux: garante fim de linha LF mesmo se o git do Windows trocar para CRLF
const SO_LF = new Set(["Dockerfile", "nginx.conf", ".dockerignore", "40-start-api.sh", ".env.example", "server.js"]);

if (!fs.existsSync(path.join(raiz, "out", "index.html"))) {
  console.error("Pasta out/ não encontrada. Rode `npm run build` antes.");
  process.exit(1);
}

function copiar(origem, destino) {
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  if (SO_LF.has(path.basename(origem))) {
    fs.writeFileSync(destino, fs.readFileSync(origem, "utf8").replace(/\r\n/g, "\n"));
  } else {
    fs.copyFileSync(origem, destino);
  }
}

fs.rmSync(pasta, { recursive: true, force: true });
fs.rmSync(zip, { force: true });

fs.cpSync(path.join(raiz, "out"), path.join(pasta, "out"), { recursive: true });
for (const f of ARQUIVOS) copiar(path.join(raiz, f), path.join(pasta, f));
for (const f of API) copiar(path.join(raiz, "api", f), path.join(pasta, "api", f));

const itens = ["out", "api", ...ARQUIVOS];
if (process.platform === "win32") {
  // tar do Windows (bsdtar) gera zip com -a
  const tar = path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
  execFileSync(tar, ["-a", "-c", "-f", zip, "-C", pasta, ...itens], { stdio: "inherit" });
} else {
  execFileSync("zip", ["-r", "-q", zip, ...itens], { cwd: pasta, stdio: "inherit" });
}

fs.rmSync(pasta, { recursive: true, force: true });
console.log(`Pronto: ${path.relative(raiz, zip)} (${(fs.statSync(zip).size / 1024).toFixed(0)} KB)`);
