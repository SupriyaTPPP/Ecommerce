import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";

const Apicall = () => {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then(response => response.json())
      .then(data => setMeals(data.meals))
      .catch(error => console.log(error));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      

      <h1 className="text-4xl font-bold text-center my-8 text-gray-800">Meals List</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {meals.map(meal => (
          <div key={meal.idMeal} className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition-all duration-300">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <h2 className="text-xl font-semibold text-gray-700">{meal.strMeal}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apicall;
