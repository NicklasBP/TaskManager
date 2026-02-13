import { useState, useRef, forwardRef } from 'react';

let inputClasses = "text-gray-600 w-48 bg-stone-300 rounded ";

inputClasses += "focus:outline-none focus:shadow-lg focus:border-b-2 border-gray-400";// focus:shadow-cyan-500/50 focus:ring-2 focus:ring-indigo-300";

const ProjectDetails = forwardRef(function ProjectDetails({ project, onDelete, onAddTask, onClearTask }, ref) {

    const [tasks, setTasks] = useState([]);
    const inputRef = useRef();

    return (
        <div className="flex flex-col items-start mt-32 md:ml-30 md:ml-24 ml-10 mr-20 space-y-8 w-[30rem]">
            <div className="flex flex-row justify-between space-x-16 w-full">
                <h1 className="text-slate-950 font-bold text-2xl">{project.title}</h1>
                <p className="bg-stone-300 rounded p-1">{project.date}</p>
                <button onClick={onDelete} className="underline hover:text-gray-700">Delete</button>
            </div>
            <p className="">{project.description}</p>
            <div className="flex flex-row items-start space-x-4 border-t-4 w-full pt-4">
                <input ref={ref} className={inputClasses} type="text" />
                <button onClick={onAddTask} className="underline hover:text-gray-700">Add task</button>
            </div>
            {project.tasks.map((item, index) => {
                return (
                    <div key={index} className="flex flex-row justify-between justify-center space-x-4 w-full pt-4">
                        <p className="border-2 border-slate-500 rounded p-2">{item}</p>
                        <button onClick={() => onClearTask(index)} className="underline hover:text-gray-700">Clear</button>
                    </div>
                );
            })}

        </div>
    );
})

export default ProjectDetails;