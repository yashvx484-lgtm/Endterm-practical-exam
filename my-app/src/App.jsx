import { useState } from "react";
import "./App.css";

function App() {
  const [marks, setMarks] = useState({
    subject1: "",
    subject2: "",
    subject3: "",
    subject4: "",
    subject5: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setMarks({
      ...marks,
      [e.target.name]: e.target.value,
    });
  };

  const calculateGrade = () => {
    const total =
      Number(marks.subject1) +
      Number(marks.subject2) +
      Number(marks.subject3) +
      Number(marks.subject4) +
      Number(marks.subject5);

    const percentage = total / 5;

    let grade = "";

    if (percentage >= 90) {
      grade = "A+";
    } else if (percentage >= 80) {
      grade = "A";
    } else if (percentage >= 70) {
      grade = "B";
    } else if (percentage >= 60) {
      grade = "C";
    } else if (percentage >= 50) {
      grade = "D";
    } else {
      grade = "Fail";
    }

    setResult({
      total,
      percentage: percentage.toFixed(2),
      grade,
    });
  };

  return (
    <div className="container">
      <h1 style={{ color: "black", fontFamily: "Roboto" }}>Student Grade Calculator 2026</h1>

      <input
        type="number"
        name="subject1"
        placeholder="Subject 1 Marks"
        onChange={handleChange}
      />

      <input
        type="number"
        name="subject2"
        placeholder="Subject 2 Marks"
        onChange={handleChange}
      />

      <input
        type="number"
        name="subject3"
        placeholder="Subject 3 Marks"
        onChange={handleChange}
      />

      <input
        type="number"
        name="subject4"
        placeholder="Subject 4 Marks"
        onChange={handleChange}
      />

      <input
        type="number"
        name="subject5"
        placeholder="Subject 5 Marks"
        onChange={handleChange}
      />

      <button onClick={calculateGrade}>
        Calculate Grade
      </button>

      {result && (
        <div className="result">
          <h3>Total Marks: {result.total}</h3>
          <h3>Percentage: {result.percentage}%</h3>
          <h3>Grade: {result.grade}</h3>
        </div>
      )}
    </div>
  );
}

export default App;