import type {
  Anomaly,
  CustomerSegment,
  OccupancyForecast,
  Reconciliation,
  Report,
  SourceData,
  StaffEvent,
  WorkflowTask
} from "./types.js";

export function reconcileReceivables(data: SourceData): Reconciliation[] {
  return data.invoices.map((invoice) => {
    const matchingPayments = data.payments.filter((payment) => payment.accountId === invoice.accountId);
    const paidAmount = matchingPayments.reduce((sum, payment) => sum + payment.amount, 0);
    const outstandingAmount = Math.max(invoice.amount - paidAmount, 0);
    const status = outstandingAmount === 0 ? "matched" : paidAmount > 0 ? "partial" : "unpaid";
    const confidence = status === "matched" ? 0.98 : status === "partial" ? 0.72 : 0.61;

    return {
      invoiceId: invoice.id,
      siteId: invoice.siteId,
      accountId: invoice.accountId,
      invoiceAmount: invoice.amount,
      paidAmount,
      outstandingAmount,
      status,
      confidence
    };
  });
}

export function routeCollectionTasks(reconciliations: Reconciliation[], currentDay: number): WorkflowTask[] {
  return reconciliations
    .filter((item) => item.status !== "matched")
    .map((item) => {
      const highValue = item.outstandingAmount >= 1000;
      const taskType = item.status === "partial" ? "review_payment" : highValue ? "escalate_collection" : "send_reminder";
      const priority = highValue ? "high" : currentDay > 14 ? "medium" : "low";

      return {
        id: `task-${item.invoiceId}`,
        type: taskType,
        invoiceId: item.invoiceId,
        siteId: item.siteId,
        priority,
        reason: `${item.status} invoice with ${item.outstandingAmount.toFixed(2)} outstanding at confidence ${item.confidence.toFixed(2)}`
      };
    });
}

export function detectAnomalies(data: SourceData): Anomaly[] {
  const anomalies: Anomaly[] = [];
  const eventsByEmployee = groupBy(data.staffEvents, (event) => `${event.siteId}:${event.employeeId}:${event.type}`);

  for (const [key, events] of eventsByEmployee.entries()) {
    const [siteId, employeeId, type] = key.split(":");
    const totalHours = events.reduce((sum, event) => sum + event.hours, 0);
    if (type === "absence" && events.length >= 3) {
      anomalies.push({
        id: `anom-${siteId}-${employeeId}-absence`,
        siteId,
        category: "hr",
        severity: "high",
        message: `${employeeId} has ${events.length} absence events in the synthetic window`
      });
    }
    if (type === "overtime" && totalHours >= 10) {
      anomalies.push({
        id: `anom-${siteId}-${employeeId}-overtime`,
        siteId,
        category: "hr",
        severity: "medium",
        message: `${employeeId} logged ${totalHours} overtime hours in the synthetic window`
      });
    }
  }

  for (const forecast of forecastOccupancy(data)) {
    if (forecast.utilizationPercent >= 95) {
      anomalies.push({
        id: `anom-${forecast.siteId}-capacity`,
        siteId: forecast.siteId,
        category: "occupancy",
        severity: "high",
        message: `forecast utilization is ${forecast.utilizationPercent}% for day ${forecast.nextDay}`
      });
    }
  }

  return anomalies;
}

export function forecastOccupancy(data: SourceData): OccupancyForecast[] {
  return data.sites.map((site) => {
    const records = data.occupancy
      .filter((record) => record.siteId === site.id)
      .sort((a, b) => a.day - b.day);
    const last = records.at(-1);
    const previous = records.at(-2);
    const trend = last && previous ? last.occupiedBeds - previous.occupiedBeds : 0;
    const predicted = Math.min(site.beds, Math.max(0, (last?.occupiedBeds ?? 0) + trend));

    return {
      siteId: site.id,
      nextDay: (last?.day ?? 0) + 1,
      predictedOccupiedBeds: predicted,
      utilizationPercent: Math.round((predicted / site.beds) * 100)
    };
  });
}

export function segmentCustomers(data: SourceData): CustomerSegment[] {
  return data.retailCustomers.map((customer) => {
    if (customer.monthlySpend >= 300 && customer.loyaltyMonths >= 12) {
      return {
        customerId: customer.id,
        segment: "high_value",
        recommendedAction: `invite ${customer.publicSegmentSignal} shopper to premium bundle`
      };
    }
    if (customer.visits <= 2 || customer.loyaltyMonths < 6) {
      return {
        customerId: customer.id,
        segment: "growth",
        recommendedAction: `send starter offer for ${customer.region} region`
      };
    }
    return {
      customerId: customer.id,
      segment: "retain",
      recommendedAction: `refresh loyalty promotion for ${customer.publicSegmentSignal} cohort`
    };
  });
}

export function buildReport(data: SourceData): Report {
  const reconciliations = reconcileReceivables(data);
  const workflowTasks = routeCollectionTasks(reconciliations, 18);
  const occupancyForecasts = forecastOccupancy(data);
  const anomalies = detectAnomalies(data);
  const customerSegments = segmentCustomers(data);

  return {
    generatedAt: "2026-06-09T00:00:00.000Z",
    evidenceScope: "Public concept demo using synthetic local data and mocked integrations only.",
    reconciliations,
    workflowTasks,
    anomalies,
    occupancyForecasts,
    customerSegments,
    auditLog: [
      `loaded ${data.sites.length} sites`,
      `reconciled ${reconciliations.length} invoices`,
      `created ${workflowTasks.length} workflow tasks`,
      `detected ${anomalies.length} anomalies`,
      `forecasted ${occupancyForecasts.length} site occupancies`,
      `segmented ${customerSegments.length} synthetic customers`
    ]
  };
}

function groupBy<T>(items: T[], keyFor: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = keyFor(item);
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return groups;
}

export function totalStaffHours(events: StaffEvent[]): number {
  return events.reduce((sum, event) => sum + event.hours, 0);
}
