"use client";

import { useSyncExternalStore } from "react";

const nada = () => () => {};
const ANO_DO_BUILD = new Date().getFullYear();

/** Ano atual: vem do build e é atualizado no navegador, para não ficar velho sem um novo build. */
export default function Ano() {
  const ano = useSyncExternalStore(nada, () => new Date().getFullYear(), () => ANO_DO_BUILD);
  return <>{ano}</>;
}
