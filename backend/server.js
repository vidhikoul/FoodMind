import express from "express";
import cors from "cors";
import { inferIntent } from "./intentInference.js";
import { reasonIngredients } from "./reasoningEngine.js";
import { mockIngredients } from "./mockData.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { userInput } = req.body;

  const intent = inferIntent(userInput);
  const reasoning = reasonIngredients(mockIngredients, intent);

  res.json({
    intent,
    reasoning
  });
});

app.listen(5000, () =>
  console.log("🧠 FOODMIND AI running on port 5000")
);
