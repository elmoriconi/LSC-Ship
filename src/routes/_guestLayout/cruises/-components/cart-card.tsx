import { useState } from "react";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { CartItem } from "@/integrations/cart/cart-provider"
import { parseStringToDate } from "@/lib/utils"
import type { Cabin } from "./cruise-details-card"
import { CabinCard } from "@/components/cabin-card"
import { useNavigate } from "@tanstack/react-router"
import { Separator } from "@/components/ui/separator"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"
import { useAuth } from "@/integrations/auth/auth-provider"

export function CartCard({ cartCardItem }: { cartCardItem: CartItem }) {
  // Stato di apertura controllato per ogni crociera
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const total = Number(
    cartCardItem.cabins.reduce((accumulator, cab) => accumulator + cab.price, 0).toFixed(2)
  );
  const formattedTotal = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(total);
  const cruiseId = cartCardItem.cruise.id
  const handleClick = () => {
      if (!!isAuthenticated) {
          navigate({
              to: '/customers/new_reservation/$cruiseId', 
              params: {cruiseId: cruiseId}
          })
      } else {
          navigate({to: '/login'})
      }
  }
  return (
    <div className="m-4 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:scale-105 w-full max-w-md">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader className="flex flex-col items-center p-4 w-full">
          {!!cartCardItem.cabins.length && (
            <div className="w-full">
              <div className="flex items-center justify-between">
                <CardTitle className="font-bold text-xl text-[#344767]">{cartCardItem.cruise.name_cruise}</CardTitle>
                <CollapsibleTrigger asChild>
                  <Button variant="link" className="p-2">
                    <ChevronsDown className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </Button>
                </CollapsibleTrigger>
              </div>
              <CardTitle className="font-semibold text-gray-600 text-sm mt-1">
                {parseStringToDate(cartCardItem.cruise.date_start as string, "medium")} - {parseStringToDate(cartCardItem.cruise.date_end as string, "medium")}
              </CardTitle>
            </div>
          )}
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4 p-4">
          <CollapsibleContent className="w-full flex flex-col items-center gap-4">
            <div className="w-full space-y-2">
              {!!cartCardItem.cabins.length &&
                cartCardItem.cabins.map((cab: Cabin) => (
                  <CabinCard key={cab.id} cruise={cartCardItem.cruise} cabin={cab} />
                ))}
            </div>

            <CardContent className="font-bold text-xl text-[#344767] w-full text-right">
              Tot: {formattedTotal}
            </CardContent>

            <CardFooter className="w-full flex justify-end">
              {!!cartCardItem.cabins.length &&
                                <Button type="button" 
                                  className="w-fit rounded-lg bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 text-white font-semibold px-5 py-2 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                                    onClick={handleClick}>Reserve now ➜</Button>
                            }
            </CardFooter>
          </CollapsibleContent>
        </CardContent>

        <Separator className="h-px my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent" />
      </Collapsible>
    </div>
  );
}


// link RESERVE NOW to="/new_reservation_route" params={{cabinId: cabin.id}} if logged in, else login then new_reservation
