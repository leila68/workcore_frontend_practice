export type LeaseStatus = "Active" | "Expiring" | "Expired";

export interface Resident {
  id: number;
  name: string;
  email: string;
  apartmentNumber: string;
  leaseStatus: LeaseStatus;
}

// Shape of the data returned by JSONPlaceholder
export interface ApiResident {
  id: number;
  name: string;
  email: string;
  address: {
    suite: string;
  };
}