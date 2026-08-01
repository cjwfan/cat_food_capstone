import {
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

function CatFoodCard({ food, updateFood, deleteFood }) {
  const [isEditing, setIsEditing] = useState(false);
  const [foodName, setFoodName] = useState(food.food_name);
  const [brand, setBrand] = useState(food.brand);
  const [foodType, setFoodType] = useState(food.food_type);
  const [amountEaten, setAmountEaten] = useState(food.amount_eaten);
  const [feedingTime, setFeedingTime] = useState(food.feeding_time);
  const [hadReaction, setHadReaction] = useState(food.had_reaction);
  const [symptoms, setSymptoms] = useState(food.symptoms || "");
  const [otherSymptom, setOtherSymptom] = useState(food.other_symptom || "");
  const [notes, setNotes] = useState(food.notes || "");

  function startEditing() {
    setFoodName(food.food_name);
    setBrand(food.brand);
    setFoodType(food.food_type);
    setAmountEaten(food.amount_eaten);
    setFeedingTime(food.feeding_time);
    setHadReaction(food.had_reaction);
    setSymptoms(food.symptoms || "");
    setOtherSymptom(food.other_symptom || "");
    setNotes(food.notes || "");
    setIsEditing(true);
  }

  async function handleSave() {
    if (!foodName || !brand || !foodType || !amountEaten || !feedingTime) {
      alert("Please fill out all required fields.");
      return;
    }

    await updateFood(food.id, {
      food_name: foodName,
      brand: brand,
      food_type: foodType,
      amount_eaten: amountEaten,
      feeding_time: feedingTime,
      had_reaction: hadReaction,
      symptoms: symptoms,
      other_symptom: otherSymptom,
      notes: notes,
    });

    setIsEditing(false);
  }

  function handleCancel() {
    setFoodName(food.food_name);
    setBrand(food.brand);
    setFoodType(food.food_type);
    setAmountEaten(food.amount_eaten);
    setFeedingTime(food.feeding_time);
    setHadReaction(food.had_reaction);
    setSymptoms(food.symptoms || "");
    setOtherSymptom(food.other_symptom || "");
    setNotes(food.notes || "");
    setIsEditing(false);
  }

  async function handleRetire() {
    const confirmed = window.confirm("Retire this food?");

    if (!confirmed) {
      return;
    }

    await updateFood(food.id, {
      retired: true,
    });
  }

  async function handleUnretire() {
    const confirmed = window.confirm("Move this food out of Retired?");

    if (!confirmed) {
      return;
    }

    await updateFood(food.id, {
      retired: false,
    });
  }

  if (isEditing) {
    return (
      <Card className="record-card">
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h5" component="h3">
              Edit Feeding Record
            </Typography>
            <TextField
              label="Food Name"
              value={foodName}
              onChange={(event) => setFoodName(event.target.value)}
            />
            <TextField
              label="Brand"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
            />
            <TextField
              select
              label="Food Type"
              value={foodType}
              onChange={(event) => setFoodType(event.target.value)}
            >
              <MenuItem value="Wet">Wet</MenuItem>
              <MenuItem value="Dry">Dry</MenuItem>
              <MenuItem value="Treat">Treat</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
            <TextField
              select
              label="Amount Eaten"
              value={amountEaten}
              onChange={(event) => setAmountEaten(event.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Most">Most</MenuItem>
              <MenuItem value="Some">Some</MenuItem>
              <MenuItem value="None">None</MenuItem>
            </TextField>
            <TextField
              label="Feeding Time"
              value={feedingTime}
              onChange={(event) => setFeedingTime(event.target.value)}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={hadReaction}
                  onChange={(event) => setHadReaction(event.target.checked)}
                />
              }
              label="Had a reaction"
            />

            {hadReaction && (
              <>
                <TextField
                  label="Symptoms"
                  value={symptoms}
                  onChange={(event) => setSymptoms(event.target.value)}
                />
                <TextField
                  label="Other Symptom"
                  value={otherSymptom}
                  onChange={(event) => setOtherSymptom(event.target.value)}
                />
                <TextField
                  label="Notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  multiline
                  rows={3}
                />
              </>
            )}

            <Stack direction="row" spacing={1}>
              <Button variant="contained" onClick={handleSave}>
                Save
              </Button>
              <Button variant="outlined" onClick={handleCancel}>
                Cancel
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="record-card">
      <CardContent className="record-content">
        <div>
          <Typography variant="h5" component="h3">
            {food.food_name}
          </Typography>
          <Typography>Brand: {food.brand}</Typography>
          <Typography>Type: {food.food_type}</Typography>
        </div>

        <div>
          <Typography>Amount eaten: {food.amount_eaten}</Typography>
          <Typography>Feeding time: {food.feeding_time}</Typography>
          <Typography>Reaction: {food.had_reaction ? "Yes" : "No"}</Typography>
        </div>

        <div>
          {food.symptoms && <Typography>Symptoms: {food.symptoms}</Typography>}
          {food.other_symptom && (
            <Typography>Other symptom: {food.other_symptom}</Typography>
          )}
          {food.notes && <Typography>Notes: {food.notes}</Typography>}
        </div>

        <Stack spacing={1} className="record-actions">
          <Button variant="outlined" onClick={startEditing}>
            Edit
          </Button>
          {food.retired ? (
            <Button variant="outlined" onClick={handleUnretire}>
              UNRETIRE
            </Button>
          ) : (
            <Button variant="outlined" onClick={handleRetire}>
              Retire
            </Button>
          )}
          <Button
            variant="outlined"
            color="error"
            onClick={() => deleteFood(food.id)}
          >
            Delete
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default CatFoodCard;
