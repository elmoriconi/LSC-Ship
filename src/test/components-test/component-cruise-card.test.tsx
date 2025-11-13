// src/test/components/cruise-card.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { CruiseCard } from "../../components/cruise-card";
import { vi, describe, it, expect } from "vitest";

// Mock Link di Tanstack Router
vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, params }: any) => {
    let href = to;
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        href = href.replace(`$${key}`, value);
      });
    }
    return <a href={href}>{children}</a>;
  },
}));


const fakeCruise = {
  id: "cruise-1",
  name_cruise: "Mediterranean Cruise",
  name_itinerary: "Mediterraneo Classico",
  date_start: "2099-01-01T00:00:00Z",
  date_end: "2099-01-10T00:00:00Z",
  lowest_price: 499,
  highest_price: 999,           
  type_cruise: "Per famiglia" as const,
  img_url: "test.jpg",
  is_enabled: true,             
  itinerary_id: "it-1",         
  ship: { name_ship: "Costa Luminosa", gradoconf: "4" as const},
};

describe("CruiseCard", () => {
  it("renders cruise information correctly", () => {
    render(<CruiseCard cruise={fakeCruise} />);

    // Test dati principali
    expect(screen.getByText(fakeCruise.name_cruise)).toBeInTheDocument();
    expect(screen.getByText(fakeCruise.name_itinerary)).toBeInTheDocument();
    expect(screen.getByText(fakeCruise.type_cruise)).toBeInTheDocument();
    expect(screen.getByText(fakeCruise.ship.name_ship)).toBeInTheDocument();
    
    // Prezzo formattato
    expect(screen.getByText((content) => content.includes("Lowest Price"))).toBeInTheDocument();

    
    // Stelle:controlla che ci siano 5 immagini 
    const stars = screen.getAllByAltText(/star/);
    expect(stars).toHaveLength(5);

    // Link
    const link = screen.getByText(/See Cruise/i);
    expect(link.closest("a")).toHaveAttribute("href", `/cruises/${fakeCruise.id}`);

  });

  it("falls back to placeholder if image fails", () => {
    render(<CruiseCard cruise={fakeCruise} />);
    const img = screen.getByAltText(fakeCruise.name_cruise) as HTMLImageElement
    fireEvent.error(img)
    expect(img.src).toContain("placeholder.png");
  });
});
