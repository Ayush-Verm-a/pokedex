import { State } from "./state.js";

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    const { commands } = state;
    for (let cmd in commands) {
        console.log(`${commands[cmd].name}: ${commands[cmd].description}`);
    }
}
