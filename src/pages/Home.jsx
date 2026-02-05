
import { useNavigate } from "react-router-dom";

  export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container text-center">
      <h1>Create Your Professional Resume</h1>
      <p>Build, Preview & Download your resume easily</p>
      <button onClick={() => navigate("/builder")}>
        Start Building
      </button>
    </div>
  );
}