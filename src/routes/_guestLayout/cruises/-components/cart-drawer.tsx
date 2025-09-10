import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Link } from "@tanstack/react-router";
import type { Cabin } from "./cruise-details-card";
import { CabinCard } from "@/components/cabin-card";
import { parseStringToDate } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/integrations/cart/cart-provider";

export function CartDrawer() {
    const {cruise, selectedCabins} = useCart()
    const formattedStart = parseStringToDate(cruise?.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cruise?.date_end as string, "medium")
    return (
        <div className="flex flex-wrap gap-4">
            <Drawer direction="right">
                <DrawerTrigger asChild>
                    <Button variant="outline" className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black font-bold"><ShoppingCart /></Button>
                </DrawerTrigger>
                <DrawerContent>
                <div className="h-full w-full">
                    <DrawerHeader>
                        <DrawerTitle className="text-zinc-500">Your cart</DrawerTitle>
                        {!!selectedCabins?.length &&
                            <div className="mt-6">
                                <DrawerDescription className="font-bold text-xl text-[#344767]">{cruise?.name_cruise}</DrawerDescription>
                                <DrawerDescription className="font-bold text-xl text-[#344767]">{formattedStart} - {formattedEnd}</DrawerDescription>  
                            </div>
                        }
                    </DrawerHeader>
                    <div className="p-4 mt-0">
                        {!!selectedCabins?.length
                        ? selectedCabins.map((item: Cabin) => {return <CabinCard key={item.id} cruise={cruise} cabin={item} />})
                        : <DrawerDescription className="font-bold text-xl text-[#344767]">Your cart is empty</DrawerDescription>
                        }
                    </div>
                    <DrawerFooter className="flex items-end">
                        {!!selectedCabins?.length &&
                            <Link to={"/"} className='w-fit rounded-lg bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -mr-1 font-bold text-black'>Reserve now ➜</Link>
                        }
                        <DrawerClose asChild>
                            <Button className="w-fit rounded-lg py-2 px-4 -mr-1 font-bold text-white">Close</Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
                </DrawerContent>
            </Drawer>
        </div>
    )
}

// link RESERVE NOW to="/new_reservation_route" params={{cabinId: cabin.id}} if logged in, else login then new_reservation