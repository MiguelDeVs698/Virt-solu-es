const EVENTOS = [
  { hora: "08:00", cor: "#31EBD2", texto: "Backup em nuvem concluído" },
  { hora: "08:15", cor: "#31EBD2", texto: "Servidores online" },
  { hora: "09:42", cor: "#FFB454", texto: "Lentidão detectada no sistema" },
  { hora: "09:47", cor: "#31EBD2", texto: "Lentidão resolvida" },
  { hora: "11:20", cor: "#7CC0FF", texto: "Acesso não autorizado bloqueado" },
  { hora: "13:05", cor: "#31EBD2", texto: "Atualizações de segurança aplicadas" },
];

function Evento({ e, copia }: { e: (typeof EVENTOS)[number]; copia?: boolean }) {
  return (
    <li
      className="flex gap-4 py-3.5 leading-[1.35]"
      aria-hidden={copia || undefined}
      data-copia={copia || undefined}
    >
      <span className="text-[#7F93B2]">{e.hora}</span>
      <span aria-hidden="true" style={{ color: e.cor }}>
        ●
      </span>
      <span>{e.texto}</span>
    </li>
  );
}

export default function ComoCuidamos() {
  return (
    <section id="ao-vivo" className="bg-claro pb-20 text-tinta min-[901px]:pb-[120px]">
      <div className="w grid grid-cols-1 items-center gap-10 rounded-[32px] bg-fundo-2 px-5 py-8 text-white min-[400px]:p-8 min-[901px]:grid-cols-2 min-[901px]:gap-16 min-[901px]:p-16">
        <div className="rv">
          <p className="mb-3.5 text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa">
            Como cuidamos
          </p>
          <h2 className="hd mb-5 text-[34px] leading-[1.08] font-bold min-[901px]:text-[46px]">
            Enquanto você cuida do negócio, a Virt cuida da TI.
          </h2>
          <p className="text-lg leading-[1.65] text-texto-2">
            Servidores, segurança, backup e monitoramento acompanhados de perto, para identificar
            falhas e lentidão antes que atrapalhem o seu dia.
          </p>
        </div>

        <figure className="rv overflow-hidden rounded-[22px] border border-white/8 bg-cartao">
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/8 px-[22px] py-4">
            <span className="flex items-center gap-2.5 text-sm font-semibold">
              <span aria-hidden="true" className="pulse size-2 rounded-full bg-turquesa" />
              Painel Virt · ao vivo
            </span>
            <span className="text-[13px] text-[#8DA0BD]">Exemplo ilustrativo</span>
          </figcaption>
          <div className="feedw h-[260px] overflow-hidden">
            <ul className="feed px-[22px] font-mono text-sm">
              {EVENTOS.map((e) => (
                <Evento key={e.hora + e.texto} e={e} />
              ))}
              {EVENTOS.map((e) => (
                <Evento key={"copia" + e.hora + e.texto} e={e} copia />
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
}
