import type { Metadata } from "next";
import Menu from "./components/Menu";
import Rodape from "./components/Rodape";

export const metadata: Metadata = {
  title: "Página não encontrada | Virt Soluções",
};

export default function NaoEncontrada() {
  return (
    <>
      <Menu />
      <main className="w py-28 text-center">
        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa">Erro 404</p>
        <h1 className="hd mb-5 text-[34px] leading-[1.1] font-bold min-[901px]:text-5xl">
          Página não encontrada.
        </h1>
        <p className="mx-auto mb-10 max-w-[480px] text-lg text-texto-2">
          O endereço pode ter mudado ou estar escrito errado.
        </p>
        <a
          href="/"
          className="lift inline-flex rounded-[14px] bg-turquesa px-7 py-[17px] text-base font-semibold text-[#04121F]"
        >
          Voltar para o início
        </a>
      </main>
      <Rodape />
    </>
  );
}
