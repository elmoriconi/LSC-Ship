import { createFileRoute } from '@tanstack/react-router'
import { RegistrationForm } from './-components/form-registration'

function RegistrationHeader() {
  return <div className='relative flex items-center min-h-screen p-0 overflow-hidden bg-center bg-cover'>
          <div className='container z-1'>
            <div className='flex flex-wrap -mx-3'>
              <RegistrationForm />
              <div className='flex flex-col w-full max-w-full px-3 mx-auto lg:mx-0 shrink-0 md:flex-0 md:w-7/12 lg:w-5/12 xl:w-4/12'>
                <div className='absolute top-0 right-0 flex-col justify-center hidden w-6/12 h-full max-w-full px-3 pr-0 my-auto text-center flex-0 lg:flex'>
                  <div className='relative flex flex-col justify-center h-full px-24 m-4 bg-gradient-to-tl from-blue-600 to-cyan-400 rounded-xl'>
                    <img loading="lazy" className='absolute left-0 opacity-40 bg-' src="https://demos.creative-tim.com/soft-ui-dashboard-pro/assets/img/shapes/pattern-lines.svg" />
                      <div className='relative'>
                        <img loading="lazy" className='relative w-full max-w-160 z-2 mx-auto justify-center rounded-xl' src="https://assets.cntraveller.in/photos/660555f4c16d3139ac54a3fd/1:1/w_3269,h_3269,c_limit/Seven%20Seas%20Splendor_SPL%20Ship%20Aerial%20Sunset%20V1.jpg" alt="cruise" />
                      </div>
                      <h4 className='mt-3 px-50 text-4xl font-bold text-white'>Your journey starts here</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
}

export const Route = createFileRoute('/_guestLayout/register/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <RegistrationHeader />
  )
}
