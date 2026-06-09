import Sidebar from "../components/Sidebar";
import "../styles/Sair.css";

function Sair() {
  return (
    <div className="container">

      <Sidebar />

      <div className="conteudo">

        <h1 className="titulo">Sair</h1>

        <p>
          Tela ilustrativa de logout.
        </p>

      </div>

    </div>
  );
}

export default Sair;