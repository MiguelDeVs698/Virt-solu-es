"use client";

import { useEffect } from "react";

/**
 * Revela as seções ao rolar (.rv e .line ganham a classe .visivel).
 * Usa IntersectionObserver para funcionar em todos os navegadores, inclusive o Safari.
 */
export default function Revelar() {
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>(".rv, .line");
    if (!("IntersectionObserver" in window)) {
      alvos.forEach((el) => el.classList.add("visivel"));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  return null;
}
