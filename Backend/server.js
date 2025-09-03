import express from "express"
import axios from "axios"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

//API Route
app.post("/api/improve", async (req, res) => {
    const {text} = req.body

    try{
        const response = await axios.post(
            "https://api-inference.huggingface.co/models/gpt2",
            { inputs: `Improve this text: ${text}`},
            { headers: {
                  Authorization: `Bearer ${process.env.HF_API_KEY}`,
              },
            });
            const improvedText = response.data[0]?.generated_text || "No result";
            res.json({result: improvedText});
    }

    catch (err) {
        res.status(500).json({error: err.message});
    }
})

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});