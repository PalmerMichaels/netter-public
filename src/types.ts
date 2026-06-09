export type Site = {
  id: string;
  name: string;
  region: string;
  beds: number;
};

export type Invoice = {
  id: string;
  siteId: string;
  accountId: string;
  amount: number;
  issuedDay: number;
  dueDay: number;
};

export type Payment = {
  id: string;
  accountId: string;
  amount: number;
  receivedDay: number;
  memo: string;
};

export type OccupancyRecord = {
  siteId: string;
  day: number;
  occupiedBeds: number;
};

export type StaffEvent = {
  siteId: string;
  employeeId: string;
  type: "absence" | "overtime";
  day: number;
  hours: number;
};

export type RetailCustomer = {
  id: string;
  region: string;
  loyaltyMonths: number;
  monthlySpend: number;
  visits: number;
  publicSegmentSignal: string;
};

export type SourceData = {
  sites: Site[];
  invoices: Invoice[];
  payments: Payment[];
  occupancy: OccupancyRecord[];
  staffEvents: StaffEvent[];
  retailCustomers: RetailCustomer[];
};

export type ReconciliationStatus = "matched" | "partial" | "unpaid";

export type Reconciliation = {
  invoiceId: string;
  siteId: string;
  accountId: string;
  invoiceAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  status: ReconciliationStatus;
  confidence: number;
};

export type WorkflowTask = {
  id: string;
  type: "review_payment" | "send_reminder" | "escalate_collection";
  invoiceId: string;
  siteId: string;
  priority: "low" | "medium" | "high";
  reason: string;
};

export type Anomaly = {
  id: string;
  siteId: string;
  category: "hr" | "occupancy";
  severity: "medium" | "high";
  message: string;
};

export type OccupancyForecast = {
  siteId: string;
  nextDay: number;
  predictedOccupiedBeds: number;
  utilizationPercent: number;
};

export type CustomerSegment = {
  customerId: string;
  segment: "growth" | "retain" | "high_value";
  recommendedAction: string;
};

export type Report = {
  generatedAt: string;
  evidenceScope: string;
  reconciliations: Reconciliation[];
  workflowTasks: WorkflowTask[];
  anomalies: Anomaly[];
  occupancyForecasts: OccupancyForecast[];
  customerSegments: CustomerSegment[];
  auditLog: string[];
};
