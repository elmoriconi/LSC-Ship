import type { Cabin, CruiseDetails } from "@/routes/_guestLayout/cruises/-components/cruise-details-card";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { UserRound, UsersRound } from "lucide-react";
import { Button } from "./ui/button";
import { useCart } from "@/integrations/cart/cart-provider";
import { cn } from "@/lib/utils";

export function CabinCard({cruise, cabin, className}: {cruise: CruiseDetails | undefined, cabin: Cabin, className?: string}) {
    const {cartItems, addToCart, removeFromCart} = useCart()
    const isSelected = cartItems.some(
        (item) =>
            item.cruise.id === cruise!.id &&
            item.cabins.some((c) => c.id === cabin.id)
    )
    const formattedPrice = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    }).format(cabin.price)
    function renderGuests(type_cabin: 'singola' | 'doppia' | 'famigliare') {
        if (type_cabin == 'singola') {
            return <UserRound className="font-bold text-[#344767]" />
        } else if (type_cabin == 'doppia') {
            return <UsersRound className="font-bold text-[#344767]"/>
        } else {
            return  (
                <div className="inline-flex">
                    <UsersRound className="font-bold text-[#344767]"/>
                    <UsersRound className="font-bold text-[#344767]"/>
                </div>
            )
        }
    }return (
  <Card className={cn("bg-[#f8fafc] border border-blue-grey-50 rounded-xl mt-3 mb-5", className)}>

  <div className="flex flex-col h-full justify-between">
    {/* Header: tipo cabina + ospiti */}
    <CardHeader className="px-3 pt-3">
      <div className="inline-flex gap-2 items-center">
        <CardTitle className="font-bold text-[#1b2a41] text-lg">{cabin.type_cabin}</CardTitle>
        <CardTitle className="text-gray-500 text-sm">{renderGuests(cabin.type_cabin)}</CardTitle>
                    </div>
                </CardHeader>

    {/* Contenuto */}
    <CardContent className="px-3 mt-1 text-[#344767] font-semibold">
      <p className="text-sm">{cabin.num_places} guests</p>
      <CardTitle className="text-lg font-bold text-[#1b2a41] mt-1 p-1">{formattedPrice}</CardTitle>
                </CardContent>

    {/* Footer: Bottone selezione */}
    <CardFooter className="px-3 pb-3">
      <CardAction className="w-full">
        <Button
          variant={"default"}
          className={`w-full rounded-xl py-1.5 px-3 font-bold shadow-md transition-all duration-300
            ${!isSelected 
              ? " bg-blue-500  text-black hover:bg-cyan-400  hover:shadow-lg"
              : " bg-red-600  text-white  hover:bg-orange-500  hover:shadow-lg"
            }`}
                            onClick={() => {
                                if (!isSelected) {
              addToCart(cruise!, cabin);
                                } else {
              removeFromCart(cruise!, cabin);
                                }
          }}
        >
                                {!isSelected ? "Select" : "Deselect"}
                        </Button>
                    </CardAction>
                </CardFooter>
            </div>
        </Card>
    )

}