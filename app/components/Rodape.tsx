import Image from "next/image";
import { INSTAGRAM, LINKEDIN, NOFER } from "../lib/site";
import Ano from "./Ano";

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Rodape() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="w flex flex-wrap items-center justify-between gap-5">
        <Image src="/images/logo/virt.svg" alt="Virt Soluções" width={104} height={31} className="h-auto w-[104px]" />
        <ul className="flex gap-7 text-[15px]">
          <li>
            <a href={INSTAGRAM} {...externo} className="inline-block py-2.5 text-turquesa hover:text-[#9BF7EC]">
              Instagram
            </a>
          </li>
          <li>
            <a href={LINKEDIN} {...externo} className="inline-block py-2.5 text-turquesa hover:text-[#9BF7EC]">
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="text-sm text-[#8DA0BD]">
          © <Ano /> Virt Soluções · Site por{" "}
          <a href={NOFER} {...externo} className="text-turquesa underline underline-offset-2 hover:text-[#9BF7EC]">
            Nofer
          </a>
          {" · "}
          <a href="/privacidade/" className="text-turquesa underline underline-offset-2 hover:text-[#9BF7EC]">
            Privacidade
          </a>
        </p>
      </div>
    </footer>
  );
}
