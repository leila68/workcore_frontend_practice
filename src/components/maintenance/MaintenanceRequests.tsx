"use client";

import { useState } from "react";
import type { MaintenanceRequest } from "@/types/maintenance";
import RequestCard from "./RequestCard";

const requests: MaintenanceRequest[] = [
  {
    id: 1,
    title: "Kitchen sink leaking",
    residentName: "Sarah Johnson",
    status: "Pending",
    date: "December 28, 2026",
  },
  {
    id: 2,
    title: "Heating system not working",
    residentName: "Michael Brown",
    status: "In Progress",
    date: "December 27, 2026",
  },
  {
    id: 3,
    title: "Broken bedroom window",
    residentName: "Emily Davis",
    status: "Completed",
    date: "December 25, 2026",
  },
  {
    id: 4,
    title: "Bathroom faucet replacement",
    residentName: "David Wilson",
    status: "Pending",
    date: "December 24, 2026",
  },
  {
    id: 5,
    title: "Bathroom faucet leaking",
    residentName: "John Wick",
    status: "Completed",
    date: "December 24, 2026",
  },
];

const statuses = ["All", "Pending", "In Progress", "Completed"] as const;

export default function MaintenanceRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const inProgressCount = requests.filter(
    (request) => request.status === "In Progress"
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "Completed"
  ).length;

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.residentName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || request.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full bg-gray-50 px-4 py-8">
      <section className="mx-auto w-full max-w-3xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Maintenance Requests
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track resident maintenance requests.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {inProgressCount}
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {completedCount}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Search by request or resident name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${selectedStatus === status
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))
          ) : (
            <div className="rounded-lg border border-dashed bg-white p-8 text-center">
              <p className="font-medium text-gray-700">
                No maintenance requests found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
