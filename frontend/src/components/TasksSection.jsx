import { useState, useEffect } from "react";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";
import { getTasks, deleteTask, toggleTaskComplete } from "../services/api";

export default function TasksSection() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  async function fetchTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Erro ao buscar tarefas:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  }

  async function handleToggle(id) {
    await toggleTaskComplete(id);
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, status: t.status === "concluida" ? "pendente" : "concluida" } : t
    ));
  }

  function handleEdit(task) {
    setEditingTask(task);
    setShowModal(true);
  }

  function handleModalClose() {
    setShowModal(false);
    setEditingTask(null);
    fetchTasks(); // recarrega após criar/editar 
  }

  const total = tasks.length;
  const pendentes = tasks.filter((t) => t.status !== "concluida").length;
  const concluidas = tasks.filter((t) => t.status === "concluida").length;

  return (
    <section className="tasks-section content-active">
      {/* -------Cards de estatísticas----------- */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <span>Total</span>
            <h2>{total}</h2>
          </div>
          <i className="fas fa-list-check"></i>
        </div>
        <div className="stat-card">
          <div className="stat-info">
            <span>Pendentes</span>
            <h2>{pendentes}</h2>
          </div>
          <i className="far fa-circle stat-icon"></i>
        </div>
        <div className="stat-card">
          <div className="stat-info">
            <span>Concluídas</span>
            <h2>{concluidas}</h2>
          </div>
          <i className="far fa-check-circle icon-green stat-icon"></i>
        </div>
      </section>

      {/* ---------Lista de tarefas--------------- */}
      <section className="tasks-section">
        <div className="tasks-header">
          <h2>Suas Tarefas</h2>
          <button className="btn-new" onClick={() => setShowModal(true)}>
            + Nova Tarefa
          </button>
        </div>

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Carregando tarefas...</p>
        ) : tasks.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>Nenhuma tarefa encontrada.</p>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onToggle={handleToggle}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </section>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={handleModalClose}
        />
      )}
    </section>
  );
}
