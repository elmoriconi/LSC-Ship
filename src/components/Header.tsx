
import { Link } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'


export default function Header(){

  const {login, user, isAuthenticated, logout} = useAuth()

  return (
    <nav className="absolute top-0 z-30 flex flex-wrap items-center justify-between w-full px-4 py-2 mt-6 mb-4 shadow-none lg:flex-nowrap lg:justify-start">
      <div className="container w-full flex flex-wrap items-center justify-between lg:flex-nowrap">
        <Link className='text-white' to="/">Home</Link>
        <div className='items-center justify-end pt-4 pb-2 transition-all duration-350 ease-soft-in-out lg-max:max-h-0 lg-max:overflow-auto lg-max:hidden lg-max:bg-white lg-max:shadow-soft-3xl md-max:relative grow basis-full rounded-2xl lg:flex lg:basis-auto lg:py-0'>
          {isAuthenticated ? <button className='rounded bg-red-500 py-2 px-4' onClick={() => logout()} type='button'>Logout</button> : <button className='rounded bg-cyan-500 py-2 px-4' onClick={() => login("pippo tanto")} type='button'>Login</button>}           
        </div>
      </div>
    </nav>
  )
}
