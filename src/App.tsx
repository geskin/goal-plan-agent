import { useState } from "react";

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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Goal → Plan Agent
        </h1>

        <textarea
          rows={4}
          placeholder="Enter your goal..."
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <button
          onClick={generatePlan}
          disabled={loading}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Generate Plan"}
        </button>

        {plan && (
          <div className="mt-6 bg-gray-100 p-4 rounded-lg whitespace-pre-wrap text-sm">
            {plan}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;