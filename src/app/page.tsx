export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-4 text-orange-600">
          🍳 RecetarioChef
        </h1>
        <p className="text-center text-gray-600 text-lg mb-8">
          Descubre y comparte tus recetas favoritas
        </p>
        <div className="text-center">
          <a href="/recetas" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
            Ver Recetas →
          </a>
        </div>
      </div>
    </div>
  );
}