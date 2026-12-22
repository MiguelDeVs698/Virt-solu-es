export default function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-white pt-10 pb-20 text-tinta min-[901px]:pb-[120px]">
      <div className="w rv max-w-[980px] text-center">
        <h2
          id="sobre-titulo"
          className="mb-[22px] text-[13px] font-semibold uppercase tracking-[.14em] text-turquesa-escuro"
        >
          Sobre a Virt
        </h2>
        <p className="hd text-2xl leading-[1.3] font-medium min-[901px]:text-4xl">
          Com sede em João Pessoa, na Paraíba, a Virt Soluções atende empresas de diferentes portes.{" "}
          <span className="text-azul-escuro">
            Planejamos e administramos a infraestrutura de TI de acordo com as necessidades de cada
            operação.
          </span>
        </p>
      </div>
    </section>
  );
}
