import { useState } from "react";
import { registerUser } from "../services/api";

export default function RegisterModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    access_key: "",
    role: "Liderado",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isLider = form.role === "Lider";

  function handleChange(e) {
    const updated = { ...form, [e.target.name]: e.target.value };
    // se trocar para liderado, limpa a chave de acesso
    if (e.target.name === "role" && e.target.value !== "Lider") {
      updated.access_key = "";
    }
    setForm(updated);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (isLider && !form.access_key) {
      setError("Informe a chave de acesso para líder.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name,
        role: form.role,
        access_key: isLider ? form.access_key : null,
      };
      await registerUser(payload);
      onClose();
    } catch (err) {
      setError("Chave de acesso inválida ou erro ao registrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" style={{ display: "flex" }}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>Registrar Usuário</h2>
          <button className="btn-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nome</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Nome do usuário"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Cargo</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="Lider">Líder</option>
              <option value="Liderado">Liderado</option>
            </select>
          </div>

          {/* só aparece quando Líder está selecionado */}
          {isLider && (
            <div className="form-group">
              <label>Chave de acesso</label>
              <input
                type="password"
                name="access_key"
                placeholder="Chave de acesso para líder"
                value={form.access_key}
                onChange={handleChange}
              />
            </div>
          )}

          {error && <p style={{ color: "red", fontSize: "13px" }}>{error}</p>}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
