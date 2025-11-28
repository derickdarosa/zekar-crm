export interface Lead {
  id: number;
  name: string;
  phone: string;
  captured_at: string;
  niche: string;
  city: string;
  state: string;
  website?: string;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';

export interface CreateLeadDTO {
  name: string;
  phone: string;
  captured_at: string;
  niche: string;
  city: string;
  state: string;
  website?: string;
  status?: LeadStatus;
}

export interface UpdateLeadDTO {
  name?: string;
  phone?: string;
  captured_at?: string;
  niche?: string;
  city?: string;
  state?: string;
  website?: string;
  status?: LeadStatus;
}

export interface DashboardStats {
  total: number;
  byStatus: { status: LeadStatus; count: number }[];
}
