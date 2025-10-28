import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { GithubProvider } from "./context/GithubContext.jsx";
import { CssBaseline } from "@mui/material";
import { ThemeProviderContext } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <CssBaseline />
    <ThemeProviderContext>
      <GithubProvider>
        <App />
      </GithubProvider>
    </ThemeProviderContext>
  </>
);
