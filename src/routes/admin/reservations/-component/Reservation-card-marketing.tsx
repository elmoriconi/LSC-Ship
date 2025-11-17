import { useState } from "react";
import { Card } from "@/components/ui/card";
import type { ReservationMarketing } from "..";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter } from "@/components/ui/alert-dialog";

type ReservationProps = {
  reservation: ReservationMarketing;
  handleDelete: (id: string) => void
};

export function ReservationCardMarketing({ reservation , handleDelete }: ReservationProps) {
  const [showDeleteAlert, setShowDeleteAlert] = useState<boolean>(false);
  const onCancel = () => {setShowDeleteAlert(false)};
  const onConfirmDelete = () => {
    handleDelete(reservation.reservation_id);
    setShowDeleteAlert(false);
  };

  return (
    <>
      <Card className="p-3 w-full shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
          <p><strong>Customer Email:</strong> {reservation.customer_email}</p>
          <p><strong>Cruise:</strong> {reservation.name_cruise}</p>
          <p><strong>Price:</strong> €{reservation.price}</p>

          <div className="flex flex-col gap-0.5">
            <strong>Cabins:</strong>
            {reservation.cabins && reservation.cabins.length > 0 ? (
              reservation.cabins.map((cabin, _idx) => (
                // @ts-ignore
                <p key={cabin}>n° {cabin}</p>
              ))
            ) : (
              <p className="text-gray-500">No cabins</p>
            )}
          </div>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                reservation.cancelled
                  ? "bg-red-100 text-red-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {reservation.cancelled ? "Cancelled" : "Active"}
            </span>
          </p>
        </div>
        {!reservation.cancelled 
          ? <div className="flex justify-end mt-3">
            <button type="button" className="h-7 px-2 text-xs text-white font-bold cursor-pointer bg-red-600 rounded-md" onClick={() => setShowDeleteAlert(true)}>Delete</button>
          </div> : null
        }
      </Card>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
          <AlertDialogContent>
            <AlertDialogDescription className="font-bold text-red-500">
              <p className="text-gray-800 text-lg font-medium break-words whitespace-normal">
                Are you sure you want to delete this reservation: {reservation.customer_email}, {reservation.reservation_id}?
              </p>
            </AlertDialogDescription>
            <AlertDialogFooter>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={onCancel} className="px-4 py-2 cursor-pointer rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition font-bold">Cancel</button>
                <button onClick={() => onConfirmDelete()} className="px-4 py-2 rounded-lg cursor-pointer bg-red-500 text-white font-semibold hover:bg-red-600 transition">Confirm</button>
              </div>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
