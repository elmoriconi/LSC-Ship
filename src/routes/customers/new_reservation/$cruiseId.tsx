import { GenericBreadcrumb } from "@/components/generic-breadcrumbs";
import { createFileRoute } from "@tanstack/react-router";
import { NewResCard } from "./-components/new-res-card";

export const Route = createFileRoute('/customers/new_reservation/$cruiseId')({
    component: RouteComponent
})

function RouteComponent() {
    const { cruiseId } = Route.useParams()
    return (
        <div className="flex flex-col w-full min-h-screen">
            <nav className="flex items-center justify-between px-6 py-4 bg-slate-50">
                <div>
                    <GenericBreadcrumb items={[
                    { label: "Homepage", href: "/" },
                    { label: "Customers", href: "/customers" },
                    ]}/>
                    <h6 className="text-sm font-bold capitalize text-[#1b2a41] dark:text-white">Book now</h6>
                </div>
            </nav>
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