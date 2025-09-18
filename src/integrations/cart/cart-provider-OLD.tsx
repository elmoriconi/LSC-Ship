// import type { Cabin, CruiseDetails } from "@/routes/_guestLayout/cruises/-components/cruise-details-card"
// import React, { useEffect } from "react"

// export interface CartContext {
//     guests: [number, number]
//     selectGuests: (adults: number, children: number) => void
//     selectedCabins: Cabin[]
//     setCruiseAndCabins: (cruise: CruiseDetails, cabin: Cabin) => void
//     cruise: CruiseDetails | undefined
// }

// const CartContext = React.createContext<CartContext | null>(null)

// export function CartProvider({children, cruiseKey, cabinsKey }: {children: React.ReactNode, cruiseKey: string, cabinsKey: string}) {

//     const [selectedCabins, setCabins] = React.useState<Cabin[]>([]);
//     const [guests, setGuests] = React.useState<[number, number]>([0, 0]);
//     const [cruise, setCruise] = React.useState<CruiseDetails>()

//     useEffect(() => {
//         const storedCruise = localStorage.getItem(`cart_${cruiseKey}`);
//         const storedSelectedCabins = localStorage.getItem(`cart_${cabinsKey}`);
//         if (storedCruise !== "undefined" && storedSelectedCabins) {
//             setCruise(JSON.parse(storedCruise!));
//             setCabins(JSON.parse(storedSelectedCabins));
//         }
//     }, [cruiseKey, cabinsKey]);

//     useEffect(() => {
//         localStorage.setItem(`cart_${cruiseKey}`, JSON.stringify(cruise));
//         localStorage.setItem(`cart_${cabinsKey}`, JSON.stringify(selectedCabins));
//     }, [cruise, cruiseKey, selectedCabins, cabinsKey]);

//     const setCruiseAndCabins = (cruise: CruiseDetails, cabin: Cabin) => {
//         if (!selectedCabins.includes(cabin) || selectedCabins.length == 0) {
//             const updatedSelectedCabins = [...selectedCabins, cabin]
//             setCabins(updatedSelectedCabins)
//             setCruise(cruise)
//         } else {
//             const updatedSelectedCabins = selectedCabins.filter(cab => cab.id !== cabin.id)
//             if (updatedSelectedCabins.length > 0) {
//                 setCruise(cruise)
//             } else {
//                 setCruise(undefined)
//             }
//             setCabins(updatedSelectedCabins)
//         }
//     }
    
//     const selectGuests = (adults: number, children: number) => {
//         setGuests([adults, children])
//     };

//     return (
//         <CartContext.Provider value={{guests, selectGuests, selectedCabins, setCruiseAndCabins, cruise}} >
//             {children}
//         </CartContext.Provider>
//     )
// }

// export function useCart() {
//     const context = React.useContext(CartContext)
//     if (!context) {
//         throw new Error("useCart must be used within CartProvider")
//     }
//     return context
// }