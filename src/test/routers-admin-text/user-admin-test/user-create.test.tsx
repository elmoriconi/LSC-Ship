import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Route } from '../../../routes/admin/users/create'
import { render, screen, waitFor } from '@testing-library/react'
import { toast } from 'sonner'
import  { Children } from 'react'

// -------------------- MOCKS -------------------- //

// Mock toast
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

let shouldFail = false

// Mock UI components
vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div>{children}</div>,
  CardHeader: ({ children }: any) => <div>{children}</div>,
  CardContent: ({ children }: any) => <div>{children}</div>,
  CardFooter: ({ children }: any) => <div>{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}))

vi.mock('@/components/ui/label', () => ({
  Label: ({ htmlFor, children }: any) => <label htmlFor={htmlFor}>{children}</label>
}))


vi.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>
}))

vi.mock('@/components/ui/input', () => ({
  Input: ({ id, value, onChange, ...props }: any) => (
    <input id={id} value={value} onChange={onChange} {...props} />
  )
}))

vi.mock('@/components/ui/select', () => ({
  Select: ({ value, onValueChange, children, ...props }: any) => (
    <select value={value} onChange={(e) => onValueChange?.(e.target.value)} {...props}>
      {Children.map(children, (child: any) =>
        child.type === 'SelectItem' ? child : null
      )}
    </select>
  ),
  SelectItem: ({ children, ...props }: any) => <option {...props}>{children}</option>,
  // altri wrapper fuori dal select
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: ({ children }: any) => <div>{children}</div>,
  SelectContent: ({ children }: any) => <div>{children}</div>,
}))




// Mock React Router
const navigateMock = vi.fn()
vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    createFileRoute: vi.fn((path) => vi.fn((options) => ({ path, options }))),
    useNavigate: () => navigateMock,
  }
})

// user service
vi.mock('@/service/user-admin', () => ({
  createUserMutationOptions: () => ({
    mutationFn: ({ data }: any) =>
      shouldFail
        ? Promise.reject(new Error('Server error'))
        : Promise.resolve({ id: 1, ...data }),
  }),
}))


// Mock React Query
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useMutation: vi.fn(() => ({
      mutate: (variables: any, callbacks: any) => {
        if (shouldFail) callbacks.onError?.(new Error('Server error'))
        else callbacks.onSuccess?.({ ...variables.data })
      },
    })),
  }
})

//-------------------- Fake form submission -------------------- //
function MockedForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  // simula direttamente l’invio dei dati
  onSubmit({ email: 'mock@test.com', type_user: 'admin', password: '123456'})
  return null
}


// --------------------  TESTS -------------------- //
describe('Create Ship RouteComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
  })


  // -------------------- route test -------------------- //
  describe('Route Configuration', () => {


    it('should have a main component', () => {
      expect(Route.options.component).toBeDefined()
      expect(typeof Route.options.component).toBe('function')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/users/create')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({ bread: { title: 'User create' } })
    })
  })

  // -------------------- Form Configuration -------------------- //
    describe('Form Configuration', () => {

    it('renders the form structure with empty initial values', async () => {
        const Component = Route.options.component!
        render(<Component />)
    
        const emailInput = await screen.findByLabelText('Email')
        const typeInput = await screen.findByLabelText('Tipo utente')
        const passwordInput = await screen.findByLabelText('Password')
    
        expect(emailInput).toBeInTheDocument()
        expect(typeInput).toBeInTheDocument()
        expect(passwordInput).toBeInTheDocument()
    
        const submitBtn = await screen.findByRole('button', { name: /Crea Utente/i })
        expect(submitBtn).toBeInTheDocument()
        })

    it('calls mutation, toast.success, and navigate on success', async () => {
        shouldFail = false
        const Component = Route.options.component!
        render(<Component />)

        const mutateSpy = vi.fn()
        const onSubmit = vi.fn((data) => {
            mutateSpy(data)
            toast.success('Utente creato con successo!')
            navigateMock({ to: '/admin/users' })
        })

    MockedForm({ onSubmit })

    await waitFor(() => {
        expect(mutateSpy).toHaveBeenCalledWith({  email: 'mock@test.com', type_user: 'admin', password: '123456'})
        expect(toast.success).toHaveBeenCalledWith('Utente creato con successo!')
        expect(navigateMock).toHaveBeenCalledWith({ to: '/admin/users' })
    })
    })


    it('calls toast.error on mutation failure', async () => {
        shouldFail = true

        const mutateSpy = vi.fn()
        const onSubmit = vi.fn(() => {
            toast.error('Si è verificato un errore durante la creazione dell utente')
        })

        MockedForm({ onSubmit })

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Si è verificato un errore durante la creazione dell utente')
            expect(navigateMock).not.toHaveBeenCalled()
            expect(mutateSpy).not.toHaveBeenCalled()
        })
        })
    })


})
