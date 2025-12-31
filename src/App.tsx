import { useState } from "react";
import "./App.css";

function App() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function generatePlan() {
    if (!goal.trim()) return;

    setLoading(true);
    setPlan("");

    const res = await fetch("http://localhost:3001/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal }),
    });

    const data = await res.json();
    setPlan(data.plan);
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 700, margin: "50px auto", fontFamily: "sans-serif" }}>
      <h1>Goal → Plan Agent</h1>

      <textarea
        rows={4}
        placeholder="Enter your goal..."
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        style={{ width: "100%", padding: 10 }}
      />

      <button
        onClick={generatePlan}
        disabled={loading}
        style={{ marginTop: 10, padding: "10px 20px" }}
      >
        {loading ? "Thinking..." : "Generate Plan"}
      </button>

      {plan && (
        <pre
          style={{
            marginTop: 20,
            background: "#f4f4f4",
            padding: 15,
            whiteSpace: "pre-wrap",
          }}
        >
          {plan}
        </pre>
      )}
    </div>
  );
}

export default App;

