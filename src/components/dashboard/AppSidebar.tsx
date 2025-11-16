"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    House,
    CalendarCheck,
    MessageCircleMore,
    Users,
    Video,
    Settings,
} from "lucide-react";

const navItems = [
    { title: "Dashboard", url: "/dashboard", icon: House },
    { title: "Tasks", url: "/dashboard/tasks", icon: CalendarCheck },
    { title: "Chats", url: "/dashboard/chats", icon: MessageCircleMore },
    { title: "Teams", url: "/dashboard/teams", icon: Users },
    { title: "Meetings", url: "/dashboard/meetings", icon: Video },
    { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

export default function AppSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-[90px] fixed top-[60px] bg-[#1E3A8A] text-white h-screen flex flex-col py-6">

            <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.url;

                    return (
                        <Link
                            key={item.url}
                            href={item.url}
                            className={`flex flex-col items-center py-3 transition-all ${isActive
                                ? "bg-white/20 rounded-md text-white"
                                : "opacity-70 hover:opacity-100"
                                }`}
                        >
                            <Icon size={22} />
                            <span className="text-[10px] mt-1">{item.title}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
