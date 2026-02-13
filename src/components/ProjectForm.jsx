import { useState, useRef } from 'react';

const inputWrapperClasses = "flex flex-col items-start";

const labelClasses = "text-gray-500 font-bold";

let inputClasses = "text-gray-600 w-48 bg-stone-300 rounded ";

inputClasses += "focus:outline-none focus:shadow-lg focus:border-b-2 border-gray-400";// focus:shadow-cyan-500/50 focus:ring-2 focus:ring-indigo-300";


export default function ProjectForm({onSave}) {

    const inputTitle = useRef();
    const inputDescription = useRef();
    const inputDate = useRef();

/*     const [projectInfo, setProjectInfo] = useState({
        title: '',
        description: '',
        date: ''
    });

    function handleSave() {
        console.log("Hello");
        setProjectInfo(prevProj => ({
            title: inputTitle.current.value,
            description: inputDescription.current.value,
            date: inputDate.current.value
        }));
        console.log(projectInfo);

    } */

    return (

        <form className="flex flex-col items-start space-y-8 ml-24 mt-20">

            <div className="flex justify-end w-48">
                <button>Cancel</button>
                <button type="button" onClick={() => onSave(inputTitle.current.value, inputDescription.current.value, inputDate.current.value)} className="bg-slate-950 text-gray-100 ml-2 px-2 rounded hover:bg-slate-700">Save</button>
            </div>

            <div className={inputWrapperClasses}>
                <label className={labelClasses}>TITLE</label>
                <input className={inputClasses} ref={inputTitle}/>
            </div>


            <div className={inputWrapperClasses}>
                <label className={labelClasses}>DESCRIPTION</label>
                <textarea className={inputClasses}  ref={inputDescription}/>
            </div>

            <div className={inputWrapperClasses}>
                <label className={labelClasses}>DUE DATE</label>
                <input type="date" className={inputClasses} ref={inputDate} />
            </div>



        </form>
    );
}