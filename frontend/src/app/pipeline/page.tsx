'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/templates/DashboardLayout';
import KanbanColumn, { KanbanCard } from '@/components/organisms/KanbanColumn';
import Button from '@/components/atoms/Button';
import SearchBar from '@/components/molecules/SearchBar';
import Toast from '@/components/molecules/Toast';
import { leadService } from '@/services/api';
import type { Lead } from '@/types/lead';
import type { LeadStatus } from '@/components/molecules/StatusPill';
import styles from './page.module.css';

export default function PipelinePage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      setIsLoading(true);
      const data = await leadService.getAll();
      setLeads(data);
    } catch (error) {
      console.error('Failed to load leads:', error);
      setToast({ message: 'Erro ao carregar leads', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const statusMap: Record<string, LeadStatus> = {
    new: 'novo',
    contacted: 'contato',
    qualified: 'qualificado',
    converted: 'fechado',
    lost: 'fechado',
  };

  const reverseStatusMap: Record<LeadStatus, string> = {
    novo: 'new',
    contato: 'contacted',
    qualificado: 'qualified',
    fechado: 'converted',
  };

  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.company?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedLeads: Record<LeadStatus, KanbanCard[]> = {
    novo: [],
    contato: [],
    qualificado: [],
    fechado: [],
  };

  filteredLeads.forEach((lead) => {
    const status = statusMap[lead.status] || 'novo';
    groupedLeads[status].push({
      id: lead.id,
      title: lead.name,
      status,
      company: lead.company,
      value: lead.value,
      tags: lead.source ? [lead.source] : [],
    });
  });

  const handleCardDrop = async (cardId: number, newStatus: LeadStatus) => {
    const lead = leads.find((l) => l.id === cardId);
    if (!lead) return;

    const apiStatus = reverseStatusMap[newStatus];
    if (lead.status === apiStatus) return;

    try {
      await leadService.update(cardId, { status: apiStatus as any });
      setLeads((prev) =>
        prev.map((l) => (l.id === cardId ? { ...l, status: apiStatus as any } : l))
      );
      setToast({ message: 'Status atualizado com sucesso', type: 'success' });
    } catch (error) {
      console.error('Failed to update lead status:', error);
      setToast({ message: 'Erro ao atualizar status', type: 'error' });
    }
  };

  const handleCardClick = (card: KanbanCard) => {
    router.push(`/leads/${card.id}`);
  };

  return (
    <DashboardLayout>
      <div className={styles.pipeline}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Pipeline</h1>
            <p className={styles.subtitle}>
              Gerencie seus leads através do funil de vendas
            </p>
          </div>
          <div className={styles.headerActions}>
            <SearchBar
              placeholder="Buscar leads..."
              onSearch={setSearchQuery}
              className={styles.searchBar}
            />
            <Button
              variant="primary"
              leftIcon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 4.167v11.666M4.167 10h11.666"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              }
              onClick={() => router.push('/leads/new')}
            >
              Novo Lead
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className={styles.loading}>Carregando pipeline...</div>
        ) : (
          <div className={styles.kanbanBoard}>
            <KanbanColumn
              status="novo"
              title="Novo"
              cards={groupedLeads.novo}
              onCardClick={handleCardClick}
              onCardDrop={handleCardDrop}
            />
            <KanbanColumn
              status="contato"
              title="Contato"
              cards={groupedLeads.contato}
              onCardClick={handleCardClick}
              onCardDrop={handleCardDrop}
            />
            <KanbanColumn
              status="qualificado"
              title="Qualificado"
              cards={groupedLeads.qualificado}
              onCardClick={handleCardClick}
              onCardDrop={handleCardDrop}
            />
            <KanbanColumn
              status="fechado"
              title="Fechado"
              cards={groupedLeads.fechado}
              onCardClick={handleCardClick}
              onCardDrop={handleCardDrop}
            />
          </div>
        )}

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
