'use client';

import { useEffect, useMemo, useState } from 'react';
import { escapeHtml, formatValue } from '../lib/format';

const PAGE_SIZE = 20;

export default function FoodList({ dataUrl = '/data/foods.json' }) {
  const [foods, setFoods] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFoodIndex, setCurrentFoodIndex] = useState(null);
  const [selectedIndices, setSelectedIndices] = useState(() => new Set());
  const [nutrientFilter, setNutrientFilter] = useState('');

  useEffect(() => {
    setFoods([]);
    setLoadError(false);
    setCurrentPage(1);
    setCurrentFoodIndex(null);
    setSelectedIndices(new Set());
    fetch(dataUrl)
      .then(res => res.json())
      .then(setFoods)
      .catch(() => setLoadError(true));
  }, [dataUrl]);

  const totalPages = Math.max(1, Math.ceil(foods.length / PAGE_SIZE));
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageFoods = foods.slice(start, start + PAGE_SIZE);
  const currentFood = currentFoodIndex !== null ? foods[currentFoodIndex] : null;

  const nutrientRows = useMemo(() => {
    if (!currentFood) return [];
    const filter = nutrientFilter.trim().toLowerCase();
    return currentFood.nutrients.filter(n => n.name.toLowerCase().includes(filter));
  }, [currentFood, nutrientFilter]);

  function toggleSelected(index) {
    setSelectedIndices(prev => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  function clearSelection() {
    setSelectedIndices(new Set());
  }

  function generatePdf() {
    const selected = Array.from(selectedIndices)
      .sort((a, b) => a - b)
      .map(i => foods[i]);

    if (selected.length === 0) return;

    const items = selected
      .map(f => `<li>${escapeHtml(f.food)}</li>`)
      .join('');

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Alimentos seleccionados</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; color: #1f1f1f; margin: 2rem; }
  h1 { font-size: 1.4rem; margin: 0 0 1.5rem; }
  ol { padding-left: 1.25rem; font-size: 1rem; line-height: 1.8; }
</style>
</head>
<body>
  <h1>Alimentos seleccionados (${selected.length})</h1>
  <ol>${items}</ol>
</body>
</html>`;

    const pdfWindow = window.open('', '_blank');
    if (!pdfWindow) {
      alert('El navegador bloqueó la ventana emergente. Permite ventanas emergentes para generar el PDF.');
      return;
    }
    pdfWindow.document.write(html);
    pdfWindow.document.close();
    setTimeout(() => {
      pdfWindow.focus();
      pdfWindow.print();
    }, 250);
  }

  return (
    <main>
      <section className="controls">
        <div className="status">
          {loadError ? 'Error cargando los datos.' : `${foods.length} alimentos disponibles`}
        </div>
      </section>

      <section className="table-wrap">
        <table id="food-table">
          <thead>
            <tr>
              <th className="checkbox-cell"></th>
              <th>Alimento</th>
            </tr>
          </thead>
          <tbody id="food-body">
            {pageFoods.map((f, i) => {
              const index = start + i;
              return (
                <tr
                  key={index}
                  className={currentFoodIndex === index ? 'selected' : undefined}
                  onClick={() => setCurrentFoodIndex(index)}
                >
                  <td className="checkbox-cell">
                    <input
                      type="checkbox"
                      checked={selectedIndices.has(index)}
                      onClick={e => e.stopPropagation()}
                      onChange={() => toggleSelected(index)}
                    />
                  </td>
                  <td>{f.food}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <nav className="pagination">
        <button type="button" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage <= 1}>
          &laquo; Anterior
        </button>
        <span>Página {currentPage} de {totalPages}</span>
        <button type="button" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages}>
          Siguiente &raquo;
        </button>
      </nav>

      <section className="controls selection-bar">
        <div className="status">
          {selectedIndices.size > 0
            ? `${selectedIndices.size} alimento${selectedIndices.size === 1 ? '' : 's'} seleccionado${selectedIndices.size === 1 ? '' : 's'}`
            : 'Ningún alimento seleccionado'}
        </div>
        <button type="button" onClick={clearSelection} disabled={selectedIndices.size === 0}>
          Limpiar selección
        </button>
        <button type="button" className="pdf-btn" onClick={generatePdf} disabled={selectedIndices.size === 0}>
          Generar PDF de seleccionados
        </button>
      </section>

      <section className="controls">
        <div className="field">
          <label htmlFor="nutrient-search">Filtrar nutriente</label>
          <input
            id="nutrient-search"
            type="text"
            placeholder="Ej: hierro, vitamina C..."
            value={nutrientFilter}
            onChange={e => setNutrientFilter(e.target.value)}
          />
        </div>
      </section>

      <section className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nutriente</th>
              <th>Valor</th>
              <th>Unidad</th>
            </tr>
          </thead>
          <tbody>
            {nutrientRows.map((n, i) => (
              <tr key={i}>
                <td>{n.name}</td>
                <td className="value">{formatValue(n.value)}</td>
                <td>{n.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!currentFood && (
          <p className="empty-msg">Selecciona un alimento para ver sus nutrientes.</p>
        )}
        {currentFood && nutrientRows.length === 0 && (
          <p className="empty-msg">Sin nutrientes que coincidan con el filtro.</p>
        )}
      </section>
    </main>
  );
}
