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
            if (cmd in commands) {
                try {
                    if (cmd === "explore") {
                        await commands[cmd].callback(state, words[1]);
                    } else {
                        await commands[cmd].callback(state);
                    }
                } catch (err) {
                    console.log(err);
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
