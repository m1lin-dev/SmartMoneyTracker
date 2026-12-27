import { Link } from 'react-router-dom';
import { PageTitle } from '../shared/ui/PageTitle.tsx';

export function WalletsPage() {
  return (
    <main>
      <PageTitle title="Гаманці" />
      <Link to="/dashboard">Дашборд</Link>
    </main>
  );
}
