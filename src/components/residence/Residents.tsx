"use client";

import { useEffect, useState } from "react";
import type {
  ApiResident,
  LeaseStatus,
  Resident,
} from "@/types/resident";
import ResidentCard from "./ResidentCard";

const statuses = ["All", "Active", "Expiring", "Expired"] as const;

export default function Residents() {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<
    "All" | LeaseStatus
  >("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedResident, setSelectedResident] =
    useState<Resident | null>(null);

  useEffect(() => {
    async function fetchResidents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch residents");
        }

        const data: ApiResident[] = await response.json();

        const formattedResidents: Resident[] = data.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          apartmentNumber: user.address.suite,
          leaseStatus: (
            ["Active", "Expiring", "Expired"] as const
          )[(user.id - 1) % 3],
        }));

        setResidents(formattedResidents);
      } catch {
        setError("Unable to load residents. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchResidents();
  }, []);

  const filteredResidents = residents.filter((resident) => {
    const matchesSearch =
      resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" ||
      resident.leaseStatus === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-gray-500">Loading residents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <p className="text-red-700">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Residents
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage property residents.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="rounded-lg border bg-white px-5 py-3">
          <p className="text-sm text-gray-500">Total residents</p>
          <p className="mt-1 text-2xl font-bold">{residents.length}</p>
        </div>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                selectedStatus === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          {filteredResidents.length > 0 ? (
            filteredResidents.map((resident) => (
              <ResidentCard
                key={resident.id}
                resident={resident}
                onClick={() => setSelectedResident(resident)}
                isSelected={selectedResident?.id === resident.id}
              />
            ))
          ) : (
            <div className="rounded-lg border border-dashed bg-white p-8 text-center">
              <p className="font-medium text-gray-700">
                No residents found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </div>

        {selectedResident && (
          <div className="h-fit rounded-lg border bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Resident Details
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <p>
                <span className="font-medium">Name:</span>{" "}
                {selectedResident.name}
              </p>
              <p>
                <span className="font-medium">Email:</span>{" "}
                {selectedResident.email}
              </p>
              <p>
                <span className="font-medium">Apartment:</span>{" "}
                {selectedResident.apartmentNumber}
              </p>
              <p>
                <span className="font-medium">Lease status:</span>{" "}
                {selectedResident.leaseStatus}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedResident(null)}
              className="mt-5 text-sm font-medium text-blue-600 hover:underline"
            >
              Close details
            </button>
          </div>
        )}
      </div>
    </section>
  );
}