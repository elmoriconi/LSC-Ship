import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { ShoppingCart } from "lucide-react";
import { useCart, type CartItem } from "@/integrations/cart/cart-provider";
import { CartCard } from "./cart-card";

export function CartDrawer() {
    const { cartItems } = useCart();

    return (
        <Drawer direction="right">
            <DrawerTrigger asChild>
                <Button
                    className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:text-black hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300 border-none"
                >
                    <ShoppingCart strokeWidth={3} />
                </Button>
            </DrawerTrigger>

            <DrawerContent className="bg-white/95 backdrop-blur-md shadow-2xl rounded-l-3xl flex flex-col">
                <DrawerHeader className="border-b border-gray-200 sticky top-0 bg-white/95 z-10">
                    <DrawerTitle className="text-[#344767] text-lg font-extrabold">Your cart</DrawerTitle>
                </DrawerHeader>
                <div className="flex-1 overflow-y-auto flex flex-col items-center justify-start px-4 py-6 gap-4">
                    {!!cartItems.length ? (
                        cartItems.map((item: CartItem) => (
                            <div
                                key={item.cruise.id}
                                className="w-full max-w-md flex justify-center transition-transform duration-300">
                                <CartCard cartCardItem={item} />
                            </div>
                        ))
                    ) : (
                        <DrawerDescription className="p-6 font-bold text-xl text-center text-[#344767]">
                            Your cart is empty
                        </DrawerDescription>
                    )}
                </div>
            </DrawerContent>
        </Drawer>
    );
}
