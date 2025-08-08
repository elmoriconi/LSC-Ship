import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "./ui/button"
import { useAppForm } from "@/hooks/form"
import {z} from "zod"
import { toast } from "sonner"
import { useNavigate } from "@tanstack/react-router"

const schema = z.object({
  id: z.string().uuid(),
})

export function CancellationAlert({id}: {id: string}) {
  const navigate = useNavigate();
  const form = useAppForm({
    defaultValues: {
      id: id,
    },
    validators: {
      onChange: schema,
    },
    onSubmit: async ({}) => {
      const response = await fetch(`http://localhost/api/v0/reservation/${id}`, {
        method: "DELETE",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id: id}),
        credentials: "include",
      })
      if (response.ok) {
        navigate({
          to: `/customers/reservations/${id}`,
          reloadDocument: true
        })
      }
      else {
        const errorMessage = await response.json()
        toast.error(errorMessage.detail);
        
      }
    }
  })
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
          <Button className="text-red-500 font-bold text-sm" variant="ghost">Cancel Reservation</Button>
      </AlertDialogTrigger>
      <form onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription className="font-bold text-red-500">
              This action cannot be undone. This will permanently delete your reservation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <form.AppForm>
              <form.Button>Continue</form.Button>
            </form.AppForm>
          </AlertDialogFooter>
        </AlertDialogContent>
      </form>
    </AlertDialog>
  )
}
