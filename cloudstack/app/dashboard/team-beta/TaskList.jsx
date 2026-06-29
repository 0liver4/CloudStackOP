"use client";

export default function TaskList({ tasks }) {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {tasks.map((task) => (

                <div
                    key={task.id}
                    className="border rounded-xl p-4 bg-white text-black"
                >
                    <h2 className="font-bold text-lg">
                        {task.title}
                    </h2>

                    <p className="text-gray-500">
                        {task.description}
                    </p>

                    <div className="mt-3 flex justify-between">

                        <span>
                            {task.priority}
                        </span>

                        <span>
                            {task.status}
                        </span>

                    </div>

                </div>

            ))}

        </div>
    );
}