import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import addFeedingScene from "../assets/add-feeding-scene.png";

function CatFoodForm({ addFood }) {
  const navigate = useNavigate();
  const [foodName, setFoodName] = useState("");
  const [brand, setBrand] = useState("");
  const [foodType, setFoodType] = useState("");
  const [amountEaten, setAmountEaten] = useState("");
  const [feedingTime, setFeedingTime] = useState("");
  const [hadReaction, setHadReaction] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  const [otherSymptom, setOtherSymptom] = useState("");
  const [notes, setNotes] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!foodName || !brand || !foodType || !amountEaten || !feedingTime) {
      alert("Please fill out all required fields.");
      return;
    }

    await addFood({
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

    setFoodName("");
    setBrand("");
    setFoodType("");
    setAmountEaten("");
    setFeedingTime("");
    setHadReaction(false);
    setSymptoms("");
    setOtherSymptom("");
    setNotes("");
    navigate("/records");
  }

  return (
    <Box component="section" className="add-page">
      <Paper className="form-card">
        <Typography variant="h4" component="h2">
          Add Feeding Record
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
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
              type="datetime-local"
              value={feedingTime}
              onChange={(event) => setFeedingTime(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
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
                  rows={4}
                />
              </>
            )}

            <Button type="submit" variant="contained" className="primary-action">
              Save Feeding Record
            </Button>
          </Stack>
        </form>
      </Paper>

      <aside className="side-story">
        <img
          src={addFeedingScene}
          alt="Black cat waiting while food is prepared"
        />
        <div>
          <Typography variant="h5" component="h3">
            Feeding Time
          </Typography>
          <Typography>
            Log each meal while the details are fresh, especially what was left
            behind and whether anything changed afterward.
          </Typography>
        </div>
      </aside>
    </Box>
  );
}

export default CatFoodForm;
