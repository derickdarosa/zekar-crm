import styles from './Divider.module.css';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Divider({
  orientation = 'horizontal',
  spacing = 'md',
  className = '',
}: DividerProps) {
  const classNames = [
    styles.divider,
    styles[orientation],
    styles[`spacing-${spacing}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classNames} />;
}
