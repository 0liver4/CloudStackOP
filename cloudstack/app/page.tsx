"use client"

import TaskCard from "@/components/TaskCard";
import { useTaskContext } from "@/context/TaskContext";

export default function Home() {

  const { theme } = useTaskContext();


  return (
    <div className={`h p-10 text-2xl ${theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-white text-black"}`}>
      CloudTask
    </div>
  );
}
