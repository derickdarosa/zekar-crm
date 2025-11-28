'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/templates/DashboardLayout';
import Card from '@/components/atoms/Card';
import LeadForm from '@/components/organisms/LeadForm';
import Toast from '@/components/molecules/Toast';
import { leadService } from '@/services/api';
import styles from './page.module.css';

export default function NewLeadPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = async (formData: any) => {
    try {
      setIsLoading(true);
      console.log('Sending lead data:', formData);
      const newLead = await leadService.create(formData);
      setToast({ message: 'Lead criado com sucesso!', type: 'success' });
      setTimeout(() => {
        router.push(`/leads/${newLead.id}`);
      }, 1500);
    } catch (error: any) {
      console.error('Failed to create lead:', error);
      console.error('Error response:', error.response?.data);
      const errorMessage = error.response?.data?.errors 
        ? error.response.data.errors.map((e: any) => e.msg).join(', ')
        : error.response?.data?.error || 'Erro ao criar lead';
      setToast({ message: errorMessage, type: 'error' });
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/leads');
  };

  return (
    <DashboardLayout>
      <div className={styles.newLeadPage}>
        <div className={styles.header}>
          <h1 className={styles.title}>Novo Lead</h1>
          <p className={styles.subtitle}>
            Preencha os dados do novo lead
          </p>
        </div>

        <Card padding="lg" className={styles.formCard}>
          <LeadForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        </Card>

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
