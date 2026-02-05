import { useState } from "react";
import ResumePreview from "../components/ResumePreview";

export default function ResumeForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="container grid">
      <div>
        <h2>Resume Details</h2>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <textarea name="skills" placeholder="Skills" onChange={handleChange} />
        <textarea
          name="experience"
          placeholder="Experience"
          onChange={handleChange}
        />
      </div>

      <ResumePreview data={data} />
    </div>
  );
}
