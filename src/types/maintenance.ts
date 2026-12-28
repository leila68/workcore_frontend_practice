
export type RequestStatus = "Pending" | "In Progress" | "Completed";

export interface MaintenanceRequest {
  id: number;
  title: string;
  residentName: string;
  status: RequestStatus;
  date: string;
}
