
import type { MaintenanceRequest } from "@/types/maintenance";
interface RequestCardProps {
  request: MaintenanceRequest;
}

export default function RequestCard({ request }: RequestCardProps) {
  const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="font-semibold text-gray-900">{request.title}</h3>
        <p className="mt-1 text-sm text-gray-500">
          Resident: {request.residentName}
        </p>
        <p className="mt-1 text-sm text-gray-500">Date: {request.date}</p>
      </div>

      <span
        className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${statusStyles[request.status]}`}
      >
        {request.status}
      </span>
    </div>
  );
}
