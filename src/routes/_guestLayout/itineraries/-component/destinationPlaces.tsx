import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { destinationsListPlaces } from "@/service/destination-admin";
import { useQuery } from "@tanstack/react-query";
import { ZoomIn } from "lucide-react";
import React from "react";



// UNUSED



type Place = {
  place_id: string;
  place_name: string;
  is_enabled: boolean;
  img_url: string;
};

type DestinationsCollapsibleProps = {
  id: string;
  name: string;
  type: string;
  continent: string;
};

export function DestinationsCollapsiblePLaces({
  id,
  name,
  type,
  continent,
}: DestinationsCollapsibleProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { data, isLoading, isError } = useQuery(destinationsListPlaces(id));

  if (isLoading) return null;
  if (isError) return null;
  if (!data?.places?.length) return null;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="flex flex-col gap-2">
      <div
        className={`flex items-center justify-between p-4 rounded-md transition-colors
        ${isOpen ? "bg-transparent" : "hover:bg-gray-200 dark:hover:bg-gray-800"}`}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <CollapsibleTrigger asChild>
            <Button variant="link" className="p-1">
              <ZoomIn
                className={`transition-transform ${
                  isOpen ? "rotate-90 text-blue-500" : "text-gray-600"
                }`}
              />
            </Button>
          </CollapsibleTrigger>
          <span className="dark:text-blue-400 font-semibold truncate">{name}</span>
        </div>
        <div className="flex justify-center flex-1 text-center">
          <span className="dark:text-blue-400 font-medium">{type}</span>
        </div>
        <div className="flex justify-end flex-1">
          <span className="italic text-sm opacity-80 whitespace-nowrap">({continent})</span>
        </div>
      </div>
      <CollapsibleContent>
        <div className="flex rounded-md bg-gray-200 dark:bg-gray-200 py-10 gap-8 overflow-x-auto no-scrollbar px-6 py-4">
          {data.places
            .filter((place: Place) => place.is_enabled)
            .map((place: Place) => (
              
              <div key={place.place_id} className="flex-none">
                <p>daje roma{place.img_url}</p>
                <PlaceCard name={place.place_name} img_url={place.img_url} />
              </div>
            ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
function PlaceCard({ name, img_url }: { name: string; img_url: string }) {
  
  return (
    <Card className="bg-white dark:bg-gray-800 p-0 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 w-72 hover:scale-105 overflow-hidden">

      <CardHeader className="p-0 h-60 overflow-hidden relative">
        <img
          loading="lazy"
          className="w-full h-full object-cover object-center absolute inset-0"
          alt={name}
          src={img_url ? img_url : "/placeholder.png"}
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png";
            e.currentTarget.onerror = null;
          }}
        />
      </CardHeader>

      <CardContent className="text-center p-3">
        <p className="font-semibold text-[#1b2a41] dark:text-white truncate">{name}</p>
      </CardContent>
    </Card>
  );
}
