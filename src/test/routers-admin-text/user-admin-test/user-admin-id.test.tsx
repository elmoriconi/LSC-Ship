import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import { Route } from '../../../routes/admin/users/$userId'

// -------------------- FAKE USER DATA -------------------- //
const fakeUser = {
  id: 'id1',
  email: 'admin@test.com',
  type_user: 'admin',
  is_enabled: true,
  created_at: '2025-01-01T10:00:00Z',
  updated_at: '2025-01-02T12:00:00Z',
}

// -------------------- MOCK SHADCN UI -------------------- //
vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div data-testid="card">{children}</div>,
  CardHeader: ({ children }: any) => <div data-testid="card-header">{children}</div>,
  CardContent: ({ children }: any) => <div data-testid="card-content">{children}</div>,
  CardFooter: ({ children }: any) => <div data-testid="card-footer">{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}))

// -------------------- MOCK ROUTER -------------------- //
vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    createFileRoute: vi.fn((path) => vi.fn((options) => ({ path, options }))),
  }
})

// -------------------- MOCK SERVICE -------------------- //
vi.mock('@/service/user-admin', () => ({
  userDetailQuery: vi.fn((userId: string) => ({
    queryKey: ['user', userId],
    queryFn: () => Promise.resolve(fakeUser),
  })),
}))

// -------------------- MOCK REACT QUERY -------------------- //
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useQuery: vi.fn(() => ({ data: fakeUser, isLoading: false, error: null })),
  }
})

// -------------------- TEST -------------------- //
describe('User Detail Route Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock di useLoaderData per fornire userId
    ;(Route as any).useLoaderData = () => ({ userId: '1' })
  })

  // -------------------- ROUTE CONFIGURATION -------------------- //
  describe('Route Configuration', () => {
    it('should be a valid route object', () => {
      expect(Route).toBeDefined()
      expect(typeof Route).toBe('object')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/users/$userId')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({ bread: { title: 'User Details' } })
    })

    it('should have a loader function', () => {
      expect(Route.options.loader).toBeDefined()
      expect(typeof Route.options.loader).toBe('function')
    })

    it('should have a main component', () => {
      expect(Route.options.component).toBeDefined()
      expect(typeof Route.options.component).toBe('function')
    })
  })

  // -------------------- ROUTE COMPONENT -------------------- //
  describe('RouteComponent Rendering', () => {
    let Component: any

    beforeEach(() => {
      Component = Route.options.component!
    })

    it('renders card structure', async () => {
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByTestId('card')).toBeInTheDocument()
        expect(screen.getByTestId('card-header')).toBeInTheDocument()
        expect(screen.getByTestId('card-content')).toBeInTheDocument()
        expect(screen.getByTestId('card-footer')).toBeInTheDocument()
      })
    })

    it('renders user email as title', async () => {
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByText(fakeUser.email)).toBeInTheDocument()
      })
    })

    it('renders user type and status badges',  () => {
      render(<Component />)
       waitFor(() => {
        expect(screen.getByText(fakeUser.type_user.toUpperCase())).toBeInTheDocument()
        expect(screen.getByText(fakeUser.is_enabled ? /Attivo/i : /Disattivato/i)).toBeInTheDocument()
      })
    })

    it('renders user details list', async () => {
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByText(new RegExp(fakeUser.id))).toBeInTheDocument()
        expect(screen.getByText(new RegExp(new Date(fakeUser.created_at).toLocaleString()))).toBeInTheDocument()
        expect(screen.getByText(new RegExp(new Date(fakeUser.updated_at).toLocaleString()))).toBeInTheDocument()
      })
    })

    it('renders user ID in footer', () => {
      render(<Component />)
       waitFor(() => {
const footer = screen.getByTestId('card-footer')
expect(within(footer).getByText(new RegExp(`ID:\\s*${fakeUser.id}`, 'i'))).toBeInTheDocument()

      })
    })
  })
})
