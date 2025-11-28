# Exemplos de Uso dos Componentes

## Atoms

### Button
```tsx
import Button from '@/components/atoms/Button';

// Botão primário
<Button variant="primary" size="lg">
  Salvar
</Button>

// Com ícone
<Button 
  variant="primary"
  leftIcon={<PlusIcon />}
  onClick={handleCreate}
>
  Novo Lead
</Button>

// Loading state
<Button variant="primary" isLoading>
  Salvando...
</Button>

// Botão perigo
<Button variant="danger" onClick={handleDelete}>
  Excluir
</Button>
```

### Input & Label
```tsx
import Input from '@/components/atoms/Input';
import Label from '@/components/atoms/Label';

<div>
  <Label htmlFor="email" required>Email</Label>
  <Input
    id="email"
    type="email"
    placeholder="seu@email.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>
```

### Avatar
```tsx
import Avatar from '@/components/atoms/Avatar';

<Avatar name="João Silva" size="lg" />
<Avatar name="Maria Santos" src="/avatar.jpg" size="md" />
```

### Badge
```tsx
import Badge from '@/components/atoms/Badge';

<Badge>Website</Badge>
<Badge>Indicação</Badge>
```

### Divider
```tsx
import Divider from '@/components/atoms/Divider';

<Divider spacing="md" />
<Divider orientation="vertical" spacing="sm" />
```

## Molecules

### StatusPill
```tsx
import StatusPill from '@/components/molecules/StatusPill';

<StatusPill status="novo" />
<StatusPill status="contato" />
<StatusPill status="qualificado" />
<StatusPill status="fechado" />
```

### SearchBar
```tsx
import SearchBar from '@/components/molecules/SearchBar';

<SearchBar
  placeholder="Buscar leads..."
  onSearch={(value) => setSearchQuery(value)}
  onClear={() => setSearchQuery('')}
/>
```

### Modal
```tsx
import Modal from '@/components/molecules/Modal';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Editar Lead"
  size="lg"
>
  <LeadForm onSubmit={handleSubmit} />
</Modal>
```

### DropdownMenu
```tsx
import DropdownMenu from '@/components/molecules/DropdownMenu';

const items = [
  { 
    label: 'Editar', 
    onClick: handleEdit,
    icon: <EditIcon />
  },
  { 
    label: 'Excluir', 
    onClick: handleDelete,
    variant: 'danger',
    icon: <TrashIcon />
  },
];

<DropdownMenu
  trigger={<Button variant="ghost">Ações</Button>}
  items={items}
  align="right"
/>
```

### Toast
```tsx
import Toast from '@/components/molecules/Toast';

const [toast, setToast] = useState(null);

// Mostrar toast
setToast({ 
  message: 'Lead criado com sucesso!', 
  type: 'success' 
});

// Renderizar
{toast && (
  <Toast
    message={toast.message}
    type={toast.type}
    duration={3000}
    onClose={() => setToast(null)}
  />
)}
```

## Organisms

### KanbanColumn
```tsx
import KanbanColumn from '@/components/organisms/KanbanColumn';

const cards = [
  {
    id: 1,
    title: 'João Silva',
    status: 'novo',
    company: 'Tech Corp',
    value: 15000,
    tags: ['Website'],
  },
];

<KanbanColumn
  status="novo"
  title="Novos Leads"
  cards={cards}
  onCardClick={(card) => router.push(`/leads/${card.id}`)}
  onCardDrop={(cardId, newStatus) => updateLeadStatus(cardId, newStatus)}
/>
```

### LeadForm
```tsx
import LeadForm from '@/components/organisms/LeadForm';

<LeadForm
  initialData={lead}
  onSubmit={async (data) => {
    await leadService.create(data);
    router.push('/leads');
  }}
  onCancel={() => router.back()}
  isLoading={isSubmitting}
/>
```

### LeadDetailsPanel
```tsx
import LeadDetailsPanel from '@/components/organisms/LeadDetailsPanel';

<LeadDetailsPanel
  lead={lead}
  onClose={() => router.push('/leads')}
  onEdit={() => setEditModalOpen(true)}
  onDelete={async () => {
    await leadService.delete(lead.id);
    router.push('/leads');
  }}
  onStatusChange={async (status) => {
    await leadService.update(lead.id, { status });
  }}
/>
```

### NotesList
```tsx
import NotesList from '@/components/organisms/NotesList';

<NotesList
  notes={notes}
  onAddNote={async (content) => {
    await api.createNote(leadId, content);
    refreshNotes();
  }}
  onDeleteNote={async (noteId) => {
    await api.deleteNote(leadId, noteId);
    refreshNotes();
  }}
  isLoading={isSubmitting}
/>
```

### FollowUpsList
```tsx
import FollowUpsList from '@/components/organisms/FollowUpsList';

<FollowUpsList
  followUps={followUps}
  onAddFollowUp={async (data) => {
    await api.createFollowUp(leadId, data);
    refreshFollowUps();
  }}
  onToggleComplete={async (id) => {
    await api.toggleFollowUp(leadId, id);
    refreshFollowUps();
  }}
  onDeleteFollowUp={async (id) => {
    await api.deleteFollowUp(leadId, id);
    refreshFollowUps();
  }}
/>
```

### DashboardStats
```tsx
import DashboardStats from '@/components/organisms/DashboardStats';

<DashboardStats
  stats={{
    total: 150,
    byStatus: [
      { status: 'new', count: 45 },
      { status: 'contacted', count: 38 },
      { status: 'qualified', count: 42 },
      { status: 'converted', count: 25 },
    ],
    totalValue: 450000,
  }}
/>
```

## Templates

### DashboardLayout
```tsx
import DashboardLayout from '@/components/templates/DashboardLayout';

export default function MyPage() {
  return (
    <DashboardLayout>
      <h1>Meu Conteúdo</h1>
      {/* Seu conteúdo aqui */}
    </DashboardLayout>
  );
}
```

## Padrões de Uso

### Página Completa com Estado
```tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/templates/DashboardLayout';
import Button from '@/components/atoms/Button';
import Toast from '@/components/molecules/Toast';
import { leadService } from '@/services/api';

export default function MyPage() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const result = await leadService.getAll();
      setData(result);
    } catch (error) {
      setToast({ 
        message: 'Erro ao carregar dados', 
        type: 'error' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div>
        <Button onClick={() => router.push('/create')}>
          Criar Novo
        </Button>
        
        {/* Seu conteúdo */}

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
```

### Formulário com Validação
```tsx
'use client';

import { useState } from 'react';
import Input from '@/components/atoms/Input';
import Label from '@/components/atoms/Label';
import Button from '@/components/atoms/Button';

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Email inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Submit form
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <Label htmlFor="name" required error={!!errors.name}>
          Nome
        </Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ 
            ...formData, 
            name: e.target.value 
          })}
        />
        {errors.name && (
          <span style={{ color: 'var(--color-error)' }}>
            {errors.name}
          </span>
        )}
      </div>

      <Button type="submit" variant="primary">
        Salvar
      </Button>
    </form>
  );
}
```

### Drag and Drop Completo
```tsx
'use client';

import { useState } from 'react';
import KanbanColumn from '@/components/organisms/KanbanColumn';

export default function KanbanBoard() {
  const [leads, setLeads] = useState([...]);

  const handleCardDrop = async (cardId, newStatus) => {
    // Atualizar UI otimisticamente
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === cardId 
          ? { ...lead, status: newStatus }
          : lead
      )
    );

    // Atualizar no backend
    try {
      await leadService.update(cardId, { status: newStatus });
    } catch (error) {
      // Reverter em caso de erro
      loadLeads();
    }
  };

  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      {['novo', 'contato', 'qualificado', 'fechado'].map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          title={status}
          cards={leads.filter((l) => l.status === status)}
          onCardDrop={handleCardDrop}
        />
      ))}
    </div>
  );
}
```

## Hooks Customizados Sugeridos

### useToast
```tsx
import { useState } from 'react';

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const hideToast = () => setToast(null);

  return { toast, showToast, hideToast };
}

// Uso
const { toast, showToast, hideToast } = useToast();

showToast('Lead criado!', 'success');
```

### useAsync
```tsx
import { useState, useCallback } from 'react';

export function useAsync(asyncFunction) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const execute = useCallback(async (...params) => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await asyncFunction(...params);
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [asyncFunction]);

  return { execute, isLoading, error, data };
}

// Uso
const { execute, isLoading, error } = useAsync(leadService.create);

await execute({ name: 'João', email: 'joao@email.com' });
```

---

**💡 Dica:** Todos os componentes são totalmente tipados com TypeScript. Use autocompletion da sua IDE para explorar todas as props disponíveis!
