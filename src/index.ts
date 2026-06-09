import { buildReport } from "./engine.js";
import { loadSourceData, summarizeReport, writeReport } from "./io.js";

const sourcePath = new URL("../../data/sources.json", import.meta.url);
const outputPath = new URL("../report.json", import.meta.url);

const data = await loadSourceData(sourcePath);
const report = buildReport(data);
await writeReport(outputPath, report);

console.log(summarizeReport(report));
