import { describe, it, expect, vi, beforeEach } from "vitest";

//--------------------------------LIST PLACE--------------------------------

import { placesQueryOptions } from "../../service/place-admin";
describe("placesQueryOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  // controllo struttura placesQueryOptions
  it("ritorna queryOptions con queryKey ['places']", () => {
    const options = placesQueryOptions();
    expect(options.queryKey).toEqual(["places"]);
    expect(typeof options.queryFn).toBe("function");
  });

  // verifica chiamata fetch
  it("fetchPlaces fa la chiamata a /api/v0/place e ritorna JSON", async () => {
    const mockData = [
      { id: "1", name: "New York" },
      { id: "2", name: "Paris" },
      { id: "3", name: "Tokyo" },
    ];

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = placesQueryOptions();
    const result = await options.queryFn!({ queryKey: ["places"] } as any);

    expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/place", {
      method: "GET",
      credentials: "include",
    });
    expect(result).toEqual(mockData);
  });

  // controllo errori
  it("gestione errori se fetch fallisce", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = placesQueryOptions();
    await expect(
      options.queryFn!({ queryKey: ["places"] } as any)
    ).rejects.toThrow("Network error");
  });
});



//--------------------------------DETAILS PLACE----------------------------------

import { placeDetailQuery } from "../../service/place-admin";
describe("placeDetailQuery", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna queryOptions con queryKey ['place', id]", () => {
    const id = "1";
    const options = placeDetailQuery(id);
    expect(options.queryKey).toEqual(["place", id]);
    expect(typeof options.queryFn).toBe("function");
  });

  it("fetchPlace fa la chiamata a /api/v0/place/:id e ritorna JSON", async () => {
    const id = "1";
    const mockData = { id: 1, name: "New York" };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = placeDetailQuery(id);
    const result = await options.queryFn!({ queryKey: ["place", id] } as any);

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/place/${id}`, {
      method: "GET",
      credentials: "include",
    });
    expect(result).toEqual(mockData);
  });

  it("gestione errori se fetch fallisce", async () => {
    const id = "1";

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
    const options = placeDetailQuery(id);

    await expect(
      options.queryFn!({ queryKey: ["place", id] } as any)
    ).rejects.toThrow("Network error");
  });
});

//--------------------------------UPDATE PLACE----------------------------------

import { updatePlaceMutationOptions } from "../../service/place-admin";
describe("updatePlaceMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['update-place']", () => {
    const options = updatePlaceMutationOptions();
    expect(options.mutationKey).toEqual(["update-place"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("updatePlace fa la chiamata PUT corretta e ritorna JSON", async () => {
    const place_id = "1";
    const updatedData = { name: "New York" };
    const mockResponse = { id: place_id, ...updatedData };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = updatePlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: {place_id: string, data: any }) => Promise<any>;
    const result = await mutationFn!({ place_id, data: updatedData });
    expect(place_id).toEqual("1");

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/place/${place_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
      credentials: "include",
    });
    expect(result).toEqual(mockResponse);
  });

  it("gestione errori se fetch fallisce", async () => {
    const place_id = "1";
    const updatedData = { name: "New York" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
    const options = updatePlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: {place_id: string, data: any }) => Promise<any>;
    await expect(mutationFn!({ place_id, data: updatedData })).rejects.toThrow("Network error");
  });
});


//--------------------------------CREATE PLACE----------------------------------
import { createPlaceMutationOptions } from "../../service/place-admin";
describe("createPlaceMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['create-place', ]", () => {
    
    const options = createPlaceMutationOptions();
    expect(options.mutationKey).toEqual(["create-place", ]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("createPlace fa la chiamata POST corretta e ritorna JSON", async () => {
    
    const data = { name: "New York" };
    const mockResponse = {  ...data };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = createPlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: {data: any }) => Promise<any>;
    const result = await mutationFn!({ data });
    

    const bodySent = JSON.parse((global.fetch as any).mock.calls[0][1].body);
    expect(bodySent).toHaveProperty("name");
    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/place/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });


    expect(result).toEqual(mockResponse);
  });

  it("gestione errori se fetch fallisce", async () => {
    
    const data = { name: "New York" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
    const options = createPlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: {data: any }) => Promise<any>;
    await expect(mutationFn!({ data })).rejects.toThrow("Network error");
  });
});


//--------------------------------DELETE PLACE----------------------------------
import { deletePlaceMutationOptions } from "../../service/place-admin";
describe("deletePlaceMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['delete-place']", () => {
    const options = deletePlaceMutationOptions();
    expect(options.mutationKey).toEqual(["delete-place"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("deletePlace fa la chiamata DELETE corretta e ritorna la crociera con is_enabled: true", async () => {
    const place_id = "1";

    const mockResponse = {
      id: place_id,
      name: "New York",
      is_enabled: true,
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = deletePlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: { place_id: string }) => Promise<any>;
    const result = await mutationFn!({ place_id });
    expect(place_id).toEqual("1");

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/place/${place_id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(place_id),
    });

    expect(result).toEqual(mockResponse);
    expect(result.is_enabled).toBe(true); 
  });

  it("gestione errori se fetch fallisce", async () => {
    const place_id = "1";

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
    const options = deletePlaceMutationOptions();
    const mutationFn = options.mutationFn! as (args: { place_id: string }) => Promise<any>;
    await expect(mutationFn!({ place_id })).rejects.toThrow("Network error");
  });
});
