import jsPDF from "jspdf";

export default function ResumePreview({ data }) {
  const downloadPDF = () => {
    const pdf = new jsPDF();
    pdf.text(`Name: ${data.name}`, 10, 10);
    pdf.text(`Email: ${data.email}`, 10, 20);
    pdf.text(`Phone: ${data.phone}`, 10, 30);
    pdf.text(`Skills: ${data.skills}`, 10, 40);
    pdf.text(`Experience: ${data.experience}`, 10, 50);
    pdf.save("resume.pdf");
  };

  return (
    <div className="preview">
      <h2>Preview</h2>
      <p><b>Name:</b> {data.name}</p>
      <p><b>Email:</b> {data.email}</p>
      <p><b>Phone:</b> {data.phone}</p>
      <p><b>Skills:</b> {data.skills}</p>
      <p><b>Experience:</b> {data.experience}</p>

      <button onClick={downloadPDF}>Download PDF</button>
    </div>
  );
}
