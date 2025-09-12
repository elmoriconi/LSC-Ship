import { GenericBreadcrumb } from "@/components/generic-breadcrumbs";
import { createFileRoute } from "@tanstack/react-router";
import { NewResCard } from "./-components/new-res-card";

export const Route = createFileRoute('/customers/new_reservation/')({
    component: RouteComponent
})

function RouteComponent() {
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
                        <NewResCard />
                    </div>
                </div>
            </div>
        </div>
    )
}

/*

prima controlla il login, poi reindirizza qui

qui devo avere: 

da mandare al backend:
    form con: 
        cruise_id 
        customer_id (tramite token)
        num_guests 
        cabin.id[]

da vedere: 
    recap delle cabine scelte e della crociera, con prezzo totale (mi passo il cruise_id, poi uso quello per prendere l'oggetto giusto tra cartItems)   
    un form per selezionare num_guests (plusminus)
    un form per i dati personali di ogni ospite (nome cognome data nascita indirizzo)
    un form per i dettagli del pagamento: payment method ? & nome cognome data nascita telefono e email associati alla prenotazione

*/