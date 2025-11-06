# Backend - API de Agendamento

## Como rodar localmente

1. Copie o arquivo `.env.example` para `.env` e ajuste as variáveis.
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Inicie o servidor em modo desenvolvimento:
   ```sh
   npm run dev
   ```

A API estará disponível em `http://localhost:3001` (ou porta definida no `.env`).

## Estrutura inicial
- `src/index.js`: Ponto de entrada da API
- `.env.example`: Exemplo de variáveis de ambiente

## Próximos passos
- Implementar autenticação JWT
- CRUD de usuários, serviços, profissionais, agendamentos
- Integração com banco PostgreSQL
- Notificações (Socket.IO, e-mail)
