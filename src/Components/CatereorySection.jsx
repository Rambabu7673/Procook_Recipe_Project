import React from "react";
import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";
Link

const CatereorySection = ({ filterByCategory }) => {
  const featuresCategories = [
    "Chicken",
    "Dessart",
    "Seafood",
    "Vegetarian",
    "Breakfast",
    "pasta",
    "Goat",
    "Pork",
    "Lamb",
  ];

  return (
    <>
      <section className="mt-10 mx-auto ">
        <h2 className="text-2xl font-black tracking-tight leading-2 flex items-center pl-5 mb-6">
          <Utensils className=" h-6 w-6 mr-3 text-blue-600" />
          Primary Ingredient
        </h2>
        <div className="grid grid-cols-2  sm:grid-cols-3 md:grid-4 lg:grid-cols-5 gap-4">
          {featuresCategories.map((data, idx) => (
            <Link
              to={`search/${data}`}
              key={idx}
              className="px-4 py-3 rounded-xl bg-gray-600 shadow shadow-black transition duration-300 text-md font-medium tracking-tight leading-6 text-center text-gray-100 border-2 border-gray-700 hover:border-blue-700 hover:text-blue-500 transform hover:scale-[1.05] hover:bg-gray-700/50 "
              onClick={() => filterByCategory(data)}
            >
              {data}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default CatereorySection;
