import { EMAIL, TELEFONE, WHATSAPP_URL } from "../lib/site";
import FormularioContato from "./FormularioContato";

const cartao = "rounded-[18px] border border-white/9 bg-white/4 p-6";
const etiqueta = "mb-2 text-[12.5px] font-semibold uppercase tracking-[.12em] text-[#8DA0BD]";

export default function Contato() {
  return (
    <section id="contato" className="relative overflow-hidden pt-20 pb-20 min-[901px]:pt-[130px] min-[901px]:pb-[100px]">
      <div
        aria-hidden="true"
        className="glow absolute -top-[180px] left-1/2 -ml-[450px] h-[600px] w-[900px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(19,140,255,.35), transparent)" }}
      />
      <div className="w relative">
        <div className="rv mb-16 text-center">
          <h2 className="hd mx-auto mb-[22px] max-w-[880px] text-[34px] leading-[1.04] font-bold min-[901px]:text-[72px]">
            Vamos falar sobre a <span className="text-turquesa">sua TI?</span>
          </h2>
          <p className="mx-auto max-w-[560px] text-[19px] leading-[1.6] text-texto-2">
            Conte o que acontece hoje na sua empresa e a gente mostra como resolver. Responda pelo
            formulário ou chame no WhatsApp.
          </p>
        </div>

        <div className="rv grid grid-cols-1 items-start gap-8 min-[901px]:grid-cols-2">
          <FormularioContato />

          <div className="flex flex-col gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lift pulse flex items-center gap-4 rounded-[20px] border border-turquesa/40 bg-cartao p-6 text-white"
            >
              <span className="grid size-[52px] flex-none place-items-center rounded-[14px] bg-turquesa text-[#04121F]">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 20Z" />
                </svg>
              </span>
              <span>
                <span className="hd block text-xl font-semibold">Prefere o WhatsApp?</span>
                <span className="text-[15px] text-texto-2">Fale direto com a gente</span>
              </span>
            </a>

            <div className={cartao}>
              <h3 className={etiqueta}>Telefone e WhatsApp</h3>
              <a href={TELEFONE.href} className="text-lg font-semibold text-white hover:text-turquesa">
                {TELEFONE.texto}
              </a>
            </div>

            <div className={cartao}>
              <h3 className={etiqueta}>E-mail</h3>
              <a href={`mailto:${EMAIL}`} className="text-[17px] font-semibold [overflow-wrap:anywhere] text-turquesa hover:text-[#9BF7EC]">
                {EMAIL}
              </a>
            </div>

            <div className={cartao}>
              <h3 className={etiqueta}>Endereço</h3>
              <address className="text-base leading-[1.6] text-[#E3EAF4] not-italic">
                Av. Expedicionários, 481 · Sala 003
                <br />
                Expedicionários, João Pessoa – PB
                <br />
                CEP 58.041-010
              </address>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
