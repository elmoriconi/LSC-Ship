import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

import { useAppForm } from '../hooks/form'

export const Route = createFileRoute('/demo/form/simple')({
  component: SimpleForm,
})

const schema = z.object({
  email: z.string().email().min(1, 'Email is required'),
  password: z.string().min(8, 'password is required'),
})

function SimpleForm() {
  const form = useAppForm({
    defaultValues: {
      email: '',
      password: ' ',
    },
    validators: {
      onBlur: schema,
    },
    onSubmit: ({ value }) => {
      console.log(value)
      // Show success message
      alert('Form submitted successfully!')
    },
  })

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-4 text-white"
      style={{
        backgroundImage:
          'radial-gradient(50% 50% at 5% 40%, #add8e6 0%, #0000ff 70%, #00008b 100%)',
      }}
    >
      <div className="w-full max-w-2xl p-8 rounded-xl backdrop-blur-md bg-black/50 shadow-xl border-8 border-black/10">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-6" 
        >
          <form.AppField name="email">
            {(field) => <field.TextField label="email" />}
          </form.AppField>

          <form.AppField name="password">
            {(field) => <field.TextArea label="password" />}
          </form.AppField>

          <div className="flex justify-end">
            <form.AppForm>
              <form.SubscribeButton label="Submit" />
            </form.AppForm>
          </div>
        </form>
      </div>
    </div>
  )
}
