import { BrowserRouter, Routes, Route } from "react-router-dom";

import Solicitacoes from "./pages/Solicitacoes";
import Responder from "./pages/Responder";
import Configuracoes from "./pages/Configuracoes";
import Sair from "./pages/Sair";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Solicitacoes />} />

        <Route
          path="/responder"
          element={<Responder />}
        />

        <Route
          path="/configuracoes"
          element={<Configuracoes />}
        />

        <Route
          path="/sair"
          element={<Sair />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;