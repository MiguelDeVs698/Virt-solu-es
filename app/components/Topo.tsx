import Image from "next/image";
import { WHATSAPP_URL } from "../lib/site";

const PALAVRAS = [
  "sempre funcionando.",
  "mais segura.",
  "com backup na nuvem.",
  "monitorada de perto.",
];

// Linhas da rede: do símbolo no centro até os quatro balões
const CAMINHOS = [
  { d: "M600 190 C440 190 380 80 190 80", dur: "2.6s", volta: false },
  { d: "M600 190 C440 190 380 300 190 300", dur: "3.1s", volta: true },
  { d: "M600 190 C760 190 820 80 1010 80", dur: "2.8s", volta: true },
  { d: "M600 190 C760 190 820 300 1010 300", dur: "3.4s", volta: false },
];

const BALOES = [
  { rotulo: "Servidores", estado: "Online", posicao: "left-[4%] top-[14%]", atraso: "0s", cor: "#31EBD2", corEstado: "#31EBD2", pisca: true },
  { rotulo: "Backup em nuvem", estado: "Concluído", posicao: "left-[4%] bottom-[14%]", atraso: "-2s", cor: "#138CFF", corEstado: "#7CC0FF", pisca: false },
  { rotulo: "Segurança", estado: "Protegido", posicao: "right-[4%] top-[14%]", atraso: "-4s", cor: "#31EBD2", corEstado: "#31EBD2", pisca: false },
  { rotulo: "Monitoramento", estado: "Ativo", posicao: "right-[4%] bottom-[14%]", atraso: "-1s", cor: "#31EBD2", corEstado: "#31EBD2", pisca: true },
];

export default function Topo() {
  return (
    <section
      id="topo"
      className="relative pt-[72px] pb-10 text-center"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(19,140,255,.22), transparent 70%)",
      }}
    >
      <div className="w relative z-2">
        <p className="mx-auto mb-7 inline-flex items-center gap-2.5 rounded-full border border-turquesa/30 bg-turquesa/6 px-4 py-2 text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa">
          <span aria-hidden="true" className="pulse inline-block size-2 rounded-full bg-turquesa" />
          Gestão de TI
        </p>

        <h1 className="hd mx-auto mb-[26px] max-w-[1000px] text-[30px] leading-[1.08] font-bold min-[400px]:text-[32px] min-[561px]:text-[44px] min-[901px]:text-[76px]">
          A TI da sua empresa
          <br />
          {/* Leitores de tela leem a frase inteira, sem a animação */}
          <span className="sr-only">
            sempre funcionando, mais segura, com backup na nuvem e monitorada de perto.
          </span>
          <span className="rot text-turquesa" aria-hidden="true">
            <span>
              {[...PALAVRAS, PALAVRAS[0]].map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </span>
          </span>
        </h1>

        <p className="mx-auto mb-[38px] max-w-[600px] text-[19px] leading-[1.6] text-texto-2">
          Cuidamos dos seus servidores, dos seus dados e dos seus sistemas, na nuvem ou na sua
          empresa. Você se preocupa só com o seu negócio.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lift inline-flex items-center gap-2.5 rounded-[14px] bg-turquesa px-7 py-[17px] text-base font-semibold text-[#04121F]"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 20Z" />
            </svg>
            Falar no WhatsApp
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center rounded-[14px] border border-white/20 px-7 py-[17px] text-base font-semibold text-white transition-colors hover:border-white/40"
          >
            Ver serviços
          </a>
        </div>
      </div>

      {/* Rede animada (decorativa) */}
      <div className="w relative mt-10 h-[240px] min-[901px]:h-[380px]" aria-hidden="true">
        <svg
          viewBox="0 0 1200 380"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          <g fill="none" stroke="#1E6FD9" strokeOpacity=".55" strokeWidth="1.6">
            {CAMINHOS.map((c) => (
              <path key={c.d} className="dash" d={c.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g className="pkt" fill="#31EBD2">
            {CAMINHOS.map((c) => (
              <circle key={c.d} r="4">
                {c.volta ? (
                  <animateMotion
                    dur={c.dur}
                    repeatCount="indefinite"
                    keyPoints="1;0"
                    keyTimes="0;1"
                    calcMode="linear"
                    path={c.d}
                  />
                ) : (
                  <animateMotion dur={c.dur} repeatCount="indefinite" path={c.d} />
                )}
              </circle>
            ))}
          </g>
        </svg>

        <div className="absolute top-1/2 left-1/2 -mt-[75px] -ml-[75px] grid size-[150px] place-items-center">
          <div
            className="glow absolute -inset-[30px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(49,235,210,.35), transparent 65%)" }}
          />
          <div className="relative grid size-[132px] place-items-center rounded-[36px] border border-turquesa/45 bg-cartao shadow-[0_20px_60px_rgba(0,0,0,.5)]">
            <Image src="/images/logo/marca.svg" alt="" width={74} height={59} className="h-auto w-[74px]" />
          </div>
        </div>

        {BALOES.map((b) => (
          <div
            key={b.rotulo}
            className={`float absolute hidden items-center gap-3 rounded-[14px] border border-white/10 bg-[rgba(11,28,56,.92)] px-4 py-3 text-[14.5px] font-medium min-[901px]:flex ${b.posicao}`}
            style={{ animationDelay: b.atraso }}
          >
            <span
              className={`size-2 rounded-full ${b.pisca ? "blink" : ""}`}
              style={{ background: b.cor }}
            />
            {b.rotulo} <b className="font-semibold" style={{ color: b.corEstado }}>{b.estado}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
