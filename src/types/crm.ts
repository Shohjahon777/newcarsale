/**
 * CRM Type Definitions
 *
 * All interfaces for the leads management system.
 * Derived from the legacy Biruni CRM forms.
 */

// ── Lead Status ─────────────────────────────────────────────────

export interface LeadStatus {
  id: number;
  name_: string;
  note?: string;
  code: string;        // background color hex
  text_code: string;   // text color hex
  photo_sha?: string;
  order_no?: number;
}

// ── Lead Source ──────────────────────────────────────────────────

export interface LeadSource {
  id: number;
  name_: string;
  note?: string;
  photo_sha?: string;
  state?: string;
}

// ── Lead ─────────────────────────────────────────────────────────

export type ClientKind = 'N' | 'L'; // Natural / Legal

export interface Lead {
  id: number;
  full_name: string;
  phone: string;
  client_kind: ClientKind;

  // Source & dealer
  source_id: number;
  source_name: string;
  dealer_id: number;
  dealer_name: string;

  // Status
  status_id: number;
  status_name: string;
  status_color: string;
  status_text_color: string;

  // Assignment
  user_id: number;
  user_name: string;
  master_id?: number;
  master_name?: string;

  // Vehicle
  model_id?: number;
  model_name?: string;
  modification_id?: number;
  modification_name?: string;
  color_id?: number;
  color_name?: string;
  hex_value?: string;
  photo_sha?: string;

  // Price
  price?: number;
  addoption_sum?: number;
  price_total?: number;

  // Order
  contract_code?: string;
  vin_code?: string;

  // Dates
  created_on: string;
  completed_date?: string;
  accept_date?: string;
  reject_date?: string;

  // Activity summary
  last_note?: string;
  last_visit_time?: string;
  last_call_time?: string;
  unfinished_task: number;
}

// ── Lead Activities ──────────────────────────────────────────────

export interface LeadNote {
  id: number;
  lead_id: number;
  user_name: string;
  note: string;
  wtime: string;    // created at
  utime?: string;   // updated at
}

export interface LeadCall {
  id: number;
  lead_id: number;
  note: string;
  note2?: string;
  note3?: string;
  note4?: string;
  note5?: string;
  audio_url?: string;
  wtime: string;
}

export interface LeadVisit {
  id: number;
  lead_id: number;
  user_name: string;
  note: string;
  meeting_hour?: string;
  wtime: string;
  utime?: string;
}

export interface LeadTestDrive {
  id: number;
  lead_id: number;
  user_name: string;
  note: string;
  tdate: string;
  drive: 'Y' | 'N';
  drive_name?: string;
  wtime: string;
  utime?: string;
}

export interface LeadTask {
  id: number;
  lead_id: number;
  user_name: string;
  note: string;
  enddate: string;
  status_task: 'A' | 'P'; // Active / Passive
  wtime: string;
  utime?: string;
}

// ── CRM KPI ──────────────────────────────────────────────────────

export interface CrmKpi {
  id: number;
  user_id: number;
  user_name: string;
  ddate: string;
  ncount: number;    // contract count
  ncountr: number;   // realization count
}

// ── CRM Dashboard Aggregates ─────────────────────────────────────

export interface CrmDashboardMetrics {
  totalLeads: number;
  newLeadsToday: number;
  conversionRate: number;
  avgResponseTimeHours: number;
  pipelineValue: number;
  leadsThisMonth: number;
  leadsLastMonth: number;
}

export interface FunnelStep {
  status: LeadStatus;
  count: number;
  percentage: number;
}

export interface SourceBreakdown {
  source: LeadSource;
  count: number;
  percentage: number;
}

export interface PerformerStats {
  user_id: number;
  user_name: string;
  leads_count: number;
  converted: number;
  conversion_rate: number;
}

export interface MonthlyTrend {
  month: string;       // "2025-01", "2025-02", ...
  month_label: string; // "Янв", "Фев", ...
  count: number;
}

export interface RecentActivity {
  id: number;
  type: 'note' | 'call' | 'visit' | 'testdrive' | 'task' | 'status_change';
  lead_id: number;
  lead_name: string;
  user_name: string;
  description: string;
  timestamp: string;
}
