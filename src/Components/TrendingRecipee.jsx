import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";
import { Clock, Loader } from "lucide-react";

const TrendingRecipee = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    arrows:false,
    infinite: true,
    speed: 900,
    autoplaySpeed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    cssEase: "linear",
    appendDots: () => null,
    customPaging:()=>null
  };
  // if (loading)
  //   return (
  //     <div className="text-center p-8 text-gray-300 tracking-tight text-sm font-medium gap-1   flex justify-center items-center">
  //       <Loader className="animate-spin inline-block text-blue-500 " />
  //       Loading {title}
  //     </div>
  //   );

  return (
    <>
      <section className="mt-2 mx-auto">
        <h2 className="text-2xl font-extrabold text-gray-100 mb-6 tracking-tight  border-1-4 border-yellow-400 pl-4 flex  items-center">
          <Clock className="h-6 w-6 mr-3 text-blue-500" />
          {title}
        </h2>
        <div className="w-full mx-auto">
          <Slider {...settings}>
            {meals.map((data) => (
              <div
                key={data.idMeal}
                className="px-10 flex justify-center items-baseline"
              >
                {/* Card Item hai yeha se  */}
                <Link className="block" to={`/recipe/${data.idMeal}`}>
                
                <div className="relative bg-gray-900 rounded-xl shadow-xl shadow-black/50 overflow-hidden group transform transition duration-500 cursor-pointer border border-gray-800 hover:shadow-blue-600/50  mb-5">
                  {/* Hover Glow */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent   group-hover:border-blue-500/80 transition duration-500"></div>
                  <div className="flex justify-center items-center p-5">
                    <img
                      src={data?.strMealThumb}
                      alt="..."
                      className="The class `h-[130px]`  `h-32.5` rounded-xl border border-yellow-400 transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  </div>
                  </Link>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  );
};

export default TrendingRecipee;
