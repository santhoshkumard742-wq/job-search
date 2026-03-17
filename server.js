import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const ai = new GoogleGenAI({
    apiKey: "AIzaSyB_TcD2g7DlO-BT733JiJ1IF67UwEL8vJM",
});

app.get("/jobs", async (req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];

        const prompt = `Today's date is: ${today}
Find ONLY TODAY walk-in jobs in Chennai for freshers.
If none, return: No walk-in drives today in Chennai for freshers.`;

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });

        const result =
            response.text ||
            response.output_text ||
            response.candidates?.[0]?.content?.parts?.[0]?.text;

        res.json({ result });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));