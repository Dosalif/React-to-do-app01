import { useState } from "react";

function Compteur() {
    //state 
    const [count, setCount] = useState(0)
  return (
    <div className="w-full py-4">
      <button onClick={() => setCount(count+1)}
      className="px-6 py-2 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-700 transition">
        {count}
      </button>
    </div>
  );
}

export default Compteur;
