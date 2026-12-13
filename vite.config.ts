import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// base relativa: funciona en cualquier repositorio de GitHub Pages.
// singlefile: dist/index.html también se abre con doble clic.
export default defineConfig({ base: "./", plugins: [viteSingleFile()] });
