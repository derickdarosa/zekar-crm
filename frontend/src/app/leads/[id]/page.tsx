'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import DashboardLayout from '@/components/templates/DashboardLayout';
import LeadDetailsPanel from '@/components/organisms/LeadDetailsPanel';
import NotesList from '@/components/organisms/NotesList';
import FollowUpsList from '@/components/organisms/FollowUpsList';
import Toast from '@/components/molecules/Toast';
import Modal from '@/components/molecules/Modal';
import LeadForm from '@/components/organisms/LeadForm';
import { leadService } from '@/services/api';
import type { Lead } from '@/types/lead';
import type { LeadStatus } from '@/components/molecules/StatusPill';
import styles from './page.module.css';

export default function LeadDetailPage() {
  const router = useRouter();
  const params = useParams();
  const leadId = parseInt(params.id as string);

  const [lead, setLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Mock data for notes and follow-ups (replace with actual API calls)
  const [notes] = useState([
    {
      id: 1,
      content: 'Cliente interessado em nosso produto premium.',
      author: 'João Silva',
      created_at: new Date().toISOString(),
    },
  ]);

  const [followUps] = useState([
    {
      id: 1,
      title: 'Ligar para cliente',
      description: 'Agendar demonstração do produto',
      scheduled_date: new Date(Date.now() + 86400000).toISOString(),
      completed: false,
    },
  ]);

  useEffect(() => {
    if (leadId) {
      loadLead();
    }
  }, [leadId]);

  const loadLead = async () => {
    try {
      setIsLoading(true);
      const data = await leadService.getById(leadId);
      setLead(data);
    } catch (error) {
      console.error('Failed to load lead:', error);
      setToast({ message: 'Erro ao carregar lead', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (status: LeadStatus) => {
    if (!lead) return;

    const statusMap: Record<LeadStatus, string> = {
      novo: 'new',
      contato: 'contacted',
      qualificado: 'qualified',
      fechado: 'converted',
    };

    try {
      await leadService.update(leadId, { status: statusMap[status] as any });
      setLead({ ...lead, status: statusMap[status] as any });
      setToast({ message: 'Status atualizado com sucesso', type: 'success' });
    } catch (error) {
      console.error('Failed to update status:', error);
      setToast({ message: 'Erro ao atualizar status', type: 'error' });
    }
  };

  const handleEdit = async (formData: any) => {
    try {
      await leadService.update(leadId, formData);
      await loadLead();
      setIsEditModalOpen(false);
      setToast({ message: 'Lead atualizado com sucesso', type: 'success' });
    } catch (error) {
      console.error('Failed to update lead:', error);
      setToast({ message: 'Erro ao atualizar lead', type: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir este lead?')) return;

    try {
      await leadService.delete(leadId);
      setToast({ message: 'Lead excluído com sucesso', type: 'success' });
      setTimeout(() => router.push('/leads'), 1500);
    } catch (error) {
      console.error('Failed to delete lead:', error);
      setToast({ message: 'Erro ao excluir lead', type: 'error' });
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className={styles.loading}>Carregando...</div>
      </DashboardLayout>
    );
  }

  if (!lead) {
    return (
      <DashboardLayout>
        <div className={styles.error}>Lead não encontrado</div>
      </DashboardLayout>
    );
  }

  const statusMap: Record<string, LeadStatus> = {
    new: 'novo',
    contacted: 'contato',
    qualified: 'qualificado',
    converted: 'fechado',
    lost: 'fechado',
  };

  const leadDetails = {
    ...lead,
    status: statusMap[lead.status] || 'novo',
  };

  return (
    <DashboardLayout>
      <div className={styles.detailPage}>
        <div className={styles.mainContent}>
          <LeadDetailsPanel
            lead={leadDetails}
            onClose={() => router.push('/leads')}
            onEdit={() => setIsEditModalOpen(true)}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </div>

        <div className={styles.sideContent}>
          <NotesList notes={notes} />
          <FollowUpsList followUps={followUps} />
        </div>

        {isEditModalOpen && (
          <Modal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            title="Editar Lead"
            size="lg"
          >
            <LeadForm
              initialData={lead}
              onSubmit={handleEdit}
              onCancel={() => setIsEditModalOpen(false)}
            />
          </Modal>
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
