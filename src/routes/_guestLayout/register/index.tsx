import { createFileRoute } from '@tanstack/react-router'
import { RegistrationForm } from './-components/form-registration'

function RegistrationHeader() {
  return (
    <div className='relative flex items-center min-h-screen p-0 overflow-hidden bg-center bg-cover'>
      <div className='container z-1'>
        <div className='flex flex-wrap -mx-3'>
          <RegistrationForm />
          <div className='flex flex-col w-full max-w-full px-3 mx-auto lg:mx-0 shrink-0 md:flex-0 md:w-7/12 lg:w-5/12 xl:w-4/12'>
            <div className='absolute top-0 right-0 flex-col justify-center hidden w-6/12 h-full max-w-full px-3 pr-0 my-auto text-center flex-0 lg:flex'>
              <div className='relative flex flex-col justify-center h-full px-24 rounded-xl'>
                <img loading="lazy" className='absolute left-0' src="/register-bg.jpg" />
                <div className='z-10 shadow-2xl w-150 h-150 rounded-full p-21 m-12 border border-gray-250 bg-sky-100/95'>
                  <h1 className='mt-3 text-8xl font-bold text-cyan-900'>Your<br/>journey<br/>starts<br/>here</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_guestLayout/register/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <RegistrationHeader />
  )
}
