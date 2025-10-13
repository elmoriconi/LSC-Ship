import { GenericBreadcrumb } from "@/components/generic-breadcrumbs";
import { createFileRoute } from "@tanstack/react-router";
import { NewResCard } from "./-components/new-res-card";

export const Route = createFileRoute('/customers/new_reservation/$cruiseId')({
    //beforeLoad controlla utente loggato
    component: RouteComponent
})

function RouteComponent() {
    const { cruiseId } = Route.useParams()
    return (
        <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
            <nav className="flex items-center justify-between px-6 py-4  bg-slate-50 dark:bg-slate-900">
                <div>
                    <GenericBreadcrumb items={[
                    { label: "Homepage", href: "/" },
                    { label: "Customers", href: "/customers" },
                    ]}/>
                    <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Book now</h6>
                </div>
            </nav>
            <div className='container-fluid py-4 w-full'>
                <div className='flex flex-wrap -mt-0'>
                    <div className='flex-none w-full  p-6 flex-1'>
                        <NewResCard cruiseId={cruiseId}/>
                    </div>
                </div>
            </div>
        </div>
    )
}

/*

prima controlla il login, poi reindirizza qui

*/