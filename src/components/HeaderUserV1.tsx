import { Link } from '@tanstack/react-router'

import TanStackChatHeaderUser from '../integrations/tanchat/header-user.tsx'

export default function HeaderUserV1() {
  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <nav className="flex flex-row">
        <div className="px-2 font-bold">
          <Link to="/demo/tanstack-query">TanStack Query</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/form/simple">Simple Form</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/form/address">Address Form</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/example/chat">Chat</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/example/guitars">Guitar Demo</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/start/server-funcs">Start - Server Functions</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/start/api-request">Start - API Request</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/store">Store</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/admin/cruises/">cruiseList</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/admin/cruises/1234">CruiseDetail</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/admin/cruises/create">CruiseCreate</Link>
        </div>


        <div className="px-2 font-bold">
          <Link to="/admin/users/">UserList</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/admin/users/1">UserDetail</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/admin/users/create">UserCreate</Link>
        </div> 

        <div className="px-2 font-bold">
          <Link to="/admin/destinations/">DestinationsList</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/admin/destinations/1">DestinationDetail</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/admin/destinations/create">DestinationCreate</Link>
        </div> 
      </nav>

      <div>
        <TanStackChatHeaderUser />
      </div>
        
    </header>
  )
}
