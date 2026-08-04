import Link from 'next/link';
import NutrientList from '../../components/NutrientList';

export const metadata = {
  title: 'Lista completa de nutrientes',
  description: 'Todos los nutrientes presentes en la base de datos',
};

export default function NutrientesPage() {
  return (
    <>
      <header>
        <h1>Lista completa de nutrientes</h1>
        <p className="subtitle">Todos los nutrientes presentes en la base de datos</p>
        <p className="nav-link">
          <Link href="/">&laquo; Volver a la tabla de alimentos</Link>
        </p>
      </header>
      <NutrientList />
    </>
  );
}
