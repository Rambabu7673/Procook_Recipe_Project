import React, { useState } from 'react'
import { Zap } from "lucide-react";
import { Search } from "lucide-react";
import {Link, useNavigate} from 'react-router-dom'
const Navbar = ({ handleSearch }) => {
  const [input, setInput] = useState("");
const  navigate=useNavigate()
  const searchHandle = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleSearch(input.trim())
      navigate(`search/${input}`)
    }
    setInput("");
  };
  return (
    <>
      <nav className=" sticky to-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-blue-900/50 ">
        <div className="flex justify-between items-center max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 ">
          <div className="flex justify-between items-center h-16">
            <Link
              to={"/"}
              className="flex justify-between items-center tracking-widest  text-xl "
            >
              <Zap className="h-7 w-7 mr-2   text-yellow-500  fill-yellow-400/20 " />
              <span className="text-blue-700  ">Pro</span>cook
            </Link>
          </div>
          <form className="flex " onSubmit={searchHandle}>
            <input
              type="text"
              placeholder="Search cooking price"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-12 py-1 outline-none border-1 border-gray-300/50   focus:border-1 focus:border-blue-700 !border-r-0 text-sm bg-gray-700/20"
            />
            <div className="h-10 w-10 bg-blue-900  flex justify-center items-center rounded-r-lg ">
              <Search className="font-semibold" />
            </div>
          </form>
        </div>
      </nav>
    </>
  );
};

export default Navbar
