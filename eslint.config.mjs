import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Site estático servido pelo nginx: links entre páginas são <a> normais de propósito.
  // (Com <Link>, o export estático pede arquivos de pré-carregamento que não gera e dá 404.)
  {
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
  // api/ é um serviço Node em CommonJS, separado do Next
  {
    files: ["api/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "api/node_modules/**",
    "entrega/**",
  ]),
]);

export default eslintConfig;
