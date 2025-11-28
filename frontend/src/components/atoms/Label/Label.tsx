import { LabelHTMLAttributes, ReactNode } from 'react';
import styles from './Label.module.css';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  error?: boolean;
  children: ReactNode;
}

export default function Label({
  required = false,
  error = false,
  children,
  className = '',
  ...props
}: LabelProps) {
  const classNames = [
    styles.label,
    error && styles.error,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classNames} {...props}>
      {children}
      {required && <span className={styles.required}>*</span>}
    </label>
  );
}
