import React, {useState} from "react";
import TableRow from "./TableRow";

function Table() {
    const [num, setCount] = useState(2);

    return (
        <div className="p-2">
            <button onClick={() => setCount(num + 1)} 
            className="text-white bg-indigo-700 rounded-md px-4 py-1">
                Next
            </button>
            <TableRow number={num} index={1} />
            <TableRow number={num} index={2} />
            <TableRow number={num} index={3} />
            <TableRow number={num} index={4} />
        </div>
    )
}

export default Table;