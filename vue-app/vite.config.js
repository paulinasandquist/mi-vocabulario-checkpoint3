import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// base: "./" gör att den byggda appen fungerar i vilken mapp som helst
// på webbservern (t.ex. https://webbkurs.ei.hv.se/~användare/vue/).
export default defineConfig({
  plugins: [vue()],
  base: "./"
});
