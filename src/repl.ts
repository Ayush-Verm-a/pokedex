import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    const inputSplit = input.split(" ");
    const finalInput = [];

    for (let i = 0; i < inputSplit.length; i++) {
        if (inputSplit[i].length > 0) {
            finalInput.push(inputSplit[i].trim().toLowerCase());
        }
    }

    return finalInput;
}

export async function startREPL(state: State) {
    const { rl, commands } = state;
    rl.prompt();
    rl.on("line", async (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            rl.prompt();
            return;
        } else {
            if (words[0] in commands) {
                try {
                    await commands[words[0]].callback(state);
                } catch (err) {
                    console.log(err);
                }
            } else {
                console.log("Unknown command");
            }
            rl.prompt();
        }
    });
}
