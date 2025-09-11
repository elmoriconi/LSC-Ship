import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { ShoppingCart } from "lucide-react";
import { useCart, type CartItem } from "@/integrations/cart/cart-provider";
import { CartCard } from "./cart-card";

export function CartDrawer() {
    const {cartItems} = useCart()
    return (
            <Drawer direction="right">
                <DrawerTrigger asChild>
                    <Button variant="outline" className="bg-gradient-to-tl rounded-xl px-6 py-4 from-blue-600 to-cyan-400 text-black font-bold"><ShoppingCart strokeWidth={3}/></Button>
                </DrawerTrigger>
                <DrawerContent className="overflow-y-auto overflow-x-hidden">
                    <div className="h-full w-full">
                        <DrawerHeader>
                            <DrawerTitle className="text-[#344767] text-lg -mb-3">Your cart</DrawerTitle>
                        </DrawerHeader>
                        {!!cartItems.length 
                        ? cartItems.map((item: CartItem) => (<CartCard cartCardItem={item} />))
                        : <DrawerDescription className=" p-4 font-bold text-xl text-[#344767]">Your cart is empty</DrawerDescription>}
                    </div>
                </DrawerContent>
            </Drawer>
    )
}