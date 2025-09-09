import type { Cabin } from "@/routes/_guestLayout/cruises/-components/cruise-details-card"
import React from "react"

export interface CartContext {
    guests: [number, number]
    selectGuests: (adults: number, children: number) => void
    isFull: boolean
    selectedCabins: Cabin[] | null
    selectCabin: (cabin: Cabin) => void
}

const CartContext = React.createContext<CartContext | null>(null)

export function CartProvider({children}: {children: React.ReactNode}) {

    const [selectedCabins, setCabins] = React.useState<Cabin[]>([])
    const [guests, setGuests] = React.useState<[number, number]>([0, 0])

    const isFull: boolean = !!selectedCabins.length

    const selectCabin = (cabin: Cabin) => {
        if (!selectedCabins || (!!selectedCabins && !selectedCabins.includes(cabin))) {
            setCabins([...selectedCabins, cabin])
        } else {
            setCabins(selectedCabins.filter(cab => cab.id !== cabin.id))
        }
    }
    
    const selectGuests = (adults: number, children:number) => {
        setGuests([adults, children])
    }

    return (
        <CartContext.Provider value={{guests, selectGuests, isFull, selectedCabins, selectCabin}} >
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