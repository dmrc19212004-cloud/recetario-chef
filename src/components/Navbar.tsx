import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-orange-600">🍳 RecetarioChef</Link>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-orange-600">Inicio</Link>
            <Link href="/recetas" className="text-gray-600 hover:text-orange-600">Recetas</Link>
            <Link href="/login" className="text-gray-600 hover:text-orange-600">Ingresar</Link>
            <Link href="/register" className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">Registrarme</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}