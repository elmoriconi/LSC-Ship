import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { CartItem } from "@/integrations/cart/cart-provider"
import { parseStringToDate } from "@/lib/utils"
import type { Cabin } from "./cruise-details-card"
import { CabinCard } from "@/components/cabin-card"
import { useNavigate } from "@tanstack/react-router"
import { Separator } from "@/components/ui/separator"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"
import { useAuth } from "@/integrations/auth/auth-provider"

export function CartCard({cartCardItem}: {cartCardItem: CartItem}) {
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const total = Number(cartCardItem.cabins.reduce((accumulator, cab) => 
        accumulator + cab.price, 0).toFixed(2))
    const formattedTotal = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(total)
    const cruiseId = cartCardItem.cruise.id
    console.log("WHATTAFFACC: ", location)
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
        <div className="m-5">
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                <CardHeader className="flex flex-col items-center">
                    {!!cartCardItem.cabins.length &&
                        <div className="mt-2">
                            <div className="flex items-center justify-between max-w-fit">
                            <CardTitle className="font-bold text-xl text-[#344767]">{cartCardItem.cruise.name_cruise}</CardTitle>
                            <CollapsibleTrigger asChild>
                                <Button variant="link" className="size-7 -mt-2">
                                    <ChevronsDown className="mt-2"/>
                                </Button>
                            </CollapsibleTrigger>
                            </div>
                            <CardTitle className="font-bold text-xl text-[#344767]">{parseStringToDate(cartCardItem.cruise.date_start as string, "medium")} - {parseStringToDate(cartCardItem.cruise.date_end as string, "medium")}</CardTitle>  
                        </div>
                    }
                </CardHeader>
                <CardContent>
                    <CollapsibleContent className="flex flex-col items-center">
                        <div>
                            {!!cartCardItem.cabins.length
                            && cartCardItem.cabins.map((cab: Cabin) => {return <CabinCard key={cab.id} cruise={cartCardItem.cruise} cabin={cab} />})
                            }
                        </div>
                        <CardContent className="-ml-5 mb-5 font-bold text-xl text-[#344767]">Tot: {formattedTotal}</CardContent>
                        <CardFooter>
                            {!!cartCardItem.cabins.length &&
                                <Button type="button" className='w-fit rounded-lg bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -ml-5 font-bold text-black'
                                    onClick={handleClick}>Reserve now ➜</Button>
                            }
                        </CardFooter>
                    </CollapsibleContent>
                </CardContent>
                <Separator className="h-px my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent mt-9"/>
            </Collapsible>
        </div>
    )
}