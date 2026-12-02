import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Header() {
  const { nombreArticles } = useCart()

  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Link to="/" className="text-lg font-bold text-gray-900">Boutique</Link>
      <Link
        to="/cart"
        className="relative flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:shadow-md"
      >
        <ShoppingCart size={18} />
        Panier
        {nombreArticles > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-xs font-semibold text-white">
            {nombreArticles}
          </span>
        )}
      </Link>
    </header>
  )
}

export default Header