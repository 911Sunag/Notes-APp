const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const noteRoutes = require("./routes/noteRoutes.js");


require('dotenv').config();

const app = express();


app.use(cors());
app.use(express.json());

app.get('/', (req, res) =>{
    res.send("API Running..")
});

app.use("/api/notes", noteRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
        console.log(`Server is online on port ${PORT}`);
    })
}).catch((err) => {
    console.log(err);
})