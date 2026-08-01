import { useEffect, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import CatFoodForm from "./components/CatFoodForm";
import CatFoodList from "./components/CatFoodList";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import SplashPage from "./components/SplashPage";
import "./App.css";

const BACKEND_URL = "https://cat-food-capstone.onrender.com";
const API_URL = BACKEND_URL + "/api/cat_foods";

function App() {
  const [serverReady, setServerReady] = useState(false);
  const [foods, setFoods] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  async function wakeServer() {
    try {
      const wakeRes = await fetch(BACKEND_URL);

      if (!wakeRes.ok) {
        throw new Error("Could not wake the server");
      }

      return true;
    } catch (error) {
      console.log(error);
      setError("The server is still waking up. Please try again.");
      return false;
    }
  }

  async function getFoods() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not load feeding records");
      }

      setFoods(data);
      setError("");
    } catch (error) {
      console.log(error);
      setError("Could not load feeding records.");
    }
  }

  async function startApp() {
    const serverIsAwake = await wakeServer();

    if (serverIsAwake) {
      await getFoods();
      setServerReady(true);
    }
  }

  async function addFood(newFood) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newFood),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not add feeding record");
      }

      setFoods((currentFoods) => [data, ...currentFoods]);
      setMessage("Feeding record saved.");
      setError("");
    } catch (error) {
      console.log(error);
      setError("Could not save feeding record.");
    }
  }

  async function updateFood(foodId, updatedFood) {
    try {
      const url = API_URL + "/" + foodId;
      const res = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFood),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not update feeding record");
      }

      setFoods((currentFoods) =>
        currentFoods.map((food) => (food.id === foodId ? data : food))
      );
      setMessage("Feeding record updated.");
      setError("");
    } catch (error) {
      console.log(error);
      setError("Could not update feeding record.");
    }
  }

  async function deleteFood(foodId) {
    try {
      const url = API_URL + "/" + foodId;
      const res = await fetch(url, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not delete feeding record");
      }

      setFoods((currentFoods) =>
        currentFoods.filter((food) => food.id !== foodId)
      );
      setMessage("Feeding record deleted.");
      setError("");
    } catch (error) {
      console.log(error);
      setError("Could not delete feeding record.");
    }
  }

  useEffect(() => {
    startApp();
  }, []);

  if (!serverReady) {
    return <SplashPage error={error} wakeServer={startApp} />;
  }

  return (
    <Box component="main" className="app-shell">
      <Container maxWidth="xl">
        <header className="site-header">
        <Typography variant="h4" component="h1">
          Purrfect Menu
        </Typography>
        <Navbar />
      </header>

      {message && <p className="message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <Routes>
        <Route path="/" element={<Home foods={foods} />} />
        <Route path="/create" element={<CatFoodForm addFood={addFood} />} />
        <Route
          path="/records"
          element={
            <CatFoodList
              foods={foods}
              filter={filter}
              setFilter={setFilter}
              updateFood={updateFood}
              deleteFood={deleteFood}
            />
          }
        />
      </Routes>
      </Container>
    </Box>
  );
}

export default App;
