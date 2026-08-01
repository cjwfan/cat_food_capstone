import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import heroImage from "../assets/purrfect-menu-hero.png";

function Home() {
  return (
    <Box component="section" className="home-hero">
      <img src={heroImage} alt="Curious black cat near cat food bowls" />
      <div className="hero-content">
        <Typography variant="h2" component="h2">
          Purrfect <span>Menu</span>
        </Typography>
        <Typography className="hero-copy">
          Track what gets loved, left behind, or linked to reactions.
        </Typography>

        <div className="hero-actions">
          <Link className="hero-card cyan-card" to="/create">
            <span>Log a Feeding</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
          <Link className="hero-card gold-card" to="/records">
            <span>View Saved Records</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      </div>
    </Box>
  );
}

export default Home;
