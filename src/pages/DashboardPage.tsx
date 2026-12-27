import { Link } from 'react-router-dom';
import { PageTitle } from '../shared/ui/PageTitle.tsx';

export function DashboardPage() {
  return (
    <main>
      <PageTitle title="Дашборд" />
      <Link to="/history">Історія транзакцій</Link>
    </main>
  );
}
