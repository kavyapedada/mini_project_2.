import React, { useState } from "react";

function App() {
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [history, setHistory] = useState([]);

  const addWorkout = () => {
    if (!exercise || !sets || !reps || !weight) {
      alert("Please fill all fields");
      return;
    }

    const newWorkout = {
      id: Date.now(),
      exercise,
      sets,
      reps,
      weight,
    };

    setHistory([newWorkout, ...history]);

    setExercise("");
    setSets("");
    setReps("");
    setWeight("");
  };

  const deleteWorkout = (id) => {
    setHistory(history.filter((item) => item.id !== id));
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "20px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Fitness Workout Logger</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Exercise Name"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Sets"
          value={sets}
          onChange={(e) => setSets(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={addWorkout}
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Log Workout
        </button>
      </div>

      <h2 style={{ marginTop: "30px" }}>Workout History</h2>

      {history.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#eef2ff",
            padding: "15px",
            marginTop: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{item.exercise}</h3>
          <p>Sets: {item.sets}</p>
          <p>Reps: {item.reps}</p>
          <p>Weight: {item.weight} kg</p>

          <button
            onClick={() => deleteWorkout(item.id)}
            style={{
              background: "red",
              color: "#fff",
              border: "none",
              padding: "8px 12px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  boxSizing: "border-box",
};

export default App;