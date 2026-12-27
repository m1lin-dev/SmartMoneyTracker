import { Link } from 'react-router-dom';
import { PageTitle } from '../shared/ui/PageTitle.tsx';

export function LoginPage() {
  return (
    <main>
      <PageTitle title="Вхід" />
      <Link to="/register">Зареєструватися</Link>
    </main>
  );
}
