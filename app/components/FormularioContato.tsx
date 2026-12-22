"use client";

import { useRef, useState, type FormEvent } from "react";
import { WHATSAPP_URL } from "../lib/site";

type Estado = "parado" | "enviando" | "sucesso" | "erro";

// Mesmos limites que o servidor confere em api/server.js
const LIMITES = { nome: 100, empresa: 100, email: 254, telefone: 30, mensagem: 3000 };

const campo =
  "w-full rounded-xl border border-white/14 bg-cartao px-4 py-3.5 text-base text-white placeholder:text-[#7F93B2] focus:border-turquesa focus:outline-2 focus:outline-offset-2 focus:outline-turquesa";
const rotulo = "flex flex-col gap-2 text-sm font-medium text-[#C8D4E6]";

export default function FormularioContato() {
  const [estado, setEstado] = useState<Estado>("parado");
  const [erro, setErro] = useState("");
  const aviso = useRef<HTMLDivElement>(null);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const form = e.currentTarget;
    const dados = new FormData(form);
    const texto = (nome: string) => String(dados.get(nome) ?? "").trim();

    setEstado("enviando");
    setErro("");
    try {
      const resposta = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: texto("nome"),
          empresa: texto("empresa"),
          email: texto("email"),
          telefone: texto("telefone"),
          mensagem: texto("mensagem"),
          consentimento: dados.get("consentimento") === "on",
          site: texto("site"), // campo escondido anti-spam
        }),
      });
      const json = await resposta.json().catch(() => null);
      if (resposta.ok && json?.ok) {
        setEstado("sucesso");
        form.reset();
      } else {
        setErro(
          resposta.status === 429
            ? "Muitas tentativas seguidas. Espere um minuto e tente de novo."
            : (json?.erro ?? "Não foi possível enviar agora."),
        );
        setEstado("erro");
      }
    } catch {
      setErro("Não foi possível enviar agora. Verifique sua conexão.");
      setEstado("erro");
    }
    requestAnimationFrame(() => aviso.current?.focus());
  }

  return (
    <form
      aria-labelledby="form-titulo"
      onSubmit={enviar}
      className="relative flex flex-col gap-[18px] rounded-3xl border border-white/10 bg-white/4 p-5 min-[400px]:p-7 min-[901px]:p-9"
    >
      <h3 id="form-titulo" className="hd mb-1 text-2xl font-semibold">
        Envie uma mensagem
      </h3>

      <div className="grid grid-cols-1 gap-4 min-[901px]:grid-cols-2">
        <label className={rotulo}>
          Nome
          <input type="text" name="nome" autoComplete="name" placeholder="Seu nome" required maxLength={LIMITES.nome} className={campo} />
        </label>
        <label className={rotulo}>
          <span>
            Empresa <span className="font-normal text-[#8DA0BD]">(opcional)</span>
          </span>
          <input type="text" name="empresa" autoComplete="organization" placeholder="Nome da empresa" maxLength={LIMITES.empresa} className={campo} />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[901px]:grid-cols-2">
        <label className={rotulo}>
          E-mail
          <input type="email" name="email" autoComplete="email" placeholder="voce@empresa.com.br" required maxLength={LIMITES.email} className={campo} />
        </label>
        <label className={rotulo}>
          <span>
            Telefone ou WhatsApp <span className="font-normal text-[#8DA0BD]">(opcional)</span>
          </span>
          <input type="tel" name="telefone" autoComplete="tel" placeholder="(83) 90000-0000" maxLength={LIMITES.telefone} className={campo} />
        </label>
      </div>

      <label className={rotulo}>
        Mensagem
        <textarea name="mensagem" rows={5} placeholder="Conte como podemos ajudar" required maxLength={LIMITES.mensagem} className={`${campo} resize-y`} />
      </label>

      {/* Anti-spam: pessoas não veem este campo; robôs costumam preencher */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Não preencha este campo
          <input type="text" name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-3 text-[15px] leading-normal text-texto-2">
        <input type="checkbox" name="consentimento" required className="mt-0.5 size-5 flex-none accent-turquesa" />
        <span>
          Concordo que a Virt use estes dados para responder ao meu contato, conforme a{" "}
          <a href="/privacidade/" className="text-turquesa underline underline-offset-2 hover:text-[#9BF7EC]">
            Política de privacidade
          </a>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="lift cursor-pointer rounded-[14px] bg-turquesa px-7 py-[17px] text-center text-base font-semibold text-[#04121F] disabled:cursor-wait disabled:opacity-70"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar mensagem"}
      </button>

      <div ref={aviso} tabIndex={-1} aria-live="polite" className="outline-none empty:hidden">
        {estado === "sucesso" && (
          <p className="rounded-xl border border-turquesa/40 bg-turquesa/10 p-4 text-base text-white">
            Mensagem enviada! A Virt vai responder em breve.
          </p>
        )}
        {estado === "erro" && (
          <div className="rounded-xl border border-[#FFB454]/50 bg-[#FFB454]/10 p-4 text-base text-white">
            <p>{erro}</p>
            <p className="mt-1">
              Se preferir, fale com a gente pelo{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-turquesa underline underline-offset-2">
                WhatsApp
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
