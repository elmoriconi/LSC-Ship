import { CircleUserRound } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/integrations/auth/auth-provider";
import { useCart } from "@/integrations/cart/cart-provider";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { useState } from "react";

export default function UserDropdown() {
    const [open, setOpen] = useState(false)
    const { user, logout } = useAuth()
    const { clearCart } = useCart()
    const navigate = useNavigate()
    const handleLogout = async () => {
        const response = await logout()
        if (response) {
            localStorage.removeItem("cart_itemKey")
            clearCart()
            navigate({ to: "/" })
        } else {
            toast.error("Error while logging out")
        }
    }
    const handleLogin = async () => {
        const response = await logout()
        if (response) {
            navigate({to: "/login"})
        } else {
            toast.error("Error while logging out")
        }
    }
    return (
        <>
            <DropdownMenu>
                <div className="relative inline-block">
                    <DropdownMenuTrigger asChild>
                        <div>
                            <CircleUserRound size={35} className="hover:text-slate-100" />
                            <span className="absolute bottom-0 right-0 block w-4 h-4 bg-green-500 rounded-full border-2 border-black" />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent  align="end" sideOffset={8} className="shadow-md -mr-2 font-bold text-slate-700">
                        <DropdownMenuGroup>
                            {user!.type_user === "customer"
                                ? <>
                                    <DropdownMenuItem asChild className="hover:bg-slate-100 cursor-pointer">
                                        <Link to="/customers/customer_page">Account Settings</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                                    <DropdownMenuItem asChild className="hover:bg-slate-100 cursor-pointer">
                                        <Link to="/customers">Your Reservations</Link>
                                    </DropdownMenuItem>
                                </> : <>
                                    <DropdownMenuItem asChild className="hover:bg-slate-100 cursor-pointer">
                                        <Link to="/admin">Admin Area</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                                    <DropdownMenuItem asChild className="hover:bg-slate-100 w-full cursor-pointer">
                                        <button type="button" onSelect={() => setOpen(true) } className="shadow-none border-none font-bold text-slate-700 px-0 text-sm" onClick={() =>setOpen(true)}>Customer Area</button>
                                    </DropdownMenuItem>
                                </>
                            }
                            <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                            <DropdownMenuItem asChild className="hover:bg-slate-100 w-full cursor-pointer">
                                <button onClick={handleLogout} type="button" className="text-red-600">
                                    Logout
                                </button>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </div>
            </DropdownMenu>
            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Switch Account?</AlertDialogTitle>
                        <AlertDialogDescription className="font-bold text-red-500">
                            This action cannot be performed unless you switch to your customer account.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setOpen(false)}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => {handleLogin()}}>Login</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}