import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import CatFoodCard from "./CatFoodCard";
import savedRecordsScene from "../assets/saved-records-scene.png";

function CatFoodList({ foods, filter, setFilter, updateFood, deleteFood }) {
  const reactionFoods = foods.filter((food) => food.had_reaction);
  const retiredFoods = foods.filter((food) => food.retired);
  let filteredFoods = foods;

  if (filter === "reactions") {
    filteredFoods = reactionFoods;
  }

  if (filter === "retired") {
    filteredFoods = retiredFoods;
  }

  return (
    <Box component="section" className="records-page">
      <div className="records-heading">
        <div>
          <Typography variant="h3" component="h2">
            Saved Feeding Records
          </Typography>
          <Typography>Review patterns before buying the next case.</Typography>
        </div>
        <img src={savedRecordsScene} alt="Sleeping black cat after feeding" />
      </div>

      <div className="summary-grid">
        <Paper className="summary-card">
          <Typography>Total Records</Typography>
          <strong>{foods.length}</strong>
        </Paper>
        <Paper className="summary-card reaction-summary">
          <Typography>Reaction Records</Typography>
          <strong>{reactionFoods.length}</strong>
        </Paper>
        <Paper className="summary-card">
          <Typography>Retired Foods</Typography>
          <strong>{retiredFoods.length}</strong>
        </Paper>
      </div>

      <Stack direction="row" spacing={1} className="filter-row">
        <Button
          variant={filter === "all" ? "contained" : "outlined"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "reactions" ? "contained" : "outlined"}
          onClick={() => setFilter("reactions")}
        >
          Reactions
        </Button>
        <Button
          variant={filter === "retired" ? "contained" : "outlined"}
          onClick={() => setFilter("retired")}
        >
          Retired
        </Button>
      </Stack>

      {filteredFoods.length === 0 && <p>No feeding records found.</p>}

      <Stack spacing={2}>
        {filteredFoods.map((food) => (
          <CatFoodCard
            key={food.id}
            food={food}
            updateFood={updateFood}
            deleteFood={deleteFood}
          />
        ))}
      </Stack>
    </Box>
  );
}

export default CatFoodList;
