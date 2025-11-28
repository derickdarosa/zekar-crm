# ZEKAR CRM - Frontend

Interface moderna e profissional para gestão de leads, construída com Next.js 14 e Atomic Design.

## 🎨 Características

- **Next.js 14** com App Router
- **TypeScript** para type safety
- **Atomic Design** (átomos, moléculas, organismos)
- **Design System** próprio com tema dark
- **Microinterações** e animações suaves
- **Acessibilidade** como prioridade
- **Responsivo** e mobile-first

## 🚀 Tecnologias

- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS Modules
- Framer Motion (animações)
- Axios (HTTP client)

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── app/                    # App Router (Next.js 14)
│   │   ├── layout.tsx         # Layout raiz
│   │   └── page.tsx           # Página inicial
│   ├── components/            # Atomic Design
│   │   ├── atoms/             # Componentes básicos
│   │   │   ├── Button/
│   │   │   ├── Input/
│   │   │   ├── Badge/
│   │   │   ├── Card/
│   │   │   └── Textarea/
│   │   ├── molecules/         # Componentes compostos
│   │   └── organisms/         # Seções complexas
│   │       ├── LeadList/
│   │       └── DashboardStats/
│   ├── services/              # API e comunicação
│   │   └── api.ts
│   ├── types/                 # TypeScript types
│   │   └── lead.ts
│   ├── utils/                 # Utilitários
│   │   └── formatters.ts
│   └── styles/                # Estilos globais
│       └── theme.css          # Design System
├── public/
├── next.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Design System

### Cores Principais
- **Background**: `#0D0D0D`
- **Surface**: `#161616`, `#1E1E1E`
- **Accent**: `#4F46E5` (Indigo)
- **Success**: `#22C55E`
- **Warning**: `#EAB308`
- **Error**: `#EF4444`

### Tipografia
- **Font**: Poppins (Google Fonts)
- **Tamanhos**: 0.875rem a 1.875rem

### Espaçamento
Grid de 8px: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`

### Border Radius
- XS: 4px
- SM: 8px
- MD: 12px
- LG: 16px
- XL: 20px

## ⚙️ Instalação

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## 🔌 Integração com Backend

Configure a URL da API no arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📦 Componentes Atômicos

### Button
```tsx
<Button variant="primary" size="md">
  Clique Aqui
</Button>
```

**Variantes**: `primary`, `secondary`, `outline`, `ghost`, `danger`
**Tamanhos**: `sm`, `md`, `lg`

### Input
```tsx
<Input 
  label="Email"
  placeholder="seu@email.com"
  error="Campo obrigatório"
/>
```

### Badge
```tsx
<Badge variant="success">Convertido</Badge>
```

**Variantes**: `default`, `success`, `warning`, `error`, `info`

### Card
```tsx
<Card hover padding="md">
  Conteúdo do card
</Card>
```

## 🎯 Funcionalidades

- ✅ Dashboard com estatísticas
- ✅ Listagem de leads em grid
- ✅ Visualização de detalhes
- ✅ Exclusão de leads
- ✅ Estados de loading e error
- ✅ Formatação de moeda e data
- ✅ Badges de status coloridos
- ✅ Responsividade completa

## 🎨 Acessibilidade

- ✅ Suporte a navegação por teclado
- ✅ Focus visible
- ✅ ARIA labels
- ✅ Contraste adequado (WCAG AA)
- ✅ Semântica HTML correta

## 🔄 Próximas Funcionalidades

- [ ] Formulário de criação/edição de leads
- [ ] Modal de detalhes
- [ ] Filtros e busca
- [ ] Paginação
- [ ] Animações com Framer Motion
- [ ] Toast notifications
- [ ] Dark/Light theme toggle

## 📱 Responsividade

- Desktop: Grid de 3 colunas
- Tablet: Grid de 2 colunas
- Mobile: Grid de 1 coluna

## 🧪 Scripts Disponíveis

- `npm run dev` - Desenvolvimento
- `npm run build` - Build de produção
- `npm start` - Inicia servidor de produção
- `npm run lint` - Verifica erros de lint
