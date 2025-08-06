import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type CruiseSummary = {
  cruise_name: string;
  ship_name: string;
  itinerary_name: string;
  continent: string;
};

type Props = {
  data: CruiseSummary[] | undefined
  isLoading: boolean
  error: unknown
}

export function CruiseList ({ data, isLoading, error }: Props){
  
  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento dei dati</div>
  if (!data) return <div>Nessun dato disponibile</div>

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-800  text-center">RIEPILOGO CROCIERE</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((cruise, index) => (
          <Card key={index} className="bg-white shadow-md">
            <CardHeader>
              <CardTitle className="text-xl text-blue-700">{cruise.cruise_name}</CardTitle>
            </CardHeader>
            <CardContent>
             
              <p className="text-gray-600 mb-2">
                <strong>nave:</strong> {cruise.ship_name}
              </p>
              <p className="text-gray-600 mb-2">
                <strong>Itinerario:</strong> {cruise.itinerary_name}
              </p>
              <p className="text-gray-500">
                <strong>Continente:</strong> {cruise.continent}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};


