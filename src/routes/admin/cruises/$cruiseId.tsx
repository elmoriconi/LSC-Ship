import { cruiseDetailQuery } from '@/service/cruise-admin-service';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router'
export type DetailCruise = { //per get id
  id: string
  name_cruise: string
  type_cruise: string
  date_start: string 
  date_end: string
  created_at: string
  updated_at: string
  ship : {
    id: string
  }
  itinerary : {
    id: string
  }
}
// export type UpdateCruise = { //per update
//   name_cruise: string
//   date_start: string
//   date_end: string
//   type_cruise: "Per famiglia e bambini"| "Luna di miele tradizionale"| "Per famiglia" | "Luna di miele alternativa"
//   ship_id: string 
//   itinerary_id: string 
// }

export const Route = createFileRoute('/admin/cruises/$cruiseId')({
    loader: async ({ params, context }) => {
    const { cruiseId } = params
      const query = cruiseDetailQuery(cruiseId)
    await context.queryClient.ensureQueryData(query)

    return { cruiseId }
    },

  component: RouteComponent,

})

function RouteComponent() {
  const { cruiseId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(cruiseDetailQuery(cruiseId));
  console.log(data)

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore nel caricamento: {(error as Error).message}</div>;

  return <div>Hello "/cruises/${cruiseId}"!</div>
}
