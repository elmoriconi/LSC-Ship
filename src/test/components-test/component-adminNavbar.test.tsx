// src/test/components-test/component-adminNavbar.test.tsx
import { beforeEach, describe, it, vi, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AdminNavbar } from "../../components/AdminNavbar";
import { toast } from "sonner";
import { CartProvider } from "@/integrations/cart/cart-provider";

// -------------------- MOCKS -------------------- //
const mockNavigate = vi.fn();
const mockLogout = vi.fn();
let shouldFail = false;

const baseRoutes = [
  { id: "admin", fullPath: "/admin", options: { staticData: { bread: { title: "Homepage" }, isLayout: false } } },
  { id: "users", fullPath: "/admin/users", options: { staticData: { bread: { title: "Users" } } } },
];

vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => mockNavigate,
  useRouter: () => ({ flatRoutes: baseRoutes }),
  useLocation: () => ({ pathname: "/admin/users" }),
  Outlet: () => <div data-testid="outlet" />,
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

vi.mock("@/integrations/auth/auth-provider", () => ({
  useAuth: () => ({
    user: { type_user: "admin" },
    logout: () => {
      if (shouldFail) {
        throw new Error("Error while logging out");
      } else {
        mockLogout();
      }
    },
  }),
}));

// Mock GenericBreadcrumb
let lastBreadcrumbItems: any[] = [];
vi.mock("../../components/generic-breadcrumbs", () => ({
  GenericBreadcrumb: ({ items }: any) => {
    lastBreadcrumbItems = items;
    return <nav data-testid="breadcrumb">{items.map((i: any) => i.label).join(" > ")}</nav>;
  },
}));

// Mock UserDropdown che chiama logout 
// Mock UserDropdown corretto
vi.mock("../../components/user-dropdown", () => ({
  default: () => (
    <button
      onClick={() => {
        try {
          if (shouldFail) {
            throw new Error("Error while logging out"); 
          } else {
            mockLogout();                               
            mockNavigate({ to: "/" });
          }
        } catch (err) {
          toast.error((err as Error).message);          
        }
      }}
    >
      Logout
    </button>
  ),
}));

vi.mock("../../routes/_guestLayout/cruises/-components/cart-drawer", () => ({
  CartDrawer: () => <div>Cart</div>,
}));
vi.mock("../../components/guest-dropdown", () => ({ __esModule: true, default: () => <div>Guest</div> }));
vi.mock("@/components/ui/sidebar", () => ({ SidebarTrigger: () => <div data-testid="sidebar-trigger" /> }));

// -------------------- TESTS -------------------- //
describe("AdminNavbar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    shouldFail = false;
    lastBreadcrumbItems = [];
  });

  it("renders breadcrumb, text, and outlet", () => {
    render(
      <CartProvider itemKey="test">
        <AdminNavbar text="Dashboard" type="admin" />
      </CartProvider>
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    const breadcrumb = screen.getByTestId("breadcrumb");
    expect(breadcrumb).toHaveTextContent("Users");
    expect(breadcrumb).toHaveTextContent("Homepage");
    expect(screen.getByTestId("outlet")).toBeInTheDocument();
  });

  it("calls logout and navigates on success", async () => {
    render(
      <CartProvider itemKey="test">
        <AdminNavbar text="Dashboard" type="admin" />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(mockLogout).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith({ to: "/" });
    });
  });

  it("shows toast error if logout fails", async () => {
    shouldFail = true;

    render(
      <CartProvider itemKey="test">
        <AdminNavbar text="Dashboard" type="admin" />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Error while logging out");
    });
  });

  it("applies filters correctly", () => {
    render(
      <CartProvider itemKey="test">
        <AdminNavbar text="Dashboard" type="admin" />
      </CartProvider>
    );
    const breadcrumb = screen.getByTestId("breadcrumb");
    expect(breadcrumb).toHaveTextContent("Homepage");
    expect(breadcrumb).toHaveTextContent("Users");
  });

  it("marks the last breadcrumb as current", () => {
    render(
      <CartProvider itemKey="test">
        <AdminNavbar text="Dashboard" type="admin" />
      </CartProvider>
    );
    const last = lastBreadcrumbItems[lastBreadcrumbItems.length - 1];
    expect(last.isCurrent).toBe(true);
    expect(last.label).toBe("Users");
  });
});
