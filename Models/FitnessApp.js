const mongoose = require('mongoose');

// This defines the structure of your data for MongoDB
const FitnessSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    height: { type: Number, required: true },
    weight: { type: Number, required: true }
});

// This compiles the schema into a Model that has the .save() function
const Form = mongoose.model('FitnessApp', FitnessSchema);

module.exports = Form;