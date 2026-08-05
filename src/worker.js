import { parentPort, workerData } from "node:worker_threads";

const { number_of_doors, sharedBuffer } = workerData;
const door_stats = new Int32Array(sharedBuffer);

while (true) {
  const chosen_door_index = Math.floor(Math.random() * number_of_doors);
  Atomics.add(door_stats, chosen_door_index, 1);
}