
const PaginationContent = () =>{

    return  <div className="time-sheet-controls">
                <div className="entries-per-page">
                    <select className="select-entries">
                        <option value="10"selected>10</option>
                        <option value="25">25</option>
                        <option value="50" >50</option>
                        <option value="100">100</option>
                    </select>
                    <span> Entries Per Page</span>
                </div>
                <div className="search-box">
                    <span>Search: </span>
                    <input type="text" placeholder="search" className="search-input" />
                </div>
            </div>
}
export default PaginationContent;