import { useState } from "react";
import RegisterModal from "./RegisterModal";

export default function Header() {
  const [showModal, setShowModal] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo-area">
          <div className="icon-box">
            <img
              src="/veldon (logo).png"
              style={{ width: "80px" }}
              alt="Veldon logo"
            />
          </div>
          <div>
            <h1>VELDON</h1>
            <p>Administrador de tarefas</p>
          </div>
        </div>
        <div className="botton-register">
          <button className="btn-register" onClick={() => setShowModal(true)}>
            Registrar
          </button>
        </div>
      </div>

      {showModal && <RegisterModal onClose={() => setShowModal(false)} />}
    </header>
  );
}
