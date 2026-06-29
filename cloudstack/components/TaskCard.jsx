import { supabase } from "@/lib/supabase";
import TaskList from "@/app/dashboard/team-beta/TaskList";

export default async function TaskRenderer({ teamId }) {

    const { data: tasks, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("team_id", teamId);

    if (error) {
        return (
            <p className="text-red-500">
                Error loading tasks
            </p>
        );
    }

    return (
        <TaskList tasks={tasks} />
    );
}