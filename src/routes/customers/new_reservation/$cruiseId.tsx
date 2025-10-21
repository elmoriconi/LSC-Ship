import { createFileRoute } from "@tanstack/react-router";
import { NewResCard } from "./-components/new-res-card";

export const Route = createFileRoute('/customers/new_reservation/$cruiseId')({
    component: RouteComponent,
    staticData: {
    bread: {
      title: "New Reservation"
    } }
})

function RouteComponent() {
    const { cruiseId } = Route.useParams()

    return (
        <div className="flex flex-col w-full min-h-screen">
            <div className='container-fluid py-4 w-full'>
                <div className='flex flex-wrap'>
                    <div className='flex-none w-full items-center px-30 flex-1'>
                        <NewResCard cruiseId={cruiseId}/>
                    </div>
                </div>
            </div>
        </div>
    )
}