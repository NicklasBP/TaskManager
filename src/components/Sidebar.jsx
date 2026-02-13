export default function Sidebar({onNewClick, onProjClick, projects}) {
    return (
        <aside className="bg-slate-950 top-10 left-0 h-screen rounded-tr-2xl flex flex-col items-center space-y-8 mt-16 px-10 w-64">
            <h1 className="text-gray-100 text-center mt-10 font-bold">YOUR PROJECTS</h1>
            <button onClick={onNewClick} className="text-gray-200 bg-slate-700 mt-8 hover:bg-blue-700 w-fit p-2 rounded mb-2">+ Add Project</button>
            {projects.map((item, index) => <button key={index} onClick={() => onProjClick(index)} className="text-gray-100 mt-2">{item.title}</button>)}
        </aside>
    );
}

