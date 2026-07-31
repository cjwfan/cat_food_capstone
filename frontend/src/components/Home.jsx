function Home({ foods }) {
  const reactionFoods = foods.filter((food) => food.had_reaction);
  const retiredFoods = foods.filter((food) => food.retired);

  return (
    <section>
      <h2>Home</h2>
      <p>
        Purrfect Menu tracks each feeding event so you can compare foods,
        reactions, notes, and foods you may not want to buy again.
      </p>
      <p>Total records: {foods.length}</p>
      <p>Reaction records: {reactionFoods.length}</p>
      <p>Retired records: {retiredFoods.length}</p>
    </section>
  );
}

export default Home;
