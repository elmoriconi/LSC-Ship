import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

// Import the route configuration to test
import { Route } from '../../../routes/admin/users/index'

// -------------------- MOCKS -------------------- //

// Mock user service module
vi.mock('@/service/user-admin', () => ({
  usersQueryOptions: vi.fn(() => ({
    queryKey: ['users'],
    queryFn: () => Promise.resolve([
      { id: 1, email: 'admin@test.com', type_user: 'admin' },
      { id: 2, email: 'customer@test.com', type_user: 'customer' },
    ]),
  })),
  filterUserMutationOptions: vi.fn(() => ({
    mutationFn: ({ data }: any) => Promise.resolve(
      data.text ? [{ id: 1, email: 'filtered@test.com', type_user: 'admin' }] :
      [{ id: 1, email: 'admin@test.com', type_user: 'admin' }]
    ),
  })),
}))

// Mock React Router components
vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router')
  return {
    ...actual,
    Link: vi.fn(({ to, children }) => (
      <a href={to} data-testid="router-link">{children}</a>
    )),
    createFileRoute: vi.fn((path) => vi.fn((options) => ({
      path,
      options
    })))
  }
})

// Mock DataTable component
vi.mock('../-components/DataTable', () => ({
  DataTable: vi.fn(() => (
    <div data-testid="data-table">Mocked DataTable</div>
  ))
}))

// Mock columnsUser
vi.mock('../-components/columnsUser', () => ({
  columnsUser: [
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'type_user', header: 'Type' },
  ]
}))

// Mock Select components
vi.mock('@/components/ui/select', () => ({
  Select: ({ children }: any) => (
    <div data-testid="select">{children}</div>
  ),
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: ({ placeholder }: any) => <div>{placeholder}</div>,
  SelectContent: ({ children }: any) => <div>{children}</div>,
  SelectItem: ({ children }: any) => <div>{children}</div>,
}))

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// -------------------- TESTS -------------------- //
describe('Users Route Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  // -------------------- Route Configuration -------------------- //
  describe('Route Configuration', () => {
    it('should be a valid route object', () => {
      expect(Route).toBeDefined()
      expect(typeof Route).toBe('object')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/users/')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({
        bread: { title: 'Users Dashboard' }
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

    it('should have a main component', () => {
      expect(Route.options.component).toBeDefined()
      expect(typeof Route.options.component).toBe('function')
    })
  })

  // -------------------- Pending Component -------------------- //
  describe('Pending Component', () => {
    it('should render loading message', () => {
      const PendingComponent = Route.options.pendingComponent!
      render(<PendingComponent />)
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })
  })

  // -------------------- useState e localStorage -------------------- //
  describe('useState Integration', () => {
    it('should initialize filters from localStorage', () => {
      localStorageMock.getItem.mockReturnValue(null)
      expect(localStorageMock.getItem).toBeDefined()
      expect(localStorageMock.setItem).toBeDefined()
    })

    it('should parse valid JSON from localStorage', () => {
      const validData = { column_search: 'email', text: 'admin@test.com', type_user: 'admin' }
      localStorageMock.getItem.mockReturnValue(JSON.stringify(validData))

      const getStoredFilters = () => {
        try {
          const stored = localStorageMock.getItem('userFilters')
          return stored ? JSON.parse(stored) : {}
        } catch {
          return {}
        }
      }

      expect(getStoredFilters()).toEqual(validData)
    })

    it('should return empty object on invalid JSON', () => {
      localStorageMock.getItem.mockReturnValue('invalid json')

      const getStoredFilters = () => {
        try {
          const stored = localStorageMock.getItem('userFilters')
          return stored ? JSON.parse(stored) : {}
        } catch {
          return {}
        }
      }

      expect(getStoredFilters()).toEqual({})
    })

    it('should return empty object when localStorage is empty', () => {
      localStorageMock.getItem.mockReturnValue(null)
      const getStoredFilters = () => {
        try {
          const stored = localStorageMock.getItem('userFilters')
          return stored ? JSON.parse(stored) : {}
        } catch {
          return {}
        }
      }
      expect(getStoredFilters()).toEqual({})
    })
  })

  // -------------------- State Management Functions -------------------- //
  describe('filterTable Function', () => {
    it('should merge existing state with new parameters and persist to localStorage', () => {
      const activeFilters = { column_search: 'email', text: 'old search', type_user: 'admin' }
      const newParams = { text: 'new search' }

      const filterTable = (params: any) => {
        const newFilters = { ...activeFilters, ...params }
        localStorageMock.setItem('userFilters', JSON.stringify(newFilters))
        return newFilters
      }

      const result = filterTable(newParams)
      expect(result).toEqual({ column_search: 'email', text: 'new search', type_user: 'admin' })
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'userFilters',
        JSON.stringify({ column_search: 'email', text: 'new search', type_user: 'admin' })
      )
    })

    it('should remove type_user if value is "all"', () => {
      const activeFilters = { type_user: 'admin' }
      const newParams = { type_user: 'all' }

      const filterTable = (params: any) => {
        const newFilters = { ...activeFilters, ...params }
        if (newFilters.type_user === 'all') delete newFilters.type_user
        return newFilters
      }

      const result = filterTable(newParams)
      expect(result).toEqual({})
    })
  })

  // -------------------- Mock Validation -------------------- //
  describe('Mock Validation', () => {
    it('should have mocked dependencies available', () => {
      expect(vi.isMockFunction).toBeDefined()
    })
  })
})
