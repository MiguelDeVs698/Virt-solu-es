import Clientes from "./components/Clientes";
import ComoCuidamos from "./components/ComoCuidamos";
import Contato from "./components/Contato";
import Etapas from "./components/Etapas";
import Menu from "./components/Menu";
import Revelar from "./components/Revelar";
import Rodape from "./components/Rodape";
import Servicos from "./components/Servicos";
import Sobre from "./components/Sobre";
import Topo from "./components/Topo";

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <Topo />
        <Clientes />
        <Servicos />
        <ComoCuidamos />
        <Etapas />
        <Sobre />
        <Contato />
      </main>
      <Rodape />
      <Revelar />
    </>
  );
}
