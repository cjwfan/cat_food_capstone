import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/create">Add Record</Link>
      <Link to="/records">Saved Records</Link>
    </nav>
  );
}

export default Navbar;
