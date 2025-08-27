import React from 'react';
import ContentBodyHeader from '../contentBodyHeader'; // Assuming this exists as per your provided code

import PaginationContent from '../PaginationContent';
import Pagination from '../Pagination';
import '../Css/styles.css'; // Optional: for basic styling

const TimeSheet = () => {
    return (
        <div className="time-sheet-container">
            <ContentBodyHeader /> {/* Your existing header component */}
           <PaginationContent />

            <div className="time-sheet-table-wrapper">
                <table className="time-sheet-table">
                   
                    <tbody>
                        <tr>
                            <td colSpan="6" className="no-data-message">No data available in table</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="time-sheet-footer">
                <div className="showing-entries-info">
                    Showing 0 to 0 of 0 entries
                </div>
                <Pagination /> {/* Pagination component */}
            </div>
        </div>
    );
};

export default TimeSheet;