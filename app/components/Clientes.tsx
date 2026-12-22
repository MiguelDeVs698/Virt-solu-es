import Image from "next/image";

const CLIENTES = [
  { arquivo: "engie.png", nome: "ENGIE", largura: 160 },
  { arquivo: "sicoob.png", nome: "Sicoob", largura: 160 },
  { arquivo: "cagepa.png", nome: "CAGEPA", largura: 160 },
  { arquivo: "coopsebrae.png", nome: "Coopsebrae", largura: 160 },
  { arquivo: "trt.png", nome: "TRT da 14ª Região", largura: 160 },
  { arquivo: "pbsoft.png", nome: "PBSoft", largura: 200 },
  { arquivo: "produtos.png", nome: "Produtos Cariri", largura: 160 },
  { arquivo: "eticons.png", nome: "Eticons", largura: 200 },
  { arquivo: "cooperlegis.png", nome: "Cooperlegis", largura: 160 },
];

function Logo({ cliente, copia }: { cliente: (typeof CLIENTES)[number]; copia?: boolean }) {
  return (
    <li
      className="grid h-24 w-[190px] flex-none place-items-center rounded-2xl bg-white"
      aria-hidden={copia || undefined}
      data-copia={copia || undefined}
    >
      <Image
        src={`/images/clientes/${cliente.arquivo}`}
        alt={copia ? "" : cliente.nome}
        width={cliente.largura}
        height={100}
        className="h-[60px] w-[140px] object-contain"
      />
    </li>
  );
}

export default function Clientes() {
  return (
    <section aria-labelledby="clientes-titulo" className="pt-12 pb-[88px]">
      <h2
        id="clientes-titulo"
        className="mb-[26px] text-center text-[13px] font-semibold uppercase tracking-[.16em] text-[#7F93B2]"
      >
        Quem confia na Virt
      </h2>
      <div className="mqw">
        {/* A lista aparece duas vezes para a rolagem não ter emenda; a cópia fica escondida dos leitores de tela */}
        <ul className="mq">
          {CLIENTES.map((c) => (
            <Logo key={c.arquivo} cliente={c} />
          ))}
          {CLIENTES.map((c) => (
            <Logo key={`copia-${c.arquivo}`} cliente={c} copia />
          ))}
        </ul>
      </div>
    </section>
  );
}
