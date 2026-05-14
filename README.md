<div align="center">
Veldon
 
**Gerenciador de tarefas moderno e intuitivo**
 
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
 
</div>

 
## 📌 Sobre o Projeto
 
O **Veldon** é uma aplicação web full-stack para gerenciamento de tarefas, desenvolvida com React no frontend e FastAPI no backend. Com ele, você pode criar, organizar, acompanhar e concluir suas tarefas de forma simples e eficiente.
 
---
 
## 🚀 Funcionalidades
 
- ✏️ Criar, editar e excluir tarefas
- ✅ Marcar tarefas como concluídas
- 📋 Visualizar todas as tarefas em uma interface clara
- 🔍 Filtrar tarefas por status
- 👥 Sistema de hierarquia entre líder e liderado
- 🔒 Controle de autonomia: líder pode restringir criação de tarefas pelos liderados
- ⚡ API rápida e responsiva com FastAPI
---
 
## 👥 Sistema de Hierarquia
 
O Veldon possui um modelo de hierarquia entre **Líder** e **Liderado**:
 
| Ação                                      | Líder | Liderado |
|-------------------------------------------|:-----:|:--------:|
| Criar tarefas para si mesmo               | ✅    | ✅       |
| Criar tarefas para liderados              | ✅    | ❌       |
| Ativar modo restrito para liderados       | ✅    | ❌       |
| Criar tarefas no modo restrito ativo      | ✅    | ❌       |
| Executar tarefas propostas pelo líder     | ✅    | ✅       |
 
### Modo Restrito
 
Quando o líder ativa o **modo restrito**, os liderados deixam de poder criar novas tarefas e passam a trabalhar apenas nas tarefas atribuídas pelo líder. Isso garante maior controle sobre o fluxo de trabalho da equipe.
