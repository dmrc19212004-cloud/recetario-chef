'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Receta {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

export default function RecetasPage() {
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    async function fetchRecetas() {
      try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
        const data = await res.json();
        setRecetas(data.meals || []);
      } catch (error) {
        console.error('Error al cargar recetas:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRecetas();
  }, []);

  const recetasFiltradas = recetas.filter((receta) =>
    receta.strMeal.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <p className="text-center text-gray-500">Cargando recetas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 text-orange-600">🍳 Todas las Recetas</h1>

        <input
          type="text"
          placeholder="🔍 Buscar receta por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full max-w-md px-5 py-3 border border-gray-300 rounded-xl mb-8 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
        />

        {recetasFiltradas.length === 0 && (
          <p className="text-gray-500 mb-4">No se encontraron recetas para &quot;{busqueda}&quot;</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recetasFiltradas.map((receta) => (
            <Link key={receta.idMeal} href={`/recetas/${receta.idMeal}`}>
              <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={receta.strMealThumb} 
                    alt={receta.strMeal}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-orange-600 transition-colors">
                    {receta.strMeal}
                  </h3>
                  <div className="flex gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <span>🌍</span> {receta.strArea}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>📁</span> {receta.strCategory}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}