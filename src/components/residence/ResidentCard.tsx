import type { Resident } from "@/types/resident";

interface ResidentCardProps {
  resident: Resident;
  onClick: () => void;
  isSelected: boolean;
}

export default function ResidentCard({
  resident,
  onClick,
  isSelected,
}: ResidentCardProps) {
  const statusStyles = {
    Active: "bg-green-100 text-green-800",
    Expiring: "bg-yellow-100 text-yellow-800",
    Expired: "bg-red-100 text-red-800",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-lg border bg-white p-4 text-left transition-colors ${
        isSelected
          ? "border-blue-500 ring-2 ring-blue-100"
          : "border-gray-200 hover:border-blue-300"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">
            {resident.name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {resident.email}
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Apartment: {resident.apartmentNumber}
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[resident.leaseStatus]
          }`}
        >
          {resident.leaseStatus}
        </span>
      </div>
    </button>
  );
}