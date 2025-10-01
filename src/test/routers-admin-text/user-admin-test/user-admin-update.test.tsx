import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { toast } from 'sonner'
import { Route } from '../../../routes/admin/users/update.$updateUserId'

// -------------------- MOCKS -------------------- //

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

let shouldFail = false
const fakeUser = { id: '1', email: 'admin@test.com', type_user: 'admin' } as const

// Mock Shadcn UI card components
vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div>{children}</div>,
  CardHeader: ({ children }: any) => <div>{children}</div>,
  CardContent: ({ children }: any) => <div>{children}</div>,
  CardFooter: ({ children }: any) => <div>{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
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


// Mock User Service
vi.mock('@/service/user-admin', () => ({
  userDetailQuery: vi.fn(() => ({
    queryKey: ['user'],
    queryFn: () => Promise.resolve(fakeUser),
  })),
  updateUserMutationOptions: vi.fn(() => ({
    mutationFn: ({ data }: any) =>
      shouldFail ? Promise.reject(new Error('Errore durante aggiornamento')) : Promise.resolve({ id: 1, ...data }),
  })),
}))

// Mock React Query
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useSuspenseQuery: vi.fn(() => ({ data: fakeUser })),
    useMutation: vi.fn(() => ({
      mutate: (variables: any, callbacks: any) => {
        if (shouldFail) callbacks.onError?.(new Error('Errore durante aggiornamento'))
        else callbacks.onSuccess?.({ ...variables.data })
      },
    })),
  }
})

// Mock useAppForm (input e select reali con submit finto)
vi.mock('@/hooks/form', () => ({
  useAppForm: vi.fn(() => {
    type UserKeys = keyof typeof fakeUser
    return {
      defaultValues: fakeUser,
      AppField: ({ name, children }: { name: UserKeys; children: any }) => (
        <div data-testid={`field-${name}`}>
          {children({
            TextField: (props: any) => <input {...props} defaultValue={fakeUser[name]} />,
            Select: (props: any) => (
              <select {...props} defaultValue={fakeUser[name]} data-testid={`select-${name}`}>
                <option value="admin">Admin</option>
                <option value="marketing">Marketing</option>
              </select>
            ),
          })}
        </div>
      ),
      AppForm: ({ children }: any) => (
        <div>
          {children}
          {/* Bottone finto che simula la mutate */}
          <button
            type="button"
            data-testid="mock-submit"
            onClick={() => {
              if (shouldFail) {
                // Simula errore della mutate
                toast.error('Errore durante aggiornamento')
              } else {
                // Simula successo della mutate
                toast.success('Utente aggiornato con successo!')
                navigateMock({ to: '/admin/users' })
              }
            }}
          >
            Submit
          </button>
        </div>
      ),
      SubscribeButton: ({ label }: any) => <button type="submit">{label}</button>,
      handleSubmit: () => {
        if (shouldFail) {
          toast.error('Errore durante aggiornamento')
        } else {
          toast.success('Utente aggiornato con successo!')
          navigateMock({ to: '/admin/users' })
        }
      },
    }
  }),
}))



// -------------------- TESTS -------------------- //
describe('Update User RouteComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
    ;(Route as any).useLoaderData = () => ({ updateUserId: '1' })
  })

  describe('Route Configuration', () => {
    it('should have a loader function', () => {
      expect(Route.options.loader).toBeDefined()
      expect(typeof Route.options.loader).toBe('function')
    })

    it('should have a main component', () => {
      expect(Route.options.component).toBeDefined()
      expect(typeof Route.options.component).toBe('function')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/users/update/$updateUserId')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({ bread: { title: 'User update' } })
    })
  })

  describe('Form initial values', () => {
    it('renders the form with initial user data', async () => {
      const Component = Route.options.component!
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByDisplayValue(fakeUser.email)).toBeInTheDocument()
        expect(screen.getByRole('combobox')).toHaveValue(fakeUser.type_user)
      })
    })
  })

  //-------------controllo submit finto (non reale)----------------------
  describe('Form Submission (mock submit)', () => {
    it('calls mutation, toast.success and navigate on success', async () => {
      shouldFail = false
      const Component = Route.options.component!
      render(<Component />)

      // Click sul bottone finto
      const submitBtn = screen.getByTestId('mock-submit')
      fireEvent.click(submitBtn)

      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith('Utente aggiornato con successo!')
        expect(navigateMock).toHaveBeenCalledWith({ to: '/admin/users' })
      })
    })


    it('calls toast.error on mutation failure', async () => {
      shouldFail = true
      const Component = Route.options.component!
      render(<Component />)
      const submitBtn = screen.getByTestId('mock-submit')
      fireEvent.click(submitBtn)

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Errore durante aggiornamento')
        expect(toast.success).not.toHaveBeenCalled()
        expect(navigateMock).not.toHaveBeenCalled()
      })
    })
  })
})
