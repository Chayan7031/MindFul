import express from "express";
import "dotenv/config";
import cors from "cors";

const app = express();
const PORT = 8000;

app.use(express.json()); // middlewares this is going to parse our incoming request
app.use(cors()); // helps us to use frontend with backend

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