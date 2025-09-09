import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Link } from "@tanstack/react-router";
import type { Cabin, CruiseDetails } from "./cruise-details-card";
import { CabinCard } from "@/components/cabin-card";
import { parseStringToDate } from "@/lib/utils";
import { useCart } from "@/integrations/cart/cart-provider";

export function CartDrawer({cruise, cabins}: {cruise: CruiseDetails, cabins: Cabin[] | null}) {
    const formattedStart = parseStringToDate(cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cruise.date_end as string, "medium")
    const {guests} = useCart()
    return (
        <div className="flex flex-wrap gap-4">
            <Drawer direction="right">
                <DrawerTrigger asChild>
                    <Button variant="outline" className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black font-bold">See Cart</Button>
                </DrawerTrigger>
                <DrawerContent>
                <div className="h-full w-full">
                    <DrawerHeader>
                        <DrawerTitle className="text-zinc-500">Your cart</DrawerTitle>
                        <DrawerDescription className="font-bold text-md text-black">{cruise.name_cruise}</DrawerDescription>
                        <DrawerDescription className="font-bold text-md text-black">{formattedStart} - {formattedEnd}</DrawerDescription>
                        <DrawerDescription className="font-bold text-md text-black">Adults: {guests[0]} - Kids: {guests[1]}</DrawerDescription>
                        <DrawerDescription className="font-bold text-md text-black">Total Guests: {guests[0]+guests[1]}</DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 mt-0">
                        <DrawerDescription className="font-bold text-md">Selected Cabins:</DrawerDescription>
                        {!!cabins?.length
                        ? cabins.map((item: Cabin) => {return <CabinCard key={item.id} cabin={item} />})
                        : <p>No cabins selected</p>
                        }
                    </div>
                    <DrawerFooter className="flex items-end">
                        <Link to={"/"} className='w-fit rounded-lg bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -mr-1 font-bold text-black'>Reserve now ➜</Link>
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