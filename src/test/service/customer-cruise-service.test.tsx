import { describe, it, expect, vi, beforeEach } from "vitest";

//--------------------------------FETCH FILTERED CRUISES--------------------------------

import { fetchFilteredCruises } from "../../service/cruise-service";
describe("fetchFilteredCruises", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("fa la chiamata POST corretta e ritorna JSON", async () => {
    const cruiseType: ("Per famiglia e bambini" | "Per famiglia" | "Luna di miele tradizionale" | "Luna di miele alternativa")[] = ["Per famiglia e bambini"];
    const gc: ("5" | "1" | "2" | "3" | "4")[] = ["5"];

    const params = {
      adults: 2,
      kids: 1,
      num_cabins: 1,
      itinerary_name: "Mediterranean",
      period: { from: new Date("2025-09-30"), to: new Date("2025-10-05") },
      cruise_type:cruiseType,
      gradoConf: gc,                        
    };

    const mockResponse = [
      {
        id: "1",
        name_cruise: "Titanic",
        type_cruise: "Per famiglia e bambini", 
        date_start: "2025-09-30T00:00:00.000Z",
        date_end: "2025-10-05T00:00:00.000Z",
      },
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const result = await fetchFilteredCruises({ params });
    const bodySent = JSON.parse((global.fetch as any).mock.calls[0][1].body);

    function endOfDay(d: Date) {
    const end = new Date(d);
    end.setHours(23, 59, 59, 999);
    return end;
  }

    expect(bodySent).toHaveProperty("num_guests");
    expect(bodySent).toHaveProperty("num_cabins");

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost/api/v0/cruise/filtered_cruises",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          num_guests: params.adults + params.kids,
          num_cabins: params.num_cabins,
          name_itinerary: params.itinerary_name,
          date_start: params.period.from?.toISOString() ?? null,
          date_end: endOfDay(params.period.to)?.toISOString() ?? null,
          cruise_type: params.cruise_type,
          gradoconf: params.gradoConf,
        }),
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it("lancia un errore se response.ok è falso", async () => {
    const params = {
      adults: 1,
      kids: 0,
      num_cabins: 1,
      itinerary_name: null,
      period: { from: null, to: null },
      cruise_type: null,
      gradoConf: null,
    };

    global.fetch = vi.fn().mockResolvedValue({ ok: false }) as any;

    await expect(fetchFilteredCruises({ params })).rejects.toThrow(
      "No results match your filters"
    );
  });

  it("gestione errori se fetch fallisce", async () => {
    const params = {
      adults: 1,
      kids: 0,
      num_cabins: 1,
      itinerary_name: null,
      period: { from: null, to: null },
      cruise_type: null,
      gradoConf: null,
    };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    await expect(fetchFilteredCruises({ params })).rejects.toThrow("Network error");
  });
});

//------------------------AVAILABLE CABINS QUERY-----------------------------

import { availableCabinsQuery } from "../../service/cruise-service";
describe("availableCabinsQuery", () => {
  it("ritorna queryOptions con queryKey ['cabinsList', cruiseId]", () => {
    const cruiseId = "123";
    const options = availableCabinsQuery(cruiseId);
    expect(options.queryKey).toEqual(["cabinsList", cruiseId]);
    expect(typeof options.queryFn).toBe("function");
  });

  it("fetchAvailableCabins fa la chiamata a /api/v0/cruise/get_available_cabins/${cruiseId} e ritorna JSON", async () => {
    const cruiseId = "123";
    const mockCabins = [
      { id: "1", name: "Cabin A" },
      { id: "2", name: "Cabin B" },
    ];

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockCabins,
    }) as any;

    const options = availableCabinsQuery(cruiseId);
    const result = await options.queryFn!({ queryKey: ["cabinsList", cruiseId] } as any);
    expect(cruiseId).toEqual("123");

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/cruise/get_available_cabins/${cruiseId}`,
      { method: "GET",
        credentials: "include" 
    });
    expect(result).toEqual(mockCabins);
  });

  it("gestione errori se fetch fallisce", async () => {
    const cruiseId = "123";

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = availableCabinsQuery(cruiseId);
    await expect(options.queryFn!({ queryKey: ["cabinsList", cruiseId] } as any))
      .rejects.toThrow("Network error");
  });
});

//------------------------FETCH FILTERED CABINS-----------------------------

import { fetchFilteredCabins } from "../../service/cruise-service";
describe("fetchFilteredCabins", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("fa la chiamata POST corretta e ritorna JSON", async () => {
    const cruiseId = "123";
    const params = {
      adults: 2,
      kids: 1,
      singola: 1,
      doppia: 1,
      famigliare: 0,
      price_range: [100, 500],
    };

    const mockResponse = [
      { id: "1", name: "Cabin A" },
      { id: "2", name: "Cabin B" },
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const result = await fetchFilteredCabins(cruiseId, params);

    //prende il body(mock.calls[0][1].body) e  lo converte (json.parse)
    const bodySent = JSON.parse((global.fetch as any).mock.calls[0][1].body);
    expect(bodySent).toHaveProperty("num_guests");
    expect(bodySent).toHaveProperty("singola");
    expect(bodySent).toHaveProperty("doppia");
    expect(bodySent).toHaveProperty("famigliare");


    // Controllo chiamata fetch
    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/cruise/filtered_cabins/${cruiseId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          num_guests: params.adults + params.kids,
          singola: params.singola,
          doppia: params.doppia,
          famigliare: params.famigliare,
          min_price: params.price_range[0],
          max_price: params.price_range[1],
        }),
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it("lancia un errore se response.ok è falso", async () => {
    const cruiseId = "123";
    const params = {
      adults: 1,
      kids: 0,
      singola: 0,
      doppia: 1,
      famigliare: 0,
      price_range: null,
    };

    global.fetch = vi.fn().mockResolvedValue({ ok: false }) as any;

    await expect(fetchFilteredCabins(cruiseId, params)).rejects.toThrow(
      "No results match your filters"
    );
  });

  it("gestione errori se fetch fallisce", async () => {
    const cruiseId = "123";
    const params = {
      adults: 1,
      kids: 0,
      singola: 0,
      doppia: 1,
      famigliare: 0,
      price_range: null,
    };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    await expect(fetchFilteredCabins(cruiseId, params)).rejects.toThrow(
      "Network error"
    );
  });
});
