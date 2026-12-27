import { Link } from 'react-router-dom';
import { PageTitle } from '../shared/ui/PageTitle.tsx';

export function RegisterPage() {
  return (
    <main>
      <PageTitle title="Реєстрація" />
      <Link to="/login">Увійти</Link>
    </main>
  );
}
