import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base = اسم المستودع حتى يعمل على GitHub Pages: https://husseinammar-cy.github.io/phishshield/
export default defineConfig({ base: "/phishshield/", plugins: [react()] });
