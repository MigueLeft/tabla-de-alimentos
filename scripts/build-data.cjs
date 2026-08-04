// Genera public/data/foods.json a partir del JSON crudo de FoodData Central.
// Uso: node scripts/build-data.js
const fs = require('fs');
const path = require('path');

const SOURCE = 'C:/Users/galle/OneDrive/Escritorio/FoodData_Central_foundation_food_json_2026-04-30.json';
const OUT = path.join(__dirname, '..', 'public', 'data', 'foods.json');

const raw = JSON.parse(fs.readFileSync(SOURCE, 'utf-8'));
const foods = raw.FoundationFoods || [];

const result = [];

for (const f of foods) {
  if (!f || !f.description || !Array.isArray(f.foodNutrients)) continue;

  const nutrients = f.foodNutrients
    .filter(n => n && n.nutrient && n.nutrient.name && typeof n.amount === 'number')
    .map(n => ({
      name: n.nutrient.name,
      value: n.amount,
      unit: n.nutrient.unitName || '',
      rank: n.nutrient.rank ?? 999999,
    }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ name, value, unit }) => ({ name, value, unit }));

  result.push({
    food: f.description,
    nutrients,
  });
}

result.sort((a, b) => a.food.localeCompare(b.food, 'es'));

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(result));

console.log(`Alimentos: ${result.length}`);
console.log(`Nutrientes totales: ${result.reduce((s, f) => s + f.nutrients.length, 0)}`);
console.log(`Archivo generado: ${OUT}`);
