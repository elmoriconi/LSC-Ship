import { Link, useNavigate } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'
import { toast } from 'sonner'

export default function Header(){

  const {user, logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      navigate({
        to: "/"
      })
    } else {
      toast.error("Error while logging out")
    }
  }

  return (
    <nav className="absolute top-0 z-30 flex flex-wrap items-center justify-between w-full px-4 py-2 mt-6 mb-4 shadow-none lg:flex-nowrap lg:justify-start">
      <div className="container w-full flex flex-wrap items-center justify-between lg:flex-nowrap">
        <Link to="/">Home</Link>
        <div className='items-center justify-end pt-4 pb-2 transition-all duration-350 ease-soft-in-out lg-max:max-h-0 lg-max:overflow-auto lg-max:hidden lg-max:bg-white lg-max:shadow-soft-3xl md-max:relative grow basis-full rounded-2xl lg:flex lg:basis-auto lg:py-0'>
          { !!user ? <button className='rounded-xl bg-gradient-to-tl from-red-600 to-red-400 py-2 px-4 -mr-1 font-bold' onClick={handleLogout} type='button'>Logout</button> : <Link to="/login" className='rounded-xl bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -mr-1 font-bold text-slate-900'>Login</Link> }           
        </div>
      </div>
    </nav>
  )
}
