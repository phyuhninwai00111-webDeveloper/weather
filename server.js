
const express = require("express"); // Move this up
const cors = require('cors');
const app = express();              // Move this up

app.use(cors()); 

app.use(express.json());

const axios = require('axios');

app.post("/weather", async (req, res) => {
    const { city, region } = req.body;
    const apiKey = "c5d41f6a4b94f239ecf0dc998484845c"; // Replace with your real key
    
    try {
        // Fetching real data as required by Assignment -6
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        const response = await axios.get(url);
        const data = response.data;

        res.json({
            location: { city, region },
            weather: {
                temperature: data.main.temp,
                condition: data.weather[0].description,
                humidity: data.main.humidity
            }
        });
    } catch (error) {
        // Debug common API errors (Lesson point #3 from image_58ac0e.jpg)
        res.status(500).json({ error: "City not found or API error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});