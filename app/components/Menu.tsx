"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LINKS_MENU } from "../lib/site";

export default function Menu() {
  const [aberto, setAberto] = useState(false);

  // Fecha o menu do celular com Esc ou se a tela crescer para o tamanho de computador
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    const telaGrande = window.matchMedia("(min-width: 901px)");
    const aoMudarTela = () => telaGrande.matches && setAberto(false);
    window.addEventListener("keydown", aoTeclar);
    telaGrande.addEventListener("change", aoMudarTela);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      telaGrande.removeEventListener("change", aoMudarTela);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="sticky top-0 z-20 border-b border-white/6 bg-[rgba(5,13,28,.82)] py-3.5 backdrop-blur-md">
      <div className="w flex items-center justify-between gap-2.5 min-[901px]:gap-5">
        <a href="/#topo" aria-label="Virt Soluções, início" className="shrink-0" onClick={fechar}>
          <Image
            src="/images/logo/virt.svg"
            alt="Virt Soluções"
            width={118}
            height={35}
            priority
            className="block h-auto w-[104px] min-[400px]:w-[118px]"
          />
        </a>

        <nav
          aria-label="Principal"
          className="hidden gap-1.5 rounded-full border border-white/8 bg-[rgba(14,30,58,.7)] p-1.5 text-[14.5px] font-medium backdrop-blur-md min-[901px]:flex"
        >
          {LINKS_MENU.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-[18px] py-2.5 text-[#D6E0EE] transition-colors hover:bg-white/6 hover:text-white"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contato"
            onClick={fechar}
            className="lift inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-turquesa px-4 py-3 text-[14.5px] font-semibold text-[#04121F] hover:text-[#04121F] min-[400px]:px-5"
          >
            Fale conosco
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/12 bg-[rgba(14,30,58,.7)] text-white min-[901px]:hidden"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {aberto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="menu-celular"
        aria-label="Principal (celular)"
        hidden={!aberto}
        className="absolute inset-x-0 top-full border-b border-white/6 bg-fundo-2 shadow-[0_24px_40px_rgba(0,0,0,.45)] min-[901px]:hidden"
      >
        <ul className="w flex flex-col py-3">
          {LINKS_MENU.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={fechar}
                className="flex min-h-12 items-center border-b border-white/6 text-[17px] font-medium text-[#D6E0EE] hover:text-white"
              >
                {link.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
