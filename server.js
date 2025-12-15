const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const authRoutes = require('./routes/authRoutes');
const toDoRoutes = require('./routes/toDoRoutes');

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api/todo', toDoRoutes);

mongoose.connect(process.env.MONGODB_URL).then((result) => {
    console.log("DB connected successfuly")
}).catch(err => {console.log(err);});

app.listen(PORT, () => {
    console.log(`Server is started at port ${PORT}`);
});

