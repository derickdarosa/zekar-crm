'use client';

import { useState, useEffect } from 'react';
import { leadService } from '@/services/api';
import type { DashboardStats } from '@/types/lead';
import Card from '@/components/atoms/Card';
import { statusLabels } from '@/utils/formatters';
import styles from './DashboardStats.module.css';

export default function DashboardStatsComponent() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await leadService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className={styles.grid}>
      <Card className={styles.statCard}>
        <div className={styles.statIcon}>📊</div>
        <div className={styles.statContent}>
          <span className={styles.statLabel}>Total de Leads</span>
          <span className={styles.statValue}>{stats.total}</span>
        </div>
      </Card>

      {stats.byStatus.map((item) => (
        <Card key={item.status} className={styles.statCard}>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>
              {statusLabels[item.status]}
            </span>
            <span className={styles.statValue}>{item.count}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
