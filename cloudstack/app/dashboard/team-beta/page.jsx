import TaskCard from "@/components/TaskCard";

export default function TeamBeta() {

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6 text-black">
                Team Beta
            </h1>

            <TaskCard teamId="team-beta" />

        </div>
    );
}