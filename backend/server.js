import express from "express";
import {createServer} from "node:http";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";

import  { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const uri = process.env.MONGO_URL;
const app = express();
const server = createServer(app);

app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit: "40kb", extended: true}));

app.use("/api/v1/users", userRoutes);
const start = async() => {
    const connectionDb = await mongoose.connect(uri)
    console.log(`database connected host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"), ()=> {
        console.log("app started")
    });
}

start();


app.post("/api/v1/generate", async (req, res) => {
    try {
        const client = new GoogleGenAI({
            apiKey: process.env.API_KEY
        });

        const response = await client.models.generateContent({
            model: "gemini-1.5-flash",
            contents: req.body.prompt || 'symptoms of mental illness'
        });

        res.json({ text: response.text });
    } catch (error) {
        console.error("AI Generation Error:", error);
        res.status(500).json({ error: "Failed to generate AI response" });
    }
});