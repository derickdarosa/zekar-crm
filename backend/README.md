# ZEKAR CRM - Backend API

API RESTful para gerenciamento de leads, construída com Node.js, Express e SQLite.

## 🚀 Tecnologias

- **Node.js** + **Express**
- **SQLite** com **Knex.js**
- Arquitetura em camadas (Clean Architecture)
- Validação com **express-validator**

## 📁 Estrutura do Projeto

```
backend/
├── src/
│   ├── config/           # Configurações (database)
│   ├── database/         # Migrations, seeds, conexão
│   ├── repositories/     # Acesso a dados
│   ├── services/         # Lógica de negócio
│   ├── controllers/      # Controle de requisições
│   ├── routes/           # Rotas da API
│   ├── validators/       # Validações
│   ├── middlewares/      # Middlewares (error handler)
│   └── server.js         # Entrada da aplicação
├── .env                  # Variáveis de ambiente
└── package.json
```

## ⚙️ Instalação

```bash
cd backend
npm install
npm run setup   # Roda migrations e seeds
npm run dev     # Inicia servidor em modo dev
```

## 🔌 Endpoints da API

### Leads

- `GET /api/leads` - Lista todos os leads
- `GET /api/leads/:id` - Busca lead por ID
- `GET /api/leads/status/:status` - Filtra por status
- `GET /api/leads/stats` - Estatísticas do dashboard
- `POST /api/leads` - Cria novo lead
- `PUT /api/leads/:id` - Atualiza lead
- `DELETE /api/leads/:id` - Remove lead

### Status Possíveis
- `new` - Novo lead
- `contacted` - Já contatado
- `qualified` - Qualificado
- `converted` - Convertido em cliente
- `lost` - Perdido

## 📦 Exemplo de Payload

```json
{
  "name": "João Silva",
  "email": "joao@empresa.com",
  "phone": "(11) 98765-4321",
  "company": "Tech Solutions",
  "status": "new",
  "notes": "Lead interessado em consultoria",
  "value": 15000.00,
  "source": "LinkedIn"
}
```

## 🏗️ Arquitetura

O projeto segue Clean Architecture com separação clara de responsabilidades:

- **Routes**: Definição de endpoints
- **Controllers**: Recebem requests e devolvem responses
- **Services**: Lógica de negócio e validações
- **Repositories**: Acesso direto ao banco de dados
- **Validators**: Validação de dados de entrada

## 📝 Scripts Disponíveis

- `npm start` - Inicia servidor em produção
- `npm run dev` - Inicia com nodemon (hot reload)
- `npm run migrate` - Executa migrations
- `npm run seed` - Popula banco com dados de exemplo
- `npm run setup` - Migrate + Seed

## 🌐 Integração com Frontend

A API está configurada com CORS habilitado para aceitar requisições do frontend Next.js na porta 3000.

Base URL: `http://localhost:3001/api`
