import Sidebar from "../components/Sidebar";
import "../styles/Responder.css";

function Responder() {
  return (
    <div className="container">

      <Sidebar />

      <div className="conteudo">

        <h1 className="titulo">Responder Solicitação</h1>

        <div className="card">

          <h3>ID Solicitação: 123456</h3>

          <p>Aluno: João da Silva</p>

          <p>
            Motivo: Solicitação de troca de turma.
          </p>

        </div>

        <textarea
          placeholder="Digite sua resposta..."
          rows="8"
        />

        <br />

        <button className="Rspnd">
          Enviar Resposta
        </button>

      </div>

    </div>
  );
}

export default Responder;