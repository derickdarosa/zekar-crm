import { useState } from 'react';
import Card from '../../atoms/Card';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';
import Label from '../../atoms/Label';
import Badge from '../../atoms/Badge';
import Divider from '../../atoms/Divider';
import styles from './FollowUpsList.module.css';

export interface FollowUp {
  id: number;
  title: string;
  description?: string;
  scheduled_date: string;
  completed: boolean;
  completed_at?: string;
}

export interface FollowUpsListProps {
  followUps: FollowUp[];
  onAddFollowUp?: (data: { title: string; scheduled_date: string; description?: string }) => void;
  onToggleComplete?: (followUpId: number) => void;
  onDeleteFollowUp?: (followUpId: number) => void;
  isLoading?: boolean;
}

export default function FollowUpsList({
  followUps,
  onAddFollowUp,
  onToggleComplete,
  onDeleteFollowUp,
  isLoading = false,
}: FollowUpsListProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newFollowUp, setNewFollowUp] = useState({
    title: '',
    scheduled_date: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFollowUp.title.trim() && newFollowUp.scheduled_date) {
      onAddFollowUp?.(newFollowUp);
      setNewFollowUp({ title: '', scheduled_date: '', description: '' });
      setIsAdding(false);
    }
  };

  const upcoming = followUps.filter((f) => !f.completed);
  const completed = followUps.filter((f) => f.completed);

  return (
    <div className={styles.followUpsList}>
      <div className={styles.header}>
        <h3 className={styles.title}>Follow-ups</h3>
        {!isAdding && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAdding(true)}
            leftIcon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 3.333v9.334M3.333 8h9.334"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          >
            Novo Follow-up
          </Button>
        )}
      </div>

      {isAdding && (
        <Card padding="md" className={styles.addCard}>
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <Label htmlFor="title" required>
                Título
              </Label>
              <Input
                id="title"
                value={newFollowUp.title}
                onChange={(e) =>
                  setNewFollowUp({ ...newFollowUp, title: e.target.value })
                }
                placeholder="Ex: Ligar para cliente"
                autoFocus
              />
            </div>
            <div className={styles.formGroup}>
              <Label htmlFor="scheduled_date" required>
                Data Agendada
              </Label>
              <Input
                id="scheduled_date"
                type="datetime-local"
                value={newFollowUp.scheduled_date}
                onChange={(e) =>
                  setNewFollowUp({ ...newFollowUp, scheduled_date: e.target.value })
                }
              />
            </div>
            <div className={styles.formGroup}>
              <Label htmlFor="description">Descrição</Label>
              <Input
                id="description"
                value={newFollowUp.description}
                onChange={(e) =>
                  setNewFollowUp({ ...newFollowUp, description: e.target.value })
                }
                placeholder="Detalhes opcionais..."
              />
            </div>
            <div className={styles.addActions}>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsAdding(false);
                  setNewFollowUp({ title: '', scheduled_date: '', description: '' });
                }}
              >
                Cancelar
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={isLoading}>
                Salvar
              </Button>
            </div>
          </form>
        </Card>
      )}

      {upcoming.length > 0 && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Pendentes</h4>
          <div className={styles.itemsContainer}>
            {upcoming.map((followUp) => (
              <Card key={followUp.id} padding="md" hover className={styles.followUpCard}>
                <div className={styles.followUpHeader}>
                  <div className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={followUp.completed}
                      onChange={() => onToggleComplete?.(followUp.id)}
                      className={styles.checkboxInput}
                    />
                  </div>
                  <div className={styles.followUpContent}>
                    <h5 className={styles.followUpTitle}>{followUp.title}</h5>
                    {followUp.description && (
                      <p className={styles.followUpDescription}>{followUp.description}</p>
                    )}
                    <div className={styles.followUpMeta}>
                      <Badge>
                        {new Date(followUp.scheduled_date).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Badge>
                    </div>
                  </div>
                  {onDeleteFollowUp && (
                    <button
                      onClick={() => onDeleteFollowUp(followUp.id)}
                      className={styles.deleteButton}
                      aria-label="Excluir follow-up"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <>
          <Divider spacing="md" />
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Concluídos</h4>
            <div className={styles.itemsContainer}>
              {completed.map((followUp) => (
                <Card key={followUp.id} padding="md" className={styles.followUpCard}>
                  <div className={styles.followUpHeader}>
                    <div className={styles.checkbox}>
                      <input
                        type="checkbox"
                        checked={followUp.completed}
                        onChange={() => onToggleComplete?.(followUp.id)}
                        className={styles.checkboxInput}
                      />
                    </div>
                    <div className={styles.followUpContent}>
                      <h5 className={`${styles.followUpTitle} ${styles.completed}`}>
                        {followUp.title}
                      </h5>
                      {followUp.description && (
                        <p className={`${styles.followUpDescription} ${styles.completed}`}>
                          {followUp.description}
                        </p>
                      )}
                    </div>
                    {onDeleteFollowUp && (
                      <button
                        onClick={() => onDeleteFollowUp(followUp.id)}
                        className={styles.deleteButton}
                        aria-label="Excluir follow-up"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}

      {followUps.length === 0 && !isAdding && (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>Nenhum follow-up agendado</p>
        </div>
      )}
    </div>
  );
}
