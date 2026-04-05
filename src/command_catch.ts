import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length === 0) {
        throw new Error("You must provide a pokemon name");
    }
    const name = args[0];
    const pokemon = await state.poke.fetchPokemon(name);
    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    if (Math.random() > 0.5) {
        console.log(`${pokemon.name} was caught!`);
        state.caughtPokemons[pokemon.name] = pokemon;
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
}
