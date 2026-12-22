import type { Metadata } from "next";
import Menu from "../components/Menu";
import Rodape from "../components/Rodape";
import { EMAIL } from "../lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade | Virt Soluções",
  description: "Como a Virt Soluções trata os dados enviados pelo formulário de contato do site.",
  alternates: { canonical: "/privacidade/" },
};

export default function Privacidade() {
  return (
    <>
      <Menu />
      <main className="bg-claro py-16 text-tinta min-[901px]:py-24">
        <article className="w max-w-[760px] text-[17px] leading-[1.7] text-tinta-2">
          <p className="mb-8 rounded-xl border border-[#E0A030] bg-[#FFF4DC] px-4 py-3 text-base font-semibold text-[#6B4300]">
            Texto-modelo: revisar antes de publicar
          </p>

          <h1 className="hd mb-6 text-[34px] leading-[1.1] font-bold text-tinta min-[901px]:text-5xl">
            Política de privacidade
          </h1>
          <p className="mb-10">
            Esta política explica como a Virt Soluções trata os dados que você envia pelo formulário
            de contato deste site.
          </p>

          <h2 className="hd mb-3 text-2xl font-bold text-tinta">Quais dados coletamos</h2>
          <p className="mb-8">
            Só os dados que você preenche no formulário: nome, empresa, e-mail, telefone ou WhatsApp e
            a mensagem. O site não usa cookies nem ferramentas de rastreamento.
          </p>

          <h2 className="hd mb-3 text-2xl font-bold text-tinta">Para que usamos</h2>
          <p className="mb-8">
            Usamos esses dados somente para responder ao seu contato.
          </p>

          <h2 className="hd mb-3 text-2xl font-bold text-tinta">Para onde vão</h2>
          <p className="mb-8">
            Os dados são enviados para o e-mail da Virt Soluções. Eles não são vendidos nem
            compartilhados com outras empresas.
          </p>

          <h2 className="hd mb-3 text-2xl font-bold text-tinta">Como pedir a exclusão</h2>
          <p className="mb-8">
            Para pedir a exclusão dos seus dados, ou tirar qualquer dúvida sobre esta política, escreva
            para{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-azul-escuro underline underline-offset-2">
              {EMAIL}
            </a>
            .
          </p>

          <p>
            <a href="/" className="font-semibold text-azul-escuro underline underline-offset-2">
              ← Voltar para o site
            </a>
          </p>
        </article>
      </main>
      <Rodape />
    </>
  );
}
