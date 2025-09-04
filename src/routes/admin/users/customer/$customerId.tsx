import { useQuery, useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  customerDetailQuery,
  customerReservationsDetailQuery,
} from "@/service/customer-admin";
import { useState } from "react";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { deleteReservationMutationOptions } from "@/service/reservation-admin";
import { DeactivateAlert } from "../../-components/DeactivateAlert";
import { cabinDetailQuery } from "@/service/cabin-admin";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export type Customer = {
  id: string;
  email: string;
  password: string;
  type_user: "customer" | "admin" | "marketing";
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
  name_customer?: string;
  surname?: string;
  date_birth?: string;
  address_customer?: string;
};


export type CabinInfo = {
  num: string;
  type_cabin: string;
  num_places: number;
  price: number;
  ship_id: string;
  // ship_name: string;
};

export type ReservationUser = {
  customer_id: string;
  name_customer: string;
  reservation_id: string;
  name_cruise: string;
  cruise_id: string;
  cabin_name: string;
  cabin_id: string;
  num_place: number;
  cancelled: boolean;
  cancelled_at?: string;
};

type DialogCabinProps = {
  cabinId: string | null;
  onClose: () => void;
};

function DialogCabin({ cabinId, onClose }: DialogCabinProps) {
  const { data: cabin, isLoading, error } = useQuery(cabinDetailQuery(cabinId));

  return (
    <Dialog open={!!cabinId} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Dettagli Cabina</DialogTitle>
        </DialogHeader>

        {isLoading && <p>Caricamento...</p>}
        {error && <p className="text-red-500">Errore nel caricamento</p>}

        {cabin && (
          <div className="space-y-2">
            <p><strong>Numero:</strong> {cabin.num}</p>
            <p>
              <Link to="/admin/ships/$shipId" params={{ shipId: cabin.ship_id }}
                className="text-blue-600 hover:underline"
                onClick={onClose}>
                <strong>visualizza nave</strong>
              </Link>
            </p>
            <p><strong>Tipo:</strong> {cabin.type_cabin}</p>
            <p><strong>Posti:</strong> {cabin.num_places}</p>
            <p><strong>Prezzo:</strong> €{cabin.price}</p>
          </div>
        )}

        <DialogFooter>
          <Button onClick={onClose}>Chiudi</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}



export const Route = createFileRoute("/admin/users/customer/$customerId")({
  loader: async ({ params, context }) => {
    const { customerId } = params;
    const query = customerDetailQuery(customerId);
    await context.queryClient.ensureQueryData(query);
    return { customerId };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { customerId } = Route.useLoaderData();

  const { data: customer, isLoading, error } = useQuery(customerDetailQuery(customerId));
  const { data: reservations, isLoading: resLoading, error: resError } =
    useQuery(customerReservationsDetailQuery(customerId));

  const deleteMutation = useMutation(deleteReservationMutationOptions());

  const [showDeleteAlertId, setShowDeleteAlertId] = useState<string | null>(null);
  const [selectedCabinId, setSelectedCabinId] = useState<string | null>(null); // 👈 stato per dialog

  const onConfirmDelete = (reservationId: string) => {
    deleteMutation.mutate(
      { reservation_id: reservationId },
      {
        onSuccess: () => {
          setShowDeleteAlertId(null);
          queryClient.invalidateQueries({ queryKey: ["customer-list-reservation", customerId] });
        },
      }
    );
  };

  const onCancel = () => setShowDeleteAlertId(null);

  if (isLoading || resLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore utente: {(error as Error).message}</div>;
  if (resError) return <div>Errore prenotazioni utente: {(resError as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900 space-y-6">
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="flex flex-col items-center gap-5">
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            {customer.email}
          </CardTitle>

          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                customer.type_user === "admin"
                  ? "bg-green-100 text-green-800" : customer.type_user === "marketing"
                  ? "bg-yellow-100 text-yellow-800": "bg-blue-100 text-blue-800"}`}>
              {customer.type_user.toUpperCase()}
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${ customer.is_enabled ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
              {customer.is_enabled ? "Attivo" : "Disattivato"}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-6 mt-6">
          <div className="space-y-2">
            <strong className="text-blue-600">Dettagli utente:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>ID: {customer.id}</li>
              <li>
                Nome: {customer.name_customer} {customer.surname}
              </li>
              <li>Data di nascita: {customer.date_birth}</li>
              <li>Indirizzo: {customer.address_customer}</li>
              <li>Creato il: {new Date(customer.created_at).toLocaleString()}</li>
              <li>Aggiornato il: {new Date(customer.updated_at).toLocaleString()}</li>
            </ul>
          </div>

          <div>
            <strong className="text-blue-600">Prenotazioni Cliente:</strong>
            {Array.isArray(reservations) && reservations.length > 0 ? (
              <ul className="space-y-4 mt-2">
                {reservations.map((res: ReservationUser) => (
                  <li
                    key={res.reservation_id}
                    className="p-4 border rounded-lg flex justify-between items-start gap-4"
                  >
                    <div className="flex flex-col gap-2">
                      <p>
                        <strong>Crociera:</strong> {res.name_cruise}
                      </p>
                      <p className="cursor-pointer hover:underline" onClick={() => setSelectedCabinId(res.cabin_id)}>
                        <strong className= 'text-blue-600'> Cabina:</strong> {res.cabin_name}
                      </p>
                      <p>
                        <strong>ID Prenotazione:</strong> {res.reservation_id}
                      </p>
                      <p>
                        <strong>Stato prenotazione:</strong>{" "}
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${ res.cancelled ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
                          {res.cancelled ? "Disattivata" : "Attiva"}
                        </span>
                      </p>
                      {res.cancelled_at && (
                        <p className="text-sm text-gray-500">
                          <strong>Data cancellazione:</strong>{" "}
                          {new Date(res.cancelled_at).toLocaleString()}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <Button variant="destructive"size="sm"onClick={() => setShowDeleteAlertId(res.reservation_id)}>
                        Delete
                      </Button>
                      {showDeleteAlertId === res.reservation_id && (
                        <DeactivateAlert
                          message={`Sei sicuro di eliminare la prenotazione "${res.name_cruise}"?`}
                          onCancel={onCancel}
                          onConfirm={() => onConfirmDelete(res.reservation_id)}/>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-gray-500 mt-2">Nessuna prenotazione trovata</p>
            )}
          </div>
        </CardContent>
      </Card>
      <DialogCabin cabinId={selectedCabinId} onClose={() => setSelectedCabinId(null)} />
    </div>
  );
}

