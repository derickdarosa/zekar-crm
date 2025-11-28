# 🚀 Guia de Instalação - ZEKAR CRM

## Pré-requisitos

- **Node.js** 18+ instalado
- **npm** ou **yarn**

## 📦 Instalação

### 1. Backend (API)

```powershell
# Navegar para a pasta do backend
cd backend

# Instalar dependências
npm install

# Criar banco de dados e popular com dados de exemplo
npm run setup

# Iniciar servidor em modo desenvolvimento
npm run dev
```

O backend estará rodando em: **http://localhost:3001**

---

### 2. Frontend (Next.js)

**Abra um novo terminal PowerShell**

```powershell
# Navegar para a pasta do frontend
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em: **http://localhost:3000**

---

## ✅ Verificação

### Backend
Acesse: http://localhost:3001/health

Você deve ver:
```json
{
  "status": "OK",
  "timestamp": "..."
}
```

### Frontend
Acesse: http://localhost:3000

Você deve ver o dashboard com:
- ✅ Sidebar fixa (desktop) / drawer (mobile)
- ✅ Header superior
- ✅ Estatísticas dos leads
- ✅ Lista de leads em grid

---

## 🗂️ Estrutura dos Comandos

### Backend
```powershell
npm run dev      # Modo desenvolvimento (nodemon)
npm start        # Modo produção
npm run migrate  # Executar migrations
npm run seed     # Popular banco com dados
npm run setup    # Migrate + Seed (recomendado)
```

### Frontend
```powershell
npm run dev      # Modo desenvolvimento (hot reload)
npm run build    # Build de produção
npm start        # Servir build de produção
npm run lint     # Verificar erros
```

---

## 🐛 Troubleshooting

### Erro: "Cannot find module 'react'"
```powershell
cd frontend
rm -rf node_modules
rm package-lock.json
npm install
```

### Erro: "Port 3000 already in use"
```powershell
# Matar processo na porta 3000
npx kill-port 3000
npm run dev
```

### Erro: "Port 3001 already in use"
```powershell
# Matar processo na porta 3001
npx kill-port 3001
npm run dev
```

### Banco de dados não criado
```powershell
cd backend
npm run setup
```

---

## 📱 Testando Responsividade

### Desktop (Sidebar fixa)
- Acesse normalmente em tela grande (>768px)
- Sidebar permanece visível

### Mobile (Drawer)
- Redimensione o navegador (<768px)
- Clique no ícone de menu (☰) no header
- Sidebar abre como drawer
- Clique fora para fechar

---

## 🎨 Funcionalidades do Layout

### Desktop
✅ Sidebar fixa 280px
✅ Header superior 70px
✅ Conteúdo max-width 1440px
✅ Grid fluido com gap 24px
✅ Navegação persistente

### Mobile
✅ Sidebar vira drawer (toggle)
✅ Header reduzido
✅ Cards empilhados
✅ Overlay com blur
✅ Menu hambúrguer

---

## 🔗 URLs Importantes

- **Dashboard**: http://localhost:3000
- **Leads**: http://localhost:3000/leads
- **API Health**: http://localhost:3001/health
- **API Leads**: http://localhost:3001/api/leads

---

## 📊 Dados de Exemplo

O comando `npm run setup` no backend cria 5 leads:
- João Silva (Novo)
- Maria Santos (Contatado)
- Pedro Oliveira (Qualificado)
- Ana Costa (Convertido)
- Carlos Mendes (Perdido)

---

Pronto! Seu CRM está configurado e funcionando! 🎉
