import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar shadow">
      <img src="public/resume.png" alt="resume" style={{height:"60px"}}/>
      <Link to="/">Home</Link>
      <Link to="/builder">Create Resume</Link>
    </nav>
  );
}
