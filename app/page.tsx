import Clientes from "./components/Clientes";
import Menu from "./components/Menu";
import Topo from "./components/Topo";

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <Topo />
        <Clientes />
      </main>
    </>
  );
}
