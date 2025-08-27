import "./TaskProcess.css";
import PaginationContent from "./PaginationContent"

const TaskProcess = () =>{
    return (
       <div className="Container">
        <h3><i class="bi bi-backpack4-fill"></i>  Projects</h3>

        <div className="mainContainer">
            <div className="leftContainer">
                <input type="search" className="form-control" placeholder="Search Projects..." aria-label="Search"></input>
                <input type="text" className="project-textview" id="project" value="AMNS SERVER" readOnly />

            </div>
            <div className="rightContainer">
              {/* <PaginationContent /> */}
              
            </div>
        </div>
        </div>
        
    )
}
export default TaskProcess;