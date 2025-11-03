import React, { useState } from "react";
import Table from "./Table";

function App() {
  const [flip, setFlip] = useState(false);

  let key1 = "table1";
  let key2 = "table2";

  if (flip) {
    key1 = "table2";
    key2 = "table1";
  }

  return (
    <div className="p-2">
      <div className="flex gap-3">
        <Table key={key1} />
        <Table key={key2} />
      </div>
      <button onClick={() => setFlip(!flip)}
        className="text-white bg-indigo-700 rounded-md px-4 py-1 mt-4">
        Flip
        </button>
    </div>
  );
}

export default App;
