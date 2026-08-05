"use strict";
import { Worker } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import path from "node:path";

const number_of_doors = 3;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sharedBuffer = new SharedArrayBuffer(number_of_doors * Int32Array.BYTES_PER_ELEMENT);
const door_stats = new Int32Array(sharedBuffer);

const worker = new Worker(path.join(__dirname, "worker.js"), {
  workerData: { number_of_doors, sharedBuffer }
});

setInterval(() => {
  const current_stats = Object.fromEntries(
    Array.from(door_stats, (count, index) => [index + 1, count])
  );
  console.log(current_stats);
}, 1000);