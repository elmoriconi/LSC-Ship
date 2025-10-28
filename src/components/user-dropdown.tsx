import { DropdownMenu, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { CircleUserRound } from "lucide-react";
import { DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/integrations/auth/auth-provider";
import { useCart } from "@/integrations/cart/cart-provider";
import { toast } from "sonner";

export default function UserDropdown() {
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
    return (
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
                                <DropdownMenuItem>
                                    <Link to="/customers/customer_page">Account Settings</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                                <DropdownMenuItem>
                                    <Link to="/customers">Your Reservations</Link>
                                </DropdownMenuItem>
                            </> : <>
                                <DropdownMenuItem>
                                    <Link to="/admin">Admin Area</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                                <DropdownMenuItem>
                                    <Link to="/customers">Customer Area</Link>
                                </DropdownMenuItem>
                            </>
                        }
                        <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                        <DropdownMenuItem>
                            <button onClick={handleLogout} type="button" className="text-red-600">
                                Logout
                            </button>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </div>
        </DropdownMenu>
    )
}