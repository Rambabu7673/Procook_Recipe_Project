import React from "react";
import Slider from "react-slick";
import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";
import { Clock, Loader } from "lucide-react";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    cssEase: "linear",
  };
  if (loading)
    return (
      <div
        className="text-center p-8 text-gray-300 tracking-tight text-sm font-medium gap-1   flex justify-center items-center  
"
      >
        <Loader className="animate-spin inline-block text-blue-500 " />
        Loading {title}
      </div>
    ); 
 
  
  

  return (
    <>
      <section className="mt-2 mx-auto">
        <h2 className="text-2xl font-extrabold text-gray-100 mb-6 tracking-tight  border-1-4 border-yellow-400 pl-4 flex  items-center">
          <Clock className="h-6 w-6 mr-3 text-blue-500" />
          {title}
        </h2>
        <div
          style={{
            width: "90%",
            margin: "auto",
            padding: "10px",
          }}
        >
          <Slider {...settings}>
            {meals.map((data) => (
              <div
                key={data.idMeal}
                className="px-10 flex justify-center items-baseline"
              >
                <RecipeCard meal={data} />
              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  );
};

export default RecipeSlider;
