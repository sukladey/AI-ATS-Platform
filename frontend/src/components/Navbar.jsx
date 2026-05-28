import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-600 text black p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        AI ATS Platform
      </h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <Link to="/dashboard">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;