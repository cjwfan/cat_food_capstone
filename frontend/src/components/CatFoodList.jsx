import CatFoodCard from "./CatFoodCard";

function CatFoodList({ foods, filter, setFilter, updateFood, deleteFood }) {
  let filteredFoods = foods;

  if (filter === "reactions") {
    filteredFoods = foods.filter((food) => food.had_reaction);
  }

  if (filter === "retired") {
    filteredFoods = foods.filter((food) => food.retired);
  }

  return (
    <section>
      <h2>Saved Feeding Records</h2>

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("reactions")}>Reactions</button>
        <button onClick={() => setFilter("retired")}>Retired</button>
      </div>

      {filteredFoods.length === 0 && <p>No feeding records found.</p>}

      {filteredFoods.map((food) => (
        <CatFoodCard
          key={food.id}
          food={food}
          updateFood={updateFood}
          deleteFood={deleteFood}
        />
      ))}
    </section>
  );
}

export default CatFoodList;
