import Header from '@/components/Header'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_guestLayout')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <Header />
    <main className='mt-0 transition-all duration-200 ease-soft-in-out'>
         <Outlet />
    </main> 
  </div>
}
