# 🎨 Sistema de Design - ZEKAR CRM

## Níveis de Contraste

O design segue 4 níveis hierárquicos de contraste para criar profundidade visual:

### 📊 Hierarquia de Cores

```css
NÍVEL 0: Fundo Base
--color-bg: #0A0A0A          ⬛ (mais escuro)
↓
NÍVEL 1: Surface
--color-surface: #141414     ⬛ (sidebar, header)
↓
NÍVEL 2: Card
--color-card: #1A1A1A        ⬛ (cards, elementos)
↓
NÍVEL 3: Highlight
--color-highlight: #222222   ⬛ (hover, destaque)
```

### ✅ Contraste de Texto (WCAG AA)

```css
--color-text-primary: #FFFFFF    ⚪ Contraste 21:1
--color-text-secondary: #B4B4B4  🔘 Contraste 7:1
--color-text-muted: #808080      ⚫ Contraste 4.5:1
```

Todos os textos atendem ao padrão **WCAG AA** (mínimo 4.5:1).

---

## Tipografia

### 📝 Hierarquia de Títulos

```css
h1 → 32px (2rem)   | Peso 600 | var(--text-h1)
h2 → 24px (1.5rem) | Peso 600 | var(--text-h2)
h3 → 20px (1.25rem)| Peso 600 | var(--text-h3)
```

### 📄 Corpo de Texto

```css
body → 16px (1rem) | Peso 400/500 | var(--text-body)
small → 14px       | Peso 400     | var(--text-sm)
tiny → 12px        | Peso 400     | var(--text-xs)
```

### ⚖️ Pesos Tipográficos

```css
--font-normal: 400    (texto padrão)
--font-medium: 500    (ênfase leve)
--font-semibold: 600  (títulos)
```

---

## Aplicações no Design

### 🔲 Componentes por Nível

**NÍVEL 1 (Surface):**
- Sidebar
- Header
- Background de modais

**NÍVEL 2 (Card):**
- Cards de leads
- Botões secundários
- Stats cards
- Inputs

**NÍVEL 3 (Highlight):**
- Hover states
- Elementos ativos
- Badges padrão

**NÍVEL 4 (Accent):**
- Botões primários (#4F46E5)
- Links e ações principais

---

## Uso Correto

### ✅ Recomendado

```css
/* Elemento base no surface */
.container {
  background: var(--color-surface);
}

/* Card elevado */
.card {
  background: var(--color-card);
}

/* Hover destaca mais */
.card:hover {
  background: var(--color-highlight);
}
```

### ❌ Evitar

```css
/* NÃO pular níveis */
.element {
  background: var(--color-bg);      /* ❌ muito escuro */
  background: var(--color-highlight); /* ❌ sem contexto */
}

/* NÃO usar cores hardcoded */
.element {
  background: #1E1E1E; /* ❌ usar var(--color-card) */
  color: #999;         /* ❌ usar var(--color-text-secondary) */
}
```

---

## Exemplos de Uso

### Card com Níveis

```tsx
<div style={{ background: 'var(--color-surface)' }}>      {/* Base */}
  <div style={{ background: 'var(--color-card)' }}>       {/* Card */}
    <h2>Título</h2>                                        {/* 24px, peso 600 */}
    <p style={{ color: 'var(--color-text-secondary)' }}>  {/* Corpo 16px */}
      Descrição com contraste 7:1
    </p>
  </div>
</div>
```

### Hierarquia Tipográfica

```tsx
<h1>Dashboard</h1>           {/* 32px, peso 600, #FFFFFF */}
<h2>Estatísticas</h2>        {/* 24px, peso 600, #FFFFFF */}
<h3>João Silva</h3>          {/* 20px, peso 600, #FFFFFF */}
<p>Descrição do lead...</p>  {/* 16px, peso 400, #B4B4B4 */}
```

---

## Acessibilidade

✅ **Todos os textos atendem WCAG AA**
✅ **Contraste mínimo 4.5:1**
✅ **Hierarquia visual clara**
✅ **Consistência em toda aplicação**

---

## Paleta Completa

| Variável | Hex | Uso |
|----------|-----|-----|
| `--color-bg` | #0A0A0A | Fundo base |
| `--color-surface` | #141414 | Sidebar, Header |
| `--color-card` | #1A1A1A | Cards, Botões |
| `--color-highlight` | #222222 | Hover, Ativo |
| `--color-accent` | #4F46E5 | Primário |
| `--color-success` | #22C55E | Sucesso |
| `--color-warning` | #EAB308 | Aviso |
| `--color-error` | #EF4444 | Erro |
| `--color-text-primary` | #FFFFFF | Títulos |
| `--color-text-secondary` | #B4B4B4 | Corpo |
| `--color-text-muted` | #808080 | Secundário |
