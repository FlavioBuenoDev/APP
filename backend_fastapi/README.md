# Backend FastAPI

API RESTful para sistema de agendamento, desenvolvida em Python com FastAPI, SQLAlchemy e PostgreSQL.

## Como rodar localmente

1. Crie um ambiente virtual Python:
   ```sh
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   venv\Scripts\activate   # Windows
   ```
2. Instale as dependências:
   ```sh
   pip install -r requirements.txt
   ```
3. Copie `.env.example` para `.env` e configure as variáveis.
4. Execute a aplicação:
   ```sh
   uvicorn app.main:app --reload
   ```

A API estará disponível em `http://localhost:8000`.
