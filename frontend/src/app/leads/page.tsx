import DashboardLayout from '@/components/templates/DashboardLayout';
import LeadList from '@/components/organisms/LeadList';
import styles from './page.module.css';

export default function LeadsPage() {
  return (
    <DashboardLayout>
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>Leads</h1>
        <p className={styles.subtitle}>Gerencie todos os seus leads</p>
      </div>

      <LeadList />
    </DashboardLayout>
  );
}
