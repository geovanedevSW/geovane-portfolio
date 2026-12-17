import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "next-themes";
import { LazyMotion } from "motion/react";
import App from "@/App";
import "./index.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {/* domAnimation (sem projeção de layout) carregado à parte; os ícones usam `m`. */}
      <LazyMotion features={() => import("@/lib/motion-features").then((mod) => mod.default)} strict>
        <App />
      </LazyMotion>
    </ThemeProvider>
  </React.StrictMode>,
);
