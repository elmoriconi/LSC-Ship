import { useAppForm } from "@/hooks/form";
import {Card, CardContent, CardFooter, CardHeader, CardTitle,} from "../../../../components/ui/card"
import { z } from "zod";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useAuth } from "@/integrations/auth/auth-provider";
import { toast } from "sonner";

const schema = z.object({
  email__eq: z.string().min(1, "Email is required").email("This field must be a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

export function LoginCard() {
  const {login} = useAuth()
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as {from: string}
  const form = useAppForm({
    defaultValues: {
      email__eq: "",
      password: "",
    },
    validators: {
      onChange: schema,
    },
    onSubmit: async ({value}) => {
      const response = await login({email__eq: value.email__eq, password: value.password})
      if (response) {
        navigate({
          to: redirectToSpecificPage(response.type_user)
        })
      } else {
        toast.error("user or password incorrect") 
      }
    },
  })

  const redirectToSpecificPage = (userType: "customer" | "admin" | "marketing") => {
    if (searchParams.from && userType === "customer") {
      return searchParams.from
    }
    return userType === "customer" ? "/customers" : "/admin"
  }
  return (
    <Card className="w-full max-w-xl z-2">
      <CardHeader>
        <CardTitle className="text-center text-3xl border-black/12.5 rounded-t-2xl border-b-0 border-solid p-6">Sign in</CardTitle>
      </CardHeader>
      <form onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}>
        <CardContent>
          <div className="mb-4">
            <form.AppField name="email__eq">
              {(field) => <field.TextField placeholder="Email" />}
            </form.AppField>
          </div>
          <div className="mb-4">
            <form.AppField name="password">
              {(field) => <field.TextField placeholder="Password" type='password' />}
            </form.AppField>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="w-full">
            <form.AppForm> 
              <form.SubscribeButton className="inline-block w-full px-6 py-3 mt-6 mb-2 font-bold text-center text-white uppercase align-middle transition-all bg-transparent border-0 rounded-lg cursor-pointer active:opacity-85 hover:shadow-soft-xs leading-pro text-xs ease-soft-in tracking-tight-soft shadow-soft-md bg-150 bg-x-25 bg-gradient-to-tl from-blue-600 to-cyan-400 hover:border-slate-700 hover:bg-slate-700 hover:text-white" label="Sign in" />
            </form.AppForm>
          </div>
          <div className="relative w-full max-w-full px-3 mb-2 text-center shrink-0">
            <p className="inline mb-2 px-4 text-slate-400 bg-white z-2 text-sm leading-normal font-semibold before:bg-gradient-to-r before:from-transparent before:via-neutral-500/40 before:to-neutral-500/40 before:right-2 before:-ml-1/2 before:content-[''] before:inline-block before:w-3/10 before:h-px before:relative before:align-middle after:left-2 after:-mr-1/2 after:bg-gradient-to-r after:from-neutral-500/40 after:via-neutral-500/40 after:to-transparent after:content-[''] after:inline-block after:w-3/10 after:h-px after:relative after:align-middle">
              Don't have an account?
            </p>
          </div>
          <div className="w-full">
            <Link className="inline-block w-full px-6 py-3 mt-2 mb-6 font-bold text-center text-white uppercase align-middle transition-all bg-transparent border-0 rounded-lg cursor-pointer active:opacity-85 hover:shadow-soft-xs leading-pro text-xs ease-soft-in tracking-tight-soft shadow-soft-md bg-150 bg-x-25 bg-gradient-to-tl from-gray-900 to-slate-800 hover:border-slate-700 hover:bg-slate-700 hover:text-white" to="/register">Sign up</Link>
          </div>
        </CardFooter>
      </form> 
    </Card>
  )
}
