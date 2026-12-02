import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import AddToCartButton from '../components/AddToCartButton'

const BASE_URL = import.meta.env.VITE_API_URL

function ProductDetail() {
   const { id } = useParams()
   const [resultat, setResultat] = useState({ id: null, product: null, error: null })

   useEffect(() => {
      const controller = new AbortController()

      const chargerProduit = async () => {
         try {
            const { data } = await axios.get(`${BASE_URL}/products/${id}/`, {
               signal: controller.signal,
            })
            const image = data.image ? new URL(data.image, BASE_URL).href : null
            setResultat({ id, product: { ...data, image }, error: null })
         } catch (err) {
            if (axios.isCancel(err)) return
            console.error(err)
            const error =
               err.response?.status === 404
                  ? 'Produit introuvable.'
                  : 'Impossible de charger le produit.'
            setResultat({ id, product: null, error })
         }
      }

      chargerProduit()

      return () => controller.abort()
   }, [id])

   if (resultat.id !== id) {
      return (
         <div className="mx-auto grid max-w-6xl animate-pulse gap-10 px-4 py-10 md:grid-cols-2">
            <div className="aspect-square rounded-3xl bg-gray-200" />
            <div className="space-y-4">
               <div className="h-6 w-24 rounded-full bg-gray-200" />
               <div className="h-10 w-3/4 rounded bg-gray-200" />
               <div className="h-8 w-32 rounded bg-gray-200" />
               <div className="h-32 rounded bg-gray-200" />
            </div>
         </div>
      )
   }

   const { product, error } = resultat

   if (error) {
      return (
         <div role="alert" className="py-20 text-center">
            <p className="mb-6 text-gray-600">{error}</p>
            <Link to="/products" className="rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-amber-500">
               Retour aux produits
            </Link>
         </div>
      )
   }

   const prix = new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
   }).format(Number(product.price))

   const dateAjout = new Date(product.created_at).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
   })

   return (
      <div className="mx-auto max-w-6xl px-4 py-10">
         <Link to="/products" className="text-sm font-medium text-gray-500 hover:text-gray-900">
            ← Retour aux produits
         </Link>

         <div className="mt-6 grid gap-10 md:grid-cols-2">
            <div className="aspect-square overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200/70">
               <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </div>

            <div className="flex min-w-0 flex-col">
               {product.category && (
                  <span className="self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                     {product.category.name}
                  </span>
               )}

               <h1 className="mt-4 break-words text-4xl font-bold capitalize tracking-tight text-gray-900">
                  {product.name}
               </h1>

               <p className="mt-4 text-3xl font-semibold text-gray-900">{prix}</p>

               <p className="mt-6 whitespace-pre-line break-words border-t border-gray-200 pt-6 leading-relaxed text-gray-600">
                  {product.description}
               </p>

               <AddToCartButton
                  product={product}
                  className="mt-8 w-full px-8 py-3 sm:w-auto sm:self-start"
               />

               <p className="mt-6 text-xs text-gray-400">Ajouté le {dateAjout}</p>
            </div>
         </div>
      </div>
   )
}

export default ProductDetail