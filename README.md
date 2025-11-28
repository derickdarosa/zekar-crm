# ZEKAR CRM - Sistema Completo de Gestão de Leads

Sistema profissional para gerenciamento de leads com backend Node.js + SQLite e frontend Next.js 14.

## 📋 Visão Geral

Este é um CRM completo desenvolvido com as seguintes tecnologias:

### Backend
- **Node.js** + **Express**
- **SQLite** com **Knex.js**
- Arquitetura em camadas (Clean Architecture)
- API RESTful completa

### Frontend
- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Atomic Design**
- Design System próprio com tema dark
- Responsivo e acessível

## 🚀 Como Executar

### 1. Backend

```bash
cd backend
npm install
npm run setup    # Cria banco de dados e popula com dados de exemplo
npm run dev      # Inicia servidor na porta 3001
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev      # Inicia Next.js na porta 3000
```

### 3. Acessar

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

## 📁 Estrutura do Projeto

```
ZEKAR CRM/
├── backend/                    # API Node.js
│   ├── src/
│   │   ├── config/            # Configurações
│   │   ├── database/          # Migrations, seeds, conexão
│   │   ├── repositories/      # Camada de dados
│   │   ├── services/          # Lógica de negócio
│   │   ├── controllers/       # Controllers HTTP
│   │   ├── routes/            # Rotas da API
│   │   ├── validators/        # Validações
│   │   ├── middlewares/       # Middlewares
│   │   └── server.js          # Entrada da aplicação
│   └── package.json
│
└── frontend/                   # Interface Next.js
    ├── src/
    │   ├── app/               # App Router (Next.js 14)
    │   ├── components/        # Atomic Design
    │   │   ├── atoms/        # Button, Input, Badge, Card
    │   │   ├── molecules/    # Componentes compostos
    │   │   └── organisms/    # LeadList, DashboardStats
    │   ├── services/          # API client
    │   ├── types/             # TypeScript types
    │   ├── utils/             # Formatadores
    │   └── styles/            # Design System
    └── package.json
```

## 🔌 API Endpoints

### Leads
- `GET /api/leads` - Lista todos os leads
- `GET /api/leads/:id` - Busca lead por ID
- `GET /api/leads/status/:status` - Filtra por status
- `GET /api/leads/stats` - Estatísticas do dashboard
- `POST /api/leads` - Cria novo lead
- `PUT /api/leads/:id` - Atualiza lead
- `DELETE /api/leads/:id` - Remove lead

### Status Disponíveis
- `new` - Novo lead
- `contacted` - Contatado
- `qualified` - Qualificado
- `converted` - Convertido
- `lost` - Perdido

## 📦 Exemplo de Lead

```json
{
  "name": "João Silva",
  "email": "joao@empresa.com",
  "phone": "(11) 98765-4321",
  "company": "Tech Solutions",
  "status": "new",
  "notes": "Interessado em consultoria",
  "value": 15000.00,
  "source": "LinkedIn"
}
```

## 🎨 Design System

### Paleta de Cores
```css
--color-bg: #0D0D0D;           /* Background principal */
--color-surface: #161616;       /* Cards e componentes */
--color-accent: #4F46E5;        /* Indigo (ações principais) */
--color-success: #22C55E;       /* Verde (sucesso) */
--color-warning: #EAB308;       /* Amarelo (aviso) */
--color-error: #EF4444;         /* Vermelho (erro) */
```

### Componentes Disponíveis

#### Button
```tsx
<Button variant="primary" size="md">Salvar</Button>
```
Variantes: `primary`, `secondary`, `outline`, `ghost`, `danger`

#### Input
```tsx
<Input label="Email" placeholder="seu@email.com" />
```

#### Badge
```tsx
<Badge variant="success">Convertido</Badge>
```

#### Card
```tsx
<Card hover padding="md">Conteúdo</Card>
```

## ✨ Funcionalidades

### Backend
- ✅ CRUD completo de leads
- ✅ Validação de dados
- ✅ Tratamento de erros
- ✅ Estatísticas e relatórios
- ✅ Filtragem por status
- ✅ Migrations e seeds

### Frontend
- ✅ Dashboard com estatísticas
- ✅ Listagem de leads em grid
- ✅ Visualização de detalhes
- ✅ Exclusão de leads
- ✅ Estados de loading/error
- ✅ Formatação de valores
- ✅ Design responsivo
- ✅ Acessibilidade (WCAG AA)

## 🔧 Tecnologias Utilizadas

### Backend
- Node.js
- Express
- SQLite
- Knex.js
- express-validator
- CORS

### Frontend
- Next.js 14
- React 18
- TypeScript
- CSS Modules
- Axios
- Framer Motion

## 📱 Responsividade

- **Desktop**: Grid de 3 colunas
- **Tablet**: Grid de 2 colunas  
- **Mobile**: Grid de 1 coluna

## 🛣️ Roadmap

### Próximas Funcionalidades
- [ ] Formulário de criação/edição completo
- [ ] Modal de detalhes do lead
- [ ] Filtros avançados e busca
- [ ] Paginação
- [ ] Animações com Framer Motion
- [ ] Sistema de notificações
- [ ] Exportação de dados
- [ ] Autenticação de usuários
- [ ] Tema claro/escuro (toggle)

## 🏗️ Arquitetura

O projeto segue os princípios de **Clean Architecture**:

### Backend
```
Routes → Controllers → Services → Repositories → Database
```

### Frontend (Atomic Design)
```
Pages → Organisms → Molecules → Atoms
```

## 📄 Licença

MIT

## 👨‍💻 Desenvolvimento

Desenvolvido com foco em:
- Clean Code
- SOLID principles
- Separation of Concerns
- Atomic Design
- Accessibility
- Responsiveness
- Type Safety

---

**ZEKAR CRM** - Gestão Profissional de Leads 🚀
