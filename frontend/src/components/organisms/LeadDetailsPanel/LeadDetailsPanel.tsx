import Card from '../../atoms/Card';
import Button from '../../atoms/Button';
import Badge from '../../atoms/Badge';
import Divider from '../../atoms/Divider';
import Avatar from '../../atoms/Avatar';
import StatusPill, { LeadStatus } from '../../molecules/StatusPill';
import DropdownMenu, { DropdownMenuItem } from '../../molecules/DropdownMenu';
import styles from './LeadDetailsPanel.module.css';

export interface LeadDetails {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  status: LeadStatus;
  value?: number;
  source?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadDetailsPanelProps {
  lead: LeadDetails;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onStatusChange?: (status: LeadStatus) => void;
}

export default function LeadDetailsPanel({
  lead,
  onClose,
  onEdit,
  onDelete,
  onStatusChange,
}: LeadDetailsPanelProps) {
  const menuItems: DropdownMenuItem[] = [
    {
      label: 'Editar',
      onClick: () => onEdit?.(),
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M14.5 2.5a2.121 2.121 0 0 1 3 3L6.5 16.5l-4 1 1-4L14.5 2.5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: 'Excluir',
      onClick: () => onDelete?.(),
      variant: 'danger',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M2.5 5h15M6.667 5V3.333a1.667 1.667 0 0 1 1.666-1.666h3.334a1.667 1.667 0 0 1 1.666 1.666V5m2.5 0v11.667a1.667 1.667 0 0 1-1.666 1.666H5.833a1.667 1.667 0 0 1-1.666-1.666V5h11.666z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Detalhes do Lead</h2>
        <div className={styles.headerActions}>
          <DropdownMenu trigger={
            <button className={styles.menuButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 10.833a.833.833 0 1 0 0-1.666.833.833 0 0 0 0 1.666zM10 5a.833.833 0 1 0 0-1.667A.833.833 0 0 0 10 5zM10 16.667a.833.833 0 1 0 0-1.667.833.833 0 0 0 0 1.667z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          } items={menuItems} align="right" />
          <button onClick={onClose} className={styles.closeButton}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.content}>
        <Card padding="md" className={styles.mainCard}>
          <div className={styles.leadHeader}>
            <Avatar name={lead.name} size="lg" />
            <div className={styles.leadInfo}>
              <h3 className={styles.leadName}>{lead.name}</h3>
              <StatusPill status={lead.status} />
            </div>
          </div>

          <Divider spacing="md" />

          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Email</span>
              <a href={`mailto:${lead.email}`} className={styles.detailValue}>
                {lead.email}
              </a>
            </div>

            {lead.phone && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Telefone</span>
                <a href={`tel:${lead.phone}`} className={styles.detailValue}>
                  {lead.phone}
                </a>
              </div>
            )}

            {lead.company && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Empresa</span>
                <span className={styles.detailValue}>{lead.company}</span>
              </div>
            )}

            {lead.value && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Valor</span>
                <span className={`${styles.detailValue} ${styles.valueHighlight}`}>
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(lead.value)}
                </span>
              </div>
            )}

            {lead.source && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Origem</span>
                <Badge>{lead.source}</Badge>
              </div>
            )}

            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Criado em</span>
              <span className={styles.detailValue}>
                {new Date(lead.created_at).toLocaleDateString('pt-BR')}
              </span>
            </div>

            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Atualizado em</span>
              <span className={styles.detailValue}>
                {new Date(lead.updated_at).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>

          {lead.notes && (
            <>
              <Divider spacing="md" />
              <div className={styles.notes}>
                <h4 className={styles.notesTitle}>Observações</h4>
                <p className={styles.notesContent}>{lead.notes}</p>
              </div>
            </>
          )}
        </Card>

        <div className={styles.statusActions}>
          <h4 className={styles.sectionTitle}>Alterar Status</h4>
          <div className={styles.statusButtons}>
            <Button
              variant={lead.status === 'novo' ? 'primary' : 'outline'}
              onClick={() => onStatusChange?.('novo')}
              size="sm"
            >
              Novo
            </Button>
            <Button
              variant={lead.status === 'contato' ? 'primary' : 'outline'}
              onClick={() => onStatusChange?.('contato')}
              size="sm"
            >
              Contato
            </Button>
            <Button
              variant={lead.status === 'qualificado' ? 'primary' : 'outline'}
              onClick={() => onStatusChange?.('qualificado')}
              size="sm"
            >
              Qualificado
            </Button>
            <Button
              variant={lead.status === 'fechado' ? 'primary' : 'outline'}
              onClick={() => onStatusChange?.('fechado')}
              size="sm"
            >
              Fechado
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
