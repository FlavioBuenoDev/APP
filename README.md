# Monorepo: Sistema de Agendamento

Este projeto contém:
- **Frontend:** Qwik + Tailwind CSS
- **Backend:** Python + FastAPI + PostgreSQL

## Funcionalidades
- Autenticação JWT (login, registro, recuperação de senha)
- Dashboard com calendário interativo
- CRUD de agendamentos, serviços, profissionais
- Área administrativa protegida por roles
- Notificações (API e e-mail)
- Docker e variáveis de ambiente

## Estrutura
- `/frontend/frontend` — Aplicação web (Qwik)
- `/backend_fastapi` — API RESTful (FastAPI)

## Como iniciar

### Pré-requisitos
- Node.js 18+
- Python 3.10+
- PostgreSQL

### 1. Configuração do ambiente

1. Configure o banco de dados PostgreSQL e ajuste as variáveis no `.env` de cada projeto.
2. Instale as dependências:
   - Frontend: `cd frontend/frontend && npm install`
   - Backend: `cd backend_fastapi && pip install -r requirements.txt`

### 2. Rodando o projeto

Utilize as tasks do VS Code ou rode manualmente:

#### Frontend (Qwik)
```sh
cd frontend/frontend
npm run dev
```

#### Backend (FastAPI)
```sh
cd backend_fastapi
uvicorn app.main:app --reload
```

### 3. Endpoints principais
- Documentação interativa: `http://localhost:8000/docs`
- Autenticação: `/auth/login`, `/auth/register`
- CRUDs: `/users`, `/services`, `/professionals`, `/appointments`
- Admin: `/admin/users`, `/admin/user/{id}`
- Notificações: `/notifications`
- E-mail: `/email/send-test`

### 4. Docker (opcional)
Adapte os arquivos `Dockerfile` e `docker-compose.yml` conforme necessário.

## Como rodar tudo com Docker

1. Certifique-se de que Docker e Docker Compose estão instalados.
2. Configure as variáveis de ambiente necessárias no arquivo `.env` de cada serviço ou diretamente no `docker-compose.yml`.
3. No diretório raiz do projeto, execute:

```sh
docker-compose up --build
```

- O banco de dados PostgreSQL estará disponível em `localhost:5432`.
- O backend FastAPI estará em `http://localhost:8000`.
- O frontend Qwik estará em `http://localhost:5173`.

Para parar e remover os containers:
```sh
docker-compose down
```

Você pode customizar as variáveis de ambiente do backend (e-mail, banco, etc) no `docker-compose.yml`.

---

Para dúvidas, consulte o arquivo `copilot-instructions.md` ou abra uma issue.