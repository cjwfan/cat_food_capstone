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
    await updateFood(food.id, {
      retired: true,
    });
  }

  if (isEditing) {
    return (
      <article>
        <h3>Edit Feeding Record</h3>

        <label>
          Food Name
          <input
            value={foodName}
            onChange={(event) => setFoodName(event.target.value)}
          />
        </label>

        <label>
          Brand
          <input
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          />
        </label>

        <label>
          Food Type
          <select
            value={foodType}
            onChange={(event) => setFoodType(event.target.value)}
          >
            <option value="Wet">Wet</option>
            <option value="Dry">Dry</option>
            <option value="Treat">Treat</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label>
          Amount Eaten
          <select
            value={amountEaten}
            onChange={(event) => setAmountEaten(event.target.value)}
          >
            <option value="All">All</option>
            <option value="Most">Most</option>
            <option value="Some">Some</option>
            <option value="None">None</option>
          </select>
        </label>

        <label>
          Feeding Time
          <input
            value={feedingTime}
            onChange={(event) => setFeedingTime(event.target.value)}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={hadReaction}
            onChange={(event) => setHadReaction(event.target.checked)}
          />
          Had a reaction
        </label>

        {hadReaction && (
          <>
            <label>
              Symptoms
              <input
                value={symptoms}
                onChange={(event) => setSymptoms(event.target.value)}
              />
            </label>

            <label>
              Other Symptom
              <input
                value={otherSymptom}
                onChange={(event) => setOtherSymptom(event.target.value)}
              />
            </label>

            <label>
              Notes
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </label>
          </>
        )}

        <button onClick={handleSave}>Save</button>
        <button onClick={handleCancel}>Cancel</button>
      </article>
    );
  }

  return (
    <article>
      <h3>{food.food_name}</h3>
      <p>Brand: {food.brand}</p>
      <p>Type: {food.food_type}</p>
      <p>Amount eaten: {food.amount_eaten}</p>
      <p>Feeding time: {food.feeding_time}</p>
      <p>Reaction: {food.had_reaction ? "Yes" : "No"}</p>
      {food.symptoms && <p>Symptoms: {food.symptoms}</p>}
      {food.other_symptom && <p>Other symptom: {food.other_symptom}</p>}
      {food.notes && <p>Notes: {food.notes}</p>}
      {food.retired && <p>Retired food</p>}

      <button onClick={startEditing}>Edit</button>
      {!food.retired && <button onClick={handleRetire}>Retire</button>}
      <button onClick={() => deleteFood(food.id)}>Delete</button>
    </article>
  );
}

export default CatFoodCard;
