export default function TaskCard({ task, onDelete, onToggle, onEdit }) {
  const concluida = task.completed;

  const priorityLabel = {
    Baixa: "Baixa",
    Media: "Média",
    Alta: "Alta",
  };

  const priorityClass = {
    Baixa: "badge-baixa",
    Media: "badge-media",
    Alta: "badge-alta",
  };

  const createdAt = task.created_at
    ? new Date(task.created_at).toLocaleDateString("pt-BR")
    : "";

  return (
    <article
      className={`task-card ${concluida ? "completed" : ""}`}
      data-status={task.status}
    >
      <div className="task-top">
        <div className="task-title-group">
          <button
            className="btn-check-task"
            title="Concluir tarefa"
            onClick={() => onToggle(task.id)}
          >
            <i
              className={`${concluida ? "fas fa-check-circle" : "far fa-circle"} task-check`}
            ></i>
          </button>
          <div>
            <h3 style={{ textDecoration: concluida ? "line-through" : "none" }}>
              {task.title}
            </h3>
            <span
              className={`status-badge ${concluida ? "badge-concluida" : "badge-pendente"}`}
            >
              {concluida ? "Concluída" : "Pendente"}
            </span>
            <span
              className={`priority-badge ${priorityClass[task.priority] || ""}`}
            >
              {priorityLabel[task.priority] || task.priority}
            </span>
          </div>
        </div>
        <div className="task-actions">
          <button title="Editar" onClick={() => onEdit(task)}>
            <i className="fas fa-pencil-alt"></i>
          </button>
          <button title="Excluir" onClick={() => onDelete(task.id)}>
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        {task.created_by?.name && (
          <span className="task-meta-item">
            <i className="fas fa-user"></i> Criado por:{" "}
            <strong>{task.created_by.name}</strong>
          </span>
        )}
        {task.assigned_to?.name &&
          task.assigned_to_id !== task.created_by_id && (
            <span className="task-meta-item">
              <i className="fas fa-user-check"></i> Atribuído para:{" "}
              <strong>{task.assigned_to.name}</strong>
            </span>
          )}
        {createdAt && <span className="task-date">Criada em {createdAt}</span>}
      </div>
    </article>
  );
}
