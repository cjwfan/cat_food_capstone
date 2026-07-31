import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    <section>
      <h2>Add Feeding Record</h2>

      <form onSubmit={handleSubmit}>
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
            <option value="">Select food type</option>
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
            <option value="">Select amount eaten</option>
            <option value="All">All</option>
            <option value="Most">Most</option>
            <option value="Some">Some</option>
            <option value="None">None</option>
          </select>
        </label>

        <label>
          Feeding Time
          <input
            type="datetime-local"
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

        <button type="submit">Save Feeding Record</button>
      </form>
    </section>
  );
}

export default CatFoodForm;
