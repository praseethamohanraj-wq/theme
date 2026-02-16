import React, { useState } from 'react'
import { MdSunny } from "react-icons/md";
import { IoMdMoon } from "react-icons/io";

function App() {
  const [theme, setTheme] = useState(false);

  return (
    <div className={`w-full h-screen flex items-center justify-center 
      ${theme ? "bg-blue-600" : "bg-red-500"}`}>

      <button
        onClick={() => setTheme(!theme)}
        className="cursor-pointer"
      >
        {theme ? (
          <MdSunny size={50} className="text-yellow-400" />
        ) : (
          <IoMdMoon size={50} className="text-blue-900" />
        )}
      </button>

    </div>
  );
}

export default App;
