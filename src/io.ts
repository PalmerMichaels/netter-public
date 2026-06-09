import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import type { Report, SourceData } from "./types.js";

type FilePath = string | URL;

export async function loadSourceData(path: FilePath): Promise<SourceData> {
  const raw = await readFile(path, "utf8");
  return JSON.parse(raw) as SourceData;
}

export async function writeReport(path: FilePath, report: Report): Promise<void> {
  await mkdir(dirname(path instanceof URL ? path.pathname : path), { recursive: true });
  await writeFile(path, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

export function summarizeReport(report: Report): string {
  const outstanding = report.reconciliations.reduce((sum, item) => sum + item.outstandingAmount, 0);
  const highPriorityTasks = report.workflowTasks.filter((task) => task.priority === "high").length;
  const capacityAlerts = report.anomalies.filter((anomaly) => anomaly.category === "occupancy").length;

  return [
    "Midmarket Data Ops Lab",
    `Invoices reconciled: ${report.reconciliations.length}`,
    `Outstanding synthetic receivables: ${outstanding.toFixed(2)}`,
    `Workflow tasks: ${report.workflowTasks.length} (${highPriorityTasks} high priority)`,
    `Anomalies: ${report.anomalies.length} (${capacityAlerts} capacity alerts)`,
    `Customer segments: ${report.customerSegments.length}`,
    "Report written to dist/report.json"
  ].join("\n");
}
