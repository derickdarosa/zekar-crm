'use client';

import { useState, useEffect } from 'react';
import { leadService } from '@/services/api';
import type { Lead } from '@/types/lead';
import Card from '@/components/atoms/Card';
import Badge from '@/components/atoms/Badge';
import Button from '@/components/atoms/Button';
import { statusLabels, statusVariants, formatDate } from '@/utils/formatters';
import styles from './LeadList.module.css';

export default function LeadList() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      setLoading(true);
      const data = await leadService.getAll();
      setLeads(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar leads');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este lead?')) return;

    try {
      await leadService.delete(id);
      setLeads(leads.filter(lead => lead.id !== id));
    } catch (err) {
      alert('Erro ao excluir lead');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Carregando leads...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
        <Button onClick={loadLeads}>Tentar Novamente</Button>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Nenhum lead cadastrado ainda.</p>
        <Button>Adicionar Primeiro Lead</Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Leads ({leads.length})</h2>
        <Button>+ Novo Lead</Button>
      </div>

      <div className={styles.grid}>
        {leads.map((lead) => (
          <Card key={lead.id} hover className={styles.leadCard}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.leadName}>{lead.name}</h3>
                <p className={styles.company}>{lead.niche}</p>
              </div>
              <Badge variant={statusVariants[lead.status]}>
                {statusLabels[lead.status]}
              </Badge>
            </div>

            <div className={styles.cardContent}>
              <div className={styles.info}>
                <span className={styles.label}>Telefone:</span>
                <span className={styles.value}>{lead.phone}</span>
              </div>

              <div className={styles.info}>
                <span className={styles.label}>Cidade/Estado:</span>
                <span className={styles.value}>{lead.city}, {lead.state}</span>
              </div>

              {lead.website && (
                <div className={styles.info}>
                  <span className={styles.label}>Website:</span>
                  <span className={styles.value}>{lead.website}</span>
                </div>
              )}

              <div className={styles.info}>
                <span className={styles.label}>Capturado em:</span>
                <span className={styles.value}>{formatDate(lead.captured_at)}</span>
              </div>
            </div>

            <div className={styles.cardActions}>
              <Button size="sm" variant="ghost">
                Ver Detalhes
              </Button>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => handleDelete(lead.id)}
              >
                Excluir
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
