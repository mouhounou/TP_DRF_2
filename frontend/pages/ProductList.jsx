import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

const BASE_URL = import.meta.env.VITE_API_URL

function ProductList() {
   const [products, setProducts] = useState([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState(null)
   const [essai, setEssai] = useState(0)

   useEffect(() => {
      const controller = new AbortController()

      const chargerProduits = async () => {
         try {
            const { data } = await axios.get(`${BASE_URL}/products/`, {
               signal: controller.signal,
            })

            console.log('Réponse de l\'API :', data) 
            const liste = Array.isArray(data) ? data : data.results
            if (!Array.isArray(liste)) throw new Error('Format de réponse inattendu')

            setProducts(
               liste.map((p) => ({
                  ...p,
                  image: p.image ? new URL(p.image, BASE_URL).href : null,
               }))
            )
         } catch (err) {
            if (axios.isCancel(err)) return
            console.error(err)
            setError('Impossible de charger les produits.')
         } finally {
            if (!controller.signal.aborted) setLoading(false)
         }
      }

      chargerProduits()

      return () => controller.abort()
   }, [essai])

   const reessayer = () => {
      setError(null)
      setLoading(true)
      setEssai((n) => n + 1)
   }

   if (error) {
      return (
         <div role="alert" className="py-20 text-center">
            <p className="mb-4 text-gray-600">{error}</p>
            <button
               type="button"
               onClick={reessayer}
               className="rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-amber-500"
            >
               Réessayer
            </button>
         </div>
      )
   }

   return (
      <section className="mx-auto max-w-7xl px-4 py-10">
         <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900">Nos produits</h1>

         {!loading && products.length === 0 ? (
            <p className="py-20 text-center text-gray-500">Aucun produit pour le moment.</p>
         ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
               {loading
                  ? Array.from({ length: 8 }, (_, i) => (
                       <div key={i} className="h-80 animate-pulse rounded-2xl bg-gray-200" />
                    ))
                  : products.map((product) => (
                       <ProductCard key={product.id} product={product} />
                    ))}
            </div>
         )}
      </section>
   )
}

export default ProductList