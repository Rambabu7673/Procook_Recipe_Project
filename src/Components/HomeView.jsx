import React from "react";
import RecipeSlider from "./RecipeSlider";
import TrendingRecipee from "./TrendingRecipee";
import CatereorySection from "./CatereorySection";
import { API_URL } from "./useFetch.js";

const HomeView = ({ filterByCategory }) => {
  return (
    <>
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <RecipeSlider
          title="Staff Curated Picks"
          fetchUrl={`${API_URL}search.php?f=c`}
        />
        <TrendingRecipee
          title="Quick & Easy Meal"
          fetchUrl={`${API_URL}filter.php?a=Canadian`}
        />
        <CatereorySection filterByCategory={filterByCategory} />
      </main>
    </>
  );
};

export default HomeView;
