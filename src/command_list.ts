import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapBack } from "./command_map.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the map",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous map",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Explore an area using explore <area_name>",
            callback: commandExplore,
        },
    };
}
