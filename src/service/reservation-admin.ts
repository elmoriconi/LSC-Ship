import { mutationOptions } from "@tanstack/react-query";

export const deleteReservationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-reservation'],
    mutationFn: ({ reservation_id }: {  reservation_id: any }) => deleteReservation(reservation_id),

    
  });
export async function deleteReservation(reservation_id: string) {
  const response = await fetch(`http://localhost/api/v0/reservation/${reservation_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
  });

  return await response.json();
}
