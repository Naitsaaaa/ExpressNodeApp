const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const server = http.createServer(app);
const http = require('http');

app.get('/', (req, res) => {
    res.send("Welcome to the Fitness App API");

});

mongoose
    .connect("mongodb://Jomari_Holgado:JomariPUP2026@ac-whqxh7m-shard-00-00.oads9xx.mongodb.net:27017,ac-whqxh7m-shard-00-01.oads9xx.mongodb.net:27017,ac-whqxh7m-shard-00-02.oads9xx.mongodb.net:27017/FitnessApp?ssl=true&replicaSet=atlas-jthdga-shard-0&authSource=admin&appName=expressNodeDB")
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => {
        console.error("MongoDB connection error: ", err);
        process.exit(1);
    });


app.use(cors());
app.use(express.json());

const submitFitnessApp = require('./API/submit');

app.use('/submit', submitFitnessApp);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});