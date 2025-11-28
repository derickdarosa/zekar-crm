# ZEKAR CRM - Frontend

## 📋 Visão Geral

Sistema CRM moderno construído com Next.js 14, TypeScript e Atomic Design, focado em acessibilidade e experiência do usuário.

## 🎨 Design System

### Atomic Design

#### **ATOMS**
- `Button` - Botões com variantes (primary, secondary, outline, ghost, danger)
  - Altura: 48px (lg), 40px (md), 32px (sm)
  - Border radius: `var(--radius-md)` (12px)
  - Font weight: 500
  - Hover: background escurece + expansão 1.02
  - Focus: outline 2px accent color

- `Input` - Campos de entrada de texto
- `Textarea` - Área de texto multilinha
- `Label` - Rótulos para formulários com indicador de obrigatório
- `IconWrapper` - Wrapper para ícones com tamanhos consistentes
- `Avatar` - Avatar com fallback para iniciais
- `Badge` - Etiquetas para informações adicionais
- `Divider` - Separador horizontal/vertical
- `Card` - Container com elevação
  - Background: `var(--color-surface)`
  - Hover: elevação com `var(--shadow-soft)`
  - Padding: `var(--space-4)` (16px)

#### **MOLECULES**
- `SearchBar` - Barra de busca com ícone e botão de limpar
- `Modal` - Modal com backdrop, animações e suporte a ESC
- `DropdownMenu` - Menu dropdown com detecção de clique externo
- `StatusPill` - Pills coloridas por status do lead
  - Novo → Azul suave (#60A5FA)
  - Contato → Indigo (#818CF8)
  - Qualificado → Verde (#4ADE80)
  - Fechado → Cinza (#9CA3AF)
- `Toast` - Notificações temporárias com aria-live

#### **ORGANISMS**
- `KanbanColumn` - Coluna do Kanban com drag & drop
  - Largura fixa: 320px
  - Cores por status
  - Animações fluidas
  
- `LeadForm` - Formulário completo de lead
- `LeadDetailsPanel` - Painel lateral com detalhes do lead
- `NotesList` - Lista de anotações com CRUD
- `FollowUpsList` - Lista de follow-ups com checkbox
- `DashboardStats` - Cartões de estatísticas (KPIs)
- `Header` - Cabeçalho da aplicação
- `Sidebar` - Barra lateral de navegação

#### **TEMPLATES**
- `DashboardLayout` - Layout base com sidebar e header

## ⚡ Acessibilidade

### ARIA Roles Implementados
- `role="dialog"` em modais
- `role="list"` e `role="listitem"` em cards
- `role="menu"` e `role="menuitem"` em dropdowns
- `role="region"` em colunas do Kanban
- `aria-live="polite"` em notificações Toast
- `aria-modal="true"` em modais
- `aria-haspopup` e `aria-expanded` em menus

### Navegação por Teclado
- Todos os elementos interativos acessíveis via Tab
- Enter e Espaço funcionam em elementos customizados
- ESC fecha modais e dropdowns
- Focus sempre visível com outline de 2px

### Labels e Descrições
- Todos os botões possuem `aria-label`
- Inputs conectados a labels via `htmlFor`
- Elementos com descrições semânticas

## 🎞 Microinterações

### Hover
```css
transform: scale(1.02);
transition: 150ms ease-out;
```

### Drag & Drop
Card arrastado:
```css
transform: rotate(1deg) scale(1.03);
box-shadow: 0 0 0 1px var(--color-accent), 0 8px 24px rgba(0, 0, 0, 0.5);
```

Área alvo:
```css
animation: pulse 1s ease-in-out infinite;
/* Alpha oscila entre 1 e 0.9 */
```

### Lead Criado
Notificação Toast verde com mensagem de sucesso e redirecionamento automático.

### Collapsible Sections
```css
transition: height 180ms ease;
```

## 📊 Páginas

### 1. Dashboard (`/`)
- Visão geral com KPIs
- Cards de estatísticas
- Lista de leads recentes
- Ações rápidas (Pipeline, Lista, Novo Lead)

### 2. Pipeline Kanban (`/pipeline`)
- 4 colunas fixas (Novo, Contato, Qualificado, Fechado)
- Drag and drop fluido
- Contagem de leads por coluna
- Busca em tempo real
- Cores visuais por status

### 3. Lista de Leads (`/leads`)
- Tabela moderna e responsiva
- Filtros por:
  - Status (novo, contato, qualificado, convertido, perdido)
  - Origem (website, indicação, etc.)
  - Nome/Email/Empresa (busca)
- Visualização em cards

### 4. Detalhes do Lead (`/leads/[id]`)
- Painel lateral com informações principais
- Timeline de notas
- Lista de follow-ups
- Botões de ação (Editar, Excluir, Alterar Status)
- Layout em 2 colunas

### 5. Criar/Editar Lead (`/leads/new`)
- Formulário completo
- Validação visual
- Campos:
  - Nome* (obrigatório)
  - Email* (obrigatório)
  - Telefone
  - Empresa
  - Valor
  - Origem
  - Observações
- Feedback de erro/sucesso

## 🔌 API Service

```typescript
import { leadService } from '@/services/api';

// CRUD Operations
await leadService.getAll();
await leadService.getById(id);
await leadService.create(data);
await leadService.update(id, data);
await leadService.delete(id);

// Specialized
await leadService.getByStatus(status);
await leadService.getStats();
```

## 🎨 Design Tokens

### Cores
```css
--color-bg: #0A0A0A
--color-surface: #141414
--color-card: #1A1A1A
--color-accent: #4F46E5 (Indigo)
--color-success: #22C55E
--color-error: #EF4444
```

### Espaçamento (8px grid)
```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 24px
--space-6: 32px
--space-7: 48px
```

### Tipografia
```css
--text-h1: 2rem (32px)
--text-h2: 1.5rem (24px)
--text-h3: 1.25rem (20px)
--text-lg: 1.125rem (18px)
--text-body: 1rem (16px)
--text-sm: 0.875rem (14px)
--text-xs: 0.75rem (12px)
```

### Radius
```css
--radius-xs: 4px
--radius-sm: 8px
--radius-md: 12px
--radius-lg: 16px
--radius-xl: 20px
```

### Transições
```css
--transition-fast: 150ms ease
--transition-base: 250ms ease
--transition-slow: 350ms ease
```

## 🧼 Boas Práticas

### Clean Code
✅ Separação clara entre UI e lógica  
✅ Componentes pequenos e reutilizáveis  
✅ Funções puras sempre que possível  
✅ TypeScript strict mode  
✅ Imports organizados  
✅ Nomeação intuitiva  

### Componentização
- Um componente = uma responsabilidade
- Props tipadas com TypeScript
- Composição sobre herança
- Hooks customizados para lógica compartilhada

### Performance
- Lazy loading de componentes pesados
- Memoization com `useMemo` e `useCallback`
- Otimização de re-renders
- Code splitting por rota

## 📁 Estrutura de Arquivos

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Layout raiz
│   │   ├── page.tsx           # Dashboard
│   │   ├── pipeline/
│   │   │   └── page.tsx       # Kanban
│   │   └── leads/
│   │       ├── page.tsx       # Lista
│   │       ├── new/page.tsx   # Criar
│   │       └── [id]/page.tsx  # Detalhes
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   ├── services/
│   │   └── api.ts             # API wrapper
│   ├── types/
│   │   └── lead.ts            # Tipos TypeScript
│   ├── utils/
│   │   └── formatters.ts      # Funções utilitárias
│   └── styles/
│       └── theme.css          # Design tokens
```

## 🚀 Instalação e Uso

```bash
# Instalar dependências
cd frontend
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar produção
npm start
```

## 🔗 Variáveis de Ambiente

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📝 Próximos Passos

- [ ] Implementar sistema de autenticação
- [ ] Adicionar suporte a anexos em leads
- [ ] Criar relatórios e gráficos avançados
- [ ] Implementar notificações em tempo real
- [ ] Adicionar suporte a múltiplos usuários/equipes
- [ ] Integração com email marketing
- [ ] Exportação de dados (CSV, PDF)

## 🎯 Recursos Implementados

✅ Design System completo (Atomic Design)  
✅ Acessibilidade WCAG 2.1 AA  
✅ Drag & Drop no Kanban  
✅ Microinterações e animações  
✅ Responsividade completa  
✅ Dark theme nativo  
✅ TypeScript 100%  
✅ Clean Code e boas práticas  
✅ Componentização forte  
✅ API Service estruturado  

---

**Desenvolvido com ❤️ usando Next.js, TypeScript e Atomic Design**
