import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(cacheInteval: number) {
        this.cache = new Cache(cacheInteval);
    }

    closeCache() {
        this.cache.stopReapLoop();
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`;
        const cachedData = this.cache.get<ShallowLocations>(url);
        if (cachedData !== undefined) {
            return cachedData;
        }
        const res = await fetch(url);
        const data = await res.json();
        this.cache.add(url, data);
        return data;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const res = await fetch(
            `${PokeAPI.baseURL}/location-area/${locationName}`,
        );
        console.log(res);
        return res;
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: { name: string; url: string }[];
};

export type Location = {};
