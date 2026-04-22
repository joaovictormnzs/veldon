import { useState, useEffect } from "react";
import { createTask, updateTask, getUsers } from "../services/api";

export default function TaskModal({ task, onClose }) {
  const isEditing = !!task;

  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "Baixa",
    created_by_id: task?.created_by_id || "",
    assigned_to_id: task?.assigned_to_id || "",
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  function handleChange(e) {
    const updated = { ...form, [e.target.name]: e.target.value };
    // se trocar o criador para liderado, limpa o "atribuir para"
    if (e.target.name === "created_by_id") {
      const selected = users.find((u) => u.id === Number(e.target.value));
      if (selected?.role !== "Lider") {
        updated.assigned_to_id = "";
      }
    }
    setForm(updated);
  }

  // verifica se o criador selecionado é lider
  const creatorRole = users.find(
    (u) => u.id === Number(form.created_by_id),
  )?.role;
  const isLider = creatorRole === "Lider";

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = {
        ...form,
        created_by_id: Number(form.created_by_id),
        assigned_to_id: form.assigned_to_id
          ? Number(form.assigned_to_id)
          : null,
      };
      if (isEditing) {
        await updateTask(task.id, payload);
      } else {
        await createTask(payload);
      }
      onClose();
    } catch (err) {
      setError("Erro ao salvar tarefa. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" style={{ display: "flex" }}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{isEditing ? "Editar Tarefa" : "Nova Tarefa"}</h2>
          <button className="btn-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título</label>
            <input
              type="text"
              name="title"
              required
              placeholder="Título"
              value={form.title}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Descrição</label>
            <textarea
              name="description"
              rows="3"
              placeholder="Descrição"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Prioridade</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="Baixa">Baixa</option>
                <option value="Media">Média</option>
                <option value="Alta">Alta</option>
              </select>
            </div>
            <div className="form-group">
              <label>Criado por:</label>
              <select
                name="created_by_id"
                value={form.created_by_id}
                onChange={handleChange}
                required
              >
                <option value="">-- Selecionar --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* só aparece para líderes */}
          {isLider && (
            <div className="form-group">
              <label>Atribuir para:</label>
              <select
                name="assigned_to_id"
                value={form.assigned_to_id}
                onChange={handleChange}
              >
                <option value="">-- Selecionar --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && <p style={{ color: "red", fontSize: "13px" }}>{error}</p>}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Salvando..." : isEditing ? "Salvar" : "Criar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
