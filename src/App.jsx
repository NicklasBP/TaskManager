import Sidebar from "./components/Sidebar";
import StartPage from "./components/StartPage";
import ProjectForm from "./components/ProjectForm";
import ProjectDetails from "./components/ProjectDetails";
import ErrorModal from "./components/ErrorModal";
import { useState, useRef } from "react"

function App() {

  let contentVariable;

  //const [projectFormIsActive, setProjectFormIsActive] = useState(false);

  const [whichPage, setWhichPage] = useState("startpage");

  const [projectsInfo, setProjectsInfo] = useState([]);

  const [selectedProjectIndex, setSelectedProjectIndex] = useState();

  const [isDetails, setIsDetails] = useState()

  const inputRef = useRef();

  const dialogRef = useRef();

  const [isTitle, setIsTitle] = useState();
  const [isDescription, setIsDescription] = useState();
  const [isDate, setIsDate] = useState();

  function handleProjects(title, description, date) {

/*     isTitle.current = title ? true : false;
    isDescription.current = description ? true : false;
    isDate.current = date ? true : false; */

    const titleValid = Boolean(title);
    const descriptionValid = Boolean(description);
    const dateValid = Boolean(date);

    setIsTitle(titleValid);
    setIsDescription(descriptionValid);
    setIsDate(dateValid);

    //console.log("Inside handleProjects: isTitle: " + isTitle + ". isDescription: " + isDescription + ". isDate: " + isDate)

    if(!(titleValid&&descriptionValid&&dateValid)) {
      //display error modal and return to form
      //createPortal...
      dialogRef.current.showModal();
      //console.log("isTitle: "+ isTitle.current + ". isDescription: " + isDescription.current + ". isDate: " + isDate.current)
      return;
    }

    setProjectsInfo(prevProjects => [
      ...prevProjects, {
        title: title,
        description: description,
        date: date,
        tasks: []
      }]);
    //console.log(projectsInfo);
    //setProjectFormIsActive(false)

    setWhichPage("startpage");
  }

  function handleClick() {
    //setProjectFormIsActive(true);
    setWhichPage("project form");
  }

  function handleProjClick(index) {
    //setProjectFormIsActive(false);
    setSelectedProjectIndex(index);
    setWhichPage("project details")
  }

  function handleDelete() {
    //remove the element of the array with index index
    setProjectsInfo(prevProjects => {
      let copy = [...prevProjects];
      copy.splice(selectedProjectIndex, 1);
      return copy;
    });

    setWhichPage("startpage");

  }

  function addTask() {


    const temp = String(inputRef.current.value);

    setProjectsInfo(prevProjects => {
      return prevProjects.map((project, index) => {
        if (index !== selectedProjectIndex) return project;

        return {
          ...project,
          tasks: [...project.tasks, temp]
        };
      });
    });

            inputRef.current.value = '';

  }

  function handleClearTask(taskIndex) {

    setProjectsInfo(prevProjects => {
      return prevProjects.map((project, index) => {
        if (index !== selectedProjectIndex) return project;

        let copy = [...project.tasks];

        copy.splice(taskIndex,1);

        return {
          ...project,
          tasks: copy
        }
      })
    })

  }


  if (whichPage === "startpage") {
    contentVariable = <StartPage onClick={handleClick} />
  } else if (whichPage === "project form") {
    contentVariable = <ProjectForm onSave={handleProjects} />
  } else if (whichPage === "project details") {
    contentVariable = <ProjectDetails project={projectsInfo[selectedProjectIndex]} onDelete={handleDelete} onAddTask={addTask} onClearTask={handleClearTask} ref={inputRef} />;
  }


  return (
    <div className="flex">
      <ErrorModal ref={dialogRef} isTitle={isTitle} isDescription={isDescription} isDate={isDate}/>
      <Sidebar onNewClick={handleClick} onProjClick={handleProjClick} projects={projectsInfo} />
      {contentVariable}
    </div>
  );
}

export default App;


// {!projectFormIsActive && <StartPage />}
// {projectFormIsActive && <ProjectForm onSave={handleProjects}/>}