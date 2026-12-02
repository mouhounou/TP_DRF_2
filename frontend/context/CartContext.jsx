/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL
const CartContext = createContext(null)
const PANIER_VIDE = { items: [], total: '0.00' }

const normaliser = (cart) => ({
   ...cart,
   items: cart.items.map((item) => ({
      ...item,
      product: {
         ...item.product,
         image: item.product.image ? new URL(item.product.image, BASE_URL).href : null,
      },
   })),
})

export function CartProvider({ children }) {
   const [cart, setCart] = useState(PANIER_VIDE)
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState(null)

   const rafraichir = useCallback(async () => {
      try {
         const { data } = await axios.get(`${BASE_URL}/cart/`)
         setCart(normaliser(data))
         setError(null)
      } catch (err) {
         console.error(err)
         setError('Impossible de charger le panier.')
      } finally {
         setLoading(false)
      }
   }, [])

   useEffect(() => {
      rafraichir()
   }, [rafraichir])

   const agir = async (requete) => {
      try {
         await requete()
         await rafraichir()
         return true
      } catch (err) {
         console.error(err)
         setError('Action impossible, réessayez.')
         return false
      }
   }

   const addToCart = (product) =>
      agir(() => axios.post(`${BASE_URL}/cart/add/`, { product_id: product.id }))

   const updateQuantity = (itemId, quantity) =>
      agir(() => axios.post(`${BASE_URL}/cart/update/`, { item_id: itemId, quantity }))

   const removeFromCart = (itemId) =>
      agir(() => axios.post(`${BASE_URL}/cart/remove/`, { item_id: itemId }))

   const clearCart = () =>
      agir(() =>
         Promise.all(
            cart.items.map((item) =>
               axios.post(`${BASE_URL}/cart/remove/`, { item_id: item.id })
            )
         )
      )

   const nombreArticles = cart.items.reduce((somme, item) => somme + item.quantity, 0)
   const total = Number(cart.total)

   return (
      <CartContext.Provider
         value={{
            items: cart.items,
            total,
            nombreArticles,
            loading,
            error,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart,
         }}
      >
         {children}
      </CartContext.Provider>
   )
}

export const useCart = () => useContext(CartContext)