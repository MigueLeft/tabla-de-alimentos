import './globals.css';

export const metadata = {
  title: 'Tabla de Alimentos y Nutrientes',
  description: 'Datos de USDA FoodData Central (Foundation Foods)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
