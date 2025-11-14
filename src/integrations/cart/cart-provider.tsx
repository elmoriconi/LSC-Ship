import type { Cabin, CruiseDetails } from "@/routes/_guestLayout/cruises/-components/cruise-details-card"
import React, { useEffect, useState, useMemo } from "react"

export type CartItem = {
    cruise: CruiseDetails
    cabins: Cabin[]
    max_guests: number
    guests: [number, number]
}

export type CartContextType = {
    cartItems: CartItem[]
    addToCart: (cruise: CruiseDetails, cabin: Cabin) => void       
    removeFromCart: (cruise: CruiseDetails, cabin: Cabin) => void
    selectGuests: (cruiseId: string, adults: number, children: number) => void
    clearCart: () => void
    removeItemFromCart: (cruiseId: string) => void
    getCartItem: (cruiseId: string) => CartItem | undefined
    isCartOpen: boolean
    setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const CartContext = React.createContext<CartContextType | null>(null)

export function CartProvider({children, itemKey }: {children: React.ReactNode, itemKey: string}) {
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        const stored = localStorage.getItem(`cart_${itemKey}`)
        return stored ? JSON.parse(stored) : []
    })

    useEffect(() => {
        localStorage.setItem(`cart_${itemKey}`, JSON.stringify(cartItems))
    }, [cartItems, itemKey])

    const addToCart = (cruise: CruiseDetails, cabin: Cabin) => {
        setCartItems(prevCartItems => {
            const existingItem = prevCartItems.find(item => item.cruise.id === cruise.id)
            if (existingItem) {
                const alreadyAdded = existingItem.cabins.some(cab => cab.id === cabin.id)
                if (alreadyAdded) return prevCartItems

                const updatedItem = { ...existingItem, cabins: [...existingItem.cabins, cabin] }
                updatedItem.max_guests = updatedItem.cabins.reduce((acc, cab) => acc + cab.num_places, 0)
                return prevCartItems.map(item => item.cruise.id === cruise.id ? updatedItem : item)
            } else {
                const newItem: CartItem = { cruise, cabins: [cabin], guests: [0, 0], max_guests: cabin.num_places }
                return [...prevCartItems, newItem]
            }
        })
    }

    const removeFromCart = (cruise: CruiseDetails, cabin: Cabin) => {
        setCartItems(prevCartItems => {
            const existingItem = prevCartItems.find(item => item.cruise.id === cruise.id)
            if (!existingItem) return prevCartItems

            const updatedItem = { ...existingItem, cabins: existingItem.cabins.filter(c => c.id !== cabin.id) }
            updatedItem.max_guests = updatedItem.cabins.reduce((acc, cab) => acc + cab.num_places, 0)

            if (updatedItem.cabins.length > 0) {
                return prevCartItems.map(item => item.cruise.id === cruise.id ? updatedItem : item)
            } else {
                return prevCartItems.filter(item => item.cruise.id !== cruise.id)
            }
        })
    }

    const selectGuests = (cruiseId: string, adults: number, children: number) => {
        setCartItems(prevCartItems => {
            const existingItem = prevCartItems.find(item => item.cruise.id === cruiseId)
            if (!existingItem) return prevCartItems
            const updatedItem = { ...existingItem, guests: [adults, children] as [number, number] }
            return prevCartItems.map(item => item.cruise.id === cruiseId ? updatedItem : item)
        })
    }

    const clearCart = () => setCartItems([])

    const removeItemFromCart = (cruiseId: string) => {
        setCartItems(prevCartItems => prevCartItems.filter(item => item.cruise.id !== cruiseId))
    }

    const getCartItem = (cruiseId: string) => cartItems.find(item => item.cruise.id === cruiseId)

    // useMemo per evitare ricreazione dell'oggetto context ad ogni render
    const contextValue = useMemo(() => ({
        cartItems,
        addToCart,
        removeFromCart,
        selectGuests,
        clearCart,
        removeItemFromCart,
        getCartItem,
        isCartOpen,
        setIsCartOpen
    }), [cartItems, isCartOpen])

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = React.useContext(CartContext)
    if (!context) {
        throw new Error("useCart must be used within CartProvider")
    }
    return context
}
