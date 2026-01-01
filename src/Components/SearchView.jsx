import React from "react";
import { ChevronLeft, Loader } from "lucide-react";
import { Link } from "react-router-dom";
import RecipeCard from "./RecipeCard";


const SearchView = ({ meals, loading }) => {
  console.log(meals)
  return (
    <>
      <main className="max-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
        <Link
          to={"/"}
          className="text-yellow-400 hover:text-yellow-700 flex items-center mb-6 font-medium  transition text-lg group"
        >
          <ChevronLeft className="h-6 w-6 mr-1 transition" />
          Back to Dashboard
        </Link>
        {loading && (
          <div
            className="text-center p-8 text-gray-300 tracking-tight text-sm font-medium gap-1   flex justify-center items-center  
"
          >
            <Loader className="animate-spin inline-block text-blue-500 " />
            Searching the database...
          </div>
        )}
        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
            {meals.map((meal, idx) => (
              <RecipeCard key={idx} meal={meal} />
            ))}
          </div>
        )
        
        }
        
      </main>
    </>
  );
};

export default SearchView;
