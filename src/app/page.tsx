import MaintenanceRequests from "@/components/MaintenanceRequests";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-5xl justify-center">
        <MaintenanceRequests />
      </div>
    </main>
  );
}