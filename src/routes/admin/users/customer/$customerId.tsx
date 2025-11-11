import { useQuery, useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle, CardDescription} from "@/components/ui/card";
import {customerDetailQuery} from "@/service/customer-admin";
import { useState } from "react";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { deleteReservationMutationOptions } from "@/service/reservation-admin";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { formatDateString } from "@/lib/utils";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter } from "@/components/ui/alert-dialog";

export type CabinAllInfo = {
  id: string;
  num: string;
  ship_id: string; 
  type_cabin: 'singola' | 'doppia' | 'famigliare';
  num_places: number;
  price: number
};

export type ReservationUser = {
  reservation_id: string; 
  name_cruise: string;
  cabins: CabinAllInfo[];
  cancelled: boolean;
  cancelled_at?: string; 
  price: number; 
};

export type Customer = {
  id: string;
  email: string;
  type_user: "customer" | "admin" | "marketing";
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
  name_customer?: string;
  surname?: string;
  date_birth?: string;
  address_customer?: string;
  reservations: ReservationUser[]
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
          <DialogTitle>Cabin Details</DialogTitle>
        </DialogHeader>

        {!cabin && <p>Select a cabin to see more details</p>}

        {cabin && (
          <div className="space-y-2">
            <p><strong>Number:</strong> {cabin.num}</p>
            <p>
              <Link to= '/admin/ships/$shipId' params={{ shipId: cabin.ship_id }}
                className="text-blue-600 hover:underline"
                onClick={onClose}>
                <strong>See Ship</strong>
              </Link>
            </p>
            <p><strong>Type:</strong> {cabin.type_cabin}</p>
            <p><strong>Places:</strong> {cabin.num_places}</p>
            <p><strong>Price:</strong> €{cabin.price ? cabin.price : "N/A"}</p>
          </div>
        )}
        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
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
      title: "Customer Details"
    } 
  }
});

function RouteComponent() {
  const { customerId } = Route.useLoaderData();
  const { data: customer, isLoading, error } = useQuery(customerDetailQuery(customerId));
  const deleteMutation = useMutation(deleteReservationMutationOptions());
  const [resId, setResId] = useState<string | null>(null);
  const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);

  const [selectedCabinId, setSelectedCabinId] = useState<string | null>(null);
    // Trova la cabina selezionata dai dati delle prenotazioni
  const selectedCabin: CabinAllInfo | null = selectedCabinId
  ? customer.reservations!
      .flatMap((res: ReservationUser) => res.cabins)
      .find((cabin: CabinAllInfo) => cabin.id === selectedCabinId) ?? null
  : null;
  const onConfirmDelete = (reservationId: string) => {
    deleteMutation.mutate(
      { reservation_id: reservationId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(customerDetailQuery(customerId));
          setShowDeleteAlert(false);
          setResId(null)
          queryClient.invalidateQueries({
            queryKey: ["customer-list-reservation", customerId],
          });
          toast.success("Reservation deleted successfully!");
        },
        onError: (error: any) => {
          toast.error(error.message || "Error deleting");
        },
      }
    );
  };
// border border-gray-200

  const onCancel = () => {setShowDeleteAlert(false), setResId(null)};
  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Loading...</div>;
  if (error) return <div className="text-center py-10 text-red-600 font-semibold">Error: {(error as Error).message}</div>;

  return (
   <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
           {customer.email}
          </CardTitle>
          <CardDescription className="text-center text-2xl text-white font-semibold mt-2">
            User Details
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
              {customer.is_enabled ? "Active" : "Inactive"}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8 pt-0 text-gray-700 dark:text-gray-200 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Client Info
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-3">
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>ID:</strong> {customer.id}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Full Name:</strong> {customer.name_customer} {customer.surname}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Date of Birth:</strong> {customer.date_birth}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Address:</strong> {customer.address_customer}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Created:</strong> {formatDateString(customer.created_at)}
              </div>
              <div className="px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <strong>Updated:</strong> {formatDateString(customer.updated_at)}
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Client Reservations
            </h2>

            {Array.isArray(customer.reservations) && customer.reservations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {customer.reservations.map((res: ReservationUser) => (
                  <Card
                    key={res.reservation_id}
                    className="p-3 shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all flex flex-col justify-between "
                  >
                    <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
                      <p><strong>Cruise:</strong> {res.name_cruise}</p>
                      <p><strong>Price:</strong> €{res.price}</p>
                      <div className="flex flex-col gap-0.5">
                        <strong>Cabins:</strong>
                        {res.cabins && res.cabins.length > 0 ? (
                          res.cabins.map((cabin) => (
                            <p
                              key={cabin.id}
                              className="cursor-pointer hover:underline text-blue-600 "
                              onClick={() => setSelectedCabinId(cabin.id)}
                            >
                              n° {cabin.num}
                            </p>
                          ))
                        ) : (
                          <p className="text-gray-500 ">No cabins</p>
                        )}
                      </div>

                      <p><strong>ID:</strong> {res.reservation_id}</p>

                      <p>
                        <strong>Status:</strong>{" "}
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            res.cancelled
                              ? "bg-red-100 text-red-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {res.cancelled ? "Inactive" : "Active"}
                        </span>
                      </p>

                      {res.cancelled_at && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          <strong>Cancelled:</strong>{" "}
                          {formatDateString(res.cancelled_at)}
                        </p>
                      )}
                    </div>
                    {!(res.cancelled) 
                      ? <div className="flex justify-end mt-3">
                        <button type="button" className="h-7 px-2 text-xs text-white font-bold cursor-pointer bg-red-600 rounded-md" onClick={() => {setShowDeleteAlert(true), setResId(res.reservation_id)}}>Delete</button>
                      </div> : null
                    }
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400">
                No reservations found
              </p>
            )}
          </div>
        </CardContent>
      </Card>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogDescription className="font-bold text-red-500">
            <p className="text-gray-800 text-lg font-medium break-words whitespace-normal">
              Are you sure you want to delete this reservation: {customer.email}, {resId}?
            </p>
          </AlertDialogDescription>
          <AlertDialogFooter>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={onCancel} className="px-4 py-2 cursor-pointer rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition font-bold">Cancel</button>
              <button onClick={() => onConfirmDelete(resId!)} className="px-4 py-2 rounded-lg cursor-pointer bg-red-500 text-white font-semibold hover:bg-red-600 transition">Confirm</button>
            </div>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <DialogCabin cabin={selectedCabin} onClose={() => setSelectedCabinId(null)} />
    </div>
  )
}
