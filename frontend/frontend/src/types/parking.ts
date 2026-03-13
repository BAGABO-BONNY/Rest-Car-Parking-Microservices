export interface Parking {
  id: string;
  code: string;
  name: string;
  total_spaces: number;
  available_spaces: number;
  location: string;
  fee_per_hour: number;
  created_at: string;
}

export interface EntryRecord {
  id: string;
  plate_number: string;
  parking_id: string;
  parking_name?: string;
  entry_datetime: string;
  exit_datetime: string | null;
  charged_amount: number;
  status: "ENTERED" | "EXITED";
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
