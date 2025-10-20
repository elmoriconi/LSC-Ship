import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { statQuery } from "@/service/cruise-service";
import { useQuery } from "@tanstack/react-query";
import { Users, Sailboat, MapPinned } from "lucide-react";


export  default function StatsCards() {
   const  {data} = useQuery(statQuery());
   
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full  ">
      
      <Card className="shadow-md hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Cruises</CardTitle>
          <Sailboat />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary">{data?.count_cruise}</div>
          <CardDescription className="mt-3">2 nuove crociere in arrivo...</CardDescription>
        </CardContent>
      </Card>

      
      <Card className="shadow-md hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Destinations</CardTitle>
          <MapPinned />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold ">{data?.count_destination}</div>
          <CardDescription className="mt-3">aggiunte altre 10 destinazioni nell'ultimo mese</CardDescription>
        </CardContent>
      </Card>

      
      <Card className="shadow-md hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total reservations</CardTitle>
          <div className="relative">
            <Users className="text-muted-foreground" />

            <span className="absolute bottom-0 right-0 block w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{data?.count_reservations}</div>
          <CardDescription className="mt-3">21% in più dell' l'ultimo mese </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
