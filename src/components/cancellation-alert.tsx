import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { useNavigate } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import { deleteReservationMutationOptions } from "@/service/reservation-service"
import { Button } from "./ui/button"

export function CancellationAlert({id}: {id: string}) {
  const mutation = useMutation(deleteReservationMutationOptions())
  const navigate = useNavigate();
  const onConfirmDelete = () => {
    mutation.mutate({resId: id},
      {onSuccess: () => {
        navigate({
          to: `/customers/reservations/${id}`,
          reloadDocument: true
        })
      }}
    )
  }
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="text-red-500 bg-slate-50 hover:bg-slate-100 shadow-none border-none cursor-pointer font-bold text-sm">Cancel Reservation</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription className="font-bold text-red-500">
            This action cannot be undone. This will permanently delete your reservation.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
          <AlertDialogAction>
            <button type="submit" className="cursor-pointer" onClick={onConfirmDelete}>Continue</button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}