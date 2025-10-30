import { useQuery, useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle, CardDescription} from "@/components/ui/card";
import {customerDetailQuery, customerReservationsDetailQuery} from "@/service/customer-admin";
import { useState } from "react";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { deleteReservationMutationOptions } from "@/service/reservation-admin";
import { DeactivateAlert } from "../../-components/DeactivateAlert";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { formatDateString } from "@/lib/utils";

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

export type CabinAllInfo = {
  id: string;
  num: string;
  ship_id: string; 
  type_cabin: 'singola' | 'doppia' | 'famigliare';
  num_places: number;
  price?: number; 
  is_enabled: boolean;
};

export type ReservationUser = {
  customer_id: string; 
  name_customer: string;
  reservation_id: string; 
  name_cruise: string;
  cruise_id: string; 
  cabins: CabinAllInfo[];
  cancelled: boolean;
  cancelled_at?: string; 
  price: number; 
};

interface DialogCabinProps {
  cabin: CabinAllInfo | null;  
  onClose: () => void;
}

function DialogCabin({ cabin, onClose }: DialogCabinProps) {
  return (
    <Dialog open={!!cabin} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Dettagli Cabina</DialogTitle>
        </DialogHeader>

        {!cabin && <p>Seleziona una cabina per vedere i dettagli</p>}

        {cabin && (
          <div className="space-y-2">
            <p><strong>Numero:</strong> {cabin.num}</p>
            <p>
              <Link to= '/admin/ships/$shipId' params={{ shipId: cabin.ship_id }}
                className="text-blue-600 hover:underline"
                onClick={onClose}>
                <strong>Visualizza nave</strong>
              </Link>
            </p>
            <p><strong>Tipo:</strong> {cabin.type_cabin}</p>
            <p><strong>Posti:</strong> {cabin.num_places}</p>
            <p><strong>Prezzo:</strong> €{cabin.price ? cabin.price : "N/A"}</p>
            <p><strong>Abilitata:</strong> {cabin.is_enabled ? "Sì" : "No"}</p>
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
    await context.queryClient.ensureQueryData(customerDetailQuery(customerId));
    return { customerId };
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Customer details"
    } }
});

function RouteComponent() {
  const { customerId } = Route.useLoaderData();

  const { data: customer, isLoading, error } = useQuery(customerDetailQuery(customerId));
  const { data: reservations, isLoading: resLoading, error: resError } =
    useQuery(customerReservationsDetailQuery(customerId));

  const deleteMutation = useMutation(deleteReservationMutationOptions());

  const [showDeleteAlertId, setShowDeleteAlertId] = useState<string | null>(null);
  const [selectedCabinId, setSelectedCabinId] = useState<string | null>(null);
    // Trova la cabina selezionata dai dati delle prenotazioni
  const selectedCabin: CabinAllInfo | null = selectedCabinId
  ? reservations!
      .flatMap(res => res.cabins)
      .find(cabin => cabin.id === selectedCabinId) ?? null
  : null;
const onConfirmDelete = (reservationId: string) => {
  deleteMutation.mutate(
    { reservation_id: reservationId },
    {
      onSuccess: () => {
        setShowDeleteAlertId(null);
        queryClient.invalidateQueries({
          queryKey: ["customer-list-reservation", customerId],
        });
        toast.success("Prenotazione eliminata con successo!");
      },
      onError: (error: any) => {
        toast.error(error.message || "Errore durante l'eliminazione");
      },
    }
  );
};
// border border-gray-200

  const onCancel = () => setShowDeleteAlertId(null);

  if (isLoading || resLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error) return <div className="text-center py-10 text-red-600 font-semibold">Errore utente: {(error as Error).message}</div>;
  if (resError) return <div className="text-center py-10 text-red-600 font-semibold">Errore prenotazioni utente: {(resError as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 space-y-6">
      <Card className="max-w-7xl mx-auto shadow-xl border border-gray-200 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 text-white p-6">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
            {customer.email}
          </CardTitle>
          <CardDescription className="text-center text-lg opacity-90">
            Dettagli utente
          </CardDescription>

          <div className="flex justify-center items-center gap-4 mt-4">
            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                customer.type_user === "admin"
                  ? "bg-blue-100 text-blue-800"
                  : customer.type_user === "marketing"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {customer.type_user.toUpperCase()}
            </div>
            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                customer.is_enabled
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {customer.is_enabled ? "Attivo" : "Disattivato"}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8 text-gray-700 dark:text-gray-200 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Informazioni Cliente
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-3">
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>ID:</strong> {customer.id}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Nome:</strong> {customer.name_customer} {customer.surname}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Data di nascita:</strong> {customer.date_birth}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Indirizzo:</strong> {customer.address_customer}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Creato il:</strong> {formatDateString(customer.created_at)}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Aggiornato il:</strong> {formatDateString(customer.updated_at)}
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Prenotazioni Cliente
            </h2>

            {Array.isArray(reservations) && reservations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {reservations.map((res: ReservationUser) => (
                  <Card
                    key={res.reservation_id}
                    className="p-3 shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all flex flex-col justify-between "
                  >
                    <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
                      <p><strong>Crociera:</strong> {res.name_cruise}</p>
                      <p><strong>Prezzo:</strong> €{res.price}</p>
                      <div className="flex flex-col gap-0.5">
                        <strong>Cabine:</strong>
                        {res.cabins && res.cabins.length > 0 ? (
                          res.cabins.map((cabin) => (
                            <p
                              key={cabin.id}
                              className="cursor-pointer hover:underline text-blue-600 "
                              onClick={() => setSelectedCabinId(cabin.id)}
                            >
                              Cabina n° {cabin.num}
                            </p>
                          ))
                        ) : (
                          <p className="text-gray-500 ">Nessuna cabina</p>
                        )}
                      </div>

                      <p><strong>ID:</strong> {res.reservation_id}</p>

                      <p>
                        <strong>Stato:</strong>{" "}
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            res.cancelled
                              ? "bg-red-100 text-red-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {res.cancelled ? "Disattivata" : "Attiva"}
                        </span>
                      </p>

                      {res.cancelled_at && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          <strong>Cancellata:</strong>{" "}
                          {formatDateString(res.cancelled_at)}
                        </p>
                      )}
                    </div>
                    <div className="flex justify-end mt-3">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() => setShowDeleteAlertId(res.reservation_id)}
                      >
                        Elimina
                      </Button>
                      {showDeleteAlertId === res.reservation_id && (
                        <DeactivateAlert
                          message={`Sei sicuro di eliminare la prenotazione "${res.name_cruise}"?`}
                          onCancel={onCancel}
                          onConfirm={() => onConfirmDelete(res.reservation_id)}
                        />
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400">
                Nessuna prenotazione trovata
              </p>
            )}
          </div>
        </CardContent>
      </Card>
      <DialogCabin cabin={selectedCabin} onClose={() => setSelectedCabinId(null)} />
    </div>
  )
}