import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildReport, reconcileReceivables, totalStaffHours } from "../src/engine.js";
import type { SourceData } from "../src/types.js";

const sample: SourceData = {
  sites: [{ id: "site-a", name: "A", region: "north", beds: 10 }],
  invoices: [
    { id: "inv-a", siteId: "site-a", accountId: "acct-a", amount: 100, issuedDay: 1, dueDay: 5 },
    { id: "inv-b", siteId: "site-a", accountId: "acct-b", amount: 200, issuedDay: 1, dueDay: 5 }
  ],
  payments: [{ id: "pay-a", accountId: "acct-a", amount: 100, receivedDay: 2, memo: "paid" }],
  occupancy: [
    { siteId: "site-a", day: 1, occupiedBeds: 8 },
    { siteId: "site-a", day: 2, occupiedBeds: 9 },
    { siteId: "site-a", day: 3, occupiedBeds: 10 }
  ],
  staffEvents: [
    { siteId: "site-a", employeeId: "emp-a", type: "absence", day: 1, hours: 8 },
    { siteId: "site-a", employeeId: "emp-a", type: "absence", day: 2, hours: 8 },
    { siteId: "site-a", employeeId: "emp-a", type: "absence", day: 3, hours: 8 }
  ],
  retailCustomers: [{ id: "cust-a", region: "north", loyaltyMonths: 14, monthlySpend: 350, visits: 6, publicSegmentSignal: "urban" }]
};

describe("data operations engine", () => {
  it("reconciles matched and unpaid invoices", () => {
    const result = reconcileReceivables(sample);
    assert.equal(result[0]?.status, "matched");
    assert.equal(result[1]?.status, "unpaid");
    assert.equal(result[1]?.outstandingAmount, 200);
  });

  it("builds a report with tasks, anomalies, forecasts, and segments", () => {
    const report = buildReport(sample);
    assert.equal(report.workflowTasks.length, 1);
    assert.equal(report.anomalies.some((anomaly) => anomaly.category === "hr"), true);
    assert.equal(report.occupancyForecasts[0]?.utilizationPercent, 100);
    assert.equal(report.customerSegments[0]?.segment, "high_value");
    assert.equal(report.auditLog.length, 6);
  });

  it("totals staff event hours deterministically", () => {
    assert.equal(totalStaffHours(sample.staffEvents), 24);
  });
});
