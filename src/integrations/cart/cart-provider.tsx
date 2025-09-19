import type { Cabin, CruiseDetails } from "@/routes/_guestLayout/cruises/-components/cruise-details-card"
import React, { useEffect } from "react"

export type CartItem = {
    cruise: CruiseDetails
    cabins: Cabin[]
}

export type CartContextType = {
    cartItems: CartItem[]
    addToCart: (cruise: CruiseDetails, cabin: Cabin) => void       
    removeFromCart: (cruise: CruiseDetails, cabin: Cabin) => void
    guests: [number, number]
    selectGuests: (adults: number, children: number) => void
    clearCart: () => void
}

const CartContext = React.createContext<CartContextType | null>(null)

export function CartProvider({children, itemKey }: {children: React.ReactNode, itemKey: string}) {
    const [cartItems, setCartItems] = React.useState<CartItem[]>(() => {
         const stored = localStorage.getItem(`cart_${itemKey}`)
    return stored ? JSON.parse(stored) : []
    })
    const [guests, setGuests] = React.useState<[number, number]>([0, 0]);

    useEffect(() => {
        localStorage.setItem(`cart_${itemKey}`, JSON.stringify(cartItems))
    }, [cartItems, itemKey])

    const addToCart = (cruise: CruiseDetails, cabin: Cabin) => {
        setCartItems((prevCartItems) => {
            const existingItem = prevCartItems.find(
                (item) =>
                    item.cruise.id === cruise.id
            )
            if (existingItem) {
                const alreadyAdded = existingItem.cabins.some((cab) => cab.id == cabin.id)
                if (alreadyAdded) {
                    return prevCartItems
                }
                return prevCartItems.map((item) =>
                    item.cruise.id === cruise.id
                        ? { ...item, cabins: [...item.cabins, cabin] }
                        : item,
                    )
            } else {
                return [...prevCartItems, { cruise, cabins: [cabin] }]
            }
        })
    }

    const removeFromCart = (cruise: CruiseDetails, cabin: Cabin) => {
        setCartItems((prevCartItems) => {
            const existingItem = prevCartItems.find(
                (item) =>
                    item.cruise.id === cruise.id
            )
            if (!existingItem) {
                return prevCartItems
            }
            const updatedCabins = existingItem.cabins.filter((cab) => cab.id !== cabin.id)
            if (updatedCabins.length > 0) { 
                return prevCartItems.map((item) => 
                item.cruise.id === cruise.id ? {...item, cabins: updatedCabins}
                : item)
            } else {
                return prevCartItems.filter((item) => item.cruise.id !== cruise.id)
            }
        })
    }

    const selectGuests = (adults: number, children: number) => {
            setGuests([adults, children])
        };

    const clearCart = () => {
        setCartItems([])
    }

    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, guests, selectGuests, clearCart}} >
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