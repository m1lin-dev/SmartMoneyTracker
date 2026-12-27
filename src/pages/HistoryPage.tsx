import { Link } from 'react-router-dom';
import { PageTitle } from '../shared/ui/PageTitle.tsx';

export function HistoryPage() {
  return (
    <main>
      <PageTitle title="Історія транзакцій" />
      <Link to="/wallets">Гаманці</Link>
    </main>
  );
}
