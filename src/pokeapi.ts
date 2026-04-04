export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        if (pageURL) {
            const res = await fetch(pageURL);
            const data = res.json();
            return data;
        }
        const res = await fetch(`${PokeAPI.baseURL}/location-area`);
        const data = await res.json();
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
