import styles from './Badge.module.css';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

export default function Badge({ 
  children, 
  variant = 'default', 
  size = 'md' 
}: BadgeProps) {
  const className = [
    styles.badge,
    styles[variant],
    styles[size],
  ].join(' ');

  return <span className={className}>{children}</span>;
}
