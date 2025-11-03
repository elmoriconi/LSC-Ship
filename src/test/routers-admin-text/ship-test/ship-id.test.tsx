import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { Route } from '../../../routes/admin/ships/$shipId'

// -------------------- FAKE SHIP DATA -------------------- //
const fakeShip = {
  id: '1',
  name_ship: 'Titanic',
  gradoconf: 5,
  is_enabled: true,
  cruises: [
    { id: '1', name_cruise: 'Caribbean', type_cruise: 'Luxury', date_start: '2025-01-01', date_end: '2025-01-10' },
    { id: '2', name_cruise: 'Mediterranean', type_cruise: 'Premium', date_start: '2025-02-01', date_end: '2025-02-15' },
  ],
  cabins: [
    { num: '101', type_cabin: 'Suite', num_places: 2, price: 500 },
    { num: '102', type_cabin: 'Standard', num_places: 4, price: 300 },
  ],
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
    Link: ({ to, children }: any) => (
      <a href={to} data-testid="router-link">{children}</a>
    ),
    createFileRoute: vi.fn((path) => vi.fn((options) => ({ path, options }))),
  }
})

// -------------------- MOCK SERVICE -------------------- //
vi.mock('@/service/ship-admin', () => ({
  shipDetailQuery: vi.fn((shipId: string) => ({
    queryKey: ['ship', shipId],
    queryFn: () => Promise.resolve(fakeShip),
  })),
}))

// -------------------- MOCK REACT QUERY -------------------- //
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useQuery: vi.fn(() => ({ data: fakeShip, isLoading: false, error: null })),
  }
})

// -------------------- TEST -------------------- //
describe('Ship Detail Route Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock diretto di useLoaderData per fornire shipId
    ;(Route as any).useLoaderData = () => ({ shipId: '1' })
  })

  // -------------------- ROUTE CONFIGURATION -------------------- //
  describe('Route Configuration', () => {
    it('should be a valid route object', () => {
      expect(Route).toBeDefined()
      expect(typeof Route).toBe('object')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/ships/$shipId')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({
        bread: { title: 'Ship details' },
      })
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
        //controlla il numero di card
        const cards = screen.getAllByTestId('card') 
        expect(cards.length).toBeGreaterThan(0)
        expect(screen.getByTestId('card-header')).toBeInTheDocument()
        expect(screen.getByTestId('card-content')).toBeInTheDocument()
        expect(screen.getByTestId('card-footer')).toBeInTheDocument()
      })
    })

    it('renders ship title and status', async () => {
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByText(/Titanic/i)).toBeInTheDocument()
        expect(screen.getByText(/\(5⭐\)/i)).toBeInTheDocument()
        expect(screen.getByText(/Attiva/i)).toBeInTheDocument()
      })
    })

    it('renders list of cruises with links', async () => {
      render(<Component />)
      await waitFor(() => {
        const links = screen.getAllByTestId('router-link')
        expect(links.length).toBe(fakeShip.cruises.length)
        expect(links[0]).toHaveTextContent('Caribbean')
        expect(links[1]).toHaveTextContent('Mediterranean')
      })
    })

    it('renders list of cabins', async () => {
      render(<Component />)
      await waitFor(() => {
        fakeShip.cabins.forEach(cabin => {
          expect(screen.getByText(new RegExp(cabin.num))).toBeInTheDocument()
          expect(screen.getByText(new RegExp(cabin.type_cabin))).toBeInTheDocument()
        })
      })
    })

    it('renders ship ID in footer', async () => {
      render(<Component />)
      await waitFor(() => {
        expect(screen.getByText(/ID Nave: 1/i)).toBeInTheDocument()
      })
    })
  })
})
