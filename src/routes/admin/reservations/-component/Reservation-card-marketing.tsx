import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { deleteReservationMutationOptions } from "@/service/reservation-admin";
import type { ReservationMarketing } from "..";

type ReservationProps = {
  reservation: ReservationMarketing;
};

export function ReservationCardMarketing({ reservation }: ReservationProps) {
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);

  const deleteMutation = useMutation(deleteReservationMutationOptions());

  const onCancel = () => setShowDeleteAlert(false);
  const onConfirmDelete = () => {
    deleteMutation.mutate({ reservation_id: reservation.reservation_id }, {
      onSuccess: () => {
        console.log("Reservation deleted", reservation.reservation_id);
        setShowDeleteAlert(false);
      },
      onError: (err) => {
        console.error("Error deleting reservation", err);
        setShowDeleteAlert(false);
      },
    });
  };

  return (
    <Card className="p-3 w-full shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all flex flex-col justify-between">
      <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
        <p><strong>Customer Email:</strong> {reservation.customer_email}</p>
        <p><strong>Cruise:</strong> {reservation.name_cruise}</p>
        <p><strong>Price:</strong> €{reservation.price}</p>

        <div className="flex flex-col gap-0.5">
  <strong>Cabins:</strong>
  {reservation.cabins && reservation.cabins.length > 0 ? (
    reservation.cabins.map((cabin, idx) => (
      // @ts-ignore
      <p key={idx}>Cabin n° {cabin}</p>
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
            {reservation.cancelled ? "Disattivata" : "Attiva"}
          </span>
        </p>
      </div>

      {!reservation.cancelled && (
        <div className="flex justify-end ">
          <Button
            variant="destructive"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => setShowDeleteAlert(true)}
          >
            Delete
          </Button>

          {showDeleteAlert && (
            <div className="absolute z-50">
              <div className="bg-white p-4 shadow-lg rounded-lg border">
                <p>Are you sure you want to delete this reservation: {reservation.customer_email}, {reservation.name_cruise}?</p>
                <div className="flex justify-end gap-2 mt-2">
                  <Button size="sm" onClick={onCancel}>Cancel</Button>
                  <Button size="sm" variant="destructive" onClick={onConfirmDelete}>Confirm</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
