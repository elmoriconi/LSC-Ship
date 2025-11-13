import { describe, it, expect, vi, beforeEach } from "vitest";

//--------------------------------LIST SHIP--------------------------------

import { shipsQueryOptions } from "../../service/ship-admin";
describe("shipsQueryOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  //controllo struttura shipsQueryOptions
  it("ritorna queryOptions con queryKey ['ships']", () => {
    const options = shipsQueryOptions();
    expect(options.queryKey).toEqual(["ships"]);
    expect(typeof options.queryFn).toBe("function");
  });

  //verifica chiamata fetch
  it("fetchShips fa la chiamata a /api/v0/ship e ritorna JSON", async () => {
    const mockData = [{ id: 1, name: "Titanic", }];

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = shipsQueryOptions();
    const result = await options.queryFn!({ queryKey: ["ships"] } as any);


    expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/ship", {
      method: "GET",
      credentials: "include",
    });
    expect(result).toEqual(mockData);
  });

  //controllo errori
  it("gestione errori se fetch fallisce", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = shipsQueryOptions();
    await expect(options.queryFn!({ queryKey: ["ships"] } as any)).rejects.toThrow("Network error");
  });
});


//--------------------------------DETAIL SHIP-----------------------------

import { shipDetailQuery } from "../../service/ship-admin";
describe("shipDetailQuery", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  // Controllo struttura queryOptions
  it("ritorna queryOptions con queryKey ['ship', id]", () => {
    const id = "1";
    const options = shipDetailQuery(id);
    expect(options.queryKey).toEqual(["ship", id]);
    expect(typeof options.queryFn).toBe("function");
  });

  // Verifica fetch corretta e ritorno JSON
  it("fetchShip fa la chiamata a /api/v0/ship/${id} e ritorna JSON", async () => {
    const id = "1";
    const mockData = {
      id: "1",
      name_ship: "Titanic",
      gradoconf: "A",
      is_enabled: true,
      cruises: [
        {
          id: "1",
          name_cruise: "Titanic",
          type_cruise: "Cruise",
          date_start: "2025-09-30T00:00:00.000Z",
          date_end: "2025-10-05T00:00:00.000Z",
        },
      ],
      cabins: [
        {
          num: "101",
          type_cabin: "doppia",
          num_places: 2,
          price: 100,
        },
      ],
    };

    // Mock fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = shipDetailQuery(id);
    const result = await options.queryFn!({ queryKey: ["ship", id] } as any);

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/ship/${id}`, {
      method: "GET",
      credentials: "include",
    });
    expect(result).toEqual(mockData);
  });

  // Controllo gestione errori
  it("gestione errori se fetch fallisce", async () => {
    const id = "1";
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = shipDetailQuery(id);
    await expect(options.queryFn!({ queryKey: ["ship", id] } as any)).rejects.toThrow("Network error");
  });
});

//--------------------------------PUT SHIP----------------------------------

import { updateShipMutationOptions } from "../../service/ship-admin";
describe("updateShipMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['update-ship']", () => {
    const options = updateShipMutationOptions();
    expect(options.mutationKey).toEqual(["update-ship"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("updateShip fa la chiamata PUT corretta e ritorna JSON", async () => {
    const ship_id = "1";
    const updatedData = { name_ship: "Bismark", gradoconf: "B" };

    const mockResponse = { id: ship_id, ...updatedData };

    // Mock fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = updateShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { ship_id: string, data: any }) => Promise<any>;
    const result = await mutationFn!({ship_id,data:  updatedData});

    //controllo input
    expect(ship_id).toEqual("1");
    expect(updatedData).toEqual({ name_ship: "Bismark", gradoconf: "B" });

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/ship/${ship_id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(updatedData),
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it("gestione errori se fetch fallisce", async () => {
    const ship_id = "1";
    const updatedData = { name_ship: "Bismark", gradoconf: "B" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = updateShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { ship_id: string, data: any }) => Promise<any>;
    await expect(mutationFn!({ship_id, data : updatedData})).rejects.toThrow("Network error");
  });
});

//--------------------------------CREATE SHIP----------------------------------

import { createShipMutationOptions } from "../../service/ship-admin";
describe("createShipMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  // Controllo struttura mutationOptions
  it("ritorna mutationOptions con mutationKey ['create-ship']", () => {
    const options = createShipMutationOptions();
    expect(options.mutationKey).toEqual(["create-ship"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  // Verifica fetch POST corretta e ritorno JSON
  it("createShip fa la chiamata POST corretta e ritorna JSON", async () => {
    const data = { name_ship: "Titanic", gradoconf: "A" };
    const mockResponse = {  ...data };

    // Mock fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = createShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    const result = await mutationFn!({ data });
    expect(data).toHaveProperty("name_ship");
    expect(data).toHaveProperty("gradoconf");

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/ship`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });
    expect(result).toEqual(mockResponse);
  });

  // Controllo gestione errori
  it("gestione errori se fetch fallisce", async () => {
    const data = { name_ship: "Titanic", gradoconf: "A" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = createShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    await expect(mutationFn!({ data })).rejects.toThrow("Network error");
  });
});

//--------------------------------DELETE SHIP----------------------------------

import { deleteShipMutationOptions } from "../../service/ship-admin";
describe("deleteShipMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['delete-ship']", () => {
    const options = deleteShipMutationOptions();
    expect(options.mutationKey).toEqual(["delete-ship"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  // Verifica fetch DELETE corretta e ritorno JSON con is_enabled: true
  it("deleteShip fa la chiamata DELETE corretta e ritorna la nave aggiornata con is_enabled: true", async () => {
    const ship_id = "1";

    // Mock della risposta
    const mockResponse = {
      id: ship_id,
      name_ship: "Titanic",
      gradoconf: "A",
      is_enabled: true,
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = deleteShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { ship_id: string }) => Promise<any>;
    const result = await mutationFn!({ ship_id });

      expect(ship_id).toEqual( "1" );

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/ship/${ship_id}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(ship_id),
      }
    );

    expect(result).toEqual(mockResponse);
    expect(result.is_enabled).toBe(true); 

  });

  it("gestione errori se fetch fallisce", async () => {
    const ship_id = "1";

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = deleteShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { ship_id: string }) => Promise<any>;
    await expect(mutationFn!({ ship_id })).rejects.toThrow("Network error");
  });
});


//--------------------------------FILTER SHIP----------------------------------

import { filterShipMutationOptions } from "../../service/ship-admin";
describe("filterShipMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['filter-ship']", () => {
    const options = filterShipMutationOptions();
    expect(options.mutationKey).toEqual(["filter-ship"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("filterShip fa la chiamata POST corretta e ritorna JSON", async () => {
    // Filtri da inviare
    const input = { column_search: "name_ship", text: "Titanic", column_sort: "string", order: "asc" };

    // Dati di ritorno dal backend
    const mockResponse = { id: "1", name_ship: "Titanic", gradoconf: "A" };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = filterShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    const result = await mutationFn!({ data: input });

    expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/ship/filter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });

    expect(result).toEqual(mockResponse);
  });

  it("gestione errori se fetch fallisce", async () => {
    const input = { column_search: "name_ship", text: "Titanic", column_sort: "string", order: "asc" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = filterShipMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    await expect(mutationFn!({ data: input })).rejects.toThrow("Network error");
  });
});


