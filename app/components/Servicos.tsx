"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useSemAnimacao } from "../lib/useSemAnimacao";

const TEMPO_TROCA = 6000;

// Ilustrações decorativas de cada serviço
function IlustracaoGestao() {
  const linhas = [
    { nome: "SRV-01", cores: ["#31EBD2", "#31EBD2"], atrasos: ["0s", ".3s"] },
    { nome: "SRV-02", cores: ["#31EBD2", "#138CFF"], atrasos: [".6s", ".1s"] },
    { nome: "NUVEM", cores: ["#31EBD2", "#31EBD2"], atrasos: [".9s", ".4s"] },
  ];
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border border-white/8 bg-cartao p-6">
      {linhas.map((l) => (
        <div key={l.nome} className="flex items-center gap-3.5 rounded-xl bg-[#10264A] p-4">
          {l.cores.map((cor, i) => (
            <span
              key={i}
              className="blink size-[9px] rounded-full"
              style={{ background: cor, animationDelay: l.atrasos[i] }}
            />
          ))}
          <span className="h-1.5 flex-1 rounded-[3px] bg-white/12" />
          <span className="font-mono text-[13px] text-turquesa">{l.nome}</span>
        </div>
      ))}
    </div>
  );
}

function IlustracaoSeguranca() {
  return (
    <div className="relative grid h-[236px] place-items-center overflow-hidden rounded-[20px] border border-white/8 bg-cartao">
      <svg width="140" height="160" viewBox="0 0 32 36" fill="none" stroke="#31EBD2" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M16 2L3 7v9q0 10 13 18 13-8 13-18V7Z" fill="rgba(49,235,210,.08)" />
        <path d="M10.5 17.5l4 4 7-8" strokeWidth="1.8" />
      </svg>
      <div className="scan absolute top-1/2 right-[18%] left-[18%] h-0.5 bg-turquesa shadow-[0_0_18px_4px_rgba(49,235,210,.5)]" />
    </div>
  );
}

function IlustracaoBackup() {
  return (
    <div className="flex h-[236px] flex-col items-center justify-center gap-6 rounded-[20px] border border-white/8 bg-cartao px-6 min-[561px]:px-10">
      <svg className="float" width="110" height="80" viewBox="0 0 32 24" fill="none" stroke="#7CC0FF" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M9 21H7a6 6 0 0 1-1-12 8.5 8.5 0 0 1 16.5 1A5.5 5.5 0 0 1 22 21h-2M16 23V12m-4 4 4-4 4 4" />
      </svg>
      <div className="w-full">
        <div className="mb-2.5 flex justify-between font-mono text-[13px] text-[#7CC0FF]">
          <span>Copiando para a nuvem</span>
          <span>•••</span>
        </div>
        <div className="h-2 overflow-hidden rounded bg-white/10">
          <div className="fill h-full rounded bg-azul" />
        </div>
      </div>
    </div>
  );
}

function IlustracaoMonitoramento() {
  return (
    <div className="h-[236px] rounded-[20px] border border-white/8 bg-cartao p-6">
      <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="size-full">
        <g stroke="rgba(255,255,255,.07)">
          <path d="M0 45H400M0 90H400M0 135H400" />
        </g>
        <path
          className="draw"
          d="M0 130 L40 120 L80 126 L120 96 L160 104 L200 70 L240 82 L280 48 L320 60 L360 30 L400 40"
          fill="none"
          stroke="#31EBD2"
          strokeWidth="3"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

const SERVICOS: { titulo: string; texto: string; ilustracao: ReactNode }[] = [
  {
    titulo: "Gestão de TI",
    texto:
      "Administramos servidores e sistemas, locais e em nuvem, para manter a infraestrutura da sua empresa funcionando.",
    ilustracao: <IlustracaoGestao />,
  },
  {
    titulo: "Segurança da Informação",
    texto:
      "Controlamos o acesso aos sistemas e protegemos os dados da empresa contra ameaças e usos indevidos.",
    ilustracao: <IlustracaoSeguranca />,
  },
  {
    titulo: "Backup em Nuvem",
    texto:
      "Configuramos cópias de segurança na nuvem para você recuperar arquivos em caso de falha ou exclusão acidental.",
    ilustracao: <IlustracaoBackup />,
  },
  {
    titulo: "Monitoramento",
    texto:
      "Acompanhamos o desempenho dos sistemas em tempo real e configuramos alertas para identificar falhas e lentidão.",
    ilustracao: <IlustracaoMonitoramento />,
  },
];

export default function Servicos() {
  const [ativo, setAtivo] = useState(0);
  // Parado de vez quando a pessoa escolhe uma aba; parado por um tempo com mouse ou foco na seção
  const [escolhido, setEscolhido] = useState(false);
  const [emUso, setEmUso] = useState(false);
  const semAnimacao = useSemAnimacao();
  const abas = useRef<(HTMLButtonElement | null)[]>([]);

  const girando = !escolhido && !emUso && !semAnimacao;

  useEffect(() => {
    if (!girando) return;
    const t = setTimeout(() => setAtivo((a) => (a + 1) % SERVICOS.length), TEMPO_TROCA);
    return () => clearTimeout(t);
  }, [girando, ativo]);

  const escolher = (i: number) => {
    setEscolhido(true);
    setAtivo(i);
  };

  const aoTeclar = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const total = SERVICOS.length;
    const destino =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % total
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + total) % total
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? total - 1
              : null;
    if (destino === null) return;
    e.preventDefault();
    escolher(destino);
    abas.current[destino]?.focus();
  };

  const servico = SERVICOS[ativo];

  return (
    <section
      id="servicos"
      className="rounded-t-[40px] bg-claro py-20 text-tinta min-[901px]:py-[120px]"
      onMouseEnter={() => setEmUso(true)}
      onMouseLeave={() => setEmUso(false)}
      onFocus={() => setEmUso(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEmUso(false);
      }}
    >
      <div className="w grid grid-cols-1 items-start gap-10 min-[901px]:grid-cols-2 min-[901px]:gap-16">
        <div className="rv">
          <p className="mb-3.5 text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa-escuro">
            Serviços
          </p>
          <h2 className="hd mb-9 text-[34px] leading-[1.06] font-bold min-[901px]:text-[50px]">
            Tudo o que a sua TI precisa, em um só lugar.
          </h2>

          <div role="tablist" aria-label="Serviços" aria-orientation="vertical" className="flex flex-col gap-3">
            {SERVICOS.map((s, i) => {
              const selecionado = i === ativo;
              return (
                <button
                  key={s.titulo}
                  ref={(el) => {
                    abas.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`aba-${i}`}
                  aria-selected={selecionado}
                  aria-controls="painel-servico"
                  tabIndex={selecionado ? 0 : -1}
                  onClick={() => escolher(i)}
                  onKeyDown={(e) => aoTeclar(e, i)}
                  className={`tab relative flex cursor-pointer items-center gap-5 overflow-hidden rounded-[18px] border px-6 py-[22px] text-left ${
                    selecionado ? "border-turquesa bg-white" : "border-[#DCE6F0] bg-transparent"
                  }`}
                >
                  <span className="hd text-[15px] font-semibold text-azul-escuro">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="hd text-[21px] font-semibold min-[561px]:text-2xl">{s.titulo}</span>
                  {selecionado && girando && (
                    <span key={ativo} className="bar absolute bottom-0 left-0 h-[3px] bg-turquesa" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="painel-servico"
          role="tabpanel"
          aria-labelledby={`aba-${ativo}`}
          className="rv relative min-h-[470px] overflow-hidden rounded-[28px] bg-fundo-2 p-6 text-white min-[561px]:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div key={ativo} className="pin relative flex flex-col gap-7">
            <div aria-hidden="true">{servico.ilustracao}</div>
            <div>
              <h3 className="hd mb-3 text-[26px] font-bold min-[561px]:text-[30px]">{servico.titulo}</h3>
              <p className="mb-6 text-[17px] leading-[1.65] text-texto-2">{servico.texto}</p>
              <a href="#contato" className="font-semibold text-turquesa hover:text-[#9BF7EC]">
                Quero saber mais <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
