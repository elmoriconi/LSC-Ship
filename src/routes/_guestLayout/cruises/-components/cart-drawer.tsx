import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { ShoppingBasket } from "lucide-react";
import { useCart, type CartItem } from "@/integrations/cart/cart-provider";
import { CartCard } from "./cart-card";

export function CartDrawer() {
    const { cartItems } = useCart();
    return (
        <Drawer direction="right">
            <DrawerTrigger asChild>
                <ShoppingBasket strokeWidth={2} size={35} className="hover:text-slate-100" />
            </DrawerTrigger>
            <DrawerContent className="bg-white/95 backdrop-blur-md shadow-2xl rounded-l-3xl flex flex-col">
                <DrawerHeader className="border-b border-gray-200 sticky rounded-tl-3xl top-0 bg-white/95 z-10">
                    <DrawerTitle className="text-[#1b2a41] text-lg font-extrabold">Your cart</DrawerTitle>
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
                        <DrawerDescription className="p-6 font-bold text-xl text-center text-[#1b2a41]">
                            Your cart is empty
                        </DrawerDescription>
                    )}
                </div>
            </DrawerContent>
        </Drawer>
    );
}
