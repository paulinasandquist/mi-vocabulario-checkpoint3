import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" gör att den byggda appen fungerar i vilken mapp som helst
// på webbservern (t.ex. https://webbkurs.ei.hv.se/~användare/react/).
export default defineConfig({
  plugins: [react()],
  base: "./"
});
