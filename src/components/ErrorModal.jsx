import { useRef, forwardRef } from 'react';

const ErrorModal = forwardRef(function ErrorModal({ isTitle, isDescription, isDate }, ref) {

    function handleClose() {
        ref.current.close();
    }

    //console.log("isTitle: " + isTitle + ". isDescription: " + isDescription + ". isDate: " + isDate)


    return (
        <dialog ref={ref} className="p-8 space-y-4 rounded-sm m-auto bg-stone-200 backdrop:bg-stone-700/90">
            <p className="font-bold">Missing from project:</p>
            <ul className="list-disc ml-4 text-red-700">
                {!isTitle && <li>Title</li>}
                {!isDescription && <li>Description</li>}
                {!isDate && <li>Date</li>}
            </ul>
            <button onClick={handleClose} className="bg-stone-500 text-gray-300 p-2 rounded hover:bg-stone-700 hover:text-gray-100">Close</button>
        </dialog>
    );
});

export default ErrorModal;