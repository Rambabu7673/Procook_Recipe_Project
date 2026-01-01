import React from "react";
import { useParams, Link } from "react-router-dom";
import { API_URL, useFetch } from "./useFetch";
import { Loader } from "lucide-react";
import { ChevronLeft, Utensils, BookOpen } from "lucide-react";

const RecipeeDetailView = () => {
  //  console.log("This is uae Params",useParams())
  const { id } = useParams();
  const { data, loading, error } = useFetch(`${API_URL}lookup.php?i=${id}`);
  const meal = data?.meals?.[0];
console.log(meal)
  if (loading)
    return (
      <div className="text-center p-8 text-gray-300 tracking-tight text-sm font-medium gap-1   flex justify-center items-center">
        <Loader className="animate-spin inline-block text-blue-500 " />
        Preparing your recipe card
      </div>
    );

  const ingredients = [];
  for (let i = 0; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measer = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measer: measer ? measer.trim() : "",
      });
    }
  }
  const instruction = meal.strInstructions ? meal.strInstructions.split(".").map((step) => step.trim())
        .filter((step) => step.length > 0)
    : [];
  console.log("My Ing", instruction);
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
        <div className="bg-gray-900 md:p-6 rounded-3xl shadow-2xl shadow-black/70 border border-gray-800 ">
          <div className="lg:flex lg:space-x-12 ">
            <div className="lg:w-1/2 mb-8 lg:mb-0  ">
              <h1 className="text-2xl font-black tracking-tight leading-tight text-gray-100 mb-6  ">
                {meal?.strMeal}
              </h1>
              <img
                src={meal.strMealThumb}
                alt="..."
                className="rounded-xl  h-[450px]   w-[450px]  shadow-2xl shadow-black/50 object-cover border-4 border-gray-800 ring-2 ring-blue-500/50 mx-5"
              />
            </div>
            <div className="lg:w-1/2 bg-gray-800 rounded-xl  shadow-inner shadow-black/30 border border-gray-700/50 ">
              <h2 className="text-2xl text-yellow-500 font-black  flex items-center  border-b border-gray-400/20  p-4">
                <Utensils className="text-blue-500 h-6 w-6 mr-2  font-black" />
                Key Ingredients
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 list-none p-5 ">
                {ingredients.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-gray-300 text-base"
                  >
                    <span className="text-blue-500 font-extrabold text-sm mr-2 shrink-0">
                      {">"}{" "}
                    </span>
                    <span className="font-semibold text-white mr-1">
                      {item.measer}
                    </span>
                    {""}
                    {item.ingredient}
                  </li>
                ))}
              </ul>
              <div className="mr-8 pt-4 border-t border-gray-600">
                <div className="text-lg text-gray-400 space-x-3 flex flex-wrap gap-y-2  p-3">
                  <span className=" bg-blue-600 text-white space-x-3  px-4 py-1.5 rounded-full font-semibold text-sm shadow-md ">
                    {meal.strCategory}
                  </span>
                  <span className=" bg-green-600 text-white space-x-3  px-4 py-1.5 rounded-full font-semibold text-sm shadow-md ">
                    {meal.strArea}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Instruction */}
          <div className="mt-14 pt-8 border-t border-gray-800">
            <h2 className="text-2xl font-bold flex items-center gap-2 tracking-tight mb8">
              <BookOpen className="h-6 w-6 text-yellow-400" />
              Detailed Preparetion Steps
            </h2>
            <ol className="space-y-6 list-none text-gray-300 mt-8">
              {instruction.map((step, idx) => (
                <li
                  key={idx}
                  className="text-lg leading-relaxed bg-gray-800 p-3 rounded-xl border-1-6 border-blue-500 shadow-lg shadow-black/30 transition duration-300 hover:bg-gray-700/50 border-l-10 tracking-tight"
                >
                  <span className="font-extrabold text-yellow-400 mr-3 text-lg">
                    {idx + 1}
                  </span>
                  {step.trim()}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </main>
    </>
  );
};

export default RecipeeDetailView;
