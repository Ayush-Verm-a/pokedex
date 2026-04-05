import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
    const name = args[0];
    if(!state.caughtPokemons[name]) {
        console.log("You have not caught that pokemon");
        return;
    }

    const pokemon = state.caughtPokemons[name];
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
}