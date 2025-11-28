import styles from './Card.module.css';

export interface CardProps {
  children: React.ReactNode;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Card({ 
  children, 
  hover = false,
  padding = 'md',
  className = '' 
}: CardProps) {
  const cardClass = [
    styles.card,
    hover && styles.hover,
    styles[`padding-${padding}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={cardClass}>{children}</div>;
}
