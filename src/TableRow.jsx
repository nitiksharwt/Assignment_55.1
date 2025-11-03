import React from "react";

function TableRow({ number, index}) {
return (
    <div className="p-2 text-indigo-700 text-xl">
        {number} x {index} = {number * index}
    </div>
);
}

export default TableRow;