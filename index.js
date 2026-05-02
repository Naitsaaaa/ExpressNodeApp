const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const app = express();

app.use(cors({
    origin: 'https://your-vite-app-url.vercel.app',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Fitness App API</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                        display: flex; 
                        justify-content: center; 
                        align-items: center; 
                        height: 100vh; 
                        margin: 0; 
                        background-color: #f0f2f5;
                    }
                    .container { 
                        text-align: center; 
                        padding: 50px; 
                        background: white; 
                        border-radius: 15px; 
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1); 
                        border-top: 5px solid #007bff;
                    }
                    h1 { color: #333; margin-bottom: 10px; }
                    p { color: #666; font-size: 1.1rem; }
                    .status { 
                        display: inline-block; 
                        margin-top: 20px; 
                        padding: 5px 15px; 
                        background: #28a745; 
                        color: white; 
                        border-radius: 20px; 
                        font-size: 0.9rem;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Fitness App API</h1>
                    <p>Backend Service for Fitness, Calorie Tracking, and Workout Scheduling</p>
                    <div class="status">● System Operational</div>
                </div>
            </body>
        </html>
    `);
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => {
        console.error("MongoDB connection error: ", err);
    });

const fitnessSchema = new mongoose.Schema({
    foodItem: [String],
    calories: Number,
    workoutType: String,
    workoutDuration: Number,
    workoutIntensity: String,
    date: { type: Date, default: Date.now }
});

const FitnessModel = mongoose.models.FitnessData || mongoose.model('FitnessData', fitnessSchema);

app.post('/submit', async (req, res) => {
    try {
        const newData = new FitnessModel(req.body); 
        await newData.save();
        res.json({ message: "Data saved successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Error saving data", error });
    }   
});

const submitFitnessApp = require('./API/submit');

app.use('/api', submitFitnessApp);

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV === 'production') {
    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });
}

module.exports = app;