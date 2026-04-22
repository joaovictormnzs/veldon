import { useState } from "react";
import Header from "./components/Header";
import TasksSection from "./components/TasksSection";
import "./styles/style.css";
import "./styles/cards.css";
import "./styles/modal.css";

function App() {
  const [activeTab, setActiveTab] = useState("tarefas");

  return (
    <>
      <Header />
      <main className="container">
        <nav className="tabs">
          <button
            className={`tab ${activeTab === "tarefas" ? "active" : ""}`}
            onClick={() => setActiveTab("tarefas")}
          >
            Minhas Tarefas
          </button>
          <button
            className={`tab ${activeTab === "usuarios" ? "active" : ""}`}
            onClick={() => setActiveTab("usuarios")}
          >
            Usuários
          </button>
        </nav>

        {activeTab === "tarefas" && <TasksSection />}
        {activeTab === "usuarios" && (
          <p style={{ color: "var(--text-muted)" }}>Aba de usuários em breve.</p>
        )}
      </main>
    </>
  );
}

export default App;
