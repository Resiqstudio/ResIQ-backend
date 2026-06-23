const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("ResIQ AI Backend Running");
});

app.post("/generate", async (req, res) => {

    try {

        const { prompt } = req.body;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-4o-mini",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json({
            answer: response.data.choices[0].message.content
        });

    } catch (error) {

        console.error(error.response?.data || error.message);

        res.status(500).json({
            error: error.response?.data || error.message
        });

    }

});

app.listen(5000, () => {
    console.log("ResIQ AI server running on port 5000");
});