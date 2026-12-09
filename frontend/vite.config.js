import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base:'/EMI-calculator',
  server: { port: 5173 }
});
