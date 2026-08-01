import { Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <Stack direction="row" spacing={1} component="nav">
      <Button component={Link} to="/" className="nav-link">
        Home
      </Button>
      <Button component={Link} to="/create" className="nav-link">
        Add Feeding
      </Button>
      <Button component={Link} to="/records" className="nav-link">
        Saved Records
      </Button>
    </Stack>
  );
}

export default Navbar;
