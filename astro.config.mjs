// @ts-check
import { defineConfig } from "astro/config";
// docs.schematize.org — renderiza a OpenAPI (Redoc self-hosted). Os arquivos de
// spec (openapi.yaml/json) e o redoc.standalone.js ficam em public/ (servidos crus).
export default defineConfig({ site: "https://docs.schematize.org" });
