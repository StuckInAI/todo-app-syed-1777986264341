import { CheckSquare } from 'lucide-react';
import styles from './TodoHeader.module.css';

export default function TodoHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.iconWrap}>
        <CheckSquare size={36} color="var(--color-primary-dark)" />
      </div>
      <div>
        <h1 className={styles.title}>My Todo List</h1>
        <p className={styles.subtitle}>Stay organised, stay productive</p>
      </div>
    </div>
  );
}
