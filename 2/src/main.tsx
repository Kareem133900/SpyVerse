import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// تسجيل عامل الخدمة — يجعل اللعبة تعمل دون إنترنت وقابلة للتثبيت (PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // البيئة الحالية لا تدعم عامل الخدمة — اللعبة تعمل عاديًا
    });
  });
}
