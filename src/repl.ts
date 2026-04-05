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
            const cmd = words[0];
            const args = words.slice(1);
            if (cmd in commands) {
                try {
                    await commands[cmd].callback(state, ...args);
                } catch (err) {
                    console.log((err as Error).message);
                }
            } else {
                console.log(
                    `Unknown command: ${cmd}. Type "help" for a list of commands`,
                );
            }
            rl.prompt();
        }
    });
}
