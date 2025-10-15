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
    }
    return (
        <Card className={cn("bg-[#f8fafc] border border-blue-grey-50 rounded-xl mt-3 mb-5", className)}>
            <div>
                <CardHeader >
                    <div className="inline-flex gap-3">
                        <CardTitle className="font-bold text-[#344767] text-xl">{cabin.type_cabin} </CardTitle>
                        <CardTitle>{renderGuests(cabin.type_cabin)}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="font-bold text-[#344767] mt-1">
                    <p>{cabin.num_places} guests</p>
                    <CardTitle className="font-bold text-[#344767] text-xl"> {formattedPrice}</CardTitle>
                </CardContent>
                <CardFooter>
                    <CardAction className="mt-5 text-md font-bold text-[#344767]">
                        <Button variant={"default"} className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black font-bold" 
                            onClick={() => {
                                if (!isSelected) {
                                    addToCart(cruise!, cabin)
                                } else {
                                    removeFromCart(cruise!, cabin)
                                }
                            }}>
                                {!isSelected ? "Select" : "Deselect"}
                        </Button>
                    </CardAction>
                </CardFooter>
            </div>
        </Card>
    )
}