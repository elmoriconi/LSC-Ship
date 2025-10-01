import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

// Import the route configuration to test
import { Route } from '../../routes/admin/index'
// Mock the service module
vi.mock('@/service/index-admin', () => ({
  chartReservationsQueryOptions: vi.fn(() => ({
    queryKey: ['chartReservations'],
    queryFn: () => Promise.resolve({ mockData: 'chart' }),
  })),
  userSummaryQueryOptions: vi.fn(() => ({
    queryKey: ['userSummary'],
    queryFn: () => Promise.resolve({ mockData: 'users' }),
  })),
  cruiseSummaryQueryOptions: vi.fn(() => ({
    queryKey: ['cruiseSummary'],
    queryFn: () => Promise.resolve({ mockData: 'cruises' }),
  })),
  reservationSummaryQueryOptions: vi.fn(() => ({
    queryKey: ['reservationSummary'],
    queryFn: () => Promise.resolve({ mockData: 'reservations' }),
  })),
}))

// Mock the component dependencies
vi.mock('./-components/reservationSummary', () => ({
  default: vi.fn(({ columns }) => (
    <div data-testid="reservation-summary">
      ReservationSummary {columns ? 'with columns' : ''}
    </div>
  ))
}))

vi.mock('./-components/UserSummaryCount', () => ({
  CardUserCount: vi.fn(({ data, isLoading, error }) => (
    <div data-testid="user-count">
      UserCount - Loading: {isLoading ? 'true' : 'false'} - Error: {error ? 'true' : 'false'} - Data: {data ? 'present' : 'none'}
    </div>
  ))
}))

vi.mock('./-components/CruiseSummary', () => ({
  CruiseList: vi.fn(({ data, isLoading, error }) => (
    <div data-testid="cruise-list">
      CruiseList - Loading: {isLoading ? 'true' : 'false'} - Error: {error ? 'true' : 'false'} - Data: {data ? 'present' : 'none'}
    </div>
  ))
}))

vi.mock('./-components/chartReservation', () => ({
  ChartReservations: vi.fn(({ data, isLoading, error }) => (
    <div data-testid="chart-reservations">
      ChartReservations - Loading: {isLoading ? 'true' : 'false'} - Error: {error ? 'true' : 'false'} - Data: {data ? 'present' : 'none'}
    </div>
  ))
}))

vi.mock('./-components/columnsSummaryIndex', () => ({
  columnsSummaryReservations: [
    { accessorKey: 'customer_email', header: 'Email' },
    { accessorKey: 'num_place', header: 'Places' }
  ]
}))

describe('Admin Route Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Route Configuration', () => {
    it('should be a valid route object', () => {
      expect(Route).toBeDefined()
      expect(typeof Route).toBe('object')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({
        bread: {
          title: "Admin Dashboard",
        }
      })
    })

    it('should have a loader function', () => {
      expect(Route.options.loader).toBeDefined()
      expect(typeof Route.options.loader).toBe('function')
    })

    it('should have a pending component', () => {
      expect(Route.options.pendingComponent).toBeDefined()
      expect(typeof Route.options.pendingComponent).toBe('function')
    })
  })

  describe('Pending Component', () => {
    it('should render loading message', () => {
      const PendingComponent = Route.options.pendingComponent!
      render(<PendingComponent />)
      
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })
  })
})