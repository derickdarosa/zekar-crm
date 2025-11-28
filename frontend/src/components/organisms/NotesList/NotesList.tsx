import { useState } from 'react';
import Card from '../../atoms/Card';
import Button from '../../atoms/Button';
import Textarea from '../../atoms/Textarea';
import Avatar from '../../atoms/Avatar';
import Divider from '../../atoms/Divider';
import styles from './NotesList.module.css';

export interface Note {
  id: number;
  content: string;
  author: string;
  created_at: string;
}

export interface NotesListProps {
  notes: Note[];
  onAddNote?: (content: string) => void;
  onDeleteNote?: (noteId: number) => void;
  isLoading?: boolean;
}

export default function NotesList({
  notes,
  onAddNote,
  onDeleteNote,
  isLoading = false,
}: NotesListProps) {
  const [newNote, setNewNote] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.trim()) {
      onAddNote?.(newNote);
      setNewNote('');
      setIsAdding(false);
    }
  };

  return (
    <div className={styles.notesList}>
      <div className={styles.header}>
        <h3 className={styles.title}>Anotações</h3>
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
            Nova Anotação
          </Button>
        )}
      </div>

      {isAdding && (
        <Card padding="md" className={styles.addNoteCard}>
          <form onSubmit={handleSubmit}>
            <Textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Escreva sua anotação..."
              rows={3}
              autoFocus
            />
            <div className={styles.addNoteActions}>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsAdding(false);
                  setNewNote('');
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

      <div className={styles.notesContainer}>
        {notes.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyText}>Nenhuma anotação ainda</p>
          </div>
        ) : (
          notes.map((note) => (
            <Card key={note.id} padding="md" hover className={styles.noteCard}>
              <div className={styles.noteHeader}>
                <div className={styles.noteAuthor}>
                  <Avatar name={note.author} size="sm" />
                  <div className={styles.noteAuthorInfo}>
                    <span className={styles.authorName}>{note.author}</span>
                    <span className={styles.noteDate}>
                      {new Date(note.created_at).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
                {onDeleteNote && (
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className={styles.deleteButton}
                    aria-label="Excluir anotação"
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
              <Divider spacing="sm" />
              <p className={styles.noteContent}>{note.content}</p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
