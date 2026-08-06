'use client';

import { useEffect, useMemo, useState } from 'react';

export default function NutrientList({ dataUrl = '/data/foods.json' }) {
  const [foods, setFoods] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setFoods([]);
    setLoadError(false);
    fetch(dataUrl)
      .then(res => res.json())
      .then(setFoods)
      .catch(() => setLoadError(true));
  }, [dataUrl]);

  const nutrientCounts = useMemo(() => {
    const counts = new Map();
    foods.forEach(food => {
      food.nutrients.forEach(n => {
        counts.set(n.name, (counts.get(n.name) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [foods]);

  const rows = useMemo(() => {
    const term = filter.trim().toLowerCase();
    return nutrientCounts.filter(n => n.name.toLowerCase().includes(term));
  }, [nutrientCounts, filter]);

  return (
    <main>
      <section className="controls">
        <div className="field">
          <label htmlFor="nutrient-filter">Buscar nutriente</label>
          <input
            id="nutrient-filter"
            type="text"
            placeholder="Ej: hierro, vitamina C..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>
        <div className="status">
          {loadError
            ? 'Error cargando los datos.'
            : `${nutrientCounts.length} nutrientes distintos en ${foods.length} alimentos`}
        </div>
      </section>

      <section className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nutriente</th>
              <th>Alimentos que lo contienen</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(n => (
              <tr key={n.name}>
                <td>{n.name}</td>
                <td className="value">{n.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="empty-msg">Sin nutrientes que coincidan con la búsqueda.</p>
        )}
      </section>
    </main>
  );
}
