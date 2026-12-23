import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import GlmLlmPage from "./GlmLlmPage.jsx";
import "./index.css";
import "./styles.css";
import "./styles/catalog-showcase.css";

const isGlmLlm = window.location.pathname.replace(/\/+$/, "") === "/glmllm";

createRoot(document.getElementById("root")).render(isGlmLlm ? <GlmLlmPage /> : <App />);
