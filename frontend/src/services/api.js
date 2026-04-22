const API_URL = "http://localhost:8000"; // 👈 altere se necessário

// ─── TAREFAS ────────────────────────────────────────────

// GET /tasks
export async function getTasks() {
  const res = await fetch(`${API_URL}/tasks`);
  if (!res.ok) throw new Error("Erro ao buscar tarefas");
  return res.json();
}

// GET /tasks/:id
export async function getTask(id) {
  const res = await fetch(`${API_URL}/tasks/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar tarefa");
  return res.json();
}

// POST /tasks
export async function createTask(data) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erro ao criar tarefa");
  return res.json();
}

// PUT /tasks/:id
export async function updateTask(id, data) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erro ao atualizar tarefa");
  return res.json();
}

// PATCH /tasks/:id/complete
export async function toggleTaskComplete(id) {
  const res = await fetch(`${API_URL}/tasks/${id}/complete`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Erro ao concluir tarefa");
  return res.json();
}

// DELETE /tasks/:id
export async function deleteTask(id) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erro ao excluir tarefa");
}

// POST /config/only-leader
export async function setOnlyLeaderMode(onlyLeader) {
  const res = await fetch(
    `${API_URL}/config/only-leader?only_leader=${onlyLeader}`,
    {
      method: "POST",
    },
  );
  if (!res.ok) throw new Error("Erro ao alterar modo");
  return res.json();
}

// ─── USUÁRIOS ───────────────────────────────────────────

// GET /users/
export async function getUsers() {
  const res = await fetch(`${API_URL}/users/`);
  if (!res.ok) throw new Error("Erro ao buscar usuários");
  return res.json();
}

// GET /users/:id
export async function getUser(id) {
  const res = await fetch(`${API_URL}/users/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar usuário");
  return res.json();
}

// POST /users
export async function registerUser(data) {
  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erro ao registrar usuário");
  return res.json();
}

// DELETE /users/user/:id
export async function deleteUser(id) {
  const res = await fetch(`${API_URL}/users/user/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erro ao excluir usuário");
}
