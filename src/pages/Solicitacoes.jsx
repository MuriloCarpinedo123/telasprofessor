import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";
import "../styles/Solicitacoes.css";

function Solicitacoes() {
  return (
    <div className="container">

      <Sidebar />

      <div className="conteudo">

        
        <h1 className="titulo">Solicitações Alunos</h1>
        <p>
            Verique as solicitações enviadas pelos alunos
        </p>
      
        

        <input
          type="text"
          placeholder="Pesquisar..."
        />

        <div className="card">

          <h3>ID Solicitação: 123456</h3>

          <p>Motivo do aluno</p>

          <p>Curso e Ano</p>

          <p>RM</p>

          <Link to="/responder">
            <button className="Rspnd">Responder</button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Solicitacoes;