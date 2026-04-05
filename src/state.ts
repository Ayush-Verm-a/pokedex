import { createInterface, type Interface } from "readline";
import { cleanInput } from "./repl.js";
import { getCommands } from "./command_list.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    poke: PokeAPI;
    nextLocationURL: string;
    prevLocationURL: string;
    caughtPokemons: Record<string, Pokemon>;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    const commands = getCommands();

    const poke = new PokeAPI(cacheInterval);

    let nextLocationURL = "";

    let prevLocationURL = "";

    const caughtPokemons = {};

    return {
        rl,
        commands,
        poke,
        nextLocationURL,
        prevLocationURL,
        caughtPokemons,
    };
}
