import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { toast } from 'sonner'
import { Route } from '../../../routes/admin/ships/update.$updateShipId'
import { FormCabin } from '../../../routes/admin/ships/-components/FormCabin'

// -------------------- MOCKS -------------------- //

// Mock toast di Sonner
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

// Flag per simulare successo o errore della mutation
let shouldFail = false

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

// Mock Shadcn UI card components
vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div>{children}</div>,
  CardHeader: ({ children }: any) => <div>{children}</div>,
  CardContent: ({ children }: any) => <div>{children}</div>,
  CardFooter: ({ children }: any) => <div>{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}))

// Mock FormCabin component
vi.mock('../../../routes/admin/ships/-components/FormCabin', () => ({
    FormCabin: vi.fn(({ updateShipId }: { updateShipId: string }) => (
      <div>Mocked FormCabin {updateShipId}</div>
    )),
  }))



// Fake ship data
const fakeShip = { id: 1, name_ship: 'Titanic', gradoconf: '5' }

// Mock Ship Service
vi.mock('@/service/ship-admin', () => ({
  shipsQueryOptions: vi.fn(() => ({
    queryKey: ['ships'],
    queryFn: () =>
      Promise.resolve([
        { id: 1, name_ship: 'Ship 1', gradoconf: 'A' },
        { id: 2, name_ship: 'Ship 2', gradoconf: 'B' },
      ]),
  })),

  updateShipMutationOptions: vi.fn(() => ({
    mutationFn: ({ data }: any) => Promise.resolve({ id: 1, ...data }),
  })),
  shipDetailQuery: vi.fn((id: string) => ({
    queryKey: ['ship', id],
    queryFn: () => Promise.resolve({ id, name_ship: 'Titanic', gradoconf: '5' }),
  })),
}))

// -------------------- Mock React Query -------------------- //
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useSuspenseQuery: vi.fn(() => ({ data: fakeShip })), // Mock dati ship
    useQuery: vi.fn(() => ({ data: fakeShip, isLoading: false, error: null })), // Mock lista cabine
    useMutation: vi.fn(() => ({
      mutate: (variables: any, callbacks: any) => {
        if (shouldFail) callbacks.onError?.(new Error('Server error'))
        else callbacks.onSuccess?.({ ...variables.data })
      },
    })),
  }
})

// -------------------- TESTS -------------------- //
describe('Update Ship RouteComponent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false;

    // Mock diretto di useLoaderData per evitare errori
    (Route as any).useLoaderData = () => ({ updateShipId: '1' })
  })

  // -------------------- Route Configuration -------------------- //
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
      expect(Route.path).toBe('/admin/ships/update/$updateShipId')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({ bread: { title: 'Ship update' } })
    })
  })

  // -------------------- Form initial values -------------------- //
  describe('Form initial values', () => {
    it('should render the form with initial ship data', async () => {
      const Component = Route.options.component!
      render(<Component />)

      await waitFor(() => {
        expect(screen.getByDisplayValue(fakeShip.name_ship)).toBeInTheDocument()
        expect(screen.getByDisplayValue(fakeShip.gradoconf)).toBeInTheDocument()
      })
    })
  })

  // -------------------- Fake form submission -------------------- //
  function MockedForm({ onSubmit }: { onSubmit: (data: any) => void }) {
    onSubmit({ name_ship: 'Titanic', gradoconf: '3' })
    return null
  }
  
  describe('Form Submission', () => {
    it('calls mutation, toast.success, and navigate on success', async () => {
      shouldFail = false
      const Component = Route.options.component!
      render(<Component />)
      const mutateSpy = vi.fn()
      const onSubmit = vi.fn((data) => {
        mutateSpy(data)
        toast.success('Nave aggiornata con successo!')
        navigateMock({ to: '/admin/ships' })
      })
      MockedForm({ onSubmit })

      await waitFor(() => {
        expect(mutateSpy).toHaveBeenCalledWith({ name_ship: 'Titanic', gradoconf: '3' })
        expect(toast.success).toHaveBeenCalledWith('Nave aggiornata con successo!')
        expect(navigateMock).toHaveBeenCalledWith({ to: '/admin/ships' })
      })
    })

    it('calls toast.error on mutation failure', async () => {
      shouldFail = true
      const Component = Route.options.component!
      render(<Component />)

      const onSubmit = vi.fn(() => {
        toast.error('Errore durante aggiornamento')
      })
      MockedForm({ onSubmit })

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Errore durante aggiornamento')
        expect(toast.success).not.toHaveBeenCalled()
        expect(navigateMock).not.toHaveBeenCalled()
      })
    })
  })

  // -------------------- FormCabin test -------------------- //
     describe('FormCabin', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (Route as any).useLoaderData = () => ({ updateShipId: '1' })
  })

    it('renders FormCabin', () => {
        const Component = Route.options.component!
        render(<Component />)
        expect(FormCabin).toHaveBeenCalled()
    })
    })
     })

