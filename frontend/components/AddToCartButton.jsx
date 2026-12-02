import { useEffect, useState } from 'react'
import { Check, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

function AddToCartButton({ product, className = '' }) {
   const { addToCart } = useCart()
   const [ajoute, setAjoute] = useState(false)
   const [enCours, setEnCours] = useState(false)

   useEffect(() => {
      if (!ajoute) return
      const timer = setTimeout(() => setAjoute(false), 1500)
      return () => clearTimeout(timer)
   }, [ajoute])

   const ajouter = async () => {
      setEnCours(true)
      const ok = await addToCart(product)
      setEnCours(false)
      if (ok) setAjoute(true)
   }

   return (
      <button
         type="button"
         onClick={ajouter}
         disabled={enCours}
         className={`inline-flex items-center justify-center gap-2 rounded-full font-medium text-white transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:opacity-60 ${
            ajoute ? 'bg-green-600' : 'bg-gray-900 hover:bg-amber-500'
         } ${className}`}
      >
         {ajoute ? <Check size={18} /> : <ShoppingCart size={18} />}
         {ajoute ? 'Ajouté' : 'Ajouter au panier'}
      </button>
   )
}

export default AddToCartButton