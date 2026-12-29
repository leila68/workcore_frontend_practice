
import Link from "next/link";
import {
  Building2,
  Users,
  Wrench,
  ClipboardCheck,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const stats = [
  {
    title: "Total Properties",
    value: "12",
    description: "Across all locations",
    icon: Building2,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Residents",
    value: "248",
    description: "Currently registered",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Maintenance Requests",
    value: "18",
    description: "5 need attention",
    icon: Wrench,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Pending Approvals",
    value: "7",
    description: "Awaiting your review",
    icon: ClipboardCheck,
    color: "bg-green-100 text-green-600",
  },
];

const activities = [
  {
    title: "New maintenance request",
    description: "Kitchen sink leaking · Unit 204",
    time: "10 minutes ago",
    icon: Wrench,
    color: "text-orange-600 bg-orange-100",
  },
  {
    title: "New resident registered",
    description: "Sarah Johnson · Unit 301",
    time: "1 hour ago",
    icon: Users,
    color: "text-blue-600 bg-blue-100",
  },
  {
    title: "Approval requested",
    description: "Maintenance expense · Building A",
    time: "2 hours ago",
    icon: ClipboardCheck,
    color: "text-purple-600 bg-purple-100",
  },
];

const quickLinks = [
  {
    title: "Maintenance",
    description: "Review and manage maintenance requests.",
    href: "/maintenance",
    icon: Wrench,
  },
  {
    title: "Residents",
    description: "View resident information and lease details.",
    href: "/residents",
    icon: Users,
  },
  {
    title: "AI Assistant",
    description: "Ask questions and get property insights.",
    href: "/chat",
    icon: ClipboardCheck,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <div>
        <p className="text-sm font-medium text-blue-600">
          PROPERTY MANAGEMENT
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Good morning, Alex
        </h1>
        <p className="mt-2 text-gray-500">
          Here's what's happening with your properties today.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-gray-900">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Activity
            </h2>
            <button className="text-sm font-medium text-blue-600 hover:underline">
              View all
            </button>
          </div>

          <div className="mt-6 space-y-6">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div key={activity.title} className="flex gap-4">
                  <div className={`h-fit rounded-lg p-2 ${activity.color}`}>
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {activity.description}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Today's Overview */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            Today's Overview
          </h2>

          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-3">
              <Clock className="text-orange-500" size={20} />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  5 Pending Tasks
                </p>
                <p className="text-xs text-gray-500">
                  Require attention
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600" size={20} />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  12 Completed Tasks
                </p>
                <p className="text-xs text-gray-500">
                  Completed today
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <AlertCircle className="text-red-500" size={20} />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  3 Urgent Issues
                </p>
                <p className="text-xs text-gray-500">
                  Need immediate attention
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Quick Access */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900">
          Quick Access
        </h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Icon size={22} className="text-blue-600" />
                  <ArrowUpRight
                    size={18}
                    className="text-gray-400 transition group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-gray-900">
                  {link.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {link.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
