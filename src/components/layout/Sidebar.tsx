"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Maintenance Requests", href: "/maintenance" },
    { name: "Residents", href: "/residents" },
    { name: "Approvals", href: "/approvals" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="flex min-h-screen w-64 flex-col border-r border-slate-200 bg-white p-5 text-slate-900">
            <h1 className="mb-8 text-xl font-bold text-slate-900">Frontend Practice</h1>

            <nav className="space-y-2">
                {navigationItems.map((item) => {
                    const isActive =
                        pathname === item.href ||
                        (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`block rounded-lg px-4 py-3 text-sm transition-colors ${isActive
                                ? "bg-blue-100 text-blue-800"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
