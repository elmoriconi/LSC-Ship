import { createFileRoute, useNavigate } from '@tanstack/react-router'
import CustomerDashboard from './-components/customer-dashboard'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { toast } from 'sonner'

function CustomerHeader() {

  const {logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      navigate({
        to: "/"
      })
    } else {
      toast.error("Error while logout")
    }
  }
  
  return (
    <div className='absolute top-0 left-0 w-screen h-screen m-0 font-sans antialiased font-normal text-left leading-default text-base dark:bg-slate-950 bg-gray-100'>
      <aside id="sidenav-main" className='fixed inset-y-0 left-0 flex-wrap items-center justify-between block w-full p-0 my-4 overflow-y-auto transition-all duration-200 -translate-x-full bg-white border-0 shadow-none dark:bg-gray-950 ease-soft-in-out z-990 max-w-64 dark: xl:ml-4 rounded-2xl xl:translate-x-0 xl:bg-transparent'>
        <p className='text-xl'>Sidebar</p>
      </aside>
      <main className='relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-68 rounded-xl'>
        <nav className='relative flex flex-wrap items-center justify-between px-0 py-2 mx-6 mt-6 transition-all shadow-none duration-250 ease-soft-in rounded-2xl lg:flex-nowrap lg:justify-start'>
          <div className='flex items-center justify-between w-full px-4 py-1 mx-auto flex-wrap-inherit'>
            <nav>
              <GenericBreadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Customers", isCurrent: true },
                ]}
              />
              <h6 className='mb-0 font-bold capitalize dark:text-white text-sm'>Reservations List</h6>
            </nav>
            <div className='flex items-center mt-2 grow sm:mt-0 sm:mr-6 md:mr-0 lg:flex lg:basis-auto justify-end'>
              <button className='rounded-xl bg-gradient-to-tl from-red-700 to-red-500 py-2 px-4 -mr-1 font-bold text-slate-900' onClick={handleLogout} type='button'>Logout</button> 
            </div>
          </div>
        </nav>
        <div className='w-full p-6 mx-auto'>      
            <div className="overflow-x-auto">
              <CustomerDashboard />
            </div>
        </div>
      </main>
    </div>
  )
}

export const Route = createFileRoute('/customers/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <CustomerHeader />
  )
}

