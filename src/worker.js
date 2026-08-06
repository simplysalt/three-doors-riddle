import { parentPort, workerData } from "node:worker_threads";

const { number_of_doors, sharedBuffer } = workerData;
const stats = new Int32Array(sharedBuffer);

// Index 0: stay_wins
// Index 1: switch_wins

const amt_to_tally = 1;

while (true) {
    const winning_door = Math.floor(Math.random() * number_of_doors);
    const initial_choice = Math.floor(Math.random() * number_of_doors);

    if (initial_choice === winning_door) {
        Atomics.add(stats, 0, amt_to_tally); // Add to "staying wins"
    } else { // first choice was NOT the winning door
        Atomics.add(stats, 1, amt_to_tally); // Add to "switching wins"
    }
    // process.exit(0);
}