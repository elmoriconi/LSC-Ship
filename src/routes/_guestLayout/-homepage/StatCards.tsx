import { Card, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { statQuery } from "@/service/cruise-service";
import { useQuery } from "@tanstack/react-query";
import { Users, Sailboat, MapPinned } from "lucide-react";

export  default function StatsCards() {
  const  {data} = useQuery(statQuery());
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full p-4">
      <Card className="shadow-2xl w-50 h-50 rounded-full items-center justify-center border border-gray-250 bg-white -mt-15">
        <CardTitle className="text-xl font-bold text-[#1b2a41] text-center">Total Cruises</CardTitle>
        <CardContent className="text-center -mt-3">
          <div className="inline-flex items-center gap-3">
            <div className="text-4xl font-bold text-[#1b2a41]">{data?.count_cruise}</div>
            <Sailboat size={32} strokeWidth={2} className="mx-auto" stroke="#1b2a41"/>
          </div>
          <CardDescription className="mt-2 text-sm text-muted-foreground">2 new cruises coming soon</CardDescription>
        </CardContent>
      </Card>
      <Card className="shadow-2xl w-50 h-50 rounded-full items-center justify-center border border-gray-250 bg-white mt-15">
        <CardTitle className="text-xl font-bold text-[#1b2a41] text-center -mt-3 -mb-5">Total</CardTitle>
        <CardTitle className="text-xl font-bold text-[#1b2a41] text-center">Destinations</CardTitle>
        <CardContent className="text-center -mt-3">
          <div className="inline-flex items-center gap-3 -mt-1">
            <div className="text-4xl font-bold text-[#1b2a41]">{data?.count_destination}</div>
            <MapPinned size={32} strokeWidth={2} className="mx-auto" stroke="#1b2a41"/>
          </div>
          <CardDescription className="mt-2 text-sm text-muted-foreground">10 new destinations</CardDescription>
        </CardContent>
      </Card>
      <Card className="shadow-2xl w-50 h-50 rounded-full items-center justify-center border border-gray-250 bg-white -mt-15">
        <CardTitle className="text-xl font-bold text-[#1b2a41] text-center -mt-3 -mb-5">Total</CardTitle>
        <CardTitle className="text-xl font-bold text-[#1b2a41] text-center">Reservations</CardTitle>
        <CardContent className="text-center -mt-3">
          <div className="inline-flex items-center gap-3">
            <div className="text-4xl font-bold text-[#1b2a41]">{data?.count_reservations}</div>
            <div className="relative">
              <Users size={32} strokeWidth={2.5} className="mx-auto" stroke="#1b2a41" />
              <span className="absolute bottom-0 right-0 block w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
            </div>
          </div>
          <CardDescription className="mt-2 text-sm text-muted-foreground">+21% in the past month</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
