import { createRoot } from "react-dom/client";
import "./assets/global.css";
import App from "./App.jsx";
import { AuthProvider } from "./components/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <App />
  </AuthProvider>,
);
