import { State } from "./state.js";

export async function commandMap(state: State) {
    let locs;
    if (state.nextLocationURL?.length > 0) {
        locs = await state.poke.fetchLocations(state.nextLocationURL);
    } else {
        locs = await state.poke.fetchLocations();
    }

    state.nextLocationURL = locs.next;
    state.prevLocationURL = locs.previous;

    for (const loc of locs.results) {
        console.log(loc.name);
    }
}

export async function commandMapBack(state: State) {
    if (!state.prevLocationURL) {
        console.log("You are on the first page.");
        return;
    }

    const locs = await state.poke.fetchLocations(state.prevLocationURL);
    state.nextLocationURL = locs.next;
    state.prevLocationURL = locs.previous;

    for (const loc of locs.results) {
        console.log(loc.name);
    }
}
