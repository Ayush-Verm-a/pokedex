import { State } from "./state.js";

export async function commandExplore(state: State, arg: string) {
    const exploreArea = await state.poke.fetchLocation(arg);
    console.log(`Exploring ${arg}...`);
    console.log(`Found Pokemon:`);

    for(const encounter of exploreArea.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}
