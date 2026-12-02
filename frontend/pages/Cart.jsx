import { Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

const formater = (valeur) =>
   new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(Number(valeur))

function Cart() {
   const { items, total, nombreArticles, loading, error, updateQuantity, removeFromCart, clearCart } =
      useCart()

   if (loading) {
      return (
         <div className="mx-auto max-w-6xl animate-pulse px-4 py-10">
            <div className="mb-8 h-9 w-48 rounded bg-gray-200" />
            <div className="grid gap-8 lg:grid-cols-3">
               <div className="space-y-4 lg:col-span-2">
                  <div className="h-32 rounded-2xl bg-gray-200" />
                  <div className="h-32 rounded-2xl bg-gray-200" />
               </div>
               <div className="h-48 rounded-2xl bg-gray-200" />
            </div>
         </div>
      )
   }

   if (items.length === 0) {
      return (
         <div className="mx-auto max-w-6xl px-4 py-20 text-center">
            <ShoppingBag size={48} className="mx-auto text-gray-300" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">Votre panier est vide</h1>
            {error ? (
               <p role="alert" className="mt-2 text-red-600">{error}</p>
            ) : (
               <p className="mt-2 text-gray-500">Ajoutez des produits pour commencer.</p>
            )}
            <Link
               to="/products"
               className="mt-6 inline-block rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-amber-500"
            >
               Voir les produits
            </Link>
         </div>
      )
   }

   return (
      <div className="mx-auto max-w-6xl px-4 py-10">
         <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
         >
            <ArrowLeft size={16} />
            Continuer mes achats
         </Link>

         <h1 className="mt-6 mb-8 text-3xl font-bold tracking-tight text-gray-900">Mon panier</h1>

         {error && (
            <p role="alert" className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
               {error}
            </p>
         )}

         <div className="grid gap-8 lg:grid-cols-3">
            <ul className="space-y-4 lg:col-span-2">
               {items.map((item) => (
                  <li
                     key={item.id}
                     className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200/70"
                  >
                     <Link to={`/products/${item.product.id}`} className="shrink-0">
                        <img
                           src={item.product.image}
                           alt={item.product.name}
                           className="h-24 w-24 rounded-xl bg-gray-100 object-cover"
                        />
                     </Link>

                     <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                           <div className="min-w-0">
                              <Link
                                 to={`/products/${item.product.id}`}
                                 className="block truncate font-semibold capitalize text-gray-900 hover:text-amber-600"
                              >
                                 {item.product.name}
                              </Link>
                              {item.product.category && (
                                 <p className="text-xs text-gray-400">{item.product.category.name}</p>
                              )}
                           </div>
                           <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Retirer ${item.product.name} du panier`}
                              className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                           >
                              <Trash2 size={18} />
                           </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-3">
                           <div className="flex items-center rounded-full ring-1 ring-gray-200">
                              <button
                                 type="button"
                                 onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                 disabled={item.quantity <= 1}
                                 aria-label="Diminuer la quantité"
                                 className="rounded-full p-2 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                              >
                                 <Minus size={14} />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <button
                                 type="button"
                                 onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                 aria-label="Augmenter la quantité"
                                 className="rounded-full p-2 text-gray-600 hover:bg-gray-100"
                              >
                                 <Plus size={14} />
                              </button>
                           </div>

                           <p className="font-semibold text-gray-900">{formater(item.subtotal)}</p>
                        </div>
                     </div>
                  </li>
               ))}
            </ul>

            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200/70 lg:sticky lg:top-6">
               <h2 className="text-lg font-semibold text-gray-900">Récapitulatif</h2>

               <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                     <dt>Articles</dt>
                     <dd>{nombreArticles}</dd>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-900">
                     <dt>Total</dt>
                     <dd>{formater(total)}</dd>
                  </div>
               </dl>

               <button
                  type="button"
                  className="mt-6 w-full rounded-full bg-gray-900 px-6 py-3 font-medium text-white transition hover:bg-amber-500 active:scale-95"
               >
                  Commander
               </button>

               <button
                  type="button"
                  onClick={clearCart}
                  className="mt-3 w-full text-sm text-gray-400 hover:text-red-600"
               >
                  Vider le panier
               </button>
            </aside>
         </div>
      </div>
   )
}

export default Cart