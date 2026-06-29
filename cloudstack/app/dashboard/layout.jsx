"use client";

import { useTaskContext } from "../../context/TaskContext";
import Link from "next/link";

export default function DashboardLayout({ children }) {

    const { user, theme, toggleTheme } = useTaskContext();

    console.log(theme);

    return (
        <div className={`flex h-screen ${theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-white text-black"}`}>
            <aside className={`w-64 p-4 ${theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-[#ffffff] text-black border-2"}`}>
                <h1 className="text-xl font-bold mb-6">CloudTask</h1>

                <nav className="space-y-3">
                    <button className="block w-full text-left hover:text-blue-500">
                        <Link href="/dashboard" replace> Dashboard </Link>
                    </button>
                    
                    <button className="block w-full text-left hover:text-blue-500">
                        <Link href="/dashboard/team-beta" replace>Team Beta</Link>
                    </button>

                    <button className="block w-full text-left hover:text-blue-500">
                        <Link href="/dashboard/team-alpha" replace> Team Alpha </Link>
                    </button>

                </nav>

                <div className="mt-10 text-sm text-gray-500">
                    Logged as: <br />
                    <span className="font-semibold">{user.name}</span>
                </div>
            </aside>

            {/* MAIN */}
            <div className="flex-1 flex flex-col">

                {/* HEADER */}
                <header className={`h-14 flex items-center justify-between px-6 ${theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-[#ffffff] text-black border-2"}`}>

                    <h2 className="font-semibold">Dashboard</h2>

                    <button
                        onClick={toggleTheme}
                        className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
                    >
                        Toggle Theme
                    </button>

                </header>

                {/* CONTENT */}
                <main className="flex-1 p-6 overflow-auto">
                    {children}
                </main>

            </div>
        </div>
    );
}