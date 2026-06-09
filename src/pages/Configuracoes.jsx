import Sidebar from "../components/Sidebar";
import "../styles/Configuracoes.css";

function Configuracoes() {
  return (
    <div className="container">

      <Sidebar />

      <div className="conteudo">

        <h1 className="titulo">Configurações</h1>

        <div className="config">
          <input
          type="text"
          placeholder="Nome..."
        />
        </div>

        <div className="config">
          <input
          type="text"
          placeholder="E-mail..."
        />
        </div>

      </div>

    </div>
  );
}

export default Configuracoes;