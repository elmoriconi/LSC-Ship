# Admin Route Component Tests

This test file (`index.test.tsx`) provides comprehensive testing for the admin dashboard route component.

## Test Coverage

### Route Configuration Tests
- ✅ **Valid Route Object**: Verifies the route is properly defined
- ✅ **Static Data**: Tests breadcrumb configuration 
- ✅ **Loader Function**: Ensures data loader is configured
- ✅ **Pending Component**: Verifies loading state component exists

### Component Tests
- ✅ **Pending Component Rendering**: Tests the loading message display

## Mocked Dependencies

The test file mocks all external dependencies to ensure isolated testing:

- **Service Layer**: All query options from `@/service/index-admin`
- **UI Components**: 
  - `reservationSummary`
  - `UserSummaryCount`
  - `CruiseSummary` 
  - `chartReservation`
  - `columnsSummaryIndex`

## Running Tests

```bash
# Run this specific test file
npm test src/routes/admin/index.test.tsx

# Run all tests
npm test
```

## Test Technologies

- **Vitest**: Test runner and assertion library
- **@testing-library/react**: React component testing utilities
- **@testing-library/jest-dom**: Additional DOM matchers

## Future Improvements

To make the tests even more comprehensive, consider adding:

1. **Component Integration Tests**: Test the actual RouteComponent with mocked useQuery responses
2. **Error State Testing**: Test error handling scenarios
3. **Loading State Testing**: Test loading states for individual components
4. **Props Testing**: Verify correct props are passed to child components
5. **Layout Testing**: Test responsive grid layout structure

## Notes

- The tests focus on configuration and basic rendering due to the complex nature of testing TanStack Router components
- All external dependencies are mocked to ensure test isolation
- The test setup includes proper cleanup with `vi.clearAllMocks()` in `beforeEach`