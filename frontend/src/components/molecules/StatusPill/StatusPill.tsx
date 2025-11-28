import styles from './StatusPill.module.css';

export type LeadStatus = 'novo' | 'contato' | 'qualificado' | 'fechado';

export interface StatusPillProps {
  status: LeadStatus;
  className?: string;
}

const statusLabels: Record<LeadStatus, string> = {
  novo: 'Novo',
  contato: 'Contato',
  qualificado: 'Qualificado',
  fechado: 'Fechado',
};

export default function StatusPill({ status, className = '' }: StatusPillProps) {
  return (
    <span className={`${styles.statusPill} ${styles[status]} ${className}`}>
      {statusLabels[status]}
    </span>
  );
}
