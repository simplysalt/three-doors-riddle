"use strict";
import { Worker } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import path, { dirname } from "node:path";

/* SIMULATION SETTINGS */ 
const number_of_doors = 3 // how many doors to choose from? the original problem uses three.

/* CONSOLE OUTPUT SETTINGS (These do not affect the simulation.) */ 
let updateRateLimit = 10 // FPS cap but for console updates. Large numbers may cause you difficulty with reading the console.
let decimalTruncation = 8 // how many decimal places to use in the win percentage stats.

// code
const simulation_file_name_js = "worker.js" // This should match the file name (and relative directory from terminal) for the simulation code.
const sharedBuffer = new SharedArrayBuffer(2 * BigInt64Array.BYTES_PER_ELEMENT); // [stay_wins, switch_wins]
const stats = new Uint32Array(sharedBuffer);

const __dirname = path.dirname(fileURLToPath(import.meta.url)); // define active directory
const worker = new Worker(path.join(__dirname, simulation_file_name_js), {
    workerData: { number_of_doors, sharedBuffer }
});

function update_stats() {
    const stay_wins = Atomics.load(stats, 0);
    const switch_wins = Atomics.load(stats, 1);
    if (stay_wins < 0 | switch_wins < 0) {
        console.error("\x1b[31m"+"Integer overflow. Stopped."+"\x1b[0m")
        process.exit(1);
    }

    const total_simulations = Atomics.load(stats, 0) + Atomics.load(stats, 1);
    
    const stay_win_rate = total_simulations ? ((stay_wins / total_simulations) * 100) : "0.00";
    const switch_win_rate = total_simulations ? ((switch_wins / total_simulations) * 100) : "0.00";
    
    console.clear();
    
    console.log(`${total_simulations.toLocaleString()} runs. (${number_of_doors.toLocaleString()} doors)`);
    console.table({
        win_by_staying: [stay_wins.toLocaleString(), `${stay_win_rate}%`],
        win_by_switching: [switch_wins.toLocaleString(), `${switch_win_rate}%`]
    });
};

setInterval( () => {
    update_stats();
    console.log("This will NOT stop unless you press `CTRL + C` to end the simulation.")
}, 1000/updateRateLimit );

update_stats();