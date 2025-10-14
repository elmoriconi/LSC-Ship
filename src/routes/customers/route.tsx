import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,
  beforeLoad: async ({ context, location }) => {
    const isAuthenticated = await context.auth.isAuthenticated
    if (!isAuthenticated) {
      return redirect({ 
        to: '/login', 
        search: { 
          from: location.pathname
        } 
      })
    }
  }
})

function RouteComponent() {
  return <div className='bg-slate-50 '>
    <Outlet />
  </div>  
}
