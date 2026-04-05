import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("You must provide a valid location name");
    }
    const location = args[0];
    const exploreArea = await state.poke.fetchLocation(location);
    console.log(`Exploring ${location}...`);
    console.log(`Found Pokemon:`);

    for (const encounter of exploreArea.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}
