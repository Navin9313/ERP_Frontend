import React from "react";

const Pagination = ({ NextPage, PreviousPage, currentPage, totalpage }) => {
    return (
        <div className="flex justify-end gap-2 mt-6">
            <button
                onClick={PreviousPage}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded bg-white shadow-lg text-sm disabled:opacity-50"
            >
                Prev
            </button>

            <span className="px-3 py-1 rounded bg-blue-500 text-white">
                {currentPage}
            </span>

            <button
                onClick={NextPage}
                disabled={currentPage === totalpage}
                className="px-3 py-1 rounded bg-white shadow-lg text-sm disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
};

  
export default Pagination;
  