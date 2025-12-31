import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/plan", async (req, res) => {
  const { goal } = req.body;

  if (!goal) {
    return res.status(400).json({ error: "Goal is required" });
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a planning agent. Given a user's goal, break it down into clear, actionable steps. If the goal is vague, make reasonable assumptions and proceed.",
        },
        {
          role: "user",
          content: goal,
        },
      ],
    }),
  });

  const data = await response.json();
  const plan = data.choices[0].message.content;

  res.json({ plan });
});

app.listen(3001, () => {
  console.log("Agent server running on http://localhost:3001");
});
