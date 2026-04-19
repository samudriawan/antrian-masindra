import { getNames, addName } from "./src/lib/excel";

try {
  console.log("Getting names:", getNames());
} catch (e: any) {
  console.error("GET error:", e.message);
}
