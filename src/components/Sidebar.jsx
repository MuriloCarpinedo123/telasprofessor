import { Link } from "react-router-dom";
import "../styles/Sidebar.css";
import logo from "../assets/image.png";
import cps from "../assets/cps.png";

function Sidebar() {
  return (
    <div className="sidebar">

      <img
        src={logo}
        alt="Logo Visão Escolar"
        className="logo"
       />

      <Link to="/">Solicitações</Link>

      <Link to="/configuracoes">
        Configurações
      </Link>

      <Link to="/sair">
        Sair
      </Link>

      <img
        src={cps}
        alt="Logo cps"
        className="cps"
       />

    </div>
  );
}

export default Sidebar;