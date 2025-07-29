
import { Link } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'

export default function Header(){

    //collehamento con loginOptions
    // mutation.mutate({ email__eq, password })

  const { login, user, isAuthenticated, logout} = useAuth()


  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <nav className="flex flex-row">
       
      
      <div className="px-2 font-bold">
          <Link to="/login">Login</Link>
      </div> 
      <div className="px-2 font-bold">
          <Link to="/register">Register</Link>
      </div> 

      <div className="px-2 font-bold">
          <Link to="/">home</Link>
      </div> 

    </nav>
        {isAuthenticated ? <button className='rounded bg-red-500 py-2 px-4' onClick={() => logout()} type='button'>Logout</button> : <button className='rounded bg-cyan-500 py-2 px-4' onClick={() =>  login({email__eq: "admin@cruise.com", password: "admin123"})} type='button'>Login</button>} 
    
    
    
    <p>{user?.email}</p>
    </header>
  )
}
