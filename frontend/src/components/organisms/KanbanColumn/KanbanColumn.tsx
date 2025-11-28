import { useState } from 'react';
import Card from '../../atoms/Card';
import StatusPill, { LeadStatus } from '../../molecules/StatusPill';
import styles from './KanbanColumn.module.css';

export interface KanbanCard {
  id: number;
  title: string;
  status: LeadStatus;
  company?: string;
  value?: number;
  tags?: string[];
}

export interface KanbanColumnProps {
  status: LeadStatus;
  title: string;
  cards: KanbanCard[];
  onCardClick?: (card: KanbanCard) => void;
  onCardDrop?: (cardId: number, newStatus: LeadStatus) => void;
}

const statusColors: Record<LeadStatus, string> = {
  novo: '#3B82F6',
  contato: '#6366F1',
  qualificado: '#22C55E',
  fechado: '#6B7280',
};

export default function KanbanColumn({
  status,
  title,
  cards,
  onCardClick,
  onCardDrop,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const cardId = parseInt(e.dataTransfer.getData('cardId'));
    onCardDrop?.(cardId, status);
  };

  const handleDragStart = (e: React.DragEvent, cardId: number) => {
    e.dataTransfer.setData('cardId', cardId.toString());
  };

  return (
    <div className={styles.column} role="region" aria-label={`${title} column`}>
      <div className={styles.header} style={{ borderTopColor: statusColors[status] }}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.count} aria-label={`${cards.length} leads`}>{cards.length}</span>
      </div>
      <div
        className={`${styles.cardsContainer} ${isDragOver ? styles.dragOver : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="list"
        aria-label={`${title} leads`}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            draggable
            onDragStart={(e) => handleDragStart(e, card.id)}
            onClick={() => onCardClick?.(card)}
            className={styles.cardWrapper}
            role="listitem"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCardClick?.(card);
              }
            }}
            aria-label={`Lead: ${card.title}`}
          >
            <Card hover padding="sm" className={styles.card}>
              <div className={styles.cardHeader}>
                <h4 className={styles.cardTitle}>{card.title}</h4>
                <StatusPill status={card.status} />
              </div>
              {card.company && (
                <p className={styles.company}>{card.company}</p>
              )}
              {card.value && (
                <p className={styles.value}>
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(card.value)}
                </p>
              )}
              {card.tags && card.tags.length > 0 && (
                <div className={styles.tags}>
                  {card.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
