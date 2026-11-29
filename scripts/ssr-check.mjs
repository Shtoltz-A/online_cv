/* Render-path smoke test: executes every component via vite SSR loading. */
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const html = renderToString(React.createElement(App));
  const markers = [
    'id="top"', 'id="about"', 'id="experience"', 'id="skills"',
    'id="projects"', 'id="education"', 'id="quotes"', 'id="contact"',
    "Human Agent Profile", "Andrii Dmytriiev", "Orange France", "RESONANCE",
    "TDF", "Sade Telecom", "Advanced RAG", "Université de Montpellier", "andrii.dmytriiev@gmail.com",
    "Advanced Multi-Format RAG System", "Agentic Python-to-Rust Converter", "Outside of work",
    "/images/portrait.jpg", "approved this human agent",
    "Download CV", "Open mail draft", "Operating principles",
    "Send a message", "All signals reserved",
  ];
  const missing = markers.filter((m) => !html.includes(m));
  console.log("rendered bytes:", html.length);
  console.log("reveal blocks:", (html.match(/class="reveal/g) || []).length);
  console.log("svg count:", (html.match(/<svg/g) || []).length);
  if (missing.length) {
    console.error("MISSING MARKERS:", missing);
    process.exitCode = 1;
  } else {
    console.log("ALL MARKERS PRESENT ✓");
  }
} catch (err) {
  console.error("RENDER FAILED:", err);
  process.exitCode = 1;
} finally {
  await server.close();
}