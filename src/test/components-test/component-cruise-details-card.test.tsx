import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { toast } from 'sonner'

// -------------------- MOCKS -------------------- //

// Mock toast di Sonner
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

// Flag per simulare successo o errore della mutate
let shouldFail = false

// -------------------- MOCKS  ROBA ESTERNA-------------------- //
vi.mock('@/components/cabin-card', () => ({
  CabinCard: ({ cabin }: any) => <div data-testid="cabin-card">{cabin.id}</div>,
}))

vi.mock('../../routes/_guestLayout/cruises/-components/destinations-collapsible', () => ({
  DestinationsCollapsible: ({ destinations }: any) => (
    <div data-testid="destinations">{destinations.length}</div>
  ),
}))

vi.mock('../../routes/_guestLayout/cruises/-components/filters-dialog', () => ({
  FiltersDialog: ({ onSearchCabins }: any) => (
    <button onClick={() => onSearchCabins({})}>Search</button>
  ),
  searchCabinsFormParams: {
    defaultValues: { adults: 1, kids: 0 },
  },
}))



vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div>{children}</div>,
  CardContent: ({ children }: any) => <div>{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}))

vi.mock('@/components/ui/table', () => ({
  Table: ({ children }: any) => <table>{children}</table>,
  TableBody: ({ children }: any) => <tbody>{children}</tbody>,
  TableRow: ({ children }: any) => <tr>{children}</tr>,
  TableCell: ({ children }: any) => <td>{children}</td>,
}))

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children }: any) => <span>{children}</span>,
}))

vi.mock('@/integrations/cart/cart-provider', () => ({
  useCart: () => ({
    addItem: vi.fn(),
    removeItem: vi.fn(),
    items: [],
  }),
}))


// Mock React Query
vi.mock('@tanstack/react-query', async () => {
  const actual = await vi.importActual('@tanstack/react-query')
  return {
    ...actual,
    useSuspenseQuery: vi.fn(() => ({
      data: {
        cabins: [
          { id: 'cabin-1', type_cabin: 'singola', num_places: 1, price: 100 },
          { id: 'cabin-2', type_cabin: 'doppia', num_places: 2, price: 200 },
        ],
      },
    })),
  useQueryClient: vi.fn(() => ({
    getQueryData: vi.fn(),
    setQueryData: vi.fn(),
  })),
  useMutation: vi.fn(() => ({
    mutate: (_variables: any) => {
      if (shouldFail) {
        toast.error('Server error', { position: 'top-center' })
      } else {
        return [{ id: 'cabin-3', type_cabin: 'famigliare', num_places: 4, price: 300 }]
      }
    },
  })),


  }
})

// se l import è spostato sopra va in errore 
const { CruiseDetailsCard } = await import('../../routes/_guestLayout/cruises/-components/cruise-details-card')


// -------------------- DATI FINTI -------------------- //
const fakeCruise = {
  id: 'cruise-1',
  name_cruise: 'Mediterranean Cruise',
  date_start: '2099-01-01T00:00:00Z',
  date_end: '2099-01-10T00:00:00Z',
  type_cruise: 'Per famiglia' as const,
  img_url: 'test.jpg',
  ship: { name_ship: 'Costa Luminosa', gradoconf: '4' as const},
  itinerary_id: 'it-1',
  itinerary_name: 'Mediterraneo Classico',
  destination_associations: [
    {
      id: 'dest-1',
      arrive: '2099-01-02',
      departure: '2099-01-03',
      destination: { id: 'dest-1', name_destination: 'Rome', continent: 'Europe', destination_type: 'Divertente'as const },
    },
  ],
}

// -------------------- TESTS -------------------- //
describe('CruiseDetailsCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
  })

  it('renders cruise info and destinations', () => {
    render(<CruiseDetailsCard cruise={fakeCruise} />)
    expect(screen.getByText(fakeCruise.name_cruise)).toBeInTheDocument()
    expect(screen.getByText(fakeCruise.type_cruise)).toBeInTheDocument()
    expect(screen.getByText(fakeCruise.ship.gradoconf)).toBeInTheDocument()
    expect(screen.getByText((content) => content.includes(fakeCruise.itinerary_name))).toBeInTheDocument()
    expect(screen.getByTestId('destinations')).toHaveTextContent('1')
  })

  it('renders cabin cards', () => {
    render(<CruiseDetailsCard cruise={fakeCruise} />)
    const cabinCards = screen.getAllByTestId('cabin-card')
    expect(cabinCards).toHaveLength(2)
  })

  it('triggers error toast on search failure', async () => {
    shouldFail = true
    render(<CruiseDetailsCard cruise={fakeCruise} />)
    fireEvent.click(screen.getByText('Search'))
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Server error', { position: 'top-center' })
    })
  })

  it('falls back to placeholder if image fails', () => {
    render(<CruiseDetailsCard cruise={fakeCruise} />)
    const img = screen.getByAltText(fakeCruise.name_cruise) as HTMLImageElement
    fireEvent.error(img)
    expect(img.src).toContain('/public/registration-background.png')

  })
})
