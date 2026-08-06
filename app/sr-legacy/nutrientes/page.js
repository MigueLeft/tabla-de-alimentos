import Link from 'next/link';
import NutrientList from '../../../components/NutrientList';

export const metadata = {
  title: 'Lista completa de nutrientes (SR Legacy)',
  description: 'Todos los nutrientes presentes en la base de datos SR Legacy',
};

export default function SrLegacyNutrientesPage() {
  return (
    <>
      <header>
        <h1>Lista completa de nutrientes (SR Legacy)</h1>
        <p className="subtitle">Todos los nutrientes presentes en la base de datos SR Legacy</p>
        <p className="nav-link">
          <Link href="/sr-legacy">&laquo; Volver a la tabla de alimentos</Link>
        </p>
      </header>
      <NutrientList dataUrl="/data/foods-sr-legacy.json" />
    </>
  );
}
