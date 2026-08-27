import Link from 'next/link';

interface RecetaDetalle {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strYoutube: string;
  strIngredient1: string;
  strMeasure1: string;
  strIngredient2: string;
  strMeasure2: string;
  strIngredient3: string;
  strMeasure3: string;
  strIngredient4: string;
  strMeasure4: string;
  strIngredient5: string;
  strMeasure5: string;
  strIngredient6: string;
  strMeasure6: string;
  strIngredient7: string;
  strMeasure7: string;
  strIngredient8: string;
  strMeasure8: string;
  strIngredient9: string;
  strMeasure9: string;
  strIngredient10: string;
  strMeasure10: string;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecetaDetalle({ params }: PageProps) {
  const { id } = await params;
  
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await res.json();
  const receta: RecetaDetalle = data.meals?.[0];

  if (!receta) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h1 className="text-2xl font-bold mb-4 text-gray-800">Receta no encontrada</h1>
          <Link href="/recetas" className="text-orange-600 hover:underline font-medium">
            ← Volver a recetas
          </Link>
        </div>
      </div>
    );
  }

  // Obtener ingredientes
  const ingredientes = [];
  for (let i = 1; i <= 20; i++) {
    const ingrediente = receta[`strIngredient${i}` as keyof RecetaDetalle] as string;
    const medida = receta[`strMeasure${i}` as keyof RecetaDetalle] as string;
    if (ingrediente && ingrediente.trim()) {
      ingredientes.push({ nombre: ingrediente, medida });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Botón volver */}
        <Link 
          href="/recetas" 
          className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a recetas
        </Link>

        {/* Tarjeta principal */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Imagen hero */}
          <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
            <img 
              src={receta.strMealThumb} 
              alt={receta.strMeal} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{receta.strMeal}</h1>
              <div className="flex gap-4 text-white/90">
                <span className="flex items-center gap-1">
                  <span>🌍</span> {receta.strArea}
                </span>
                <span className="flex items-center gap-1">
                  <span>📁</span> {receta.strCategory}
                </span>
              </div>
            </div>
          </div>

          {/* Contenido */}
          <div className="p-6 md:p-8">
            {/* Ingredientes */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                <span className="text-2xl">🥘</span> Ingredientes
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {ingredientes.map((ing, idx) => (
                  <div key={idx} className="bg-orange-50 rounded-lg px-4 py-3 text-sm">
                    <span className="font-semibold text-orange-700">{ing.medida}</span>
                    <span className="text-gray-700 ml-2">{ing.nombre}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instrucciones */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                <span className="text-2xl">📝</span> Instrucciones
              </h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{receta.strInstructions}</p>
              </div>
            </div>

            {/* Video */}
            {receta.strYoutube && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <span className="text-2xl">🎥</span> Video Tutorial
                </h2>
                <a 
                  href={receta.strYoutube} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-6 py-3 rounded-lg font-medium hover:bg-red-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  Ver video en YouTube
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}