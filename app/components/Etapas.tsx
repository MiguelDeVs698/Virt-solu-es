const ETAPAS = [
  { titulo: "Diagnóstico", texto: "Entendemos como está a TI da sua empresa hoje." },
  { titulo: "Planejamento", texto: "Montamos um plano para o tamanho da sua operação." },
  { titulo: "Implantação", texto: "Colocamos tudo para funcionar sem parar o seu dia a dia." },
  { titulo: "Acompanhamento", texto: "Seguimos cuidando da sua infraestrutura depois da entrega." },
];

export default function Etapas() {
  return (
    <section id="etapas" className="bg-white py-20 text-tinta min-[901px]:py-[120px]">
      <div className="w">
        <div className="rv mb-16 text-center">
          <p className="mb-3.5 text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa-escuro">
            Etapas
          </p>
          <h2 className="hd mx-auto max-w-[720px] text-[34px] leading-[1.06] font-bold min-[901px]:text-[50px]">
            Do diagnóstico ao acompanhamento.
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-[31px] right-[12.5%] left-[12.5%] hidden h-0.5 bg-[#DCE6F0] min-[901px]:block"
          >
            <div className="line h-full origin-left bg-turquesa" />
          </div>

          <ol className="relative grid grid-cols-1 gap-10 text-center min-[561px]:grid-cols-2 min-[901px]:grid-cols-4 min-[901px]:gap-6">
            {ETAPAS.map((e, i) => {
              const ultima = i === ETAPAS.length - 1;
              return (
                <li key={e.titulo} className="rv">
                  <div
                    aria-hidden="true"
                    className={`hd mx-auto mb-[22px] grid size-16 place-items-center rounded-full text-xl font-bold tracking-normal ${
                      ultima
                        ? "pulse bg-turquesa text-[#04121F]"
                        : "bg-fundo-2 text-turquesa shadow-[0_0_0_8px_#FFFFFF]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="hd mb-2.5 text-[22px] font-bold">{e.titulo}</h3>
                  <p className="mx-auto max-w-[240px] text-base leading-[1.6] text-tinta-2">{e.texto}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
