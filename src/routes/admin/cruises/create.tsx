import { createCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/admin/cruises/create')({
  component: RouteComponent,
})



type newCruise = {

    ship_id: string
    itinerary_id: string
    name_cruise: string
    date_start: string
    date_end:  string
    type_cruise: "Per famiglia e bambini" | "Luna di miele tradizionale" | "Per famiglia" | "Luna di miele alternativa" | null
    

}

function RouteComponent() {
    const mutation = useMutation(createCruiseMutationOptions())

    const [formData, setFormData] = useState<newCruise>({ //  stato per gestire i dati del form
        name_cruise:  '',
        date_start: '',
        date_end: '',
        type_cruise: null,
        ship_id:  '' ,
        itinerary_id:  ''
      })

    function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

function handleSubmit(e: React.FormEvent) {
  e.preventDefault()
    
    mutation.mutate({data : formData}); 
}


  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: 'auto' }}>
      <div>
        <label>
          Nome Crociera
          <input
            type="text"
            name="name_cruise"
            value={formData.name_cruise}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Data Inizio
          <input
            type="date"
            name="date_start"
            value={formData.date_start}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Data Fine
          <input
            type="date"
            name="date_end"
            value={formData.date_end}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Tipo Crociera
          <select
            name="type_cruise"
            value={formData.type_cruise ?? ''}
            onChange={handleChange}
          >
            <option value="">Seleziona tipo crociera</option>
            <option value="Per famiglia e bambini">Per famiglia e bambini</option>
            <option value="Luna di miele tradizionale">
              Luna di miele tradizionale
            </option>
            <option value="Per famiglia">Per famiglia</option>
            <option value="Luna di miele alternativa">Luna di miele alternativa</option>
          </select>
        </label>
      </div>

      <div>
        <label>
          ID Nave
          <input
            type="text"
            name="ship_id"
            value={formData.ship_id}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          ID Itinerario
          <input
            type="text"
            name="itinerary_id"
            value={formData.itinerary_id}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <button type="submit"> crea
        
      </button>

      {mutation.isError && (
        <div style={{ color: 'red' }}>Errore: {mutation.error?.message}</div>
      )}

      {mutation.isSuccess && (
        <div style={{ color: 'green' }}>Crociera creata con successo!</div>
      )}
    </form>
  )
}



