import  { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const client = new GoogleGenAI({
    apiKey: process.env.API_KEY
});

const response = await client.models.generateContent({
    model: "gemini-3.6-flash",
    contents: 'symptoms of mental illness'
})

console.log(response.text);