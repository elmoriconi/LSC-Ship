import { Link } from '@tanstack/react-router'



export default function navBarCustomer() {
  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <nav className="flex flex-row">
        


        <div className="px-2 font-bold">
          <Link to="/_customerLayout/cruises/1">Customers</Link>
        </div>

        {/* <div className="px-2 font-bold">
          <Link to="/_customerLayout/cruises/1">dettagli cruise per customer</Link>
        </div> */}

        <div className="px-2 font-bold">
          <Link to="">reservationsLIst user</Link>
        </div> 
        <div className="px-2 font-bold">
          <Link to="/admin/destinations/1">ReservationDetail</Link>
        </div>
        
      </nav>


    </header>
  )
}
