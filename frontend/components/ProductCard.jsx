import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import AddToCartButton from './AddToCartButton'

const SEPT_JOURS = 7 * 24 * 60 * 60 * 1000

const estNouveau = (date) => Date.now() - new Date(date).getTime() < SEPT_JOURS

function ProductCard({ product, devise = 'EUR' }) {
   const { id, name, description, price, image, category, created_at } = product

   const prix = new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: devise,
   }).format(Number(price))

   return (
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
         {/* Image */}
         <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
            <img
               src={image}
               alt={name}
               loading="lazy"
               className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {category && (
               <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur">
                  {category.name}
               </span>
            )}

            {estNouveau(created_at) && (
               <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles size={12} />
                  Nouveau
               </span>
            )}
         </div>

         {/* Contenu */}
         <div className="flex flex-1 flex-col p-5">
            <h2 className="truncate text-lg font-semibold capitalize tracking-tight text-gray-900">
               {/* after:absolute after:inset-0 rend toute la carte cliquable */}
               <Link to={`/products/${id}`} className="after:absolute after:inset-0">
                  {name}
               </Link>
            </h2>
            <p className="mt-1 line-clamp-2 break-words text-sm leading-relaxed text-gray-500">
               {description}
            </p>

            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
               <span className="text-xl font-bold text-gray-900">{prix}</span>
               {/* relative z-10 garde le bouton cliquable au-dessus du lien */}
               <AddToCartButton product={product} className="relative z-10 px-4 py-2 text-sm" />
            </div>
         </div>
      </article>
   )
}

export default ProductCard