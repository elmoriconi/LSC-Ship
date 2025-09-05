import type { Cabin } from "@/routes/_guestLayout/cruises/-components/cruise-details-card";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Link } from "@tanstack/react-router";
import { UserRound, UsersRound } from "lucide-react";

export function CabinCard({cabin}: {cabin: Cabin}) {
    const formattedPrice = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    }).format(cabin.price)
    function renderGuests(type_cabin: 'singola' | 'doppia' | 'famigliare') {
        if (type_cabin == 'singola') {
            return <UserRound className="font-bold text-[#344767]" />
        } else if (type_cabin == 'doppia') {
            return <UsersRound className="font-bold text-[#344767]"/>
        } else {
            return <div className="inline-flex">
                    <UsersRound className="font-bold text-[#344767]"/>
                    <UsersRound className="font-bold text-[#344767]"/>
                </div>
        }
    }
    return (
        <Card className="bg-[#f8fafc] border border-blue-grey-50 rounded-lg mb-5 w-3xs">
            <div>
                <CardHeader >
                    <div className="inline-flex gap-3">
                        <CardTitle className="font-bold text-[#344767] text-xl">{cabin.type_cabin} </CardTitle>
                        <CardTitle>{renderGuests(cabin.type_cabin)}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="font-bold text-[#344767] mt-1">
                    <p>{cabin.num_places} guests</p>
                    <CardTitle className="font-bold text-[#344767] text-xl"> {formattedPrice}</CardTitle>
                </CardContent>
                <CardFooter>
                    <CardAction className="mt-5 text-md font-bold text-[#344767]"><Link className="hover:bg-accent hover:text-blue-600 dark:hover:bg-accent/50 hover:underline" to="/" >Reserve Now ➜</Link></CardAction>
                </CardFooter>
            </div>
        </Card>
    )
}

// link will be to="/new_reservation_route" params={{cabinId: cabin.id}} if logged in, else login then new_reservation