import DashboardLayout from '@/components/templates/DashboardLayout';
import DashboardStats from '@/components/organisms/DashboardStats';
import LeadList from '@/components/organisms/LeadList';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <DashboardLayout>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Visão geral dos seus leads</p>
      </div>

      <DashboardStats />
      <LeadList />
    </DashboardLayout>
  );
}
