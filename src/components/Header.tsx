import { Link } from '@tanstack/react-router'

import TanStackChatHeaderUser from '../integrations/tanchat/header-user.tsx'

export default function Header() {



  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <div className="px-2 font-bold">
          <Link to="/login">Login</Link>
      </div> 
      <div className="px-2 font-bold">
          <Link to="/register">Register</Link>
      </div> 
    <div>
        <TanStackChatHeaderUser />
      </div>
    </header>
  )
}
