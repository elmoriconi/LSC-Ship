import { CircleUserRound } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Link } from "@tanstack/react-router";

export default function GuestDropdown() {
    return (
        <DropdownMenu>
            <div className="relative inline-block">
                <DropdownMenuTrigger asChild>
                    <div>
                        <CircleUserRound size={35} className="hover:text-slate-100" />
                        <span className="absolute bottom-0 right-0 block w-4 h-4 bg-red-600 rounded-full border-2 border-black" />
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={8} className="shadow-md -mr-2 font-bold text-slate-700">
                    <DropdownMenuGroup>
                        <DropdownMenuItem asChild className="hover:bg-slate-100 cursor-pointer">
                            <Link to="/login">Sign In</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                        <DropdownMenuItem asChild className="hover:bg-slate-100 cursor-pointer">
                            <Link to="/register">Sign Up</Link>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </div>
        </DropdownMenu>
    )
}