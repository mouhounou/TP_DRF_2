import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Header from '../components/Header'
import ProductList from '../pages/ProductList'
import ProductDetail from '../pages/ProductDetail'
import Cart from '../pages/Cart'

function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold text-gray-900">404</h1>
      <p className="mt-2 mb-6 text-gray-500">Page introuvable.</p>
      <Link to="/" className="rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-amber-500">
        Retour à l'accueil
      </Link>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App