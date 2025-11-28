import { ReactNode } from 'react';
import styles from './IconWrapper.module.css';

export interface IconWrapperProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'muted' | 'accent' | 'success' | 'warning' | 'error';
  className?: string;
}

export default function IconWrapper({
  children,
  size = 'md',
  color = 'primary',
  className = '',
}: IconWrapperProps) {
  const classNames = [
    styles.iconWrapper,
    styles[size],
    styles[color],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classNames}>{children}</span>;
}
