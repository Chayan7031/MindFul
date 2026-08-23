import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.routes.js";

const app = express();
const PORT = 8000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use(express.json()); // middlewares this is going to parse our incoming request
app.use(cors({ 
  origin: "http://localhost:5173", 
  credentials: true 
})); // helps us to use frontend with backend
app.use(cookieParser());

app.use("/api/users", userRoutes);

app.listen(PORT, () =>{
  console.log(`server is running on ${PORT}`);
});

app.post("/test", async (req, res) => {
     const options = {
      method: "POST",
      headers: {
        "x-goog-api-key": `${process.env.GEMINI_API_KEY}`,
        "Content-Type": "application/json"
      },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: req.body.message
            }]
          }]
        })

     }

  try{
   const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent", options);
   const data = await response.json();
   console.log(data); //reply frst will write data to see the data to see the reply
   res.send(data); // then to see the reply in response same code as console log
  }catch(err){
       console.log(err);
  }
  
})