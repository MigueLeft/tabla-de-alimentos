import Link from 'next/link';
import FoodList from '../components/FoodList';

export const metadata = {
  title: 'Tabla de Alimentos y Nutrientes',
  description: 'Datos de USDA FoodData Central (Foundation Foods)',
};

export default function Home() {
  return (
    <>
      <header>
        <h1>Tabla de Alimentos y Nutrientes</h1>
        <p className="subtitle">Datos de USDA FoodData Central (Foundation Foods)</p>
        <p className="nav-link">
          <Link href="/nutrientes">Ver lista completa de nutrientes &raquo;</Link>
        </p>
        <p className="nav-link">
          <Link href="/sr-legacy">Ir a la tabla de SR Legacy &raquo;</Link>
        </p>
      </header>
      <FoodList />
    </>
  );
}
