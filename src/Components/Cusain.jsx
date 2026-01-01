import React from "react";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Cusain = ({ searchFilter }) => {
  const featuresArea = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <>
      <div className="bg-gray-900/80  border-b border-y-gray-800 shadow-inner  shadow-black/20">
        <div className="max-w-8xl  mx-auto px-4  lg:px-8  overflow-x-auto scrollbar">
          <div className="flex space-x-4 py-2 items-center">
            <div className="flex items-center text-lg font-bold text-yellow-400 pr-3 whitespace-nowrap ">
              <Globe className="h-5 w-5 mr-2" /> Global Cuisines:
            </div>
            {featuresArea.map((area) => (
              <Link
                to={`search/${area}`}
                key={area}
                onClick={() => searchFilter(area)}
                className="px-3 py-1  text-gray-200  rounded-full bg-gray-700/50 hover:bg-blue-600 hover:text-white cursor-pointer whitespace-nowrap font-sm border border-gray-700   hover:shadow-lg  hover:shadow-blue-800/50 transform hover:scale[1.05]"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cusain;
