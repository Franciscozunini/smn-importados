import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
      <p className="text-brand-red text-8xl font-display font-bold mb-4">404</p>
      <h1 className="text-white text-2xl font-bold mb-2">Página no encontrada</h1>
      <p className="text-light-subtle mb-8">La página que buscás no existe o fue movida.</p>
      <div className="flex gap-3">
        <Link to="/" className="btn-secondary">Ir al inicio</Link>
        <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
      </div>
    </div>
  )
}
