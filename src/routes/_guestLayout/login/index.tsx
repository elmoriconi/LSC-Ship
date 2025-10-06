
import { createFileRoute, redirect } from '@tanstack/react-router'
import { LoginCard } from './-components/form-login'


function AuthHeader() {
  return <div className="pb-56 pt-12 m-4 min-h-50-screen items-start rounded-xl p-0 relative overflow-hidden flex bg-cover bg-center bg-[url(public/cruise_background.jpg)]">
        <span className="absolute top-0 left-0 w-full h-full bg-center bg-cover opacity-60 bg-gradient-to-tl from-gray-900 to-slate-800"></span>
        <div className="container z-1">
          <div className="flex flex-wrap justify-center -mx-3">
            <div className="w-full max-w-full px-3 mx-auto text-center lg:w-1/3">
              <h1 className="mt-12 mb-2 text-white text-4xl font-bold">Welcome!</h1>
              <p className="text-white ">Use these awesome forms to login or create new account in your project for free.</p>
            </div>
          </div>
        </div>
      </div>
}

export const Route = createFileRoute('/_guestLayout/login/')({
  component: RouteComponent,

  beforeLoad: async ({ context }) => {
          const isAuthenticated = await context.auth.isAuthenticated
          if (isAuthenticated && context.auth.user?.type_user === "customer") {
            return redirect({ to: '/customers'})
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
      <div className='flex flex-wrap justify-center -mx-3 -mt-48 lg:-mt-48 md:-mt-56'>
        <LoginCard />
      </div>
    </div>
    </>
  )
}
