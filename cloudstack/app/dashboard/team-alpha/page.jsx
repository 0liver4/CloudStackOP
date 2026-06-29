import TaskCard from "@/components/TaskCard";

export default function TeamAlpha() {

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6 text-black">
                Team Alpha
            </h1>

            <TaskCard teamId="team-alpha" />

        </div>
    );
}