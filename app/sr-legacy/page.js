import Link from 'next/link';
import FoodList from '../../components/FoodList';

export const metadata = {
  title: 'Tabla de Alimentos y Nutrientes (SR Legacy)',
  description: 'Datos de USDA FoodData Central (SR Legacy)',
};

export default function SrLegacyHome() {
  return (
    <>
      <header>
        <h1>Tabla de Alimentos y Nutrientes (SR Legacy)</h1>
        <p className="subtitle">Datos de USDA FoodData Central (SR Legacy)</p>
        <p className="nav-link">
          <Link href="/sr-legacy/nutrientes">Ver lista completa de nutrientes &raquo;</Link>
        </p>
        <p className="nav-link">
          <Link href="/">&laquo; Ir a la tabla de Foundation Foods</Link>
        </p>
      </header>
      <FoodList dataUrl="/data/foods-sr-legacy.json" />
    </>
  );
}
