import { createFileRoute, redirect } from '@tanstack/react-router'
import { LoginCard } from './-components/form-login'

function AuthHeader() {
  return (
    <div className="pb-56 m-4 min-h-50-screen items-start rounded-xl p-0 relative overflow-hidden flex bg-cover bg-center">
      <div className="container z-1">
        <img loading="lazy" className='absolute left-0 -top-60' src="/login-bg.jpg" />
        <div className="flex flex-wrap justify-center">
          <div className="w-55 h-55 py-15 text-lg font-bold text-center rounded-full bg-sky-100/95 text-cyan-900 mt-11 z-10">
            <h1 className="text-4xl font-bold mb-2">Welcome!</h1>
            <h2 >Let us take you on an adventure</h2>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_guestLayout/login/')({
  component: RouteComponent,
  beforeLoad: async ({ context, search }) => {
    const isAuthenticated = await context.auth.isAuthenticated
    if (isAuthenticated && context.auth.user?.type_user === "customer") {
      return redirect({ to: (search as any)?.from || '/customers'})
    }
    if (isAuthenticated){
      return redirect({ to: '/admin'})
    }
  }
})

function RouteComponent() {
  return (
    <>
      <AuthHeader  />
      <div className='container'>
        <div className='flex flex-wrap justify-center -mx-3 -mt-50 lg:-mt-50 md:-mt-56'>
          <LoginCard />
        </div>
      </div>
    </>
  )
}
// bg-red-800/90 text-orange-100