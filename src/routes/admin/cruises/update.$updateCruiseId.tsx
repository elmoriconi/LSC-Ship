
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { cruiseDetailQuery, updateCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute} from '@tanstack/react-router' //useLoaderData 
import { useState } from 'react'



export const Route = createFileRoute('/admin/cruises/update/$updateCruiseId')({

      loader: async ({ params, context }) => {
      const {updateCruiseId } = params
        const query = cruiseDetailQuery(updateCruiseId) 
      await context.queryClient.ensureQueryData(query)
  
      return { updateCruiseId, query }
      },
  component: RouteComponent,
})

type formCruise = {
    name_cruise : string | null
    date_start: string| null
    date_end: string | null
    type_cruise: "Per famiglia e bambini"| "Luna di miele tradizionale"| "Per famiglia" | "Luna di miele alternativa" | null
    ship_id: string | null
    itinerary_id: string | null
}
  export type UpdateCruise = { //per update
  name_cruise: string
  date_start: string
  date_end: string
  type_cruise: "Per famiglia e bambini"| "Luna di miele tradizionale"| "Per famiglia" | "Luna di miele alternativa"
  ship_id: string 
  itinerary_id: string 
}

export function RouteComponent() {
  const { updateCruiseId, query } = Route.useLoaderData() // prende i dati dal loader
  const { data: cruise } = useSuspenseQuery(query) //  prende i dati dal query
  const mutation = useMutation(updateCruiseMutationOptions())

    const [formData, setFormData] = useState<formCruise>({ //  stato per gestire i dati del form
    name_cruise: cruise.name_cruise ?? '',
    date_start: cruise.date_start ?? '',
    date_end: cruise.date_end ?? '',
    type_cruise: cruise.type_cruise ?? null,
    ship_id: cruise.ship.id?? '',
    itinerary_id: cruise.itinerary.id?? ''
  })


  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) { //  gestisce i cambiamenti dei dati del form
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? null : value
    }))
  }

  function handleSubmit(e: React.FormEvent) {
  e.preventDefault()

  //dati per mutation
  const updatedCruise: UpdateCruise = {
      name_cruise: formData.name_cruise ?? cruise.name_cruise,
      date_start: formData.date_start ?? cruise.date_start,
      date_end: formData.date_end ?? cruise.date_end,
      type_cruise: formData.type_cruise ?? cruise.type_cruise,
      ship_id: formData.ship_id && formData.ship_id.trim() !== '' ? formData.ship_id : cruise.ship.id ,
      itinerary_id: formData.itinerary_id && formData.itinerary_id.trim() !== '' ? formData.itinerary_id : cruise.itinerary.id ,
        }

  mutation.mutate({
    cruise_id: updateCruiseId,
    data: updatedCruise,
  }, {
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['cruise', updateCruiseId]})
    }
  })
}

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="name_cruise" value={formData.name_cruise ?? ''} onChange={handleChange} placeholder="Nome crociera" />
      <input name="date_start" type="date" value={formData.date_start ?? ''} onChange={handleChange} />
      <input name="date_end" type="date" value={formData.date_end ?? ''} onChange={handleChange} />

      <select name="type_cruise" value={formData.type_cruise ?? ''} onChange={handleChange}>
        <option value=""> Seleziona tipo di crociera</option>
        <option value="Per famiglia e bambini">Per famiglia e bambini</option>
        <option value="Luna di miele tradizionale">Luna di miele tradizionale</option>
        <option value="Per famiglia">Per famiglia</option>
        <option value="Luna di miele alternativa">Luna di miele alternativa</option>
      </select>

      <input name="ship_id" value={formData.ship_id ?? ''} onChange={handleChange} placeholder="ID nave" />
      <input name="itinerary_id" value={formData.itinerary_id ?? ''} onChange={handleChange} placeholder="ID itinerario" />

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Salvataggio...' : 'Salva'}
      </button>
      {mutation.isSuccess && <p>Crociera aggiornata con successo!</p>}
      {mutation.isError && <p>Errore: {mutation.error.message}</p>}
    </form>
  )
}

  
