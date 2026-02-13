import logo from '../assets/no-projects.png'

export default function StartPage({onClick}) {
    return (
        <div className="mx-auto mt-32  p-8 space-y-8 text-center flex flex-col items-center">
            <img src={logo} alt="Project logo" className="w-36"/>
            <h1 className="text-amber-700 font-bold text-xl">No Project Selected</h1>
            <p>Select a project or get started with a new one</p>
            <button onClick={onClick} className="border border-amber-800 p-2 bg-indigo-300 bg-opacity-80 hover:bg-opacity-50 hover:underline rounded-xl text-indigo-900">Create new project</button>
        </div>
    );
}